import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Galeria de Trabalhos | I Lash Studio",
  description:
    "Modelos de extensão de cílios da I Lash Studio em Indaiatuba: Cílios 5D, Brasileirinho, Fox, Mega Luxo, Fio a Fio, Lash Lifting e valores dos serviços.",
};

// Fotos reais dos trabalhos publicados no Instagram @ilashbr.
// Valores: os publicados na página de agendamento do próprio site
// (Aplicação R$ 150,00 · Manutenção R$ 100,00 · Remoção R$ 50,00).
// Modelos sem valor próprio confirmado aparecem como "consultar".
const modelos = [
  {
    nome: "Cílios 5D",
    foto: "https://scontent.cdninstagram.com/v/t51.82787-15/933341548_18131570024312929_8288987389648658834_n.webp?stp=dst-jpg_e35_tt6&_nc_cat=105&ig_cache_key=NDA0MjA1NzE5NjQ4ODY5ODIyNg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=a54f6b&efg=eyJlZmdfdGFnIjoiYmVzdF9pbWFnZV91cmxnZW4uRkVFRC5DMyJ9&_nc_ohc=79arx2cI4-UQ7kNvwEiDLCR&_nc_oc=Adpt3w6Vwid3MM5yElfO1GJdb5rqoeS5HzC_m79No-8ubfChra7n2PQiHAEIv41zggUW4XtCQDKXSfSyt5qX_hQG&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=XW3YyKuDlNub5lQFo7P9YQ&_nc_ct=FQQlAhUKLDwVChUCAAAA&oh=00_AQW58O_zpAXg3GEDvcHZsdsv6rRIFAg34mLPWQsp3Sgzaw&oe=6B2AE4D5",
    descricao: "Volume marcante com acabamento glamouroso.",
    valor: "Consultar",
    instagram: "https://www.instagram.com/p/DgYRZq-hSly/",
  },
  {
    nome: "Brasileirinho Gatinho",
    foto: "https://scontent.cdninstagram.com/v/t51.82787-15/602896533_18091412105312929_1573031140105454214_n.webp?stp=dst-jpg_e35_tt6&_nc_cat=100&ig_cache_key=Mzc5MDU2NzU5MDM5NDczMzUwOA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=a54f6b&efg=eyJlZmdfdGFnIjoiYmVzdF9pbWFnZV91cmxnZW4uRkVFRC5DMyJ9&_nc_ohc=lUllgD6dcr4Q7kNvwEzjWBA&_nc_oc=AdoyVQ5aQnBeyJnyxRY3bMYyCCDyL1KFVGxBH6mLt1qsgHwBznQv5txnrsEjxh_il7eIwZlZ4K4oEKT3JwnIQqGS&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=QmX5kn5ucYtzP8rUdxNOIQ&_nc_ct=FQQlAhUKLDwVChUCAAAA&oh=00_AQUOJFQFNgLSRd1CK9d4pTYdUJkT7-yeu1E4XLQu-qtYZQ&oe=6B2B1726",
    descricao: "Efeito gatinho que alonga e levanta o olhar.",
    valor: "Consultar",
    instagram: "https://www.instagram.com/p/DSazSPiliPE/",
  },
  {
    nome: "Modelo Fox",
    foto: "https://scontent.cdninstagram.com/v/t51.75761-15/488107907_18063964676312929_1332833355318120055_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=110&ig_cache_key=MzYwMTMyMzgzMDk4ODc4MTU2NQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=a54f6b&efg=eyJlZmdfdGFnIjoiYmVzdF9pbWFnZV91cmxnZW4uQ0xJUFMuQzMifQ%3D%3D&_nc_ohc=aglcWzOTiOYQ7kNvwEbDahA&_nc_oc=Adox-gCrLbDEQheGWY5dnZgeEYY_D2CnCwBGM5DtFBP2wij5R5MJ3EAJNPKqyA1N7cx7mIOutwcfhS8EQq--gSna&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=qAEIwymNLemtR57ze7DwLQ&_nc_ct=FQQlBhUKLDwVChUEAAAA&oh=00_AQXHzC0Rw1WTWFMuGKluTxplz4Pqf8Kfwrc242VjVjxjLQ&oe=6B2B11FE",
    descricao: "Efeito fox eyes, olhar alongado e elegante.",
    valor: "Consultar",
    instagram: "https://www.instagram.com/reel/DH6ePGTPDf9/",
  },
  {
    nome: "Brasileirinho Full",
    foto: "https://scontent.cdninstagram.com/v/t51.82787-15/625691979_18254102197295113_4658313197008375348_n.webp?stp=dst-jpg_e35_tt6&_nc_cat=106&ig_cache_key=Mjg3NzMwMDE4MTk0ODk0NzY0Ng%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=a54f6b&efg=eyJlZmdfdGFnIjoiYmVzdF9pbWFnZV91cmxnZW4uRkVFRC5DMyJ9&_nc_ohc=45-peSfRYm8Q7kNvwEESxXm&_nc_oc=Adr__Lyd9hvLLHf6pBwbPQLYSUqEAnsDqyblopxKMKY30fYOU9CDbocqUVQ1NkyGQwBxL0znvflv-oXlHhkjUNQm&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=ZnJLkSYa9wSfVqUt7D5rEQ&_nc_ct=FQQlAhUKLDwVChUCAAAA&oh=00_AQUH0qUOBqjXZ6YoKqGFTKT1zkXVDQ1DCahpoNdkIBw6UQ&oe=6B2B0C32",
    descricao: "Preenchimento completo com efeito de boneca.",
    valor: "Consultar",
    instagram: "https://www.instagram.com/p/CfuOUVZO9y-/",
  },
  {
    nome: "Brasileirinho Power",
    foto: "https://scontent.cdninstagram.com/v/t51.82787-15/621797395_18076991762523603_7514932339698228518_n.webp?stp=dst-jpg_e35_tt6&_nc_cat=106&ig_cache_key=Mjg1NjYzMTU0MDIyNDA3MjEzNA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=a54f6b&efg=eyJlZmdfdGFnIjoiYmVzdF9pbWFnZV91cmxnZW4uRkVFRC5DMyJ9&_nc_ohc=_pBOJcMwinQQ7kNvwG0TgdB&_nc_oc=AdrQFXSQSnhBXpL5e6zqmTa1gOHJJuEzCSvwieGFsmezMHjLZblkk0arWoj4saBwNpn8QfOWUMDDgMXLsPxov-qO&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=8VNZuR-mrnY7X0tn1yqi0g&_nc_ct=FQQlAhUKLDwVChUCAAAA&oh=00_AQW8LuMEaoUZ8vr27dIWzgVmR3RC0wlvlVZXvOfXQjUm8A&oe=6B2AE6EE",
    descricao: "Olhar mais marcado e abertura dos olhos realçada.",
    valor: "Consultar",
    instagram: "https://www.instagram.com/p/Ceky0AxO5nG/",
  },
  {
    nome: "Mega Luxo",
    foto: "https://scontent.cdninstagram.com/v/t51.82787-15/624342241_18112140910630722_1573738534909519168_n.webp?stp=dst-jpg_e35_tt6&_nc_cat=107&ig_cache_key=MjkyODk0NjA2MjEyNDgzMTMwMQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=a54f6b&efg=eyJlZmdfdGFnIjoiYmVzdF9pbWFnZV91cmxnZW4uRkVFRC5DMyJ9&_nc_ohc=hl4r5xi2NhUQ7kNvwF_ZEuP&_nc_oc=AdrtQDvIPe-Zz883hxrLsayn60WJdoewK5nEYEfoVQeC6mu4Vc0Fw25nJqpS0V3vdR8xOufTz_4ICO9PhZ6mg_Ja&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=mtnBafNdr6J14u6pY2PzJA&_nc_ct=FQQlAhUKLDwVChUCAAAA&oh=00_AQVJt9D4Pw81Mmcd6voVc4ZRV9tcoXJdq8aNowxeffavOA&oe=6B2AF778",
    descricao: "Volume luxo para quem ama um olhar poderoso.",
    valor: "Consultar",
    instagram: "https://www.instagram.com/p/CiltOzfOtJF/",
  },
  {
    nome: "Fio a Fio",
    foto: "https://scontent.cdninstagram.com/v/t51.82787-15/618004272_17992639334865092_454805469495901359_n.webp?stp=dst-jpg_e35_tt6&_nc_cat=107&ig_cache_key=Mjk5Njk0NjY4NTEwMTA5NTc5NA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=a54f6b&efg=eyJlZmdfdGFnIjoiYmVzdF9pbWFnZV91cmxnZW4uRkVFRC5DMyJ9&_nc_ohc=0XqX01JFuX0Q7kNvwH_rMps&_nc_oc=Adrqbh9VKIOwy1cVg7ooSp-c7g_73naAqkW4PZRSIhZ3AXEoLN9hoqmeqN8zqhct8UtVXlaH6ElU-Ajv3UcEu5z2&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=i6Hy6oDQOLlQrZ_joOEBQg&_nc_ct=FQQlAhUKLDwVChUCAAAA&oh=00_AQVpPhSNTPymTmgAp1L4P4FkmmCWK8IVBozUFa6-nBsE8w&oe=6B2B0EC0",
    descricao: "Clássico fio a fio, com durabilidade de até 30 dias.",
    valor: "Consultar",
    instagram: "https://www.instagram.com/p/CmXSyGwPDty/",
  },
  {
    nome: "Cílios 4D",
    foto: "https://scontent.cdninstagram.com/v/t51.71878-15/499474659_1715588576018633_684003430460582399_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=108&ig_cache_key=Mjg3MTc3ODI3MTYxMTMzNDM5OQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=a54f6b&efg=eyJlZmdfdGFnIjoiYmVzdF9pbWFnZV91cmxnZW4uQ0xJUFMuQzMifQ%3D%3D&_nc_ohc=CSVljT-cg6YQ7kNvwHf2qTx&_nc_oc=Ado92O68W4xkz_yR7SqTXcju3qGB7XmhXfS2jeEAy9nfeFhGmz1HfxTUtiWrddhFI0vATdue4bWTluxQMmcBfNy2&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=NSBy92g4OgS5TssNTOlTvg&_nc_ct=FQQlBhUKLDwVChUEAAAA&oh=00_AQXQbWTYONzx3TLWBLwHmZDDDrVYV88gUCvBpxJLuE9jRA&oe=6B2B1155",
    descricao: "Volume 4D com leveza e definição.",
    valor: "Consultar",
    instagram: "https://www.instagram.com/reel/Cfamx9pFC7_/",
  },
  {
    nome: "Brasileirinho",
    foto: "https://scontent.cdninstagram.com/v/t51.82787-15/621188001_18094539923508931_8105514373924141644_n.webp?stp=dst-jpg_e35_tt6&_nc_cat=103&ig_cache_key=Mjg0NzY1NjAwODY5NDUzMjQ3Mw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=a54f6b&efg=eyJlZmdfdGFnIjoiYmVzdF9pbWFnZV91cmxnZW4uRkVFRC5DMyJ9&_nc_ohc=_OOOg08-xXAQ7kNvwFNzC7J&_nc_oc=AdqcbJWt5NW3vFZBHeqRs3uT8X-qXrMS_WwopASS-_uWmECJ3g-0UitJWto_MCXo0zj3rusWXWvoyFW2g7gmipm2&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=EGBE8F3mlW4HnoVUe2XLMA&_nc_ct=FQQlAhUKLDwVChUCAAAA&oh=00_AQUOOSruWLMtC48Ez67dJVtGsbLE_gnCUiU3m0BqHu4kug&oe=6B2AEC91",
    descricao: "O queridinho brasileirinho, natural e marcante.",
    valor: "Consultar",
    instagram: "https://www.instagram.com/p/CeE6A1ovol5/",
  },
  {
    nome: "Lash Lifting",
    foto: "https://scontent.cdninstagram.com/v/t51.82787-15/621204491_18107233138682466_1512941773578715862_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=111&ig_cache_key=MjU4MDg4NTg2OTM1MzA3NzIzNw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=a54f6b&efg=eyJlZmdfdGFnIjoiYmVzdF9pbWFnZV91cmxnZW4uRkVFRC5DMyJ9&_nc_ohc=pB0im43AvuQQ7kNvwHxDqyt&_nc_oc=Adp1Wl1dkBw89Zbg7lJSIND-BrnLxoigEl6A1vtfAln2E-ZJea5Cnmtnmvdd9B5NpUGt-DCpTmF9uFcxnZs57rgo&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=qdcQP4DGXVyZJyZXIwyLlw&_nc_ct=FQQlAhUKLDwVChUCAAAA&oh=00_AQV4qHcY7QWhsmAfnes-U2sff5syavFRlPa-z12h666bZQ&oe=6B2B16A0",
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
          <h1 className="text-5xl md:text-7xl font-headline text-gold-gradient tracking-tight drop-shadow-xl">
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
        </header>

        <section aria-label="Valores dos serviços">
          <h2 className="text-3xl md:text-4xl font-headline text-gold-gradient text-center mb-6">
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
          <p className="mt-4 text-center text-xs text-foreground/50">
            Valor de cada modelo sob consulta — confirme no agendamento.
          </p>
        </section>

        <section aria-label="Modelos de cílios">
          <h2 className="text-3xl md:text-4xl font-headline text-gold-gradient text-center mb-6">
            Modelos
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {modelos.map((modelo) => (
              <article
                key={modelo.nome}
                className="overflow-hidden bg-card/60 backdrop-blur-3xl border border-primary/20 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.3)] transition-transform duration-300 hover:scale-[1.02]"
              >
                <div className="relative aspect-square">
                  <Image
                    src={modelo.foto}
                    alt={`Modelo ${modelo.nome} — I Lash Studio`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <div className="p-6 space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xl font-bold">{modelo.nome}</h3>
                    <span className="shrink-0 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-black uppercase tracking-widest text-primary">
                      {modelo.valor}
                    </span>
                  </div>
                  <p className="text-sm text-foreground/70">
                    {modelo.descricao}
                  </p>
                  <a
                    href={modelo.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-xs font-bold text-primary hover:underline"
                  >
                    Ver no Instagram →
                  </a>
                </div>
              </article>
            ))}
          </div>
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
