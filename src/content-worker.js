import ripado from "./covers/capa-ripado.jpg.js";
import espacoPequeno from "./covers/capa-espaco-pequeno.jpg.js";
import comercio from "./covers/capa-comercio.jpg.js";

const posts = [
  {
    "number": 1,
    "title": "Cozinha com ripado",
    "date": "2026-12-09",
    "drive": "1cgShaekjhQDYVtx-70mu0j8ZBscQXlvH",
    "caption": "Uma cozinha que combina com seu estilo e facilita sua rotina. ✨\nO acabamento ripado traz personalidade ao ambiente, enquanto os eletrodomésticos integrados e os armários até o teto proporcionam mais organização e aproveitamento do espaço.\nHá mais de 30 anos, a MVB desenvolve móveis planejados para diferentes espaços, estilos e necessidades.\nVamos planejar sua cozinha?\n📍 Atendemos toda a Baixada Santista.\n#MVBPlanejados #MoveisPlanejados #CozinhaPlanejada #PainelRipado",
    "type": "reel",
    "position": 1,
    "cover": "capa-ripado.jpg",
    "media": [
      {
        "drive": "https://drive.google.com/file/d/1cgShaekjhQDYVtx-70mu0j8ZBscQXlvH/view?usp=sharing"
      }
    ]
  },
  {
    "number": 2,
    "title": "Aproveitamento do espaço",
    "date": "2026-12-04",
    "drive": "1bS340xfzgTqh7onfBXve2KanU1RphomS",
    "caption": "Você não precisa de mais espaço. Talvez precise aproveitar melhor o espaço que já tem.\nCom móveis planejados, até os menores ambientes podem ganhar novas funcionalidades sem comprometer a circulação ou a estética.\nÉ por isso que, na MVB, cada projeto começa pelo entendimento das dimensões do ambiente e das necessidades de quem vai utilizá-lo.\nTem algum cantinho da sua casa que poderia ser mais bem aproveitado?\nFale com nossa equipe e descubra as possibilidades para o seu espaço.\n📍 Atendemos toda a Baixada Santista.\n#MVBPlanejados #MoveisPlanejados  #VarandaPlanejada #BaixadaSantista",
    "type": "reel",
    "position": 2,
    "cover": "capa-espaco-pequeno.jpg",
    "media": [
      {
        "drive": "https://drive.google.com/file/d/1bS340xfzgTqh7onfBXve2KanU1RphomS/view?usp=sharing"
      }
    ]
  },
  {
    "number": 3,
    "title": "Projeto comercial",
    "date": "2026-12-07",
    "drive": "1EJHcOE9io1eudF60yniYt1L7IwgLNwoU",
    "caption": "O seu espaço comercial também comunica a qualidade do seu trabalho.\nMuito além da estética, os móveis planejados contribuem para a organização da rotina, a apresentação dos produtos e a experiência dos seus clientes.\nQuer um ambiente que valorize ainda mais o seu negócio? Fale com a MVB e desenvolva um projeto personalizado.\n📍 Atendemos toda a Baixada Santista.\n#MVBPlanejados #MoveisPlanejados #EspacosComerciais #DesignDeInteriores",
    "type": "reel",
    "position": 3,
    "cover": "capa-comercio.jpg",
    "media": [
      {
        "drive": "https://drive.google.com/file/d/1EJHcOE9io1eudF60yniYt1L7IwgLNwoU/view?usp=sharing"
      }
    ]
  }
];
const covers = {
  "capa-ripado.jpg": ripado,
  "capa-espaco-pequeno.jpg": espacoPequeno,
  "capa-comercio.jpg": comercio,
};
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
        id: "2026-12-02-a-07",
        label: "4 a 9 de dezembro de 2026",
        status: "review",
        whatsapp: original.whatsapp,
        ...(original.logo ? { logo: original.logo } : {}),
        posts,
        sizes: { ...(original.sizes || {}), ...coverSizes },
      });
    }
    const coverName = url.pathname.startsWith("/midia/") ? url.pathname.slice(7) : "";
    if (Object.hasOwn(covers, coverName)) {
      const bytes = request.method === "HEAD" ? null : Uint8Array.from(atob(covers[coverName]), value => value.charCodeAt(0));
      return new Response(bytes, { headers: { "Content-Type": "image/jpeg", "Content-Length": String(coverSizes[coverName]) } });
    }
    // Only the logo from the previous bundle is reused.
    const previous = await env.ASSETS.fetch(new Request("https://conteudo.interno/rodada-atual.json"));
    const original = previous.ok ? await previous.json() : {};
    if (!original.logo || url.pathname !== "/midia/" + original.logo) return new Response(null, { status: 404 });
    return env.ASSETS.fetch(request);
  },
};
