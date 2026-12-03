# AGENTS.md — Reglas comunes

Web referencial de **KORA · Cubiertas térmicas modulares** (Lima, con proyectos en todo el Perú): diseño, fabricación e
instalación de techos térmicos modulares para terrazas y azoteas. La web presenta la empresa,
su portafolio y conecta con clientes (formulario y WhatsApp).

- **Claude** → `frontend/` (Vite + React, puerto 5173).
- **Codex** → `backend/` (Node + Express, puerto 4000).
- **Antigravity** → `imagenes/` (ilustraciones 3D y retratos).
- `contracts/openapi.yaml` es el acuerdo entre ambos. No se cambia sin aprobación del dueño.

## Reglas
1. Cada agente escribe solo en su carpeta. Nada en la raíz.
2. El backend implementa exactamente el contrato; el frontend consume exactamente el contrato.
3. Buzones: `frontend/docs/mensajes-para-backend.md` (escribe Claude) y
   `backend/docs/mensajes-para-frontend.md` (escribe Codex).
4. Textos en español de Perú. No mencionar que es un proyecto universitario.
5. Los datos de ejemplo son ficticios pero verosímiles.
