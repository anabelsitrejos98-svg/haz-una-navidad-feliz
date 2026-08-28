# Publicar gratis: Haz una Navidad Feliz

Este proyecto está preparado para desplegarse en Vercel con el build de TanStack Start/Nitro que ya trae el proyecto.

## Opción recomendada: GitHub + Vercel

1. Crea una cuenta gratuita en GitHub: https://github.com/
2. Crea un repositorio nuevo, por ejemplo `haz-una-navidad-feliz`.
3. Sube **el contenido de esta carpeta** al repositorio (no subas la carpeta contenedora como un ZIP).
4. Entra en Vercel: https://vercel.com/
5. Pulsa **Add New → Project** y selecciona el repositorio.
6. Vercel debería detectar Vite/TanStack Start automáticamente.
7. Si pide los comandos, usa:
   - Install: `npm install`
   - Build: `npm run build`
   - Output: dejar que Vercel use la configuración de Nitro/TanStack Start.
8. Pulsa **Deploy**.

El proyecto no necesita `DATABASE_URL` para esta campaña porque la configuración incluida deja la autenticación desactivada. El script de migración salta la base de datos si no existe `DATABASE_URL`.

## Hacer que aparezca en Google

Después de publicar y obtener tu dirección `*.vercel.app`:

1. Abre Google Search Console: https://search.google.com/search-console
2. Añade tu URL completa como propiedad.
3. Verifica la propiedad siguiendo el método que Google te ofrezca.
4. Usa **Inspección de URL** para la página principal y solicita indexación.
5. Si quieres un sitemap, crea `public/sitemap.xml` con la URL final de Vercel y vuelve a desplegar. También puedes enviarlo desde Search Console.

### Importante

Publicar la web y aparecer en Google son dos cosas distintas. Google puede tardar en rastrear/indexar un sitio nuevo y no existe garantía de aparecer inmediatamente en los resultados.

## Dominio propio (opcional)

Puedes usar gratis la dirección de Vercel (`*.vercel.app`). Comprar un dominio propio es opcional y no hace falta para publicar la página.
