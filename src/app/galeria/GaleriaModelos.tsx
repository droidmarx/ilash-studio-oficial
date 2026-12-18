"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

export type Modelo = {
  nome: string;
  foto: string;
  descricao: string;
  valor: string;
  instagram: string;
};

const MAX_SCALE = 4;

export default function GaleriaModelos({ modelos }: { modelos: Modelo[] }) {
  const [aberta, setAberta] = useState<number | null>(null);
  const [scale, setScale] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const gesto = useRef<{
    distInicial: number;
    scaleInicial: number;
    centroInicial: { x: number; y: number };
    posInicial: { x: number; y: number };
    inicioX: number;
    inicioY: number;
    moveu: boolean;
  } | null>(null);
  const ultimoToque = useRef(0);

  const resetZoom = useCallback(() => {
    setScale(1);
    setPos({ x: 0, y: 0 });
  }, []);

  const fechar = useCallback(() => {
    setAberta(null);
    resetZoom();
  }, [resetZoom]);

  const navegar = useCallback(
    (delta: number) => {
      setAberta((atual) =>
        atual === null
          ? atual
          : (atual + delta + modelos.length) % modelos.length,
      );
      resetZoom();
    },
    [modelos.length, resetZoom],
  );

  useEffect(() => {
    if (aberta === null) return;
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") fechar();
      if (e.key === "ArrowRight") navegar(1);
      if (e.key === "ArrowLeft") navegar(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflowAnterior;
      window.removeEventListener("keydown", onKey);
    };
  }, [aberta, fechar, navegar]);

  function distanciaECentro() {
    const pts = [...pointers.current.values()];
    if (pts.length < 2) return null;
    const [a, b] = pts;
    return {
      dist: Math.hypot(a.x - b.x, a.y - b.y),
      centro: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 },
    };
  }

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const dc = distanciaECentro();
    gesto.current = {
      distInicial: dc?.dist ?? 0,
      scaleInicial: scale,
      centroInicial: dc?.centro ?? { x: e.clientX, y: e.clientY },
      posInicial: pos,
      inicioX: e.clientX,
      inicioY: e.clientY,
      moveu: false,
    };
  }

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!pointers.current.has(e.pointerId) || !gesto.current) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const g = gesto.current;
    if (Math.hypot(e.clientX - g.inicioX, e.clientY - g.inicioY) > 8) {
      g.moveu = true;
    }
    const dc = distanciaECentro();
    if (dc && g.distInicial > 0) {
      // Pinch: dois dedos afastando/aproximando dão zoom
      const novaScale = Math.min(
        MAX_SCALE,
        Math.max(1, (g.scaleInicial * dc.dist) / g.distInicial),
      );
      setScale(novaScale);
      setPos(
        novaScale <= 1
          ? { x: 0, y: 0 }
          : {
              x: g.posInicial.x + (dc.centro.x - g.centroInicial.x),
              y: g.posInicial.y + (dc.centro.y - g.centroInicial.y),
            },
      );
    } else if (scale > 1) {
      // Arrastar a foto ampliada
      setPos({
        x: g.posInicial.x + (e.clientX - g.inicioX),
        y: g.posInicial.y + (e.clientY - g.inicioY),
      });
    }
  }

  function onPointerUp(e: React.PointerEvent<HTMLDivElement>) {
    const eraUnico = pointers.current.size === 1;
    pointers.current.delete(e.pointerId);
    const g = gesto.current;
    if (pointers.current.size > 0) {
      // Saiu um dedo do pinch: reancora o gesto no dedo que ficou
      const restante = [...pointers.current.values()][0];
      gesto.current = {
        distInicial: 0,
        scaleInicial: scale,
        centroInicial: restante,
        posInicial: pos,
        inicioX: restante.x,
        inicioY: restante.y,
        moveu: true,
      };
      return;
    }
    gesto.current = null;
    if (!eraUnico || !g) return;

    const dx = e.clientX - g.inicioX;
    const dy = e.clientY - g.inicioY;

    if (scale <= 1 && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      // Deslize lateral vira a foto
      navegar(dx < 0 ? 1 : -1);
      return;
    }
    if (!g.moveu) {
      // Toque duplo alterna zoom
      const agora = Date.now();
      if (agora - ultimoToque.current < 300) {
        if (scale > 1) resetZoom();
        else setScale(2.5);
        ultimoToque.current = 0;
      } else {
        ultimoToque.current = agora;
      }
    }
    if (scale <= 1) setPos({ x: 0, y: 0 });
  }

  function onWheel(e: React.WheelEvent<HTMLDivElement>) {
    const novaScale = Math.min(
      MAX_SCALE,
      Math.max(1, scale - Math.sign(e.deltaY) * 0.25),
    );
    setScale(novaScale);
    if (novaScale <= 1) setPos({ x: 0, y: 0 });
  }

  const modelo = aberta === null ? null : modelos[aberta];

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {modelos.map((m, i) => (
          <article
            key={m.nome}
            className="overflow-hidden bg-card/60 backdrop-blur-3xl border border-primary/20 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.3)] transition-transform duration-300 hover:scale-[1.02]"
          >
            <button
              type="button"
              onClick={() => {
                setAberta(i);
                resetZoom();
              }}
              aria-label={`Ampliar foto do modelo ${m.nome}`}
              className="relative block aspect-square w-full cursor-zoom-in"
            >
              <Image
                src={m.foto}
                alt={`Modelo ${m.nome} — I Lash Studio`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover"
                unoptimized
              />
              <span className="absolute bottom-3 right-3 rounded-full bg-black/60 px-3 py-1 text-xs font-bold text-white backdrop-blur">
                🔍 Toque para ampliar
              </span>
            </button>
            <div className="p-6 space-y-2">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-xl font-bold">{m.nome}</h3>
                <span className="shrink-0 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-black uppercase tracking-widest text-primary">
                  {m.valor}
                </span>
              </div>
              <p className="text-sm text-foreground/70">{m.descricao}</p>
              <a
                href={m.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-xs font-bold text-primary hover:underline"
              >
                Ver no Instagram →
              </a>
              <a
                href="/s/ilash"
                className="mt-2 flex items-center justify-center rounded-full bg-gold-gradient px-6 py-3 text-sm font-black uppercase tracking-widest text-primary-foreground transition-transform duration-300 hover:scale-[1.03] active:scale-95"
              >
                📅 Agendar este modelo
              </a>
            </div>
          </article>
        ))}
      </div>

      {modelo &&
        aberta !== null &&
        // Portal para o body: o backdrop-blur da página cria um bloco
        // contentor para elementos fixed, o que prendia o lightbox à
        // altura inteira da página (só o véu escuro aparecia na tela).
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Foto ampliada: ${modelo.nome}`}
            className="fixed inset-0 z-[100] flex flex-col bg-black text-white"
            style={{ height: "100dvh" }}
          >
          <div className="flex items-center justify-between gap-3 px-4 py-3">
            <p className="text-sm font-bold">
              {aberta + 1} / {modelos.length} · {modelo.nome}
            </p>
            <button
              type="button"
              onClick={fechar}
              aria-label="Fechar foto ampliada"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-2xl font-bold active:bg-white/25"
            >
              ×
            </button>
          </div>

          <div
            className="relative min-h-0 flex-1 touch-none select-none overflow-hidden"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onWheel={onWheel}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={modelo.foto}
              alt={`Modelo ${modelo.nome} — I Lash Studio`}
              draggable={false}
              className="absolute inset-0 h-full w-full object-contain"
              style={{
                transform: `translate(${pos.x}px, ${pos.y}px) scale(${scale})`,
                transition: pointers.current.size ? "none" : "transform 150ms ease-out",
              }}
            />
          </div>

          <div className="space-y-3 px-4 pb-6 pt-3 text-center">
            <p className="text-sm text-white/80">
              {modelo.descricao} · Valor: {modelo.valor}
            </p>
            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => navegar(-1)}
                aria-label="Foto anterior"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-2xl font-bold active:bg-white/25"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() => {
                  const s = Math.max(1, scale - 0.5);
                  setScale(s);
                  if (s <= 1) setPos({ x: 0, y: 0 });
                }}
                aria-label="Diminuir zoom"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-2xl font-bold active:bg-white/25"
              >
                −
              </button>
              <button
                type="button"
                onClick={() => setScale(Math.min(MAX_SCALE, scale + 0.5))}
                aria-label="Aumentar zoom"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-2xl font-bold active:bg-white/25"
              >
                +
              </button>
              <button
                type="button"
                onClick={() => navegar(1)}
                aria-label="Próxima foto"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-2xl font-bold active:bg-white/25"
              >
                ›
              </button>
            </div>
            <a
              href="/s/ilash"
              className="inline-flex items-center justify-center rounded-full bg-gold-gradient px-8 py-3.5 text-sm font-black uppercase tracking-widest text-primary-foreground active:scale-95"
            >
              📅 Agendar agora
            </a>
            <p className="text-xs text-white/50">
              Deslize para virar · aperte com dois dedos ou toque duas vezes
              para dar zoom · arraste a foto ampliada
            </p>
          </div>
          </div>,
          document.body,
        )}
    </>
  );
}
