// Identidad KORA: logo vectorial, íconos de línea y datos fijos de la web
export function LogoKora({ claro = false, alto = 30 }) {
  const c = claro ? '#F6F1EA' : '#1B252C'
  return (
    <svg viewBox="0 0 300 100" height={alto} role="img" aria-label="KORA">
      <g fill="none" stroke={c} strokeWidth="15" strokeLinecap="butt" strokeLinejoin="miter">
        <path d="M14 10v80M70 10 26 50l44 40" />
        <circle cx="122" cy="50" r="33" />
        <path d="M172 90V22a12 12 0 0 1 12-12h20a19 19 0 0 1 0 38h-24l30 42" />
      </g>
      <path d="M262 8 296 92h-16L262 46 244 92h-16z" fill={c} />
      <path d="M262 66 273 92h-22z" fill="#C6A477" />
    </svg>
  )
}

const trazos = {
  sol: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
  termometro: <><path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0Z" /><path d="M12 9v7" /></>,
  capas: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 13 9 5 9-5" /><path d="m3 17.5 9 5 9-5" /></>,
  modulo: <><rect x="3" y="3" width="8" height="8" rx="1" /><rect x="13" y="3" width="8" height="8" rx="1" /><rect x="3" y="13" width="8" height="8" rx="1" /><path d="M17 13v8m-4-4h8" /></>,
  reloj: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  escudo: <><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z" /><path d="m9 12 2 2 4-4" /></>,
  lupa: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
  regla: <><path d="m3 17 14-14 4 4L7 21H3v-4Z" /><path d="m7 13 2 2m1-5 2 2m1-5 2 2" /></>,
  fabrica: <><path d="M3 21V10l6 3V10l6 3V6l6 3v12H3Z" /><path d="M7 17h2m4 0h2" /></>,
  llave: <><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-.7-.7-2.5 2.5-2.5Z" /></>,
  check: <><circle cx="12" cy="12" r="9" /><path d="m8 12 3 3 5-6" /></>,
  pin: <><path d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" /><circle cx="12" cy="9" r="2.5" /></>,
  telefono: <><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z" /></>,
  correo: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  flecha: <><path d="M5 12h14m-6-6 6 6-6 6" /></>,
  premio: <><circle cx="12" cy="9" r="6" /><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7" /></>,
  aire: <><path d="M3 8h11a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h8" /></>,
  cerrar: <><path d="M6 6l12 12M18 6 6 18" /></>,
  calendario: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4m8-4v4" /></>,
  area: <><path d="M3 3h6M3 3v6m18-6h-6m6 0v6M3 21h6m-6 0v-6m18 6h-6m6 0v-6" /></>,
  caja: <><path d="m3 7 9-4 9 4v10l-9 4-9-4V7Z" /><path d="m3 7 9 4 9-4M12 11v10" /></>,
  menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
}

export function Icono({ nombre, tam = 24, grosor = 1.6, className = '' }) {
  return (
    <svg className={'icono ' + className} viewBox="0 0 24 24" width={tam} height={tam} fill="none" stroke="currentColor" strokeWidth={grosor} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {trazos[nombre]}
    </svg>
  )
}

export const SOCIOS = [
  { nombre: 'Milton Capcha Placencia', rol: 'Socio · Dirección de proyectos', foto: '/socios/milton.jpg', valor: 'Organización' },
  { nombre: 'Abraham Arotinco Limaco', rol: 'Socio · Relación con clientes', foto: '/socios/abraham.jpg', valor: 'Comunicación' },
  { nombre: 'Rodolfo Azula Medina', rol: 'Socio · Diseño e innovación', foto: '/socios/rodolfo.jpg', valor: 'Creatividad' },
  { nombre: 'Rubi Vilca Vásquez', rol: 'Socia · Ingeniería y producción', foto: '/socios/rubi.jpg', valor: 'Cooperación' },
  { nombre: 'Jamely Eslava Sarmiento', rol: 'Socia · Planificación y calidad', foto: '/socios/jamely.jpg', valor: 'Respeto' },
]

// Clientes (logos oficiales; uso solo para la exposición, la web no se publica)
export const CLIENTES = [
  { nombre: 'Los Portales', logo: '/clientes/losportales.svg' },
  { nombre: 'Besco', logo: '/clientes/besco.svg' },
  { nombre: 'Imagina', logo: '/clientes/imagina.svg' },
  { nombre: 'Menorca', logo: '/clientes/menorca.svg' },
  { nombre: 'Edifica', logo: '/clientes/edifica.svg' },
  { nombre: 'Marcan', logo: '/clientes/marcan.svg' },
]
