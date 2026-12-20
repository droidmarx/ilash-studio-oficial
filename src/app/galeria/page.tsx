import type { Metadata } from "next";
import Image from "next/image";
import GaleriaModelos from "./GaleriaModelos";

export const metadata: Metadata = {
  metadataBase: new URL("https://ilash-studio-oficial.vercel.app"),
  title: "I Lash Studio | Extensão de Cílios em Indaiatuba - SP",
  description:
    "Vitrine da I Lash Studio em Indaiatuba: modelos de extensão de cílios com fotos reais (Brasileirinho, Fox, 5D, Fio a Fio, Lash Lifting), valores e agendamento online.",
  openGraph: {
    title: "I Lash Studio | Extensão de Cílios em Indaiatuba - SP",
    description:
      "Modelos de extensão de cílios com fotos reais, valores e agendamento online. R. Oreste Mazoni, 169 - Indaiatuba - SP.",
    url: "/galeria",
    siteName: "I Lash Studio",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/galeria/cilios-5d.jpg",
        alt: "Modelo Cílios 5D — I Lash Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "I Lash Studio | Extensão de Cílios em Indaiatuba - SP",
    description:
      "Modelos de extensão de cílios com fotos reais, valores e agendamento online.",
    images: ["/galeria/cilios-5d.jpg"],
  },
};

// Vitrine/portfólio público da I Lash Studio (mesmo endereço /galeria
// que está na bio do Instagram @ilashbr).
// Fotos reais dos trabalhos publicados no Instagram, guardadas no
// próprio repositório (src/app/galeria/fotos) e servidas em
// /galeria/<modelo>.jpg — sem links temporários do Instagram.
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
  {
    nome: "Aplicação",
    valor: "R$ 150,00",
    descricao:
      "Primeira colocação do modelo escolhido, com avaliação do seu olhar para definir o efeito ideal: do natural ao volume marcante.",
  },
  {
    nome: "Manutenção",
    valor: "R$ 100,00",
    descricao:
      "Reposição dos fios que caíram naturalmente, para manter o efeito bonito e alinhado por mais tempo.",
  },
  {
    nome: "Remoção",
    valor: "R$ 50,00",
    descricao:
      "Retirada segura da extensão, sem danificar os seus cílios naturais.",
  },
];

const cuidadosAntes = [
  "Venha sem maquiagem nos olhos e sem rímel, para a cola fixar melhor.",
  "Evite usar curvex no dia do procedimento.",
  "Se usa lente de contato, traga o estojo para retirar durante a aplicação.",
  "Avise se tiver alergia a cosméticos ou sensibilidade nos olhos.",
];

const cuidadosDepois = [
  "Nas primeiras 24 horas, evite molhar os cílios e ambientes com muito vapor.",
  "Não esfregue os olhos e evite dormir de bruços sobre os cílios.",
  "Evite produtos oleosos e demaquilantes bifásicos na região dos olhos.",
  "Escove os fios com a escovinha própria, com delicadeza, para manter alinhados.",
  "Faça a manutenção no prazo indicado para manter o efeito sempre bonito.",
];

const perguntas = [
  {
    pergunta: "A extensão danifica os cílios naturais?",
    resposta:
      "Quando aplicada e removida corretamente, a extensão não danifica os cílios naturais. Por isso a remoção é feita no studio, com produto próprio, e nunca puxando os fios em casa.",
  },
  {
    pergunta: "Quanto tempo dura o efeito?",
    resposta:
      "Depende do modelo e dos cuidados em casa. Os fios acompanham o ciclo natural dos seus cílios, por isso a manutenção periódica mantém o efeito completo por mais tempo.",
  },
  {
    pergunta: "Posso usar maquiagem e rímel?",
    resposta:
      "Pode usar maquiagem, evitando produtos oleosos na região dos olhos. O rímel geralmente não é necessário — o efeito da extensão já realça o olhar — e pode comprometer a durabilidade.",
  },
  {
    pergunta: "Como escolho o modelo ideal para mim?",
    resposta:
      "Veja os modelos aqui na vitrine e no Instagram @ilashbr. No atendimento, avaliamos o formato dos seus olhos e o efeito que você quer — natural, gatinho, fox ou volume — antes de aplicar.",
  },
  {
    pergunta: "Como faço para agendar?",
    resposta:
      "É só tocar em “Agendar agora” aqui na página e escolher o melhor dia e horário na agenda online. O valor de cada modelo é confirmado no agendamento.",
  },
];

