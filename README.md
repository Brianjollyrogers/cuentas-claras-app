# Cuentas Claras

PWA móvil-first de reparto de cuentas. Archivos listos para desplegar en Netlify.

## Publicación
1. Sube el contenido de esta carpeta a un repositorio Git y conéctalo a Netlify.
2. Netlify detectará `netlify.toml`. No hace falta comando de build.
3. En Netlify, instala/activa Netlify Blobs para el sitio (la función usa `@netlify/blobs`). En despliegues modernos el paquete se resuelve desde `package.json`.
4. Comprueba `/`, `/.netlify/functions/share` mediante POST/GET y el modo sin conexión.

## Google Play / PWABuilder
- Publica primero en HTTPS con dominio definitivo.
- Genera el paquete TWA en PWABuilder.
- Sustituye los dos valores de `.well-known/assetlinks.json` por el package name y la huella SHA-256 del certificado de firma de Play App Signing (o el certificado correspondiente).
- Añade una dirección de contacto real en `privacidad.html` antes de enviar a revisión.

## Notas
- La aplicación no requiere cuentas de usuario.
- Los enlaces de respaldo `?c=` llevan los datos codificados en la URL; evita compartir información personal sensible.
- La estrategia de service worker es network-first. El HTML siempre intenta obtener la versión de red y los recursos estáticos se actualizan en caché.
- El enlace corto de Netlify Blobs no tiene caducidad automática en esta versión. Configura una política de retención si necesitas expiración.
- Tailwind y Font Awesome se cargan por CDN, por lo que su primera carga necesita conexión.
