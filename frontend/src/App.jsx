import { useCallback, useEffect, useRef, useState } from 'react'
import { api } from './api.js'
import { CLIENTES, Icono, LogoKora, SOCIOS } from './marca.jsx'

const CATEGORIAS = [
  { id: 'realizado', nombre: 'Realizados' },
  { id: 'conceptual', nombre: 'Conceptuales 3D' },
  { id: 'concurso', nombre: 'Concursos' },
  { id: 'academico', nombre: 'Académicos' },
]
const nombreCategoria = (id) => CATEGORIAS.find((c) => c.id === id)?.nombre ?? id
const respaldo = (e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/hero.jpg' }

// Aparece al entrar en pantalla
function useRevelar() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add('visible'), obs.unobserve(e.target))),
      { threshold: 0.15 },
    )
    const mirar = () => document.querySelectorAll('.revelar:not(.visible)').forEach((el) => obs.observe(el))
    mirar()
    const mo = new MutationObserver(mirar)
    mo.observe(document.body, { childList: true, subtree: true })
    return () => { obs.disconnect(); mo.disconnect() }
  }, [])
}

function Contador({ valor }) {
  const ref = useRef(null)
  const [texto, setTexto] = useState(valor.replace(/\d+/, '0'))
  useEffect(() => {
    const n = parseInt(valor.match(/\d+/)?.[0] ?? '0', 10)
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      obs.disconnect()
      const t0 = performance.now()
      const paso = (t) => {
        const p = Math.min((t - t0) / 1400, 1)
        setTexto(valor.replace(/\d+/, Math.round(n * (1 - Math.pow(1 - p, 3)))))
        if (p < 1) requestAnimationFrame(paso)
      }
      requestAnimationFrame(paso)
    })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [valor])
  return <strong ref={ref}>{texto}</strong>
}

function Encabezado() {
  const [abierto, setAbierto] = useState(false)
  const [solido, setSolido] = useState(false)
  useEffect(() => {
    const f = () => setSolido(window.scrollY > 60)
    f(); window.addEventListener('scroll', f)
    return () => window.removeEventListener('scroll', f)
  }, [])
  const enlaces = [['#sistema', 'Sistema'], ['#portafolio', 'Proyectos'], ['#proceso', 'Proceso'], ['#equipo', 'Equipo'], ['#testimonios', 'Clientes']]
  return (
    <header className={'nav' + (solido ? ' nav--solido' : '')}>
      <div className="contenedor nav__fila">
        <a href="#inicio" aria-label="KORA, inicio"><LogoKora claro={!solido && !abierto} alto={26} /></a>
        <nav className={'nav__enlaces' + (abierto ? ' abierto' : '')}>
          {enlaces.map(([h, t]) => <a key={h} href={h} onClick={() => setAbierto(false)}>{t}</a>)}
          <a href="#contacto" className="boton boton--arena" onClick={() => setAbierto(false)}>Cotizar</a>
        </nav>
        <button className="nav__menu" aria-label="Menú" onClick={() => setAbierto(!abierto)}><Icono nombre={abierto ? 'cerrar' : 'menu'} /></button>
      </div>
    </header>
  )
}

