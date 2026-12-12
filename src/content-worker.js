import depoimentos from "./covers/capa-reel-depoimentos-original-cards-brancos.jpg.js";
import rack from "./covers/capa-reel-rack.jpg.js";
import projeto from "./covers/capa-reel-projeto.jpg.js";
import armario from "./covers/capa-reel-armario.jpg.js";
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
  },
  {
    "number": 2,
    "position": 2,
    "title": "Cozinha planejada para o dia a dia",
    "type": "reel",
    "cover": "capa-reel-armario.jpg",
    "media": [
      {
        "drive": "https://drive.google.com/file/d/17H3eESz5Jy0iL3Z80leRd5xpxVGjGzbj/view?usp=sharing"
      }
    ],
    "caption": "Já imaginou preparar o jantar com espaço na bancada e tudo o que você mais usa à mão?\n\nNa MVB, a gente começa o projeto entendendo como você usa o ambiente no dia a dia.\n\n📍 Atendemos toda a Baixada Santista\n\nConte pra nossa equipe o que você quer planejar e peça seu orçamento pelo link da bio.\n\n#MVBPlanejados #CozinhaPlanejada #BaixadaSantista"
  },
  {
    "number": 3,
    "position": 3,
    "title": "Tecnologia e projeto sob medida",
    "type": "reel",
    "cover": "capa-reel-projeto.jpg",
    "media": [
      {
        "drive": "https://drive.google.com/file/d/11jYPBWG1Re5Bsr2MXzlps3XYv_Mw35eL/view?usp=sharing"
      }
    ],
    "caption": "Móveis planejados com tecnologia de ponta para precisão nos acabamentos e qualidade premium. Equipe de projetistas experientes, que entendem o que você precisa e encontram as melhores soluções.\n\nTudo isso você encontra na MVB.\n\n📍 Atendemos toda a Baixada Santista\n\nManda uma foto do seu ambiente pelo link da bio e converse com nossa equipe sobre o orçamento.\n\n#MVBPlanejados #MoveisSobMedida #BaixadaSantista"
  },
  {
    "number": 4,
    "position": 4,
    "title": "Pós-venda e garantia MVB",
    "type": "reel",
    "cover": "capa-reel-rack.jpg",
    "media": [
      {
        "drive": "https://drive.google.com/file/d/1ZndwIrv_cGKPGSRpObchcqfDZTCIyw4b/view?usp=sharing"
      }
    ],
    "caption": "Precisou de ajuda depois da instalação? Pode chamar a gente. 🤝 Na MVB, você conta com acompanhamento pós-venda e 5 anos de garantia nos móveis planejados.\n\n📍 Atendemos toda a Baixada Santista\n\nFale com nossa equipe e peça seu orçamento pelo link da bio.\n\n#MVBPlanejados #MoveisPlanejados #BaixadaSantista"
  },
  {
    "number": 5,
    "position": 5,
    "title": "Depoimentos de clientes da MVB",
    "type": "reel",
    "cover": "capa-reel-depoimentos-original-cards-brancos.jpg",
    "media": [
      {
        "drive": "https://drive.google.com/file/d/1JeB1B-LVaYDssamBN0aNU98V1z9eMCye/view?usp=sharing"
      }
    ],
    "caption": "Quer saber como é fazer um projeto com a MVB? 💬\nProcure MVB Ambientes Planejados no Google e veja o que nossos clientes contam sobre o atendimento e a montagem.\n\n📍 Atendemos toda a Baixada Santista\n\nQuando quiser conversar sobre o seu projeto, é só chamar nossa equipe pelo link da bio e pedir um orçamento.\n\n#MVBPlanejados #MoveisPlanejados #BaixadaSantista"
  }
];
const covers = { "capa-reel-perguntas.jpg": perguntas, "capa-reel-armario.jpg": armario, "capa-reel-projeto.jpg": projeto, "capa-reel-rack.jpg": rack, "capa-reel-depoimentos-original-cards-brancos.jpg": depoimentos };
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
