-- ============================================================
-- AGENDAMENTO PÚBLICO (/s/[slug]) — POLICIES MÍNIMAS
-- Execute no SQL Editor do Supabase Dashboard
-- Idempotente: pode ser re-executado sem problemas
-- ============================================================
--
-- COMO FUNCIONA (importante):
-- A cliente anônima NÃO fala direto com o banco. O agendamento
-- passa pelas rotas do servidor /api/public/perfil/[slug] (GET) e
-- /api/public/agendar (POST), que usam a service role (service_role
-- bypassa o RLS) e devolvem/inserem somente o necessário:
--   - GET perfil: só id, slug, nome_exibicao, logo/avatar, tema
--     + horários, férias e técnicas do estúdio.
--   - POST agendar: valida os dados e insere o agendamento com o
--     user_id do estúdio dono do slug.
-- Por isso este arquivo NÃO cria nenhuma policy pública (anon) de
-- SELECT em `perfis` nem de INSERT em `agendamentos`: abrir o RLS
-- para anônimos exporia dados de todos os estúdios. O que ele faz é
-- garantir que as policies de dono estejam aplicadas, para que o
-- fluxo de quem está logado continue funcionando e o anônimo
-- continue bloqueado no acesso direto.
--
-- ============================================================
-- 1. RLS ligado nas tabelas usadas pelo fluxo
-- ============================================================
ALTER TABLE public.perfis ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.agendamentos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.configuracoes ENABLE ROW LEVEL SECURITY;

-- ============================================================
-- 2. PERFIS — só o dono vê/edita o próprio perfil
-- (a leitura pública por slug é feita no servidor, não pelo RLS)
-- ============================================================
DROP POLICY IF EXISTS "Usuários podem ver seu próprio perfil" ON public.perfis;
CREATE POLICY "Usuários podem ver seu próprio perfil" ON public.perfis
  FOR SELECT USING (auth.uid() = id);

DROP POLICY IF EXISTS "Usuários podem inserir seu próprio perfil" ON public.perfis;
CREATE POLICY "Usuários podem inserir seu próprio perfil" ON public.perfis
  FOR INSERT WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "Usuários podem atualizar seu próprio perfil" ON public.perfis;
CREATE POLICY "Usuários podem atualizar seu próprio perfil" ON public.perfis
  FOR UPDATE USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "Usuários podem deletar seu próprio perfil" ON public.perfis;
CREATE POLICY "Usuários podem deletar seu próprio perfil" ON public.perfis
  FOR DELETE USING (auth.uid() = id);

-- ============================================================
-- 3. AGENDAMENTOS — só o dono (usuário logado) gerencia os seus
-- ============================================================
DROP POLICY IF EXISTS "Usuários podem ver seus próprios agendamentos" ON public.agendamentos;
CREATE POLICY "Usuários podem ver seus próprios agendamentos" ON public.agendamentos
  FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Usuários podem inserir seus agendamentos" ON public.agendamentos;
CREATE POLICY "Usuários podem inserir seus agendamentos" ON public.agendamentos
  FOR INSERT WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Usuários podem atualizar seus agendamentos" ON public.agendamentos;
CREATE POLICY "Usuários podem atualizar seus agendamentos" ON public.agendamentos
  FOR UPDATE USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Usuários podem deletar seus agendamentos" ON public.agendamentos;
CREATE POLICY "Usuários podem deletar seus agendamentos" ON public.agendamentos
  FOR DELETE USING (auth.uid() = user_id);

-- ============================================================
-- 4. CONFIGURACOES — só o dono vê/edita as suas
-- (horários, férias e técnicas do estúdio são lidos no servidor
-- pela rota pública; a cliente anônima não lê esta tabela direto)
-- ============================================================
DROP POLICY IF EXISTS "Usuários podem ver suas configuracoes" ON public.configuracoes;
CREATE POLICY "Usuários podem ver suas configuracoes" ON public.configuracoes
  FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Usuários podem inserir suas configuracoes" ON public.configuracoes;
CREATE POLICY "Usuários podem inserir suas configuracoes" ON public.configuracoes
  FOR INSERT WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Usuários podem atualizar suas configuracoes" ON public.configuracoes;
CREATE POLICY "Usuários podem atualizar suas configuracoes" ON public.configuracoes
  FOR UPDATE USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Usuários podem deletar suas configuracoes" ON public.configuracoes;
CREATE POLICY "Usuários podem deletar suas configuracoes" ON public.configuracoes
  FOR DELETE USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Usuários podem gerenciar suas configuracoes" ON public.configuracoes;

-- ============================================================
-- 5. service_role (backend) — bypassa o RLS, mas garantimos os GRANTs
-- ============================================================
GRANT ALL ON ALL TABLES IN SCHEMA public TO service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO service_role;
GRANT ALL ON ALL ROUTINES IN SCHEMA public TO service_role;
