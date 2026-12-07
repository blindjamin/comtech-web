# CLAUDE.md — COMTech Web

Guía de contexto, arquitectura y reglas de trabajo para Claude Code en el repositorio de la web corporativa de **COMTech** (`blindjamin/comtech-web`).

---

## 1. Propósito y Posicionamiento

- **Qué es:** Sitio web corporativo de **COMTech**, estudio chileno de ingeniería de software y plataformas digitales (equipo de 5 integrantes de la USM, creadores de **A.R.C.A.**).
- **Doble enfoque comercial (sin tarifas fijas por ahora):**
  1. **Producto A.R.C.A. para Municipalidades:** ofrecer la plataforma de gestión de residuos voluminosos y economía circular vecinal (probada con la Ilustre Municipalidad de Santo Domingo) a otras comunas.
  2. **Software a Medida para Empresas y Organizaciones:** plataformas web, PWAs, sistemas internos, APIs REST, diseño UX/UI y despliegue en Google Cloud.
- **Formato actual:** Landing page en `src/pages/index.astro`, preparada con `ClientRouter` (`astro:transitions`) para expandirse a múltiples rutas (`/arca`, `/servicios`, `/proyectos`, etc.) cuando el estudio defina su modelo comercial.

---

## 2. Stack y Reglas Técnicas Obligatorias

- **Framework:** **Astro 5** (`output: 'static'` en `astro.config.mjs`, `ClientRouter` en `src/layouts/Layout.astro`).
- **Islas interactivas:** **React 19** (`@astrojs/react`).
  - Componentes sobre el pliegue (`Navbar`, `Hero`) usan `client:load`.
  - Secciones bajo el pliegue (`ServicesBento`, `StackOrbit`, `CoreFeaturesRevio`, `CaseStudyArca`, `EngagementModels`, `ProcessSection`, `TeamSection`, `FaqSection`, `ContactSection`) usan `client:visible`.
  - El footer (`Footer.astro`) es estático sin JS.
- **Estilos:** **Tailwind CSS v4** mediante `@tailwindcss/vite` en `astro.config.mjs` y `@import "tailwindcss";` + `@theme` en `src/styles/global.css`.
  - **NO** instalar `@astrojs/tailwind` ni agregar `postcss.config.js` de Tailwind v3.
- **Animaciones:** **Motion** (`motion/react`).
  - Envolver las islas animadas en `<MotionConfig reducedMotion="user">`.
  - Usar `viewport={{ once: true, amount: 0.15 }}` en `whileInView` para que ningún bloque quede invisible en pantallas altas o móviles.
  - **NO** usar `useState` para trackear posición de mouse o scroll; usar `useMotionValue`, `useSpring`, `useTransform` o `useScroll` (ver `src/components/RevioMotion.tsx`).
- **Iconografía y emojis:** Usar **exclusivamente `@phosphor-icons/react`** con pesos consistentes.
  - **NO** mezclar Lucide, Heroicons u otras librerías.
  - **NO** usar emojis en texto visible de la UI ni en código.
- **Tipografías locales:** `@fontsource-variable/inter-tight` y `@fontsource-variable/jetbrains-mono` importadas en `src/layouts/Layout.astro`.
  - **NO** agregar `<link>` externos a Google Fonts.
- **Responsive:** Usar `min-h-[100dvh]` en el Hero (nunca `h-screen`) y CSS Grid (`grid-cols-*`) en vez de matemáticas porcentuales con Flexbox.

---

## 3. Comandos de Desarrollo y Verificación

> En Windows PowerShell, si la política de ejecución bloquea `npm.ps1` / `npx.ps1`, usar siempre **`npm.cmd`** y **`npx.cmd`**.

```powershell
npm.cmd install        # Instalar dependencias
npm.cmd run dev        # Servidor local en http://localhost:4321
npm.cmd run check      # Validación de tipos Astro + TypeScript (debe dar 0 errores)
npm.cmd run build      # Compilación estática en dist/
npm.cmd run preview    # Previsualizar dist/ en local
```

**Regla antes de hacer commit:** ejecutar siempre `npm.cmd run check` y `npm.cmd run build` y confirmar salida exitosa (`exit code 0`).

---

## 4. Mapa de Archivos Clave

- `src/data/site.ts` — **Fuente única de verdad** del contenido:
  - `SITE_CONFIG`: correo, WhatsApp, ubicación, GitHub y `PUBLIC_CONTACT_ENDPOINT`.
  - `SERVICES`, `REVIO_CONTROL_ROWS`, `REVIO_PIPELINE_STATES`, `ARCA_CASE`, `ARCA_SCREENS`, `ENGAGEMENT_MODELS`, `PROCESS_STEPS`, `TECH_STACK`, `TEAM_MEMBERS`, `FAQ_ITEMS`, `CONTACT_TOPICS`.
