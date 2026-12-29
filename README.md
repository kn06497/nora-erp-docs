# Nora ERP · Documentación

Manual de uso y administración de Nora ERP, en español e inglés. Es un sitio estático hecho con [VitePress](https://vitepress.dev), que es gratuito.

*User and administration manual for Nora ERP, in Spanish and English.*

**Sitio publicado · Live site:** https://docs-erp.nora-solutions.net/

## Ver y editar

Necesitas Node.js 20 o superior.

```sh
npm ci
npm run dev      # vista previa con cambios al instante
npm run check    # enlaces, imágenes, idiomas y datos privados
npm run build    # genera docs/.vitepress/dist
```

| Carpeta | Contenido |
| --- | --- |
| `docs/` | Páginas en español |
| `docs/en/` | Las mismas páginas en inglés |
| `docs/public/img` | Capturas, compartidas por los dos idiomas |
| `docs/.vitepress/sections.ts` | Orden y títulos del menú lateral |

Al agregar una página, créala en los dos idiomas con el mismo nombre y añádela a `sections.ts`.

**El sitio es público.** Las capturas se hacen en una instalación de demostración, nunca en la real. Usa solo personas y empresas ficticias: nada de direcciones internas, dominios de clientes, claves ni licencias.

## Publicar en GitHub Pages

1. En GitHub crea un repositorio **público** y vacío, por ejemplo `nora-erp-docs`.
2. En esta carpeta:

   ```sh
   git remote add origin https://github.com/USUARIO/nora-erp-docs.git
   git push -u origin main
   ```

3. En el repositorio abre **Settings › Pages** y en **Source** elige **GitHub Actions**.
4. Abre **Actions › Publish documentation** y selecciona **Run workflow**. El primer envío falla si se hizo antes del paso 3.

El sitio queda en `https://USUARIO.github.io/nora-erp-docs/`. Desde entonces, cada envío a `main` lo actualiza. Para usar un dominio propio, escríbelo en **Settings › Pages › Custom domain** y vuelve a ejecutar el flujo.

## Alternativa: Cloudflare Pages

También es gratuito y permite que el repositorio sea privado.

1. En Cloudflare abre **Workers & Pages**, crea un proyecto de **Pages** y conéctalo a este repositorio de GitHub.
2. Configúralo así:

   | Campo | Valor |
   | --- | --- |
   | Comando de compilación | `npm run build` |
   | Carpeta de salida | `docs/.vitepress/dist` |
   | Variable `NODE_VERSION` | `22` |

3. Guarda y despliega. No definas `DOCS_BASE`: el sitio se publica en la raíz del dominio.

Si usas Cloudflare, elimina `.github/workflows/deploy.yml` para no publicar dos veces.
