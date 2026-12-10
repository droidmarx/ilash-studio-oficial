import { NextResponse } from 'next/server';
import { createHmac, timingSafeEqual } from 'node:crypto';
import { supabaseAdmin } from '@/lib/supabaseAdmin';
import { mpClient, payment } from '@/lib/mercadopago';

// Fetch details specifically for a preapproval (existing flow)
async function getPreapprovalDetails(id: string) {
  const response = await fetch(`https://api.mercadopago.com/preapproval/${id}`, {
    headers: {
      Authorization: `Bearer ${process.env.MERCADOPAGO_ACCESS_TOKEN}`,
      'Content-Type': 'application/json'
    }
  });
  if (!response.ok) {
    throw new Error(`Failed to fetch preapproval: ${response.statusText}`);
  }
  return response.json();
}

/**
 * Valida a assinatura do webhook do Mercado Pago (header x-signature).
 * O Mercado Pago assina com HMAC-SHA256 do manifesto
 * `id:{data.id};request-id:{x-request-id};ts:{ts}`, usando o segredo
 * de webhook gerado no painel do Mercado Pago (env
 * MERCADOPAGO_WEBHOOK_SECRET — diferente do access token).
 * Sem o segredo configurado, o evento ainda é aceito (compatibilidade),
 * mas um aviso é registrado — e cada evento continua sendo reconferido
 * na API do Mercado Pago antes de alterar qualquer status.
 */
