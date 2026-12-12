import perguntas from "./covers/capa-reel-perguntas.jpg.js";

const posts = [
  {
    "number": 1,
    "position": 1,
    "title": "Como escolher uma loja de móveis planejados?",
    "type": "reel",
    "cover": "capa-reel-perguntas.jpg",
    "media": [
      {
        "drive": "https://drive.google.com/file/d/1TwCORSBbaglEgrTrLbna4j-8fN3gxhIS/view?usp=sharing"
      }
    ],
    "caption": "Vai fazer móveis planejados? Antes de escolher a empresa, veja os projetos entregues e leia as avaliações de quem já comprou.\n\nDá uma olhada nos projetos da MVB aqui no perfil!\n\n📍 Atendemos toda a Baixada Santista\n\nFale com a nossa equipe pelo link da bio.\n\n#MVBPlanejados #MoveisPlanejados #BaixadaSantista"
  }
];
const covers = { "capa-reel-perguntas.jpg": perguntas };
const coverSizes = Object.fromEntries(
  Object.entries(covers).map(([name, encoded]) => [name, atob(encoded).length]),
);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname !== "conteudo.interno") return new Response(null, { status: 404 });
    if (url.pathname === "/rodada-atual.json") {
      const previous = await env.ASSETS.fetch(new Request("https://conteudo.interno/rodada-atual.json"));
      if (!previous.ok) return previous;
      const original = await previous.json();
      return Response.json({
        id: "proxima-rodada",
        label: "Próxima rodada",
        status: "review",
        whatsapp: original.whatsapp,
        ...(original.logo ? { logo: original.logo } : {}),
        posts,
        sizes: { ...(original.sizes || {}), ...coverSizes },
      });
    }
    const name = url.pathname.startsWith("/midia/") ? url.pathname.slice(7) : "";
    if (Object.hasOwn(covers, name)) {
      const body = request.method === "HEAD" ? null : Uint8Array.from(atob(covers[name]), value => value.charCodeAt(0));
      return new Response(body, { headers: { "Content-Type": "image/jpeg", "Content-Length": String(coverSizes[name]) } });
    }
    // Only the logo from the previous bundle is reused.
    const previous = await env.ASSETS.fetch(new Request("https://conteudo.interno/rodada-atual.json"));
    const original = previous.ok ? await previous.json() : {};
    if (!original.logo || url.pathname !== "/midia/" + original.logo) return new Response(null, { status: 404 });
    return env.ASSETS.fetch(request);
  },
};
