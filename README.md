# 🚀 Hola Mundo DevOps - Práctica Final CI/CD

![CI/CD Pipeline](https://github.com/TU_USUARIO/hola-mundo-devops/actions/workflows/ci-cd.yml/badge.svg)
![Docker](https://img.shields.io/badge/Docker-Hub-blue?logo=docker)
![Node.js](https://img.shields.io/badge/Node.js-18-green?logo=node.js)
![License](https://img.shields.io/badge/License-MIT-yellow)

Aplicación **Hola Mundo** desarrollada con Node.js + Express como práctica final del curso DevOps CI/CD.

## 🌐 Links

- **Repositorio:** `https://github.com/TU_USUARIO/hola-mundo-devops`
- **Aplicación en Producción:** `https://hola-mundo-devops.onrender.com`
- **Docker Hub:** `https://hub.docker.com/r/TU_USUARIO/hola-mundo-devops`

---

## 📋 Tecnologías Utilizadas

| Categoría | Tecnología |
|-----------|-----------|
| Backend | Node.js 18 + Express |
| Pruebas | Jest + Supertest |
| Contenedor | Docker (multi-stage) |
| CI/CD | GitHub Actions |
| Registro | Docker Hub |
| Producción | Render.com |

---

## 🗂️ Estructura del Proyecto

```
hola-mundo-devops/
├── .github/
│   └── workflows/
│       └── ci-cd.yml        # Pipeline CI/CD completo
├── src/
│   ├── app.js               # Lógica Express (rutas)
│   └── server.js            # Punto de entrada del servidor
├── tests/
│   └── app.test.js          # Pruebas unitarias (Jest)
├── .dockerignore
├── .gitignore
├── Dockerfile               # Multi-stage build
├── package.json
├── render.yaml              # Config deploy Render
└── README.md
```

---

## 🔄 Pipeline CI/CD

```
Push a main
     │
     ▼
┌─────────────────────┐
│  JOB 1: TEST        │
│  - Checkout código  │
│  - Setup Node.js 18 │
│  - npm ci           │
│  - npm test         │
│  - Upload coverage  │
└──────────┬──────────┘
           │ (si tests pasan)
           ▼
┌─────────────────────┐
│  JOB 2: DOCKER      │
│  - Login Docker Hub │
│  - Build imagen     │
│  - Push latest+sha  │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  JOB 3: DEPLOY      │
│  - Trigger Render   │
│  - Health check     │
│  - Notificación     │
└─────────────────────┘
```

---

## ⚙️ Configuración Paso a Paso

### 1. Clonar el repositorio

```bash
git clone https://github.com/TU_USUARIO/hola-mundo-devops.git
cd hola-mundo-devops
npm install
```

### 2. Ejecutar localmente

```bash
npm start
# Servidor en http://localhost:3000
```

### 3. Ejecutar pruebas

```bash
npm test
```

### 4. Ejecutar con Docker

```bash
docker build -t hola-mundo-devops .
docker run -p 3000:3000 hola-mundo-devops
```

---

## 🔐 Secrets de GitHub (Requeridos)

Ve a tu repositorio → **Settings** → **Secrets and variables** → **Actions**

| Secret | Descripción | Cómo obtenerlo |
|--------|-------------|----------------|
| `DOCKERHUB_USERNAME` | Tu usuario de Docker Hub | hub.docker.com → tu perfil |
| `DOCKERHUB_TOKEN` | Token de acceso Docker Hub | hub.docker.com → Account Settings → Security → New Access Token |
| `RENDER_API_KEY` | API Key de Render | render.com → Account Settings → API Keys |
| `RENDER_SERVICE_ID` | ID del servicio en Render | render.com → tu servicio → Settings → (en la URL: `srv-XXXXXX`) |
| `RENDER_APP_URL` | URL de tu app en Render | Ej: `https://hola-mundo-devops.onrender.com` |

---

## 🌐 API Endpoints

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/` | Hola Mundo + info básica |
| GET | `/health` | Estado de salud del servicio |
| GET | `/info` | Información de la aplicación |

### Respuesta de `/`
```json
{
  "mensaje": "Hola Mundo!",
  "version": "1.0.0",
  "autor": "Practica Final DevOps",
  "timestamp": "2025-01-01T00:00:00.000Z",
  "ambiente": "production"
}
```

---

## 🧪 Pruebas Unitarias

```
🧪 Pruebas Unitarias - Hola Mundo DevOps
  GET /
    ✓ debe retornar status 200
    ✓ debe retornar "Hola Mundo!" en el mensaje
    ✓ debe retornar version 1.0.0
    ✓ debe retornar Content-Type JSON
    ✓ debe incluir timestamp en la respuesta
  GET /health
    ✓ debe retornar status 200
    ✓ debe retornar status OK
    ✓ debe incluir uptime
  GET /info
    ✓ debe retornar status 200
    ✓ debe retornar informacion de la app
    ✓ debe retornar lista de tecnologias
    ✓ debe incluir Node.js en tecnologias
  GET /ruta-inexistente
    ✓ debe retornar status 404
    ✓ debe retornar mensaje de error

Tests: 14 passed, 14 total
```

---

## 🐳 Docker Hub

```bash
# Descargar imagen
docker pull TU_USUARIO/hola-mundo-devops:latest

# Ejecutar
docker run -p 3000:3000 TU_USUARIO/hola-mundo-devops:latest
```

---

## 📝 Licencia

MIT - Práctica Final DevOps CI/CD
