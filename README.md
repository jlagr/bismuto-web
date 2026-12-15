# Bismuto Nanomedicamentos · Sitio web

Sitio promocional de Bismuto Nanomedicamentos, **sin venta en línea**. Implementa la propuesta de diseño v2 (fondo negro) y el plan técnico v2.0 (`../PLAN_TECNICO.md`).

- **Next.js 16** (App Router, SSG + ISR) con **Payload CMS 3** integrado en `/admin`
- **PostgreSQL** (Docker en local; Neon u otro en producción)
- **Tailwind CSS 4** con los tokens de marca, **next-intl** (ES principal sin prefijo, EN en `/en`)
- **React Hook Form + Zod** para la solicitud de información, **Resend** para correos

## Requisitos

- Node **24.22+** (el repo incluye `.nvmrc`: `nvm use`)
- Docker (Docker Desktop o Colima: `colima start`)

## Arranque local

```bash
nvm use
npm install
npm run db:up        # Postgres en localhost:5433
npm run seed         # contenido de la propuesta (ES/EN) y fotos
npm run dev          # http://localhost:3000
```

Abre `/admin` y crea el primer usuario: siempre queda como **Administrador**. Desde ahí se crean los demás (rol Editor). También se puede crear un administrador desde la terminal:

```bash
ADMIN_EMAIL=correo@dominio.com ADMIN_PASSWORD='…' ADMIN_NAME='Nombre' npm run create-admin
```

**Despliegue en producción (Dokploy):** ver [DEPLOY.md](DEPLOY.md).

### Variables de entorno (`.env`)

| Variable | Uso |
|---|---|
| `DATABASE_URL` | Conexión a Postgres. Local: `postgres://bismuto:bismuto@127.0.0.1:5433/bismuto` |
| `PAYLOAD_SECRET` | Secreto largo y aleatorio para firmar sesiones |
| `SITE_URL` | URL pública del sitio (metadatos, sitemap) |
| `RESEND_API_KEY` | Opcional. Sin ella, los correos se escriben en la consola |
| `EMAIL_FROM` | Remitente, p. ej. `Bismuto Nanomedicamentos <no-reply@bismutonanomedicamentos.com>` |
| `ALLOW_INDEXING` | `true` solo en producción. Si no, `robots.txt` y la etiqueta meta bloquean a los buscadores |

## Scripts

| Script | Qué hace |
|---|---|
| `npm run dev` / `build` / `start` | Desarrollo, build de producción, servidor de producción |
| `npm run seed` | **Borra** y recarga medios, desarrollos, hallazgos, publicaciones, equipo y globales. No corre con `NODE_ENV=production` salvo `SEED_FORCE=true` |
| `npm run lint` / `typecheck` | ESLint y TypeScript |
| `npm run test:int` | Vitest contra la base local (folio, validación, permisos) |
| `npm run test:e2e` | Playwright. `E2E_BASE_URL` cambia el servidor; `E2E_CHANNEL=chrome` usa el Chrome instalado |
| `npm run create-admin` | Crea un administrador (`ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_NAME`) |
| `npm run generate:types` | Regenera `src/payload-types.ts` tras cambiar colecciones |

## Estructura

```
src/
├─ app/(frontend)/[locale]/   Páginas públicas: Inicio, desarrollos, ficha, publicaciones, contacto, legales
├─ app/(payload)/             Panel y API de Payload (generado)
├─ collections/               Users, Media, Publications, Findings, Developments, InfoRequests, Team, Posts, FAQs, Partners
├─ globals/                   Home (contenido de Inicio), SiteSettings (contacto y avisos), Legal
├─ access/                    Reglas por rol (admin / editor / público)
├─ components/                Header, Footer, EvidenceGrid, ContactForm, Gallery, MapLoader…
├─ lib/                       Consultas a Payload, acción del formulario, correo, límite de envíos
├─ i18n/ · proxy.ts           Rutas ES/EN (next-intl)
└─ seed/                      Contenido inicial
messages/                     Textos de interfaz ES/EN
content/seed/img/             Fotos optimizadas de la propuesta
public/brand/                 Logotipo original y versión para fondo oscuro
```

## Reglas de contenido que el código hace cumplir

- **Sin precios ni carrito.** Cada desarrollo muestra su estatus regulatorio y la etapa.
- **El aviso sanitario** sale de *Configuración del sitio* y aparece en Investigación, en las fichas y en el pie de página.
- **El nombre "Bismuto Nanomedicamentos"** se resalta solo cuando aparece en textos del panel (`BrandText`).
- **Las solicitudes de información** solo entran por el formulario: validación con Zod, campo trampa y límite de 3 envíos por minuto por IP. La API REST no permite crearlas ni leerlas sin sesión. Cada una recibe un folio `BIS-AAAA-NNNN`.
- **El PDF de una publicación** solo se muestra si se marca que la licencia lo permite.
- **Contenido científico con borradores:** desarrollos, hallazgos, publicaciones y noticias pasan por *Borrador → Publicado*. El sitio solo muestra lo publicado.
- **Al publicar**, las páginas se regeneran solas (ISR bajo demanda).

## Pendiente para salir a producción

- **Dominio y DNS:** comprar el dominio y apuntarlo al VPS (ver [DEPLOY.md](DEPLOY.md)).
- **Respaldos programados** de la base y de los archivos subidos.
- **Turnstile** en el formulario (falta la clave del sitio) y, si hay varias instancias, mover el límite de envíos a Redis o al WAF.
- **2FA** para el panel: Payload no la trae integrada. Evaluar un plugin o hacerlo con el proveedor de identidad.
- **CSP:** las cabeceras básicas ya están; falta definir la política CSP una vez elegidos analítica y mapa.
- **Páginas aún no construidas:** Nosotros/Equipo, Nanomedicina, Investigación por área, Noticias, Preguntas frecuentes y Vinculación. Por ahora el menú lleva a las secciones de Inicio.
- **Contenido del cliente (plan §16):** referencias corregidas, aviso de privacidad con responsable, teléfono/WhatsApp, dirección, bios, fotos en alta resolución y consentimientos de imagen.
