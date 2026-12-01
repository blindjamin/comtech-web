# COMTech — Sitio Web Corporativo

Sitio web corporativo de **COMTech**, estudio de ingeniería de software y plataformas digitales. Construido con **Astro 5**, **React 19** (islas interactivas), **Tailwind CSS v4** y **Motion** (`motion/react`), preparado para crecer hacia múltiples rutas y desplegarse con costo mínimo en **Google Cloud Run**.

---

## Desarrollo local

> En Windows PowerShell, si la política de ejecución bloquea `npm`, usa `npm.cmd`.

```bash
npm.cmd install
npm.cmd run dev
```

Validación de tipos y compilación estática:

```bash
npm.cmd run check
npm.cmd run build
npm.cmd run preview
```

---

## Cómo personalizar contenido, logo y contacto

1. **Logo temporal (`src/components/BrandMark.tsx`):**
   El isotipo está desacoplado en un único componente. Cuando diseñen el logo definitivo de COMTech, reemplaza el `<svg>` de `BrandMark.tsx` (o apunta a `/logo.svg` en `public/`). También actualiza `public/favicon.svg`.
2. **Contacto, WhatsApp, servicios y equipo (`src/data/site.ts`):**
   - Cambia `SITE_CONFIG.email`, `SITE_CONFIG.whatsappNumber` y `SITE_CONFIG.whatsappDisplay` cuando tengan los canales definitivos.
   - Si más adelante conectan un backend/webhook para el formulario, define `PUBLIC_CONTACT_ENDPOINT` en `.env` (ver `.env.example`).
   - Para agregar fotos reales al equipo, guarda las imágenes en `public/team/` y agrega la propiedad `photo: '/team/nombre.jpg'` en `TEAM_MEMBERS`.
3. **Expansión a múltiples secciones/páginas:**
   Solo crea nuevos archivos `.astro` dentro de `src/pages/` (por ejemplo `src/pages/arca.astro` o `src/pages/servicios.astro`) reutilizando `src/layouts/Layout.astro`. Las transiciones entre páginas ya están habilitadas con `ClientRouter`.

---

## Despliegue en Google Cloud (Cloud Run)

El proyecto incluye un `Dockerfile` multi-stage (`node:22-alpine` → `nginx:1.27-alpine`) escuchando en el puerto `8080` con `/healthz`, compresión gzip y caché inmutable para `/_astro/`.

Con `min-instances=0`, el sitio escala a cero cuando no tiene tráfico y opera prácticamente dentro de la capa gratuita mensual de Cloud Run:

```bash
# 1. Autenticarse y seleccionar proyecto
gcloud auth login
gcloud config set project TU_PROJECT_ID

# 2. Desplegar directamente desde el código fuente en Santiago (southamerica-west1)
gcloud run deploy comtech-web \
  --source . \
  --region southamerica-west1 \
  --platform managed \
  --allow-unauthenticated \
  --min-instances 0 \
  --max-instances 3 \
  --memory 256Mi
```

### Dominio personalizado (opcional)

Una vez creado el servicio en Cloud Run, puedes mapear tu dominio (ej. `comtech.cl`) desde **Cloud Run → Manage Custom Domains** o mediante un Load Balancer / Cloudflare frente a la URL `.run.app`.
