import type { Metadata } from "next";
import Image from "next/image";
import GaleriaModelos from "./GaleriaModelos";

export const metadata: Metadata = {
  title: "Galeria de Trabalhos | I Lash Studio",
  description:
    "Modelos de extensão de cílios da I Lash Studio em Indaiatuba: Cílios 5D, Brasileirinho, Fox, Mega Luxo, Fio a Fio, Lash Lifting e valores dos serviços.",
};

// Fotos reais dos trabalhos publicados no Instagram @ilashbr,
// guardadas no proprio repositorio (src/app/galeria/fotos) e servidas
// em /galeria/<modelo>.jpg — sem links temporarios do Instagram.
// Valores: os publicados na página de agendamento do próprio site
// (Aplicação R$ 150,00 · Manutenção R$ 100,00 · Remoção R$ 50,00).
// Modelos sem valor próprio confirmado aparecem como "consultar".
const modelos = [
  {
    nome: "Cílios 5D",
    foto: "/galeria/cilios-5d.jpg",
    descricao: "Volume marcante com acabamento glamouroso.",
    valor: "Consultar",
    instagram: "https://www.instagram.com/p/DgYRZq-hSly/",
  },
  {
    nome: "Brasileirinho Gatinho",
    foto: "/galeria/brasileirinho-gatinho.jpg",
    descricao: "Efeito gatinho que alonga e levanta o olhar.",
    valor: "Consultar",
    instagram: "https://www.instagram.com/p/DSazSPiliPE/",
  },
  {
    nome: "Modelo Fox",
    foto: "/galeria/fox.jpg",
    descricao: "Efeito fox eyes, olhar alongado e elegante.",
    valor: "Consultar",
    instagram: "https://www.instagram.com/reel/DH6ePGTPDf9/",
  },
  {
    nome: "Brasileirinho Full",
    foto: "/galeria/brasileirinho-full.jpg",
    descricao: "Preenchimento completo com efeito de boneca.",
    valor: "Consultar",
    instagram: "https://www.instagram.com/p/CfuOUVZO9y-/",
  },
  {
    nome: "Brasileirinho Power",
    foto: "/galeria/brasileirinho-power.jpg",
    descricao: "Olhar mais marcado e abertura dos olhos realçada.",
    valor: "Consultar",
    instagram: "https://www.instagram.com/p/Ceky0AxO5nG/",
  },
  {
    nome: "Mega Luxo",
    foto: "/galeria/mega-luxo.jpg",
    descricao: "Volume luxo para quem ama um olhar poderoso.",
    valor: "Consultar",
    instagram: "https://www.instagram.com/p/CiltOzfOtJF/",
  },
  {
    nome: "Fio a Fio",
    foto: "/galeria/fio-a-fio.jpg",
    descricao: "Clássico fio a fio, com durabilidade de até 30 dias.",
    valor: "Consultar",
    instagram: "https://www.instagram.com/p/CmXSyGwPDty/",
  },
  {
    nome: "Cílios 4D",
    foto: "/galeria/cilios-4d.jpg",
    descricao: "Volume 4D com leveza e definição.",
    valor: "Consultar",
    instagram: "https://www.instagram.com/reel/Cfamx9pFC7_/",
  },
  {
    nome: "Brasileirinho",
    foto: "/galeria/brasileirinho.jpg",
    descricao: "O queridinho brasileirinho, natural e marcante.",
    valor: "Consultar",
    instagram: "https://www.instagram.com/p/CeE6A1ovol5/",
  },
  {
    nome: "Lash Lifting",
    foto: "/galeria/lash-lifting.jpg",
    descricao: "Curvatura nos cílios naturais, sem extensão.",
    valor: "Consultar",
    instagram: "https://www.instagram.com/p/CPRJgYonYn1/",
  },
];

const servicos = [
  { nome: "Aplicação", valor: "R$ 150,00" },
  { nome: "Manutenção", valor: "R$ 100,00" },
  { nome: "Remoção", valor: "R$ 50,00" },
];

