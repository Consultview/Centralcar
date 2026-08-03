// Controla as requisições (Estratégia: Rede primeiro, com fallback para o index/cache)
self.addEventListener('fetch', (event) => {
  // Ignora requisições de outras origens (extensões, APIs externas, etc.)
  if (!event.request.url.startsWith(self.location.origin)) return;

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        // Se a resposta for válida, entrega ela
        if (response && response.status === 200) {
          return response;
        }
        return caches.match(event.request);
      })
      .catch(() => {
        // Se a rede falhar totalmente (offline)
        return caches.match(event.request).then((cachedResponse) => {
          if (cachedResponse) {
            return cachedResponse;
          }
          // Para SPAs: se for uma navegação, retorna a página inicial/Login
          if (event.request.mode === 'navigate') {
            return caches.match('/'); // Ou '/index.html' se for o caso
          }
        });
      })
  );
});
