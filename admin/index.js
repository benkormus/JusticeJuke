export async function onRequest({ request }) {
  const url = new URL(request.url);

  // /admin -> /admin/, damit relative Pfade funktionieren
  if (url.pathname === "/admin") {
    url.pathname = "/admin/";
    return Response.redirect(url.toString(), 301);
  }

  // /admin/xyz -> /xyz auf deinem Server
  const path = url.pathname.replace(/^\/admin/, "");
  const target = new URL("http://jj-origin.netznetz.dev:3000");
  target.pathname = path;
  target.search = url.search;

  return fetch(new Request(target, request));
}