function validarAssinaturaMP(request: Request, body: any): boolean {
  const secret = process.env.MERCADOPAGO_WEBHOOK_SECRET;
  if (!secret) {
    console.warn('[Webhook MP] MERCADOPAGO_WEBHOOK_SECRET não configurado — assinatura x-signature não validada.');
    return true;
  }

  const signature = request.headers.get('x-signature');
  const requestId = request.headers.get('x-request-id');
  if (!signature || !requestId) return false;

  const ts = signature.split(',').find((p) => p.trim().startsWith('ts='))?.split('=')[1];
  const v1 = signature.split(',').find((p) => p.trim().startsWith('v1='))?.split('=')[1];
  if (!ts || !v1) return false;

  const dataId =
    body?.data?.id?.toString() ||
    new URL(request.url).searchParams.get('data.id') ||
    '';
  const manifest = `id:${dataId};request-id:${requestId};ts:${ts}`;
  const expected = createHmac('sha256', secret).update(manifest).digest('hex');

  try {
    return timingSafeEqual(Buffer.from(expected), Buffer.from(v1));
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  try {
    const url = new URL(request.url);
    const action = url.searchParams.get('action') || url.searchParams.get('type');
    const dataId = url.searchParams.get('data.id') || url.searchParams.get('id');

    const body = await request.json().catch(() => ({}));

    // Support both URL params (IPN) and JSON body (Webhook)
    const eventType = body.type || body.action || action;
    const eventId = body.id?.toString() || dataId;
    const dataObjId = body.data?.id?.toString() || dataId;

    if (!eventType || !eventId) {
      return NextResponse.json({ error: 'Missing identifying fields' }, { status: 400 });
    }

    // 0. Validação da assinatura do Mercado Pago (quando o segredo existe).
    if (!validarAssinaturaMP(request, body)) {
      console.error('[Webhook] Assinatura x-signature inválida para o evento:', eventId);
      return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
    }

    // 1. Idempotency Check using payment_logs
    const { data: existingLog } = await supabaseAdmin
      .from('payment_logs')
      .select('id')
      .eq('event_id', eventId)
      .maybeSingle();

    if (existingLog) {
      console.log(`[Webhook] Event ${eventId} already processed.`);
      return NextResponse.json({ status: 'ok', message: 'Already processed' });
    }

    // 2. Registra o evento ANTES de processar: se o servidor cair no
    // meio do processamento, a redelivery do Mercado Pago encontra o
    // log e não reprocessa (a coluna event_id é UNIQUE). O
    // subscription_id é preenchido ao final, quando conhecido.
    const { data: logRow, error: logError } = await supabaseAdmin
      .from('payment_logs')
      .insert({
        event_id: eventId,
        event_type: eventType,
        subscription_id: null,
        payload: body
      })
      .select('id')
      .single();

    if (logError) {
      // Corrida com outra entrega do mesmo evento: o UNIQUE de event_id
      // barrou o insert — o outro processamento já está cuidando dele.
      if ((logError as any).code === '23505') {
        console.log(`[Webhook] Event ${eventId} already being processed.`);
        return NextResponse.json({ status: 'ok', message: 'Already processed' });
      }
      console.error('[Webhook] Falha ao registrar o log de idempotência:', logError);
      return NextResponse.json({ error: 'Failed to register event' }, { status: 500 });
    }

    // Em caso de falha de verificação (400), o log é removido para que
    // a redelivery do Mercado Pago possa tentar de novo.
    const descartarLog = async () => {
      if (logRow?.id) {
        await supabaseAdmin.from('payment_logs').delete().eq('id', logRow.id);
      }
    };

    let subscription_id = null;

    // 3. API Verification
    console.log(`[Webhook] Processing event: ${eventType} | ID: ${dataObjId}`);

    if (eventType === 'subscription_preapproval' || eventType === 'created' || eventType === 'updated') {
      //Existing Logic for Recurring Subscriptions (Credit Card)
      let preapproval;
      try {
        preapproval = await getPreapprovalDetails(dataObjId);
      } catch (err) {
        console.error('Failed to verify preapproval event with MP API:', err);
        await descartarLog();
        return NextResponse.json({ error: 'Verification failed' }, { status: 400 });
      }

      if (preapproval) {
        const mpSubscriptionId = preapproval.id;
        const status = preapproval.status; // authorized, pending, cancelled
        const userId = preapproval.external_reference; 
        
        if (userId) {
          const { data: sub } = await supabaseAdmin
            .from('subscriptions')
            .upsert({
              user_id: userId,
              mercadopago_id: mpSubscriptionId,
              status: status,
              updated_at: new Date().toISOString()
            }, { onConflict: 'mercadopago_id' })
            .select('id')
            .single();
          
          if (sub) subscription_id = sub.id;

          await supabaseAdmin
            .from('perfis')
            .update({ 
               subscription_status: status,
               mercadopago_subscription_id: mpSubscriptionId
            })
            .eq('id', userId);
        }
      }
    } 
    else if (eventType === 'payment' || eventType === 'payment.updated') {
      // NEW: Logic for PIX or One-off payments
      try {
        const paymentObj = await payment.get({ id: dataObjId });
        
        if (paymentObj && (paymentObj.status === 'approved' || paymentObj.status === 'authorized')) {
          const userId = paymentObj.external_reference;
          const mpPaymentId = paymentObj.id?.toString();
          
          if (userId && mpPaymentId) {
            console.log(`[Webhook] PIX Payment Approved for user ${userId}`);
            
            // Upsert into subscriptions table
            const { data: sub } = await supabaseAdmin
              .from('subscriptions')
              .upsert({
                user_id: userId,
                mercadopago_id: mpPaymentId,
                status: 'authorized', // treat one-off approved as authorized subscription
                updated_at: new Date().toISOString()
              }, { onConflict: 'mercadopago_id' })
              .select('id')
              .single();

            if (sub) subscription_id = sub.id;

            // Update profile status
            await supabaseAdmin
              .from('perfis')
              .update({ 
                subscription_status: 'authorized',
                mercadopago_subscription_id: mpPaymentId,
                plan: paymentObj.description?.includes('Premium') ? 'Premium' : 'Standard'
              })
              .eq('id', userId);
          }
        }
      } catch (err) {
        console.error('Failed to verify payment event with MP API:', err);
        await descartarLog();
        return NextResponse.json({ error: 'Payment verification failed' }, { status: 400 });
      }
    }

    // 4. Completa o log de idempotência com a assinatura vinculada.
    if (logRow?.id && subscription_id) {
      await supabaseAdmin
        .from('payment_logs')
        .update({ subscription_id })
        .eq('id', logRow.id);
    }

    return NextResponse.json({ status: 'ok' });
  } catch (error: any) {
    console.error('Webhook Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
