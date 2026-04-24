const express = require('express');
const app = express();

// Middleware
app.use(express.json());

// Ruta principal - Hola Mundo
app.get('/', (req, res) => {
  res.status(200).json({
    mensaje: 'Hola Mundo!',
    version: '1.0.0',
    autor: 'Practica Final DevOps',
    timestamp: new Date().toISOString(),
    ambiente: process.env.NODE_ENV || 'development'
  });
});

// Ruta de salud (health check para Render/Docker)
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// Ruta de informacion
app.get('/info', (req, res) => {
  res.status(200).json({
    app: 'Hola Mundo DevOps',
    descripcion: 'Practica Final CI/CD con GitHub Actions',
    tecnologias: ['Node.js', 'Express', 'Docker', 'GitHub Actions', 'Render'],
    repositorio: 'https://github.com/TU_USUARIO/hola-mundo-devops'
  });
});

// Ruta 404
app.use((req, res) => {
  res.status(404).json({
    error: 'Ruta no encontrada',
    ruta: req.path
  });
});

module.exports = app;