export default function GaleriaPage() {
  return (
    <main className="min-h-screen px-4 py-10 md:px-8 font-body bg-background/50 backdrop-blur-[2px] text-foreground">
      <div className="w-full max-w-7xl mx-auto space-y-12">
        <header className="relative flex flex-col items-center text-center gap-4 bg-card/60 backdrop-blur-3xl border border-primary/20 rounded-[3rem] p-8 md:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
          <Image
            src="/logo.png"
            alt="I Lash Studio Logo"
            width={150}
            height={75}
            className="drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]"
            priority
            unoptimized
          />
          <h1 className="text-5xl md:text-7xl font-headline text-gold-gradient tracking-tight drop-shadow-xl leading-[1.35] py-3 overflow-visible">
            Galeria de Trabalhos
          </h1>
          <p className="text-primary/70 text-[10px] md:text-xs font-bold tracking-[0.4em] uppercase">
            The Art of Eyelash Design · Indaiatuba - SP
          </p>
          <p className="max-w-2xl text-sm md:text-base text-foreground/70">
            Conheça os modelos de cílios da I Lash Studio, com fotos reais dos
            trabalhos publicados no nosso Instagram{" "}
            <a
              href="https://www.instagram.com/ilashbr"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-primary hover:underline"
            >
              @ilashbr
            </a>
            . Escolha o seu favorito e agende seu horário.
          </p>
          <a
            href="/s/ilash"
            className="inline-flex items-center justify-center rounded-full bg-gold-gradient px-8 py-4 text-base font-black uppercase tracking-widest text-primary-foreground shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-transform duration-300 hover:scale-105 active:scale-95"
          >
            📅 Agendar agora
          </a>
        </header>

        <section aria-label="Valores dos serviços">
          <h2 className="text-3xl md:text-4xl font-headline text-gold-gradient text-center mb-6 leading-[1.4] py-2 overflow-visible">
            Valores
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
            {servicos.map((servico) => (
              <div
                key={servico.nome}
                className="bg-card/60 backdrop-blur-3xl border border-primary/20 rounded-[2rem] p-6 text-center shadow-[0_20px_50px_rgba(0,0,0,0.3)]"
              >
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-primary/60">
                  {servico.nome}
                </p>
                <p className="mt-2 text-3xl font-black text-primary">
                  {servico.valor}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-center text-xs">
            <span className="galeria-brilho">
              ✨ Valor de cada modelo sob consulta — confirme no agendamento.
            </span>
          </p>
          <style>{`
            @keyframes galeria-brilho {
              0%, 100% { opacity: 0.6; text-shadow: 0 0 0 rgba(212, 175, 55, 0); }
              50% { opacity: 1; text-shadow: 0 0 12px rgba(212, 175, 55, 0.75); }
            }
            .galeria-brilho {
              color: rgb(212, 175, 55);
              font-weight: 600;
              animation: galeria-brilho 2.8s ease-in-out infinite;
            }
            @media (prefers-reduced-motion: reduce) {
              .galeria-brilho { animation: none; opacity: 1; }
            }
          `}</style>
        </section>

        <section aria-label="Modelos de cílios">
          <h2 className="text-3xl md:text-4xl font-headline text-gold-gradient text-center mb-6 leading-[1.4] py-2 overflow-visible">
            Modelos
          </h2>
          <GaleriaModelos modelos={modelos} />
        </section>

        <footer className="text-center space-y-3 pb-6">
          <p className="text-sm text-foreground/60">
            Gostou de algum modelo? Agende pelo nosso Instagram{" "}
            <a
              href="https://www.instagram.com/ilashbr"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-primary hover:underline"
            >
              @ilashbr
            </a>
          </p>
          <p className="text-[10px] font-bold tracking-[0.4em] uppercase text-primary/40">
            I Lash Studio · Indaiatuba - SP
          </p>
        </footer>
      </div>
    </main>
  );
}
