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
        status: "preview",
        whatsapp: original.whatsapp,
        ...(original.logo ? { logo: original.logo } : {}),
        posts: [],
        sizes: original.sizes || {},
      });
    }
    // Only the logo from the previous bundle is reused.
    const previous = await env.ASSETS.fetch(new Request("https://conteudo.interno/rodada-atual.json"));
    const original = previous.ok ? await previous.json() : {};
    if (!original.logo || url.pathname !== "/midia/" + original.logo) return new Response(null, { status: 404 });
    return env.ASSETS.fetch(request);
  },
};
