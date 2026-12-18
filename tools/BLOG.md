# Cómo publicar una entrada del blog (cada 3 días)

1. Elegir un tema de temporada o actualidad útil (seguros, prevención, siniestros, derechos, estafas en España). No repetir temas de entradas anteriores (ver `src/blog/`). Comprobar cifras y normas en fuentes oficiales (BOE, DGSFP, CCS, INCIBE, DGT, AEMET); no inventar datos.
2. Crear `src/blog/AAAA-MM-DD-slug.md` y su gemela `src/en/blog/AAAA-MM-DD-slug-en.md` (con `es: blog/AAAA-MM-DD-slug`).
   Front matter: title, short, desc, fecha (AAAA-MM-DD, la del día de publicación), rel (3-4 fichas existentes; en EN, sus equivalentes en/...).
   Cuerpo: bloque `::: resumen`, secciones `##`, enlaces internos `/ruta/` a fichas existentes, `## Fuentes` / `## Sources` al final.
3. Foto única: buscar en Unsplash una foto no usada antes y ejecutar `python3 tools/blog_img.py <nombre> <url-base>`; añadir `"blog/AAAA-MM-DD-slug": "p/blog-<nombre>"` al principio de IMG en build.py.
4. `python3 build.py` debe dar 0 enlaces rotos y 0 sin traducción.
5. Commit en main (y main:fuente), `git subtree split --prefix dist -b publicar`, push -f de publicar, y deploy Git en Hostinger (u235595016, prevenir.si, rama publicar, directorio site). Comprobar en vivo con curl.
