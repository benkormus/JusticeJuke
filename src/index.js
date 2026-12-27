const ORIGIN = "http://jj-origin.netznetz.dev:3000";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/admin") {
      url.pathname = "/admin/";
      return Response.redirect(url.toString(), 301);
    }

    const isAdmin = url.pathname.startsWith("/admin/");
    const isApi = url.pathname.startsWith("/api/");

    if (isAdmin || isApi) {
      const target = new URL(ORIGIN);
      // bei /admin/ den Anfang abschneiden, /api/ bleibt wie es ist
      target.pathname = isAdmin
        ? url.pathname.slice("/admin".length)
        : url.pathname;
      target.search = url.search;
      return fetch(new Request(target, request));
    }

    return env.ASSETS.fetch(request);
  }
};