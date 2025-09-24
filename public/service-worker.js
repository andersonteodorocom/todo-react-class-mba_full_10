// Service Worker simples para cache básico
const CACHE_NAME = 'todo-app-v1';
const urlsToCache = [
  '/',
  '/manifest.json'
];

// Instalação do Service Worker
self.addEventListener('install', function(event) {
  console.log('Service Worker: Instalando...');
  
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function(cache) {
        console.log('Service Worker: Cache aberto');
        // Cache apenas os arquivos que realmente existem
        return cache.addAll(['/']);
      })
      .catch(function(error) {
        console.log('Service Worker: Erro ao abrir cache', error);
      })
  );
  
  // Força a ativação imediata
  self.skipWaiting();
});

// Ativação do Service Worker
self.addEventListener('activate', function(event) {
  console.log('Service Worker: Ativado');
  
  event.waitUntil(
    caches.keys().then(function(cacheNames) {
      return Promise.all(
        cacheNames.map(function(cacheName) {
          // Remove caches antigos
          if (cacheName !== CACHE_NAME) {
            console.log('Service Worker: Removendo cache antigo', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => {
      // Toma controle de todas as abas abertas
      return self.clients.claim();
    })
  );
});

// Intercepta requisições
self.addEventListener('fetch', function(event) {
  // Só intercepta requisições GET
  if (event.request.method !== 'GET') {
    return;
  }
  
  event.respondWith(
    caches.match(event.request)
      .then(function(response) {
        // Se encontrou no cache, retorna
        if (response) {
          console.log('Service Worker: Servindo do cache', event.request.url);
          return response;
        }
        
        // Se não encontrou, busca na rede
        return fetch(event.request)
          .then(function(response) {
            // Verifica se a resposta é válida
            if (!response || response.status !== 200 || response.type !== 'basic') {
              return response;
            }
            
            // Clona a resposta para colocar no cache (apenas para páginas HTML)
            if (event.request.destination === 'document') {
              const responseToCache = response.clone();
              
              caches.open(CACHE_NAME)
                .then(function(cache) {
                  cache.put(event.request, responseToCache);
                });
            }
            
            return response;
          })
          .catch(function() {
            // Se não conseguiu buscar na rede e é uma página
            if (event.request.destination === 'document') {
              console.log('Service Worker: Modo offline');
              return new Response(`
                <!DOCTYPE html>
                <html>
                <head>
                  <title>Todo App - Offline</title>
                  <meta charset="utf-8">
                  <meta name="viewport" content="width=device-width, initial-scale=1">
                  <style>
                    body { font-family: system-ui, sans-serif; text-align: center; padding: 2rem; }
                    .offline { color: #666; }
                  </style>
                </head>
                <body>
                  <h1>📴 Você está offline</h1>
                  <p class="offline">Conecte-se à internet e recarregue a página.</p>
                </body>
                </html>
              `, {
                status: 200,
                statusText: 'OK',
                headers: { 'Content-Type': 'text/html' }
              });
            }
            
            // Para outros tipos de arquivo, falha normalmente
            return new Response('Offline', { status: 503 });
          });
      })
  );
});