# Backend KORA (Codex)

Lee `../AGENTS.md` y `../contracts/openapi.yaml` antes de empezar.

## Tarea
Implementa TODO el contrato v1 dentro de esta carpeta:
- Node 24 + Express, ES modules, sin TypeScript. `npm start` levanta en el puerto 4000 (`PORT` en `.env`, con `.env.example`).
- CORS abierto para `http://localhost:5173`.
- Datos en archivos JSON dentro de `data/` (sin base de datos). Los contactos se guardan en `data/contactos.json`.
- Datos semilla ficticios y verosímiles, en español de Perú:
  - marca: KORA, eslogan sobre techos térmicos modulares, 4 cifras, contacto en Arequipa.
  - 12 proyectos: 3 por categoría (conceptual, academico, concurso, realizado). Al menos 4 destacados.
    Los concursos llevan `reconocimiento`. Imágenes: usa URLs de `https://images.unsplash.com/` de
    arquitectura/terrazas/cubiertas (2-3 por proyecto, con `?w=1600&q=80`).
  - 6 testimonios (juntas de propietarios, familias, un restaurante, un docente jurado).
  - 6 pasos de proceso: visita y diagnóstico, levantamiento técnico, propuesta 3D y presupuesto cerrado,
    contrato con cláusula de cambios, fabricación e instalación, entrega y garantía.
- Validación del POST con mensajes 422 según el esquema `Error` (con `detalles` por campo).
- 404 con el esquema `Error`. Filtro `categoria` inválido → 400.
- Pruebas con `node --test` que cubran cada endpoint (`npm test`).

## Al terminar
Escribe en `docs/mensajes-para-frontend.md` qué endpoints están listos y cómo arrancar.
No edites nada fuera de `backend/`.
