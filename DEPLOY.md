# Despliegue en Dokploy (VPS compartido)

La imagen se **construye en GitHub Actions** y se publica en `ghcr.io/jlagr/bismuto-web`. El VPS solo la descarga y la ejecuta. Compilar Next.js necesita más memoria de la que hay en un VPS de 2 GB.

```
git push main ─► GitHub Actions: lint + tipos + build ─► ghcr.io/jlagr/bismuto-web:latest
                                                              │
Dokploy (VPS) ◄── webhook opcional ───────────────────────────┘
  ├─ web  (Next.js + Payload, sin puertos publicados; Traefik enruta el dominio)
  └─ db   (PostgreSQL propio, separado de BonysTrack)
```

## 1. Primera vez

1. **Imagen:** después del primer push, revisa en GitHub > *Packages* > `bismuto-web` que el paquete sea **público**. Si quedó privado, cámbialo en *Package settings > Change visibility*, o agrega en Dokploy un registro `ghcr.io` con un token de solo lectura.
2. **Dokploy:** crea *Project → Create Service → Compose*.
   - **Origen:** este repositorio (rama `main`), con la ruta del compose en `deploy/docker-compose.yml`.
   - **Environment:** copia `deploy/env.example` y reemplaza los secretos. Genéralos con `openssl rand -base64 32`.
   - **Domains:** agrega `bismutonanomedicamentos.com` y `www`. Servicio `web`, puerto `3000`, HTTPS activado con Let's Encrypt.
3. **DNS:** en el registrador del dominio, crea registros **A** para `@` y `www` que apunten a la IP del VPS. BonysTrack no se toca: Traefik distingue cada sitio por su dominio.
4. **Deploy.** En el primer arranque, el contenedor:
   - aplica las migraciones de la base de datos;
   - carga el contenido de la propuesta, porque la base está vacía y `SEED_ON_EMPTY=true`.
5. Entra a `https://bismutonanomedicamentos.com/admin` y crea el primer usuario: queda como **Administrador**.

## 2. Actualizaciones

- Cada push a `main` publica una nueva imagen `latest` y otra etiquetada `sha-xxxxxxx`.
- **Para que Dokploy despliegue solo:** copia la URL de *Deploy webhook* del compose y guárdala en GitHub como el secreto `DOKPLOY_DEPLOY_WEBHOOK` (*Settings > Secrets and variables > Actions*). Sin ese secreto, despliega con el botón *Deploy* de Dokploy.
- **Para volver a una versión anterior:** define `WEB_IMAGE=ghcr.io/jlagr/bismuto-web:sha-xxxxxxx` y despliega.

## 3. Datos persistentes y respaldos

| Volumen | Contenido |
|---|---|
| `pgdata` | Base de datos (contenido, usuarios, solicitudes) |
| `media` | Fotos y PDF subidos desde el panel |

Programa respaldos de los dos volúmenes. Dokploy permite respaldos de base de datos hacia S3 o R2. Como alternativa, usa un `cron` en el VPS con `docker exec <db> pg_dump -U bismuto bismuto | gzip > respaldo.sql.gz`.

## 4. Memoria (VPS de 2 GB)

- `web`: límite de 640 MB y heap de Node de 384 MB.
- `db`: límite de 256 MB (`shared_buffers=64MB`, 30 conexiones).

Si hiciera falta liberar memoria del VPS, la base puede salir a Neon (plan gratuito). Basta con cambiar `DATABASE_URL` y quitar el servicio `db`.

## 5. Notas técnicas

- El build corre con `BUILD_WITHOUT_DB=true`: ninguna página se pre-genera. Cada una se genera en su primera visita y queda en caché (ISR). Se regeneran al publicar cambios desde el panel.
- **`HOSTNAME=0.0.0.0` es obligatorio** (ya viene en la imagen). Si el servidor escucha en `127.0.0.1`, Next.js trata las reescrituras de idioma como un proxy externo y la página falla.
- Variables que se leen al arrancar (no se incrustan en la imagen): `SITE_URL`, `DATABASE_URL`, `PAYLOAD_SECRET`, `RESEND_API_KEY`, `EMAIL_FROM`, `ALLOW_INDEXING`.
- Cambios de esquema: tras modificar colecciones, ejecuta `npm run payload migrate:create <nombre>` y haz commit de `src/migrations/`. Producción las aplica sola al arrancar.
