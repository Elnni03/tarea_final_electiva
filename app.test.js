const request = require('supertest');
const app = require('../src/app');

describe('🧪 Pruebas Unitarias - Hola Mundo DevOps', () => {

  // ===== RUTA PRINCIPAL =====
  describe('GET /', () => {
    test('debe retornar status 200', async () => {
      const res = await request(app).get('/');
      expect(res.statusCode).toBe(200);
    });

    test('debe retornar "Hola Mundo!" en el mensaje', async () => {
      const res = await request(app).get('/');
      expect(res.body.mensaje).toBe('Hola Mundo!');
    });

    test('debe retornar version 1.0.0', async () => {
      const res = await request(app).get('/');
      expect(res.body.version).toBe('1.0.0');
    });

    test('debe retornar Content-Type JSON', async () => {
      const res = await request(app).get('/');
      expect(res.headers['content-type']).toMatch(/json/);
    });

    test('debe incluir timestamp en la respuesta', async () => {
      const res = await request(app).get('/');
      expect(res.body.timestamp).toBeDefined();
      expect(new Date(res.body.timestamp)).toBeInstanceOf(Date);
    });
  });

  // ===== RUTA HEALTH =====
  describe('GET /health', () => {
    test('debe retornar status 200', async () => {
      const res = await request(app).get('/health');
      expect(res.statusCode).toBe(200);
    });

    test('debe retornar status OK', async () => {
      const res = await request(app).get('/health');
      expect(res.body.status).toBe('OK');
    });

    test('debe incluir uptime', async () => {
      const res = await request(app).get('/health');
      expect(res.body.uptime).toBeDefined();
      expect(typeof res.body.uptime).toBe('number');
    });
  });

  // ===== RUTA INFO =====
  describe('GET /info', () => {
    test('debe retornar status 200', async () => {
      const res = await request(app).get('/info');
      expect(res.statusCode).toBe(200);
    });

    test('debe retornar informacion de la app', async () => {
      const res = await request(app).get('/info');
      expect(res.body.app).toBe('Hola Mundo DevOps');
    });

    test('debe retornar lista de tecnologias', async () => {
      const res = await request(app).get('/info');
      expect(Array.isArray(res.body.tecnologias)).toBe(true);
      expect(res.body.tecnologias.length).toBeGreaterThan(0);
    });

    test('debe incluir Node.js en tecnologias', async () => {
      const res = await request(app).get('/info');
      expect(res.body.tecnologias).toContain('Node.js');
    });
  });

  // ===== RUTA 404 =====
  describe('GET /ruta-inexistente', () => {
    test('debe retornar status 404', async () => {
      const res = await request(app).get('/ruta-que-no-existe');
      expect(res.statusCode).toBe(404);
    });

    test('debe retornar mensaje de error', async () => {
      const res = await request(app).get('/ruta-que-no-existe');
      expect(res.body.error).toBeDefined();
    });
  });

});
