const posts = [
  {
    "number": 1,
    "title": "Cozinha com ripado",
    "date": "2026-12-02",
    "drive": "1cgShaekjhQDYVtx-70mu0j8ZBscQXlvH",
    "caption": "Uma cozinha que combina com seu estilo e facilita sua rotina. ✨\nO acabamento ripado traz personalidade ao ambiente, enquanto os eletrodomésticos integrados e os armários até o teto proporcionam mais organização e aproveitamento do espaço.\nHá mais de 30 anos, a MVB desenvolve móveis planejados para diferentes espaços, estilos e necessidades.\nVamos planejar sua cozinha?\n📍 Atendemos toda a Baixada Santista.\n#MVBPlanejados #MoveisPlanejados #CozinhaPlanejada #PainelRipado",
    "type": "reel",
    "position": 1,
    "cover": "capa-pendente.png",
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
    "cover": "capa-pendente.png",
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
    "cover": "capa-pendente.png",
    "media": [
      {
        "drive": "https://drive.google.com/file/d/1EJHcOE9io1eudF60yniYt1L7IwgLNwoU/view?usp=sharing"
      }
    ]
  }
];
const pendingCover = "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mhACEE0IAYgmhABEE0IAogkhANGEEIBoQghANCEEIJoQAhBNCAGIJoQARBNCAKIJIQDRhBCAaEIIQDQhBCCaEAIQTQgBiCaEAEQTQgCiCSEA0YQQgGhCCEA0IQQgmhACEE0IAYgmhABEE0IAogkhANGEEIBoQghANCEEIJoQAhBNCAGIJoQARBNCAKIJIQDRhBCAaEIIQDQhBCCaEAIQTQgBiCaEAEQTQgCiCSEA0YQQgGhCCEA0IQQgmhACEE0IAYgmhABEE0IAogkhANGEEIBoQghANCEEIJoQAhBNCAGIJoQARBNCAKIJIQDRhBCAaEIIQDQhBCCaEAIQTQgBiCaEAEQTQgCiCSEA0YQQgGhCCEA0IQQgmhACEE0IAYgmhABEE0IAogkhANGEEIBoQghANCEEIJoQAhBNCAGIJoQARBNCAKIJIQDRhBCAaEIIQDQhBCCaEAIQTQgBiCaEAEQTQgCiCSEA0YQQgGhCCEA0IQQgmhACEE0IAYgmhABEE0IAogkhANGEEIBoQghANCEEIJoQAhBNCAGIJoQARBNCAKIJIQDRhBCAaEIIQDQhBCCaEAIQTQgBiCaEAEQTQgCiCSEA0YQQgGhCCEA0IQQgmhACEE0IAYgmhABEE0IAogkhANGEEIBoQghANCEEIJoQAhBNCAGIJoQARBNCAKIJIQDRhBCAaEIIQDQhBCCaEAIQTQgBiCaEAEQTQgCiCSEA0YQQgGhCCEA0IQQgmhACEE0IAYgmhABEE0IAogkhANGEEIBoQghANCEEIJoQAhBNCAGIJoQARBNCAKIJIQDRhBCAaEIIQDQhBCCaEAIQTQgBiCaEAEQTQgCiCSEA0YQQgGhCCEA0IQQgmhACEE0IAYgmhABEE0IAogkhANGEEIBoQghANCEEIJoQAhBNCAGIJoQARBNCAKIJIQDRhBCAaEIIQDQhBCCaEAIQTQgBiCaEAEQTQgCiCSEA0YQQgGhCCEA0IQQgmhACEE0IAYgmhABEE0IAogkhANGEEIBoQghANCEEIJoQAhBNCAGIJoQARBNCAKIJIQDRhBCAaEIIQDQhBCCaEAIQTQgBiCaEAEQTQgCiCSEA0YQQgGhCCEA0IQQgmhACEE0IAYgmhABEE0IAogkhANGEEIBoQghANCEEIJoQAhBNCAGIJoQARBNCAKIJIQDRhBCAaEIIQDQhBCCaEAIQTQgBiCaEAEQTQgCiCSEA0YQQgGhCCEA0IQQgmhACEE0IAYgmhABEE0IAogkhANGEEIBoQghANCEEIJoQAhBNCAGIJoQARBNCAKIJIQDRhBCAaEIIQDQhBCCaEAIQTQgBiCaEAEQTQgCiCSEA0YQQgGhCCEA0IQQgmhACEE0IAYgmhABEE0IAogkhANGEEIBoQghANCEEIJoQAhDt3wESvtPGOKi+FQAAAABJRU5ErkJggg==";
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
        label: "2 a 7 de dezembro de 2026",
        status: "review",
        whatsapp: original.whatsapp,
        ...(original.logo ? { logo: original.logo } : {}),
        posts,
        sizes: { ...(original.sizes || {}), "capa-pendente.png": atob(pendingCover).length },
      });
    }
    if (url.pathname === "/midia/capa-pendente.png") {
      const bytes = Uint8Array.from(atob(pendingCover), value => value.charCodeAt(0));
      return new Response(request.method === "HEAD" ? null : bytes, { headers: { "Content-Type": "image/png", "Content-Length": String(bytes.length) } });
    }
    // Only the logo from the previous bundle is reused.
    const previous = await env.ASSETS.fetch(new Request("https://conteudo.interno/rodada-atual.json"));
    const original = previous.ok ? await previous.json() : {};
    if (!original.logo || url.pathname !== "/midia/" + original.logo) return new Response(null, { status: 404 });
    return env.ASSETS.fetch(request);
  },
};
