export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/admin") {
      url.pathname = "/admin/";
      return Response.redirect(url.toString(), 301);
    }

    if (url.pathname.startsWith("/admin/")) {
      const target = new URL("http://jj-origin.netznetz.dev:3000");
      target.pathname = url.pathname.slice("/admin".length);
      target.search = url.search;
      return fetch(new Request(target, request));
    }

    return env.ASSETS.fetch(request);
  }
};
