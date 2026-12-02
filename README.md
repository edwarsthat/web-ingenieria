# SigmaPro S.A.S. — Sitio web

Sitio corporativo de **SigmaPro S.A.S.** construido con [Astro](https://astro.build), basado en el diseño *SigmaPro v2*.

- **Astro 7** · **Tailwind 4** · adaptador **Cloudflare**
- Diseño de una sola página tipo "slides" (Inicio · Servicios · Proyectos · Nosotros · Blogs · Contacto)
- Bilingüe **español / inglés** (`/es/`, `/en/`)
- Blogs desde *content collections* con páginas de detalle
- Formulario de contacto con envío por **Resend**

## Requisitos

- Node.js 20+ (probado con Node 24)
- [pnpm](https://pnpm.io) (gestor de paquetes del proyecto — ver `packageManager` en `package.json`)

## Scripts

```bash
pnpm install     # instalar dependencias
pnpm dev         # servidor de desarrollo (http://localhost:4321)
pnpm build       # compilar a dist/
pnpm preview     # previsualizar el build
```

> La primera instalación aprueba los scripts de build de `esbuild` y `workerd`
> (ya configurado en `pnpm-workspace.yaml`). Si pnpm los bloquea, ejecuta:
> `pnpm approve-builds esbuild workerd --yes`.

## Variables de entorno

Copia `.env.example` a `.env` y completa:

| Variable         | Descripción                                             |
| ---------------- | ------------------------------------------------------- |
| `RESEND_API_KEY` | API key de [Resend](https://resend.com) para el correo. |
| `CONTACT_EMAIL`  | Correo destino de las solicitudes del formulario.       |

En producción (Cloudflare Pages) configúralas en *Settings → Environment variables*.

## Estructura

```
public/
  fonts/            Fuentes self-hosted (Schibsted Grotesk, IBM Plex Mono)
  media/            Video del proyecto
  images/           Imágenes de blog
src/
  assets/           Logo y foto del hero (optimizados por Astro)
  components/        SigmaProHome.astro  → la página de slides
  content/blogs/     Artículos (.md) en es/en
  i18n/ui.ts         Diccionario de textos es/en
  layouts/           Layout base + layout de artículo
  pages/
    index.astro      Redirección a /es/
    es/ · en/        Home por idioma + blogs/[slug]
    api/contact.ts   Endpoint del formulario (Resend)
  styles/            global.css (tokens y fuentes) + app.css (layout)
```

## Contenido

- **Textos del sitio:** `src/i18n/ui.ts` (es y en en un solo lugar).
- **Equipo:** sección *Nosotros* → `nosotros.team` en `ui.ts`.
- **Blogs:** añade archivos `.md` en `src/content/blogs/` con `lang: "es"` o `"en"`.
