import { before, after, test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, writeFile, readFile, rm } from 'node:fs/promises';
import { once } from 'node:events';
import { join } from 'node:path';
import { createApp } from '../app.js';

let dir, archivo, server, base;
before(async () => {
  dir = await mkdtemp(join(process.cwd(), '.test-data-'));
  archivo = join(dir, 'contactos.json');
  await writeFile(archivo, '[]');
  server = createApp(archivo).listen(0, '127.0.0.1');
  await once(server, 'listening');
  base = `http://127.0.0.1:${server.address().port}/api/v1/`;
});
after(async () => {
  await new Promise(resolve => server.close(resolve));
  await rm(dir, { recursive: true, force: true });
});
async function get(path) {
  const r = await fetch(base + path);
  assert.equal(r.status, 200);
  return r.json();
}
const post = body => fetch(base + 'contactos', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });

test('salud, marca y preflight del formulario', async () => {
  assert.deepEqual(await get('salud'), { estado: 'ok', version: '1.1.0' });
  const marca = await get('marca');
  assert.equal(marca.nombre, 'KORA');
  assert.equal(marca.eslogan, 'Soluciones modulares para espacios más habitables');
  assert.match(marca.contacto.direccion, /Surco, Lima/);
  assert.match(marca.descripcion, /todo el Perú/);
  assert.equal(marca.cifras.length, 4);
  assert.match(marca.contacto.whatsapp, /^51\d+$/);
  const origin = 'http://localhost:5173';
  const r = await fetch(base + 'contactos', { method: 'OPTIONS', headers: { Origin: origin, 'Access-Control-Request-Method': 'POST' } });
  assert.equal(r.status, 204);
  assert.equal(r.headers.get('Access-Control-Allow-Origin'), origin);
});
test('portafolio ordenado, filtros y detalle por slug', async () => {
  const {datos, total} = await get('proyectos');
  assert.equal(total, 12);
  assert.equal(datos.length, total);
  assert.deepEqual(datos.map(p => p.anio), datos.map(p => p.anio).sort((a,b) => b-a));
  assert.ok(datos.filter(p => p.destacado).length >= 4);
  for (const categoria of ['conceptual','academico','concurso','realizado']) {
    const lista = await get('proyectos?categoria=' + categoria);
    assert.equal(lista.total, 3);
    assert.deepEqual(lista.datos, datos.filter(p => p.categoria === categoria));
    for (const destacado of [true, false]) {
      const filtrado = await get(`proyectos?categoria=${categoria}&destacado=${destacado}`);
      const esperado = lista.datos.filter(p => p.destacado === destacado);
      assert.deepEqual(filtrado, { datos: esperado, total: esperado.length });
    }
  }
  assert.equal(new Set(datos.map(p => p.imagenes[0].url)).size, 12);
  assert.deepEqual(new Set(datos.map(p => p.ubicacion.split(', ').at(-1))),
    new Set(['Lima', 'Arequipa', 'Trujillo', 'Piura', 'Cusco', 'Ica']));
  for (const p of datos) {
    assert.deepEqual(await get('proyectos/' + p.slug), p);
    assert.match(p.titulo, /terraza|azotea/i);
    assert.equal(p.imagenes.length, 1);
    const [imagen] = p.imagenes;
    assert.equal(imagen.url, `/proyectos/${p.slug}.jpg`);
    assert.equal(imagen.tipo, p.categoria === 'realizado' ? 'foto' : 'render');
    assert.ok(imagen.alt.includes(p.titulo));
    if (p.categoria === 'concurso') assert.ok(p.reconocimiento);
  }
});
test('errores de filtros y recursos inexistentes', async () => {
  for (const [path,status] of [['proyectos?categoria=otra',400],['proyectos?destacado=si',400],['proyectos/ausente',404],['ausente',404]]) {
    const r = await fetch(base + path);
    assert.equal(r.status,status);
    const error = await r.json();
    assert.ok(error.codigo && error.mensaje);
  }
});
test('testimonios y pasos de proceso', async () => {
  const testimonios = (await get('testimonios')).datos;
  assert.equal(testimonios.length,6);
  assert.ok(testimonios.every(t => t.calificacion >= 1 && t.calificacion <= 5));
  const cargos = [/presidenta de junta/i, /padre de familia/i, /dueña.*restaurante/i, /jubilado/i,
    /administradora.*condominio/i, /arquitecto.*docente.*jurado/i];
  const slugs = new Set((await get('proyectos')).datos.map(p => p.slug));
  testimonios.forEach((t, i) => {
    assert.equal(t.foto, '/testimonios/t' + (i + 1) + '.jpg');
    assert.match(t.cargo, cargos[i]);
    assert.ok(t.proyectoSlug === null || slugs.has(t.proyectoSlug));
  });
  const pasos = (await get('proceso')).datos;
  assert.deepEqual(pasos.map(p => p.orden), [1, 2, 3, 4, 5]);
  assert.deepEqual(pasos.map(p => p.titulo), ['Estudio previo', 'Diseño personalizado',
    'Fabricación', 'Instalación', 'Garantía y mantenimiento']);
});
test('contactos inválidos devuelven errores por campo sin guardarse', async () => {
  const r = await post({ nombre:'A', correo:'sin-arroba', mensaje:'corto', telefono:123, tipoProyecto:'local', areaAproximada:'x'.repeat(21) });
  assert.equal(r.status,422);
  const error = await r.json();
  assert.ok(error.codigo && error.mensaje);
  assert.deepEqual(error.detalles.map(d => d.campo).sort(), ['areaAproximada','correo','mensaje','nombre','telefono','tipoProyecto']);
  assert.deepEqual(JSON.parse(await readFile(archivo,'utf8')), []);
});
test('dos solicitudes simultáneas conservan sus datos y acuses', async () => {
  const datos = { nombre:'María', mensaje:'Quisiera cotizar mi terraza.', correo:'maria@example.com' };
  const solicitudes = [datos, { ...datos, nombre:'José', tipoProyecto:'edificio', telefono:'954000123', areaAproximada:'45 m²' }];
  const respuestas = await Promise.all(solicitudes.map(post));
  const registros = JSON.parse(await readFile(archivo,'utf8'));
  assert.equal(registros.length,2);
  for (const [i,r] of respuestas.entries()) {
    assert.equal(r.status,201);
    const {id,mensaje,creadoEn} = await r.json();
    assert.ok(id && mensaje);
    assert.equal(new Date(creadoEn).toISOString(), creadoEn);
    assert.deepEqual(registros.find(c => c.id === id), { ...solicitudes[i], id, creadoEn });
  }
});
