// Único cliente de la API (contrato: ../contracts/openapi.yaml)
// En GitHub Pages (sin backend) lee los mismos datos desde archivos estáticos en /datos.
const BASE = '/api/v1'
const ESTATICO = import.meta.env.VITE_ESTATICO === '1'

// Las rutas de imágenes del backend empiezan con "/"; se vuelven relativas para servir bajo cualquier subcarpeta
const rel = (u) => (typeof u === 'string' && u.startsWith('/') ? u.slice(1) : u)
const normalizar = (x) => {
  if (Array.isArray(x)) return x.map(normalizar)
  if (x && typeof x === 'object') {
    const o = { ...x }
    if ('url' in o) o.url = rel(o.url)
    if ('foto' in o) o.foto = rel(o.foto)
    if (o.imagenes) o.imagenes = normalizar(o.imagenes)
    if (o.datos) o.datos = normalizar(o.datos)
    return o
  }
  return x
}

async function pedir(ruta, opciones) {
  const res = await fetch(BASE + ruta, { headers: { 'Content-Type': 'application/json' }, ...opciones })
  const datos = await res.json().catch(() => null)
  if (!res.ok) {
    const error = new Error(datos?.mensaje || 'Error de conexión')
    error.detalles = datos?.detalles || []
    throw error
  }
  return normalizar(datos)
}

const archivo = async (n) => normalizar(await (await fetch(`${import.meta.env.BASE_URL}datos/${n}.json`)).json())

const estatica = {
  marca: () => archivo('marca'),
  proyectos: async (categoria) => {
    const todos = await archivo('proyectos')
    const datos = categoria ? todos.filter((p) => p.categoria === categoria) : todos
    return { datos, total: datos.length }
  },
  proyecto: async (slug) => (await archivo('proyectos')).find((p) => p.slug === slug),
  testimonios: async () => ({ datos: await archivo('testimonios') }),
  proceso: async () => ({ datos: await archivo('proceso') }),
  enviarContacto: async () => ({ id: 'demo', mensaje: 'Gracias, te contactaremos en menos de 24 horas.', creadoEn: new Date().toISOString() }),
}

export const api = ESTATICO ? estatica : {
  marca: () => pedir('/marca'),
  proyectos: (categoria) => pedir('/proyectos' + (categoria ? `?categoria=${categoria}` : '')),
  proyecto: (slug) => pedir(`/proyectos/${encodeURIComponent(slug)}`),
  testimonios: () => pedir('/testimonios'),
  proceso: () => pedir('/proceso'),
  enviarContacto: (cuerpo) => pedir('/contactos', { method: 'POST', body: JSON.stringify(cuerpo) }),
}
