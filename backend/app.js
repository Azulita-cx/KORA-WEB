import express from 'express';
import { randomUUID } from 'node:crypto';
import { readFile, writeFile, rename, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const archivo = nombre => fileURLToPath(new URL(`./data/${nombre}.json`, import.meta.url));
const leer = async ruta => JSON.parse(await readFile(ruta, 'utf8'));
const categorias = ['conceptual', 'academico', 'concurso', 'realizado'];
const tipos = ['vivienda', 'edificio', 'comercial', 'otro'];

function validarContacto(body) {
  const detalles = [];
  const datos = {};
  function cadena(campo, min, max, requerido = false) {
    const valor = body?.[campo];
    if (valor === undefined && !requerido) return;
    if (typeof valor !== 'string' || [...valor].length < min || [...valor].length > max) {
      detalles.push({ campo, mensaje: `Ingresa un texto de ${min} a ${max} caracteres.` });
    } else {
      datos[campo] = valor;
    }
  }
  cadena('nombre', 2, 80, true);
  cadena('mensaje', 10, 1000, true);
  cadena('telefono', 0, 20);
  cadena('areaAproximada', 0, 20);
  if (typeof body?.correo !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/u.test(body.correo)) {
    detalles.push({ campo: 'correo', mensaje: 'Ingresa un correo válido.' });
  } else {
    datos.correo = body.correo;
  }
  if (body?.tipoProyecto !== undefined) {
    if (tipos.includes(body.tipoProyecto)) datos.tipoProyecto = body.tipoProyecto;
    else detalles.push({ campo: 'tipoProyecto', mensaje: 'Selecciona vivienda, edificio, comercial u otro.' });
  }
  return { datos, detalles };
}

export function createApp(rutaContactos = archivo('contactos')) {
  const app = express();
  let escritura = Promise.resolve();
  app.use((req, res, next) => {
    res.vary('Origin');
    if (req.get('Origin') === 'http://localhost:5173') {
      res.set('Access-Control-Allow-Origin', 'http://localhost:5173');
      if (req.method === 'OPTIONS') {
        res.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
        res.set('Access-Control-Allow-Headers', 'Content-Type');
        return res.sendStatus(204);
      }
    }
    next();
  });
  const api = express.Router();
  app.use('/api/v1', api);
  api.get('/salud', (req, res) => res.json({ estado: 'ok', version: '1.1.0' }));
  api.get('/marca', async (req, res) => res.json(await leer(archivo('marca'))));
  for (const recurso of ['testimonios', 'proceso']) {
    api.get('/' + recurso, async (req, res) => res.json({ datos: await leer(archivo(recurso)) }));
  }
  api.get('/proyectos', async (req, res) => {
    const { categoria, destacado } = req.query;
    if (categoria !== undefined && !categorias.includes(categoria)) {
      return res.status(400).json({ codigo: 'FILTRO_INVALIDO', mensaje: 'La categoría indicada es inválida.' });
    }
    if (destacado !== undefined && !['true', 'false'].includes(destacado)) {
      return res.status(400).json({ codigo: 'FILTRO_INVALIDO', mensaje: 'Destacado debe ser true o false.' });
    }
    const proyectos = await leer(archivo('proyectos'));
    const datos = proyectos.filter(p => (categoria === undefined || p.categoria === categoria)
      && (destacado === undefined || p.destacado === (destacado === 'true')))
      .sort((a, b) => b.anio - a.anio);
    res.json({ datos, total: datos.length });
  });
  api.get('/proyectos/:slug', async (req, res, next) => {
    const proyectos = await leer(archivo('proyectos'));
    const proyecto = proyectos.find(p => p.slug === req.params.slug);
    if (!proyecto) return next();
    res.json(proyecto);
  });
  api.post('/contactos', express.json(), async (req, res) => {
    const { datos, detalles } = validarContacto(req.body);
    if (detalles.length) return res.status(422).json({ codigo: 'DATOS_INVALIDOS', mensaje: 'Revisa los campos indicados.', detalles });
    const id = randomUUID();
    const creadoEn = new Date().toISOString();
    const guardar = escritura.then(async () => {
      const registros = await leer(rutaContactos);
      registros.push({ ...datos, id, creadoEn });
      const temporal = rutaContactos + '.' + id + '.tmp';
      try {
        await writeFile(temporal, JSON.stringify(registros, null, 2) + '\n');
        await rename(temporal, rutaContactos);
      } finally {
        await rm(temporal, { force: true });
      }
    });
    escritura = guardar.catch(() => {});
    await guardar;
    res.status(201).json({ id, mensaje: 'Gracias, te contactaremos en menos de 24 horas.', creadoEn });
  });
  app.use((req, res) => res.status(404).json({ codigo: 'NO_ENCONTRADO', mensaje: 'El recurso solicitado no existe.' }));
  app.use((err, req, res, next) => {
    if (err.type === 'entity.parse.failed') return res.status(422).json({
      codigo: 'DATOS_INVALIDOS', mensaje: 'Revisa la solicitud.', detalles: [{ campo: 'cuerpo', mensaje: 'Envía un objeto JSON válido.' }]
    });
    res.status(err.status ?? 500).json({ codigo: 'ERROR_SOLICITUD', mensaje: 'No se pudo procesar la solicitud.' });
  });
  return app;
}
