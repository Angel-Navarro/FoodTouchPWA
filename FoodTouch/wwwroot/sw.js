const CACHE_NAME = 'mvc-app-v1';
const urlsToCache = [
    '/',
    '/css/site.css',
    '/js/site.js',
    '/lib/bootstrap/dist/css/bootstrap.min.css',
    '/lib/bootstrap/dist/js/bootstrap.bundle.min.js',
    '/lib/jquery/dist/jquery.min.js',
    // Agregar aquí rutas de imágenes estáticas
    '/images/logo.png'
];

// Instalación del Service Worker
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                console.log('Cache abierto');
                return cache.addAll(urlsToCache);
            })
    );
});

// Activación del Service Worker
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    if (cacheName !== CACHE_NAME) {
                        console.log('Eliminando cache antiguo:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
});

// Estrategia de caché: Network First para páginas dinámicas, Cache First para recursos estáticos
self.addEventListener('fetch', (event) => {
    const { request } = event;
    const url = new URL(request.url);

    // Para llamadas a la API o datos dinámicos: Network First
    if (request.url.includes('/api/') || request.url.includes('/Home/')) {
        event.respondWith(
            fetch(request)
                .then((response) => {
                    // Clona la respuesta antes de guardarla en caché
                    const responseClone = response.clone();
                    caches.open(CACHE_NAME).then((cache) => {
                        cache.put(request, responseClone);
                    });
                    return response;
                })
                .catch(() => {
                    // Si falla la red, intenta obtener de caché
                    return caches.match(request);
                })
        );
    }
    // Para recursos estáticos (imágenes, CSS, JS): Cache First
    else {
        event.respondWith(
            caches.match(request)
                .then((response) => {
                    // Retorna de caché si existe, sino hace fetch
                    return response || fetch(request).then((fetchResponse) => {
                        return caches.open(CACHE_NAME).then((cache) => {
                            cache.put(request, fetchResponse.clone());
                            return fetchResponse;
                        });
                    });
                })
                .catch(() => {
                    // Página offline por defecto
                    if (request.destination === 'document') {
                        return caches.match('/offline.html');
                    }
                })
        );
    }
});



//Push Noti________________________________________
// Escuchar eventos de push
self.addEventListener('push', (event) => {
    const data = event.data ? event.data.json() : {};

    const options = {
        body: data.body || 'Nueva comanda guardada',
        icon: '/images/logo.png',
        badge: '/images/badge.png',
        vibrate: [200, 100, 200],
        data: {
            dateOfArrival: Date.now(),
            primaryKey: data.primaryKey || 1
        },
        actions: [
            {
                action: 'view',
                title: 'Ver comanda'
            },
            {
                action: 'close',
                title: 'Cerrar'
            }
        ]
    };

    event.waitUntil(
        self.registration.showNotification(data.title || 'Nueva Comanda', options)
    );
});

// Manejar clicks en las notificaciones
self.addEventListener('notificationclick', (event) => {
    event.notification.close();

    if (event.action === 'view') {
        event.waitUntil(
            clients.openWindow('/')
        );
    }
});