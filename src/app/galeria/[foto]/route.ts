// Serve as fotos da galeria guardadas no próprio repositório
// (src/app/galeria/fotos/*.ts, em base64), sem depender dos links
// temporários do Instagram, que vencem em poucos dias.
// URL pública: /galeria/<modelo>.jpg
const fotos: Record<string, () => Promise<{ default: string }>> = {
  "cilios-5d": () => import("../fotos/cilios-5d"),
  "brasileirinho-gatinho": () => import("../fotos/brasileirinho-gatinho"),
  fox: () => import("../fotos/fox"),
  "brasileirinho-full": () => import("../fotos/brasileirinho-full"),
  "brasileirinho-power": () => import("../fotos/brasileirinho-power"),
  "mega-luxo": () => import("../fotos/mega-luxo"),
  "fio-a-fio": () => import("../fotos/fio-a-fio"),
  "cilios-4d": () => import("../fotos/cilios-4d"),
  brasileirinho: () => import("../fotos/brasileirinho"),
  "lash-lifting": () => import("../fotos/lash-lifting"),
};

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ foto: string }> },
) {
  const { foto } = await params;
  const nome = foto.replace(/\.jpg$/i, "");
  const carregar = fotos[nome];
  if (!carregar) {
    return new Response("Foto não encontrada", { status: 404 });
  }
  const { default: base64 } = await carregar();
  const bytes = Buffer.from(base64, "base64");
  return new Response(bytes, {
    headers: {
      "Content-Type": "image/jpeg",
      "Content-Length": String(bytes.length),
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
