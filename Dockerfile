# ============================================
# Dockerfile - Hola Mundo DevOps
# Practica Final CI/CD
# ============================================

# Etapa 1: Base
FROM node:18-alpine AS base
LABEL maintainer="Practica Final DevOps"
LABEL description="Aplicacion Hola Mundo - CI/CD con GitHub Actions"

# Crear directorio de trabajo
WORKDIR /app

# Copiar archivos de dependencias
COPY package*.json ./

# ============================================
# Etapa 2: Dependencias de produccion
# ============================================
FROM base AS production-deps
RUN npm ci --only=production && npm cache clean --force

# ============================================
# Etapa 3: Build / Pruebas
# ============================================
FROM base AS builder
RUN npm ci
COPY . .
RUN npm test

# ============================================
# Etapa 4: Imagen final de produccion
# ============================================
FROM node:18-alpine AS production

WORKDIR /app

# Crear usuario no-root por seguridad
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodejs -u 1001

# Copiar dependencias de produccion
COPY --from=production-deps /app/node_modules ./node_modules

# Copiar codigo fuente
COPY --chown=nodejs:nodejs src/ ./src/
COPY --chown=nodejs:nodejs package*.json ./

# Cambiar al usuario no-root
USER nodejs

# Exponer puerto
EXPOSE 3000

# Variables de entorno
ENV NODE_ENV=production
ENV PORT=3000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3000/health', (r) => r.statusCode === 200 ? process.exit(0) : process.exit(1))"

# Comando de inicio
CMD ["node", "src/server.js"]
