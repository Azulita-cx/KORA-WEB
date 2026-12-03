# API KORA v1.1.0 lista para integración

Desde `backend/`, con Node 24, ejecuta `npm ci` y luego `npm start`. La API escucha en `http://localhost:4000`. Puedes ajustar `PORT` en `.env` siguiendo `.env.example`. El origen habilitado para el frontend es `http://localhost:5173`.

| Método y ruta | Respuesta |
| --- | --- |
| GET /api/v1/salud | Estado y versión |
| GET /api/v1/marca | Marca, cifras y datos de contacto |
| GET /api/v1/proyectos | `{ datos, total }` en orden descendente por año. Admite combinar `categoria` y `destacado=true\|false`. |
| GET /api/v1/proyectos/{slug} | Proyecto completo |
| GET /api/v1/testimonios | `{ datos }` con seis testimonios |
| GET /api/v1/proceso | `{ datos }` con cinco pasos en orden |
| POST /api/v1/contactos | Recibe JSON con `nombre`, `correo` y `mensaje`. Admite `telefono`, `tipoProyecto` y `areaAproximada`. Devuelve 201 con `id`, `mensaje` y `creadoEn` después de guardar. |

La oficina está en Santiago de Surco, Lima, y la atención cubre todo el Perú. Los 12 proyectos conservan sus slugs. Cada proyecto tiene una sola imagen en `/proyectos/<slug>.jpg`, de tipo `foto` para los realizados y `render` para las demás categorías. Usa las rutas locales desde el origen del frontend.

Los seis testimonios incluyen `foto`, desde `/testimonios/t1.jpg` hasta `/testimonios/t6.jpg` en orden. El contrato admite `null` si falta un retrato. El proceso presenta cuatro etapas hasta la instalación y una quinta de garantía y mantenimiento.

Las categorías son `conceptual`, `academico`, `concurso` y `realizado`. Un filtro inválido devuelve 400. Un recurso inexistente devuelve 404. Ambos errores incluyen `codigo` y `mensaje`.

Si el formulario recibe 422, muestra el mensaje de cada elemento de `detalles` junto al campo indicado por `campo`. Los envíos se guardan en `data/contactos.json`. Las pruebas se ejecutan con `npm test` y usan un archivo temporal independiente. Los datos de marca, portafolio y testimonios son ficticios.
