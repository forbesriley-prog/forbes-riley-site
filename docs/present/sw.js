// Keeps Forbes's present working with no wifi. Only touches its own folder.
const BASE = new URL("./", self.location).pathname, PAGE = BASE, C = "gift-files", KEEP = ["","f/montserrat-bold.woff2","f/home-a5cf041d95.bin"], ALL = ["f/home-a5cf041d95.bin","f/p00-31f77bc5e5.bin","f/p01-45092c873c.bin","f/p02-ce7f8fb3a9.bin","f/p03-387f9b847f.bin","f/p04-dc4a081c41.bin","f/p05-63e51eaa6c.bin","f/p06-a81e60f619.bin","f/p07-1e1155a2f0.bin","f/p08-f2702c2680.bin","f/p09-656b1b3d03.bin","f/p10-4a38305b40.bin","f/p11-4015a7b28a.bin","f/p12-6fed60d024.bin","f/p13-c84cbbe0e2.bin","f/p14-5e0063da71.bin","f/p15-e30ce9e759.bin","f/p16-5e33344f8c.bin","f/p17-f2f3ee27db.bin","f/p18-dd483690ca.bin","f/p19-f10331bb10.bin","f/p20-241f18306d.bin","f/w00-e98b3eb922.bin","f/w01-bbc767cd22.bin","f/w02-51b3181bc3.bin","f/w03-2fb5a960dd.bin","f/a00-dee31ea854.bin","f/a01-606aa328a2.bin","f/a02-f48ac164ef.bin","f/a03-f643a20fbd.bin","f/a04-f0c16e46f7.bin","f/a05-e6c6734a31.bin","f/a06-6cdfd294af.bin","f/a07-fc8ca9fd7f.bin","f/a08-b84dff8c0f.bin","f/a09-6222dbbf8e.bin","f/a10-75d82e895b.bin","f/a11-ea8129ea04.bin","f/a12-90ca90425c.bin","f/a13-9da9ceeb4f.bin","f/a14-117ea40be4.bin","f/a15-696f4a8a05.bin","f/a16-919fc9e1bf.bin","f/a17-03b855da0e.bin","f/a18-bab84379ba.bin","f/a19-2fbe3024e1.bin","f/montserrat-bold.woff2"]; // 1f867b88ef
self.addEventListener("install", (e) => { e.waitUntil(caches.open(C).then((c) => c.addAll(KEEP.map((u) => new Request(BASE + u, { cache: "reload" })))).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil((async () => { const c = await caches.open(C), keep = new Set([PAGE, ...ALL.map((u) => BASE + u)]); for (const r of await c.keys()) if (!keep.has(new URL(r.url).pathname)) await c.delete(r); await self.clients.claim(); })()); });
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url); if (e.request.method !== "GET" || u.origin !== location.origin) return;
  if (u.pathname === PAGE || u.pathname === BASE + "index.html") {
    e.respondWith((async () => { const c = await caches.open(C);
      try { const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 3500); const r = await fetch(PAGE, { signal: ctl.signal, cache: "no-store" }); clearTimeout(t); if (r.ok && !r.redirected) { await c.put(PAGE, r.clone()); return r; } throw 0; }
      catch { return (await c.match(PAGE)) || Response.error(); } })());
  } else if (u.pathname.startsWith(BASE + "f/")) {
    e.respondWith((async () => { const c = await caches.open(C), hit = await c.match(u.pathname); if (hit) return hit; const r = await fetch(e.request); if (r.ok) await c.put(u.pathname, r.clone()); return r; })());
  }
});
