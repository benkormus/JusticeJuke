export default {
  async fetch(request, env) {
    const headers = { 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'no-store' };

    // Der Bot schreibt den laufenden Song
    if (request.method === 'POST') {
      if (!env.KEY || request.headers.get('Authorization') !== `Bearer ${env.KEY}`) {
        return new Response('Unauthorized', { status: 401 });
      }
      await env.RADIO.put('now', await request.text());
      return new Response('ok');
    }

    // Die Website liest ihn
    const now = (await env.RADIO.get('now')) ?? '{}';
    return new Response(now, { headers: { ...headers, 'Content-Type': 'application/json' } });
  },
};