- `src/components/BrandMark.tsx` — **Logo temporal desacoplado** (3 cuadrados geométricos + wordmark `COMTech`). Cuando exista el rediseño oficial, reemplazar únicamente este archivo y `public/favicon.svg`.
- `src/components/RevioMotion.tsx` — Primitivas de animación `BlurReveal` (entrada blur-to-sharp), `WordReveal` (titular palabra por palabra) y `TiltCard` (perspectiva 3D reactiva al puntero con brillo).
- `src/components/TwoToneHeading.tsx` — Titular de sección en dos tonos (negro + gris) con `WordReveal`; usarlo en toda sección nueva.
- `src/components/BrandCube.tsx` — Cubo 3D CSS de marca que gira con el scroll en el Hero.
- `src/styles/global.css` — Tokens `@theme`, superficies `.surface-revio-card`, squircles `.squircle-*` y marquee CSS `.animate-marquee`.
- `src/layouts/Layout.astro` — Head SEO en español, Open Graph, JSON-LD `Organization`, fuentes autoalojadas y `<ClientRouter />`.
- **Secciones en orden (`src/pages/index.astro`):**
  1. `src/components/Navbar.tsx`
  2. `src/components/Hero.tsx`
  3. `src/components/ServicesBento.tsx`
  4. `src/components/StackOrbit.tsx` (fichas del stack flotando con paralaje)
  5. `src/components/CoreFeaturesRevio.tsx`
  6. `src/components/CaseStudyArca.tsx`
  7. `src/components/EngagementModels.tsx` (incluye banda CTA menta)
  8. `src/components/ProcessSection.tsx`
  9. `src/components/TeamSection.tsx`
  10. `src/components/FaqSection.tsx`
  11. `src/components/ContactSection.tsx`
  12. `src/components/Footer.astro`
- **Assets reales en `public/`:**
  - `public/arca/` — Logos SVG oficiales (`arca-logo-dark.svg`, `arca-isotipo.svg`) y capturas reales del panel municipal y la app vecinal (`panel-*.jpg`, `app-*.jpg`).
  - `public/team/` — Retratos cuadrados optimizados en `.webp` sin texto superpuesto de los 5 integrantes (`benjamin.webp`, `miguel.webp`, `maximiliano.webp`, `javier.webp`, `ana.webp`).

---

## 5. Sistema Visual (Inspirado en Revio)

- **Polaridad Híbrida Dark + Light:**
  - **Negro puro (`#000000`)** en `Hero`, `ContactSection` y `Footer`.
  - **Blanco puro (`#FFFFFF`)** y tarjetas suaves sin bordes pesados en **`#F5F5F7`** (`rounded-[28px]` / `rounded-[32px]`) para el cuerpo central.
- **Acentos:**
  - Principal: violeta/índigo eléctrico **`#635BFF`** (`hover: #5348F5`, suave `#EDE9FE`).
  - Secundarios: coral **`#FF5A4E`** y menta verificado **`#D1FAE5` / `#059669`**.
- **Motivos visuales clave:**
  - Hero con tarjeta oscura metálica `TiltCard` + tarjeta blanca flotante con cabecera lavanda y sparkline animada.
  - Dos escenarios altos en `CoreFeaturesRevio` (lista auto-animada + píldora de verificación con ondas).
  - Tarjeta negra flotante sobre esqueletos claros en `CaseStudyArca` + galería interactiva con marco desktop/móvil.
  - Footer con matriz de píxeles oscuros SVG y un único cuadrado `#635BFF`.

---

## 6. Verdad Factual sobre A.R.C.A. (Guardrails)

Al editar textos sobre **A.R.C.A.**, usar **únicamente** datos verificados en el código/handover del proyecto:
- **Cliente:** Ilustre Municipalidad de Santo Domingo.
- **Métricas verificadas:** `76` endpoints REST en controladores, `672` tests automatizados en backend, `114+` Pull Requests integrados, `22` entidades / `24` migraciones TypeORM, flujo de ClaveÚnica, `RolesGuard`, módulo de auditoría CSV/XLSX, principios de Ley 21.719, Leaflet y chat/marketplace vecinal.
- **PROHIBIDO inventar o afirmar** que A.R.C.A. incluye: clasificación de residuos con IA/TensorFlow, cálculo real de toneladas/CO2 ahorrados o ahorro monetario frente a vertedero, ni integración con CAS Chile.

---

## 7. Pendientes Conocidos del Proyecto

1. **Logo definitivo:** Rediseñar el isotipo oficial de COMTech y reemplazar `src/components/BrandMark.tsx` + `public/favicon.svg`.
2. **Canales reales:** Reemplazar los placeholders en `src/data/site.ts` (`contacto@comtech.cl`, `+56 9 0000 0000`, `linkedinUrl`) y conectar `PUBLIC_CONTACT_ENDPOINT` si se implementa envío automático por backend/Resend.
3. **Modelo comercial y expansión:** Definir planes/modalidades definitivas de contratación y agregar subpáginas en `src/pages/` cuando corresponda.

---

## 8. Despliegue en Google Cloud (Presupuesto ~\$10 USD/mes)

- `Dockerfile` multi-stage (`node:22-alpine` → `nginx:1.27-alpine`) escuchando en el puerto **`8080`**.
- `nginx.conf` expone `/healthz` (`200 ok`), compresión gzip, headers de seguridad básicos y caché inmutable (`1y`) para `/_astro/`.
- Comando de despliegue en Cloud Run (`southamerica-west1`, escala a 0 para mantenerse prácticamente en \$0 dentro de la capa gratuita):

```powershell
gcloud run deploy comtech-web `
  --source . `
  --region southamerica-west1 `
  --platform managed `
  --allow-unauthenticated `
  --min-instances 0 `
  --max-instances 3 `
  --memory 256Mi
```
