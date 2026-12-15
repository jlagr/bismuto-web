# Imagen de producción de bismuto-web (Next.js standalone + Payload CMS).
# Se construye en GitHub Actions (el VPS de 2 GB no tiene memoria para compilar)
# y Dokploy solo descarga y ejecuta la imagen.

FROM node:24-alpine AS base
RUN apk add --no-cache libc6-compat
WORKDIR /app

# ---------- Dependencias ----------
FROM base AS deps
COPY package.json package-lock.json .npmrc ./
RUN npm ci --no-audit --no-fund

# ---------- Build ----------
FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1 \
    NODE_ENV=production \
    # No hay base de datos durante el build: las páginas se generan en la primera visita (ISR).
    BUILD_WITHOUT_DB=true \
    DATABASE_URL=postgres://build:build@127.0.0.1:5432/build \
    PAYLOAD_SECRET=build-only-not-a-secret
RUN npm run build

# ---------- Ejecución ----------
FROM base AS runner
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0 \
    MEDIA_DIR=/app/media

RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
# Fotos para la carga inicial automática (SEED_ON_EMPTY=true).
COPY --from=builder /app/content/seed ./content/seed

# Carpeta de archivos subidos desde el panel; se monta como volumen persistente.
RUN mkdir -p /app/media /app/.next/cache && chown -R nextjs:nodejs /app/media /app/.next

USER nextjs
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=40s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1:3000/robots.txt || exit 1

CMD ["node", "server.js"]