function Hero({ marca }) {
  const fondo = useRef(null)
  useEffect(() => {
    const f = () => fondo.current && (fondo.current.style.transform = `translateY(${window.scrollY * 0.25}px) scale(1.08)`)
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <section id="inicio" className="hero">
      <div className="hero__fondo" ref={fondo} />
      <div className="hero__velo" />
      <div className="contenedor hero__contenido">
        <p className="hero__sobre entrar" style={{ '--d': '0s' }}>Sistema modular prefabricado de cubierta térmica para terrazas</p>
        <h1 className="entrar" style={{ '--d': '.12s' }}>Terrazas que se<br />pueden <span>habitar</span>.</h1>
        <p className="hero__texto entrar" style={{ '--d': '.24s' }}>{marca?.eslogan ?? 'Soluciones modulares para espacios más habitables'}. Diseñamos, fabricamos e instalamos cubiertas que frenan el sol y devuelven la azotea a tu edificio.</p>
        <div className="hero__acciones entrar" style={{ '--d': '.36s' }}>
          <a href="#contacto" className="boton boton--arena">Solicitar estudio previo <Icono nombre="flecha" tam={18} /></a>
          <a href="#portafolio" className="boton boton--linea">Ver proyectos</a>
        </div>
        <ul className="hero__sellos entrar" style={{ '--d': '.48s' }}>
          <li>Confort térmico</li><li>Vivienda multifamiliar</li><li>Ciudades más habitables</li>
        </ul>
      </div>
      <a href="#clientes" className="hero__bajar" aria-label="Seguir"><span /></a>
    </section>
  )
}

function Clientes() {
  const fila = [...CLIENTES, ...CLIENTES, ...CLIENTES]
  return (
    <section id="clientes" className="clientes">
      <p className="clientes__titulo">Constructoras e inmobiliarias que confían en KORA</p>
      <div className="marquesina">
        <div className="marquesina__pista">
          {fila.map((c, i) => <img key={i} className="cliente" src={c.logo} alt={c.nombre} />)}
        </div>
      </div>
    </section>
  )
}

function Cifras({ marca }) {
  if (!marca?.cifras?.length) return null
  return (
    <section className="cifras contenedor">
      {marca.cifras.map((c, i) => (
        <div key={c.etiqueta} className="cifra revelar" style={{ '--d': `${i * 0.08}s` }}>
          <Contador valor={c.valor} />
          <span>{c.etiqueta}</span>
        </div>
      ))}
    </section>
  )
}

const CAPAS = [
  { nombre: 'Superficie reflectante', detalle: 'Acabado de alta reflectancia solar: rebota la radiación antes de que se convierta en calor.', icono: 'sol', color: '#F6F1EA' },
  { nombre: 'Cámara de aire ventilada', detalle: 'Separación interna que disipa la carga térmica por convección natural.', icono: 'aire', color: '#C6A477' },
  { nombre: 'Aislante térmico', detalle: 'Núcleo que reduce la transmisión de calor hacia la terraza y el último piso.', icono: 'capas', color: '#8A9A7B' },
  { nombre: 'Perfil estructural', detalle: 'Bastidor ligero y estandarizado: se ensambla sin obras mayores.', icono: 'modulo', color: '#1B252C' },
]

function Sistema() {
  const [activa, setActiva] = useState(0)
  return (
    <section id="sistema" className="seccion sistema">
      <div className="contenedor sistema__grilla">
        <div className="revelar">
          <span className="sobretitulo">El sistema KORA</span>
          <h2>Cuatro capas.<br />Un solo módulo.</h2>
          <p className="entrada">Las terrazas expuestas al sol acumulan calor y lo transmiten al último nivel. Nuestro módulo prefabricado integra tres estrategias térmicas en una pieza que se repite y se adapta a cualquier azotea.</p>
          <ol className="capas">
            {CAPAS.map((c, i) => (
              <li key={c.nombre} className={activa === i ? 'activa' : ''} onMouseEnter={() => setActiva(i)} onClick={() => setActiva(i)}>
                <span className="capas__num">0{i + 1}</span>
                <div><h3>{c.nombre}</h3><p>{c.detalle}</p></div>
                <Icono nombre={c.icono} tam={22} />
              </li>
            ))}
          </ol>
        </div>
        <div className="escena revelar" style={{ '--d': '.15s' }} aria-hidden="true">
          <div className="modulo3d">
            {CAPAS.map((c, i) => (
              <div key={c.nombre} className={'losa losa--' + i + (activa === i ? ' activa' : '')} style={{ '--z': `${(3 - i) * 46}px`, '--c': c.color }}>
                <span className="losa__cara losa__cara--sup" />
                <span className="losa__cara losa__cara--fre" />
                <span className="losa__cara losa__cara--lat" />
              </div>
            ))}
            <span className="rayo rayo--1" /><span className="rayo rayo--2" /><span className="rayo rayo--3" />
          </div>
          <div className="escena__dato"><Icono nombre="termometro" tam={20} /> Menos calor bajo la cubierta</div>
          <img className="escena__render" src="/modulo-capas.jpg" alt="" loading="lazy" />
        </div>
      </div>
    </section>
  )
}

function Portafolio({ onAbrir }) {
  const [categoria, setCategoria] = useState('realizado')
  const [proyectos, setProyectos] = useState(null)
  const [error, setError] = useState(null)
  useEffect(() => {
    setProyectos(null); setError(null)
    api.proyectos(categoria).then((r) => setProyectos(r.datos)).catch((e) => setError(e.message))
  }, [categoria])
  return (
    <section id="portafolio" className="seccion seccion--piedra">
      <div className="contenedor">
        <div className="cabecera revelar">
          <div><span className="sobretitulo">Portafolio</span><h2>Azoteas recuperadas<br />en todo el Perú</h2></div>
          <div className="pestanas" role="tablist">
            {CATEGORIAS.map((c) => (
              <button key={c.id} role="tab" aria-selected={categoria === c.id} className={categoria === c.id ? 'activa' : ''} onClick={() => setCategoria(c.id)}>{c.nombre}</button>
            ))}
          </div>
        </div>
        {error && <p className="aviso">No pudimos cargar los proyectos ({error}).</p>}
        <div className="obras">
          {!proyectos && !error && [0, 1, 2].map((i) => <div key={i} className="obra esqueleto" />)}
          {proyectos?.map((p, i) => (
            <button key={p.slug} className={'obra revelar obra--' + (i % 5)} style={{ '--d': `${(i % 3) * 0.08}s` }} onClick={() => onAbrir(p.slug)}>
              <div className="obra__img"><img src={p.imagenes[0]?.url} alt={p.imagenes[0]?.alt} loading="lazy" onError={respaldo} /></div>
              <div className="obra__pie">
                <div>
                  <h3>{p.titulo}</h3>
                  <span><Icono nombre="pin" tam={14} /> {p.ubicacion} · {p.anio}</span>
                </div>
                <span className="obra__ir"><Icono nombre="flecha" tam={18} /></span>
              </div>
              {p.reconocimiento && <span className="sello"><Icono nombre="premio" tam={14} /> {p.reconocimiento}</span>}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

function DetalleProyecto({ slug, onCerrar }) {
  const [p, setP] = useState(null)
  const [img, setImg] = useState(0)
  useEffect(() => {
    api.proyecto(slug).then(setP)
    const tecla = (e) => e.key === 'Escape' && onCerrar()
    window.addEventListener('keydown', tecla)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', tecla); document.body.style.overflow = '' }
  }, [slug, onCerrar])
  return (
    <div className="modal" onClick={onCerrar}>
      <div className="modal__caja" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <button className="modal__cerrar" onClick={onCerrar} aria-label="Cerrar"><Icono nombre="cerrar" tam={20} /></button>
        {!p ? <div className="esqueleto" style={{ height: 460 }} /> : (
          <>
            <div className="modal__galeria">
              <img key={img} src={p.imagenes[img]?.url} alt={p.imagenes[img]?.alt} onError={respaldo} />
              <span className="etiqueta-img">{p.imagenes[img]?.tipo}</span>
              {p.imagenes.length > 1 && (
                <div className="miniaturas">
                  {p.imagenes.map((im, i) => <button key={i} className={i === img ? 'activa' : ''} onClick={() => setImg(i)}><img src={im.url} alt="" onError={respaldo} /></button>)}
                </div>
              )}
            </div>
            <div className="modal__texto">
              <span className="sobretitulo">{nombreCategoria(p.categoria)}</span>
              <h2>{p.titulo}</h2>
              {p.reconocimiento && <span className="sello sello--estatico"><Icono nombre="premio" tam={14} /> {p.reconocimiento}</span>}
              <p>{p.descripcion}</p>
              <dl className="datos">
                <div><dt><Icono nombre="pin" tam={16} /> Ubicación</dt><dd>{p.ubicacion}</dd></div>
                <div><dt><Icono nombre="calendario" tam={16} /> Año</dt><dd>{p.anio}</dd></div>
                <div><dt><Icono nombre="area" tam={16} /> Área</dt><dd>{p.area}</dd></div>
              </dl>
              <div className="chips">{p.etiquetas.map((e) => <span key={e}>{e}</span>)}</div>
              <a href="#contacto" className="boton boton--oscuro" onClick={onCerrar}>Quiero un proyecto así <Icono nombre="flecha" tam={18} /></a>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

const ICONOS_PASO = ['lupa', 'regla', 'fabrica', 'llave', 'escudo', 'check']

function Proceso() {
  const [pasos, setPasos] = useState([])
  useEffect(() => { api.proceso().then((r) => setPasos(r.datos)).catch(() => {}) }, [])
  return (
    <section id="proceso" className="seccion proceso">
      <div className="contenedor">
        <div className="cabecera revelar">
          <div><span className="sobretitulo">Transparencia</span><h2>Así trabajamos,<br />paso a paso</h2></div>
          <p className="entrada">Sabes qué ocurre en cada etapa, cuánto dura y qué recibes. El presupuesto es cerrado y cualquier cambio se aprueba contigo por escrito.</p>
        </div>
        <ol className="pasos">
          {pasos.map((p, i) => (
            <li key={p.orden} className="paso revelar" style={{ '--d': `${i * 0.1}s` }}>
              <div className="paso__ilus">
                <img src={`/iso/iso-0${Math.min(i + 1, 4)}.png`} alt="" onError={(e) => { e.currentTarget.style.display = 'none' }} />
                <span className="paso__icono"><Icono nombre={ICONOS_PASO[i] ?? 'check'} tam={26} /></span>
              </div>
              <span className="paso__num">{String(p.orden).padStart(2, '0')}</span>
              <h3>{p.titulo}</h3>
              <p>{p.descripcion}</p>
              <div className="paso__meta">
                <span><Icono nombre="reloj" tam={15} /> {p.duracion}</span>
                <span><Icono nombre="caja" tam={15} /> {p.entregable}</span>
              </div>
            </li>
          ))}
        </ol>
        <div className="proceso__video revelar">
          <div className="proceso__video-texto">
            <span className="sobretitulo">En 1 minuto</span>
            <h3>Mira el proceso completo</h3>
            <p>Del estudio previo a la garantía: cómo convertimos una azotea calurosa en una terraza que se usa todo el año.</p>
          </div>
          <video src="/video/kora-proceso.mp4" poster="/video/kora-proceso.jpg" controls preload="metadata" playsInline />
        </div>
      </div>
    </section>
  )
}

function Equipo() {
  return (
    <section id="equipo" className="seccion seccion--oscura equipo">
      <div className="contenedor">
        <div className="cabecera revelar">
          <div><span className="sobretitulo sobretitulo--claro">Socios</span><h2>Las personas<br />detrás de KORA</h2></div>
          <p className="entrada">Un equipo de arquitectura y gestión que diseña, fabrica e instala con la misma mano. Cada socio responde por una parte del proceso.</p>
        </div>
        <div className="socios">
          {SOCIOS.map((s, i) => (
            <figure key={s.nombre} className="socio revelar" style={{ '--d': `${i * 0.08}s` }}>
              <div className="socio__foto"><img src={s.foto} alt={s.nombre} loading="lazy" /></div>
              <figcaption>
                <b>{s.nombre}</b>
                <span>{s.rol}</span>
                <small>{s.valor}</small>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

function Retrato({ t, className }) {
  const [falla, setFalla] = useState(false)
  if (!t.foto || falla) return <span className={className + ' retrato-iniciales'}>{t.nombre.split(' ').map((n) => n[0]).slice(0, 2).join('')}</span>
  return <img className={className} src={t.foto} alt={t.nombre} onError={() => setFalla(true)} />
}

function Testimonios() {
  const [datos, setDatos] = useState([])
  const [i, setI] = useState(0)
  useEffect(() => { api.testimonios().then((r) => setDatos(r.datos)).catch(() => {}) }, [])
  useEffect(() => {
    if (!datos.length) return
    const t = setInterval(() => setI((x) => (x + 1) % datos.length), 6500)
    return () => clearInterval(t)
  }, [datos])
  const t = datos[i]
  return (
    <section id="testimonios" className="seccion testimonios">
      <div className="contenedor">
        <span className="sobretitulo revelar">Recomendaciones</span>
        {t && (
          <div className="testimonio revelar">
            <div className="testimonio__foto" key={'f' + i}>
              <Retrato t={t} className="retrato" />
            </div>
            <div key={'t' + i} className="testimonio__texto">
              <div className="estrellas" aria-label={`${t.calificacion} de 5`}>{'★'.repeat(t.calificacion)}<span>{'★'.repeat(5 - t.calificacion)}</span></div>
              <blockquote>“{t.texto}”</blockquote>
              <p><b>{t.nombre}</b> · {t.cargo}</p>
            </div>
          </div>
        )}
        <div className="puntos">
          {datos.map((d, k) => (
            <button key={d.id} className={k === i ? 'activo' : ''} onClick={() => setI(k)} aria-label={`Testimonio de ${d.nombre}`}>
              <Retrato t={d} className="retrato" />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

function Mision() {
  return (
    <section className="seccion seccion--piedra mision">
      <div className="contenedor mision__grilla">
        <div className="mision__img revelar"><img src="/render/terraza-03.jpg" alt="Terraza con cubierta modular KORA" loading="lazy" /></div>
        <div className="mision__texto">
          <div className="revelar">
            <span className="sobretitulo">Misión</span>
            <p>Diseñar e implementar sistemas modulares para terrazas que mejoren el confort térmico y el aprovechamiento de los espacios exteriores, mediante un estudio previo de las condiciones de cada proyecto.</p>
          </div>
          <div className="revelar" style={{ '--d': '.1s' }}>
            <span className="sobretitulo">Visión</span>
            <p>Ser una empresa referente en soluciones modulares para terrazas, reconocida por transformar espacios exteriores en ambientes confortables, funcionales y adaptables, y contribuir a ciudades más habitables.</p>
          </div>
          <div className="nombre-marca revelar" style={{ '--d': '.2s' }}>
            <LogoKora alto={40} />
            <p><b>KORA</b> nace de <i>core</i>, núcleo: el corazón aislante de cada módulo. La A dibuja una cubierta a dos aguas y su triángulo arena es el sol que dejamos afuera.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Contacto({ marca }) {
  const vacio = { nombre: '', correo: '', telefono: '', tipoProyecto: 'edificio', areaAproximada: '', mensaje: '' }
  const [form, setForm] = useState(vacio)
  const [estado, setEstado] = useState({ tipo: 'inicial' })
  const cambiar = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const enviar = async (e) => {
    e.preventDefault()
    setEstado({ tipo: 'enviando' })
    const cuerpo = Object.fromEntries(Object.entries(form).filter(([, v]) => v !== ''))
    try {
      const r = await api.enviarContacto(cuerpo)
      setEstado({ tipo: 'ok', mensaje: r.mensaje }); setForm(vacio)
    } catch (err) {
      setEstado({ tipo: 'error', mensaje: err.message, detalles: err.detalles })
    }
  }
  const errorDe = (c) => estado.detalles?.find((d) => d.campo === c)?.mensaje
  const c = marca?.contacto
  return (
    <section id="contacto" className="seccion contacto">
      <div className="contenedor contacto__grilla">
        <div className="contacto__info revelar">
          <span className="sobretitulo sobretitulo--claro">Contacto</span>
          <h2>Empecemos por<br />tu azotea.</h2>
          <p>Cuéntanos el espacio que quieres techar. Coordinamos una visita de estudio previo sin costo en Lima y evaluamos proyectos en todo el Perú.</p>
          {c && (
            <ul>
              <li><Icono nombre="telefono" tam={20} /><a href={`tel:${c.telefono}`}>{c.telefono}</a></li>
              <li><Icono nombre="correo" tam={20} /><a href={`mailto:${c.correo}`}>{c.correo}</a></li>
              <li><Icono nombre="pin" tam={20} />{c.direccion}</li>
            </ul>
          )}
        </div>
        <form className="formulario revelar" style={{ '--d': '.1s' }} onSubmit={enviar} noValidate>
          <div className="fila">
            <Campo n="nombre" e="Nombre" v={form.nombre} f={cambiar} err={errorDe('nombre')} req />
            <Campo n="correo" e="Correo" t="email" v={form.correo} f={cambiar} err={errorDe('correo')} req />
          </div>
          <div className="fila">
            <Campo n="telefono" e="Teléfono" v={form.telefono} f={cambiar} err={errorDe('telefono')} />
            <label className="campo"><span>Tipo de proyecto</span>
              <select name="tipoProyecto" value={form.tipoProyecto} onChange={cambiar}>
                <option value="edificio">Edificio / junta de propietarios</option>
                <option value="vivienda">Vivienda</option>
                <option value="comercial">Comercial</option>
                <option value="otro">Otro</option>
              </select>
            </label>
          </div>
          <Campo n="areaAproximada" e="Área aproximada de la terraza (m²)" v={form.areaAproximada} f={cambiar} err={errorDe('areaAproximada')} />
          <label className="campo"><span>Mensaje *</span>
            <textarea name="mensaje" rows="4" value={form.mensaje} onChange={cambiar} placeholder="Ej.: Somos la junta de un edificio en Surco y queremos techar 80 m² de azotea." aria-invalid={!!errorDe('mensaje')} />
            {errorDe('mensaje') && <small className="error">{errorDe('mensaje')}</small>}
          </label>
          <button className="boton boton--arena boton--ancho" disabled={estado.tipo === 'enviando'}>
            {estado.tipo === 'enviando' ? 'Enviando…' : <>Enviar solicitud <Icono nombre="flecha" tam={18} /></>}
          </button>
          {estado.tipo === 'ok' && <p className="aviso aviso--ok"><Icono nombre="check" tam={18} /> {estado.mensaje}</p>}
          {estado.tipo === 'error' && <p className="aviso">{estado.mensaje}</p>}
        </form>
      </div>
    </section>
  )
}

function Campo({ n, e, v, f, err, t = 'text', req }) {
  return (
    <label className="campo">
      <span>{e}{req && ' *'}</span>
      <input name={n} type={t} value={v} onChange={f} aria-invalid={!!err} />
      {err && <small className="error">{err}</small>}
    </label>
  )
}

function Pie({ marca }) {
  return (
    <footer className="pie">
      <div className="contenedor pie__fila">
        <div>
          <LogoKora claro alto={30} />
          <p>Soluciones modulares para espacios más habitables.</p>
        </div>
        <nav>
          <a href="#sistema">Sistema</a><a href="#portafolio">Proyectos</a><a href="#proceso">Proceso</a><a href="#equipo">Equipo</a><a href="#contacto">Contacto</a>
        </nav>
        <div className="pie__redes">
          {marca?.contacto?.redes?.map((r) => <a key={r.red} href={r.url} target="_blank" rel="noreferrer">{r.red}</a>)}
        </div>
      </div>
      <div className="contenedor pie__legal">© {new Date().getFullYear()} KORA Soluciones Modulares · Lima, Perú</div>
    </footer>
  )
}

export default function App() {
  const [marca, setMarca] = useState(null)
  const [slug, setSlug] = useState(null)
  const cerrar = useCallback(() => setSlug(null), [])
  useRevelar()
  useEffect(() => { api.marca().then(setMarca).catch(() => {}) }, [])
  const wa = marca?.contacto?.whatsapp
  return (
    <>
      <Encabezado />
      <main>
        <Hero marca={marca} />
        <Clientes />
        <Cifras marca={marca} />
        <Sistema />
        <Portafolio onAbrir={setSlug} />
        <Proceso />
        <Equipo />
        <Testimonios />
        <Mision />
        <Contacto marca={marca} />
      </main>
      <Pie marca={marca} />
      {wa && (
        <a className="whatsapp" href={`https://wa.me/${wa}?text=${encodeURIComponent('Hola KORA, quiero información sobre una cubierta para mi terraza.')}`} target="_blank" rel="noreferrer" aria-label="Escríbenos por WhatsApp">
          <svg viewBox="0 0 24 24" width="26" height="26" fill="#fff" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3Z" /></svg>
        </a>
      )}
      {slug && <DetalleProyecto slug={slug} onCerrar={cerrar} />}
    </>
  )
}
