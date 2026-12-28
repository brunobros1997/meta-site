// Este endereço já hospedou o sistema de orçamentos, que instalava um service worker.
// Este arquivo remove o antigo do navegador de quem usou o sistema aqui, para abrir o site novo.
// Pode ser apagado depois de alguns meses.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) await caches.delete(key);
      await self.registration.unregister();
      for (const client of await self.clients.matchAll({ type: "window" }))
        client.navigate(client.url);
    })(),
  );
});
