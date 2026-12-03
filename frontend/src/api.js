// Único cliente de la API (contrato: ../contracts/openapi.yaml)
const BASE = '/api/v1'

async function pedir(ruta, opciones) {
  const res = await fetch(BASE + ruta, {
    headers: { 'Content-Type': 'application/json' },
    ...opciones,
  })
  const datos = await res.json().catch(() => null)
  if (!res.ok) {
    const error = new Error(datos?.mensaje || 'Error de conexión')
    error.detalles = datos?.detalles || []
    throw error
  }
  return datos
}

export const api = {
  marca: () => pedir('/marca'),
  proyectos: (categoria) => pedir('/proyectos' + (categoria ? `?categoria=${categoria}` : '')),
  proyecto: (slug) => pedir(`/proyectos/${encodeURIComponent(slug)}`),
  testimonios: () => pedir('/testimonios'),
  proceso: () => pedir('/proceso'),
  enviarContacto: (cuerpo) => pedir('/contactos', { method: 'POST', body: JSON.stringify(cuerpo) }),
}