function TituloSecao({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-4xl md:text-5xl font-headline text-gold-gradient text-center leading-[1.4] py-2 overflow-visible">
      {children}
    </h2>
  );
}

export default function GaleriaPage() {
  return (
    <main className="min-h-screen font-body bg-background/50 text-foreground pb-24 md:pb-10">
      {/* Barra superior fixa */}
      <header className="sticky top-0 z-40 border-b border-primary/20 bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 px-4 py-3 md:px-8">
          <div className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="I Lash Studio Logo"
              width={84}
              height={42}
              className="drop-shadow-[0_0_14px_rgba(255,255,255,0.3)]"
              priority
              unoptimized
            />
            <span className="hidden text-[10px] font-bold uppercase tracking-[0.35em] text-primary/70 sm:block">
              Indaiatuba - SP
            </span>
          </div>
          <nav className="hidden items-center gap-6 text-xs font-bold uppercase tracking-widest text-foreground/70 md:flex">
            <a href="#servicos" className="hover:text-primary">Serviços</a>
            <a href="#modelos" className="hover:text-primary">Modelos</a>
            <a href="#sobre" className="hover:text-primary">Sobre</a>
            <a href="#cuidados" className="hover:text-primary">Cuidados</a>
            <a href="#duvidas" className="hover:text-primary">Dúvidas</a>
            <a href="#contato" className="hover:text-primary">Contato</a>
          </nav>
          <a
            href="/s/ilash"
            className="inline-flex shrink-0 items-center justify-center rounded-full bg-gold-gradient px-5 py-2.5 text-xs font-black uppercase tracking-widest text-primary-foreground shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-transform duration-300 hover:scale-105 active:scale-95"
          >
            📅 Agendar
          </a>
        </div>
      </header>

      <div className="mx-auto w-full max-w-7xl space-y-16 px-4 pt-8 md:px-8 md:pt-12">
        {/* Hero */}
        <section className="grid items-center gap-8 overflow-hidden rounded-[3rem] border border-primary/20 bg-card/60 p-8 shadow-[0_20px_50px_rgba(0,0,0,0.3)] backdrop-blur-3xl md:grid-cols-2 md:p-12">
          <div className="space-y-5 text-center md:text-left">
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary/70 md:text-xs">
              The Art of Eyelash Design · Indaiatuba - SP
            </p>
            <h1 className="overflow-visible py-2 font-headline text-6xl leading-[1.3] tracking-tight text-gold-gradient drop-shadow-xl md:text-7xl">
              I Lash Studio
            </h1>
            <p className="text-base text-foreground/80 md:text-lg">
              Extensão de cílios com efeito sob medida para o seu olhar — do
              natural ao volume marcante. Veja os modelos com fotos reais dos
              nossos trabalhos e agende online.
            </p>
            <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center md:justify-start">
              <a
                href="/s/ilash"
                className="inline-flex items-center justify-center rounded-full bg-gold-gradient px-8 py-4 text-base font-black uppercase tracking-widest text-primary-foreground shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-transform duration-300 hover:scale-105 active:scale-95"
              >
                📅 Agendar agora
              </a>
              <a
                href="#modelos"
                className="inline-flex items-center justify-center rounded-full border border-primary/40 px-8 py-4 text-base font-black uppercase tracking-widest text-primary transition-transform duration-300 hover:scale-105 active:scale-95"
              >
                Ver modelos
              </a>
            </div>
            <p className="text-sm text-foreground/60">
              Acompanhe os trabalhos no Instagram{" "}
              <a
                href="https://www.instagram.com/ilashbr"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-primary hover:underline"
              >
                @ilashbr
              </a>
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {modelos.slice(0, 4).map((m) => (
              <div
                key={m.nome}
                className="relative aspect-square overflow-hidden rounded-[1.75rem] border border-primary/20"
              >
                <Image
                  src={m.foto}
                  alt={`Modelo ${m.nome} — I Lash Studio`}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover"
                  unoptimized
                />
                <span className="absolute bottom-2 left-2 rounded-full bg-black/60 px-3 py-1 text-[11px] font-bold text-white backdrop-blur">
                  {m.nome}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Serviços e valores */}
        <section id="servicos" aria-label="Serviços e valores" className="scroll-mt-24 space-y-6">
          <TituloSecao>Serviços e Valores</TituloSecao>
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-3">
            {servicos.map((servico) => (
              <div
                key={servico.nome}
                className="space-y-3 rounded-[2rem] border border-primary/20 bg-card/60 p-6 text-center shadow-[0_20px_50px_rgba(0,0,0,0.3)] backdrop-blur-3xl"
              >
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-primary/60">
                  {servico.nome}
                </p>
                <p className="text-3xl font-black text-primary">{servico.valor}</p>
                <p className="text-sm text-foreground/70">{servico.descricao}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-xs">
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

        {/* Portfólio */}
        <section id="modelos" aria-label="Modelos de cílios" className="scroll-mt-24 space-y-6">
          <TituloSecao>Galeria de Trabalhos</TituloSecao>
          <p className="mx-auto max-w-2xl text-center text-sm text-foreground/70 md:text-base">
            Fotos reais dos modelos publicados no nosso Instagram. Toque em
            uma foto para ampliar, deslize para ver os outros modelos e
            agende o seu favorito.
          </p>
          <GaleriaModelos modelos={modelos} />
        </section>

        {/* Sobre */}
        <section id="sobre" aria-label="Sobre a I Lash Studio" className="scroll-mt-24">
          <div className="grid items-center gap-8 rounded-[3rem] border border-primary/20 bg-card/60 p-8 shadow-[0_20px_50px_rgba(0,0,0,0.3)] backdrop-blur-3xl md:grid-cols-2 md:p-12">
            <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-primary/20">
              <Image
                src="/galeria/brasileirinho.jpg"
                alt="Trabalho da I Lash Studio — modelo Brasileirinho"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
                unoptimized
              />
            </div>
            <div className="space-y-4 text-center md:text-left">
              <h2 className="overflow-visible py-2 font-headline text-4xl leading-[1.4] text-gold-gradient md:text-5xl">
                Sobre o Studio
              </h2>
              <p className="text-sm text-foreground/80 md:text-base">
                A I Lash Studio, em Indaiatuba - SP, é especializada em
                extensão de cílios e lash lifting, com modelos para todos os
                estilos: Brasileirinho, Fox, volumes 4D e 5D, Fio a Fio e
                Mega Luxo.
              </p>
              <p className="text-sm text-foreground/80 md:text-base">
                Cada atendimento começa com a avaliação do formato dos seus
                olhos e do efeito que você deseja, para o resultado valorizar
                o seu olhar com conforto e durabilidade.
              </p>
              <a
                href="/s/ilash"
                className="inline-flex items-center justify-center rounded-full bg-gold-gradient px-8 py-4 text-sm font-black uppercase tracking-widest text-primary-foreground shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-transform duration-300 hover:scale-105 active:scale-95"
              >
                📅 Agendar meu horário
              </a>
            </div>
          </div>
        </section>

        {/* Cuidados */}
        <section id="cuidados" aria-label="Cuidados antes e depois" className="scroll-mt-24 space-y-6">
          <TituloSecao>Cuidados</TituloSecao>
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 md:grid-cols-2">
            <div className="space-y-3 rounded-[2rem] border border-primary/20 bg-card/60 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.3)] backdrop-blur-3xl">
              <h3 className="text-center text-sm font-black uppercase tracking-[0.3em] text-primary">
                Antes do procedimento
              </h3>
              <ul className="space-y-2 text-sm text-foreground/80">
                {cuidadosAntes.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-primary">✦</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-3 rounded-[2rem] border border-primary/20 bg-card/60 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.3)] backdrop-blur-3xl">
              <h3 className="text-center text-sm font-black uppercase tracking-[0.3em] text-primary">
                Depois do procedimento
              </h3>
              <ul className="space-y-2 text-sm text-foreground/80">
                {cuidadosDepois.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-primary">✦</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Dúvidas frequentes */}
        <section id="duvidas" aria-label="Dúvidas frequentes" className="scroll-mt-24 space-y-6">
          <TituloSecao>Dúvidas Frequentes</TituloSecao>
          <div className="mx-auto max-w-3xl space-y-3">
            {perguntas.map((item) => (
              <details
                key={item.pergunta}
                className="group rounded-[1.5rem] border border-primary/20 bg-card/60 px-6 py-4 shadow-[0_20px_50px_rgba(0,0,0,0.3)] backdrop-blur-3xl"
              >
                <summary className="cursor-pointer list-none text-sm font-bold text-foreground marker:hidden md:text-base">
                  {item.pergunta}
                  <span className="float-right text-primary transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="pt-3 text-sm text-foreground/70">{item.resposta}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Localização e contato */}
        <section id="contato" aria-label="Localização e contato" className="scroll-mt-24 space-y-6">
          <TituloSecao>Onde Estamos</TituloSecao>
          <p className="mx-auto max-w-3xl rounded-full border border-primary/40 bg-card/60 px-6 py-3 text-center text-sm font-bold text-primary shadow-[0_20px_50px_rgba(0,0,0,0.3)] backdrop-blur-3xl md:text-base">
            🎄 Horários de fim de ano: 24 e 31/12 até às 14h · 25/12 e 01/01
            fechado · demais dias, seg a sáb 8h–18h
          </p>
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 md:grid-cols-3">
            <div className="space-y-3 rounded-[2rem] border border-primary/20 bg-card/60 p-6 text-center shadow-[0_20px_50px_rgba(0,0,0,0.3)] backdrop-blur-3xl">
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-primary/60">
                📍 Endereço
              </p>
              <p className="text-sm text-foreground/80">
                R. Oreste Mazoni, 169
                <br />
                Nucleo Hab. Brg. Faria Lima
                <br />
                Indaiatuba - SP, 13345-416
              </p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=I+Lash+R.+Oreste+Mazoni%2C+169+-+Nucleo+Hab.+Brg.+Faria+Lima%2C+Indaiatuba+-+SP%2C+13345-416"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-primary/40 px-6 py-3 text-xs font-black uppercase tracking-widest text-primary transition-transform duration-300 hover:scale-105 active:scale-95"
              >
                Abrir no mapa
              </a>
            </div>
            <div className="space-y-3 rounded-[2rem] border border-primary/20 bg-card/60 p-6 text-center shadow-[0_20px_50px_rgba(0,0,0,0.3)] backdrop-blur-3xl">
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-primary/60">
                📱 Telefone / WhatsApp
              </p>
              <p className="text-lg font-black text-primary">(19) 98912-8693</p>
              <div className="flex flex-col items-center gap-2">
                <a
                  href="https://wa.me/5519989128693"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-gold-gradient px-6 py-3 text-xs font-black uppercase tracking-widest text-primary-foreground shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-transform duration-300 hover:scale-105 active:scale-95"
                >
                  Chamar no WhatsApp
                </a>
                <a
                  href="tel:+5519989128693"
                  className="text-xs font-bold text-primary hover:underline"
                >
                  Ligar agora
                </a>
              </div>
            </div>
            <div className="space-y-3 rounded-[2rem] border border-primary/20 bg-card/60 p-6 text-center shadow-[0_20px_50px_rgba(0,0,0,0.3)] backdrop-blur-3xl">
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-primary/60">
                🕗 Horários
              </p>
              <p className="text-sm text-foreground/80">
                Segunda a sábado
                <br />
                <span className="text-lg font-black text-primary">8h às 18h</span>
                <br />
                Domingo: fechado
              </p>
              <a
                href="/s/ilash"
                className="inline-flex items-center justify-center rounded-full border border-primary/40 px-6 py-3 text-xs font-black uppercase tracking-widest text-primary transition-transform duration-300 hover:scale-105 active:scale-95"
              >
                📅 Agendar online
              </a>
            </div>
          </div>
        </section>

        {/* Instagram / chamada final */}
        <section aria-label="Instagram e agendamento" className="rounded-[3rem] border border-primary/20 bg-card/60 p-8 text-center shadow-[0_20px_50px_rgba(0,0,0,0.3)] backdrop-blur-3xl md:p-12">
          <div className="space-y-5">
            <h2 className="overflow-visible py-2 font-headline text-4xl leading-[1.4] text-gold-gradient md:text-5xl">
              Pronta para realçar o olhar?
            </h2>
            <p className="mx-auto max-w-xl text-sm text-foreground/80 md:text-base">
              Escolha o modelo, agende online em poucos toques e acompanhe os
              trabalhos mais recentes no Instagram{" "}
              <a
                href="https://www.instagram.com/ilashbr"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-primary hover:underline"
              >
                @ilashbr
              </a>
              .
            </p>
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="/s/ilash"
                className="inline-flex items-center justify-center rounded-full bg-gold-gradient px-8 py-4 text-base font-black uppercase tracking-widest text-primary-foreground shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-transform duration-300 hover:scale-105 active:scale-95"
              >
                📅 Agendar agora
              </a>
              <a
                href="https://www.instagram.com/ilashbr"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-primary/40 px-8 py-4 text-base font-black uppercase tracking-widest text-primary transition-transform duration-300 hover:scale-105 active:scale-95"
              >
                Instagram @ilashbr
              </a>
            </div>
          </div>
        </section>

        <footer className="space-y-3 pb-6 text-center">
          <Image
            src="/logo.png"
            alt="I Lash Studio Logo"
            width={110}
            height={55}
            className="mx-auto drop-shadow-[0_0_16px_rgba(255,255,255,0.3)]"
            unoptimized
          />
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary/40">
            I Lash Studio · Indaiatuba - SP
          </p>
          <p className="text-xs text-foreground/50">
            R. Oreste Mazoni, 169 - Nucleo Hab. Brg. Faria Lima, Indaiatuba -
            SP, 13345-416 ·{" "}
            <a href="tel:+5519989128693" className="hover:text-primary">
              (19) 98912-8693
            </a>{" "}
            · Seg a sáb, 8h às 18h
          </p>
          <p className="text-xs font-bold text-primary/80">
            🎄 Horários de fim de ano: 24 e 31/12 até às 14h · 25/12 e 01/01
            fechado · demais dias, seg a sáb 8h–18h
          </p>
        </footer>
      </div>

      {/* Botão de agendamento sempre visível no celular */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-primary/20 bg-background/90 px-4 py-3 backdrop-blur-xl md:hidden">
        <a
          href="/s/ilash"
          className="flex items-center justify-center rounded-full bg-gold-gradient px-8 py-4 text-base font-black uppercase tracking-widest text-primary-foreground shadow-[0_10px_30px_rgba(0,0,0,0.35)] active:scale-95"
        >
          📅 Agendar agora
        </a>
      </div>
    </main>
  );
}
