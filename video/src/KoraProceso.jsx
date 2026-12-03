import {AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';

const C = {carbon:'#1B252C', carbon2:'#121A1F', arena:'#C6A477', crema:'#F6F1EA', piedra:'#ECE5DA', salvia:'#8A9A7B', gris:'#6B6F72'};
const titulo = {fontFamily:'Outfit, Segoe UI, sans-serif', fontWeight:600, letterSpacing:'-0.02em'};
const cuerpo = {fontFamily:'Inter, Segoe UI, sans-serif'};

// duración de cada escena = narración + respiro
const AUD = [7.6,12.57,9.78,7.53,6.88,8.05,7.0,5.03];
const DUR = AUD.map((s,i)=>Math.round((s + (i===7?1.6:0.7))*30));
const INI = DUR.map((_,i)=>DUR.slice(0,i).reduce((a,b)=>a+b,0));
export const TOTAL = DUR.reduce((a,b)=>a+b,0);

const useEntrada = (retraso=0) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  return spring({frame:f-retraso, fps, config:{damping:200}});
};
const Sube = ({retraso=0, dist=40, children, style}) => {
  const p = useEntrada(retraso);
  return <div style={{opacity:p, transform:`translateY(${(1-p)*dist}px)`, ...style}}>{children}</div>;
};
const Salida = ({dur, children}) => {
  const f = useCurrentFrame();
  const o = interpolate(f,[dur-10,dur],[1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  return <AbsoluteFill style={{opacity:o}}>{children}</AbsoluteFill>;
};
const Logo = ({claro=true, alto=60}) => {
  const c = claro ? C.crema : C.carbon;
  return (
    <svg viewBox="0 0 300 100" height={alto}>
      <g fill="none" stroke={c} strokeWidth="15"><path d="M14 10v80M70 10 26 50l44 40"/><circle cx="122" cy="50" r="33"/><path d="M172 90V22a12 12 0 0 1 12-12h20a19 19 0 0 1 0 38h-24l30 42"/></g>
      <path d="M262 8 296 92h-16L262 46 244 92h-16z" fill={c}/><path d="M262 66 273 92h-22z" fill={C.arena}/>
    </svg>
  );
};

// 1. Gancho
const Intro = ({dur}) => {
  const f = useCurrentFrame();
  const zoom = interpolate(f,[0,dur],[1.15,1.0]);
  return (
    <Salida dur={dur}>
      <AbsoluteFill style={{background:C.carbon}}>
        <Img src={staticFile('hero.jpg')} style={{width:'100%',height:'100%',objectFit:'cover',transform:`scale(${zoom})`,opacity:.55}}/>
        <AbsoluteFill style={{background:'linear-gradient(90deg, rgba(18,26,31,.92) 0%, rgba(18,26,31,.4) 65%, transparent)'}}/>
        <AbsoluteFill style={{padding:'0 140px',justifyContent:'center'}}>
          <Sube><Logo alto={56}/></Sube>
          <Sube retraso={10}><h1 style={{...titulo,color:C.crema,fontSize:104,lineHeight:1.02,margin:'40px 0 0',maxWidth:1050}}>¿Tu terraza es <span style={{color:C.arena}}>demasiado calurosa</span> para usarla?</h1></Sube>
          <Sube retraso={110}><p style={{...cuerpo,color:C.piedra,fontSize:36,marginTop:36,maxWidth:900}}>Cubiertas térmicas modulares para terrazas y azoteas.</p></Sube>
        </AbsoluteFill>
      </AbsoluteFill>
    </Salida>
  );
};

const PASOS = [
  {n:'01', t:'Estudio previo', d:'Visitamos tu terraza o azotea y medimos niveles, accesos y exposición al sol.', dur:'1 a 2 días', e:'Ficha de diagnóstico y plano de medidas', img:'iso/iso-01.png', r:'r/terraza-01.jpg'},
  {n:'02', t:'Diseño personalizado', d:'Revisamos contigo el modelo 3D, el presupuesto cerrado y el contrato.', dur:'3 a 5 días', e:'Modelo 3D, presupuesto y contrato', img:'iso/iso-02.png', r:'r/azotea-escalonada.jpg'},
  {n:'03', t:'Fabricación', d:'Preparamos los módulos en taller y verificamos sus medidas antes del despacho.', dur:'2 a 3 semanas', e:'Módulos revisados y listos para montaje', img:'iso/iso-03.png', r:'r/terraza-02.jpg'},
  {n:'04', t:'Instalación', d:'Montamos los módulos y revisamos contigo las uniones y el drenaje.', dur:'2 a 5 días', e:'Cubierta instalada y acta de entrega', img:'iso/iso-04.png', r:'r/terraza-los-sauces.jpg'},
  {n:'05', t:'Garantía y mantenimiento', d:'Entregamos la garantía y coordinamos la revisión de fijaciones y canaletas.', dur:'Según calendario', e:'Certificado de garantía y plan de mantenimiento', img:'iso/iso-04.png', r:'r/patio-las-retamas.jpg'},
];

const Progreso = ({activo}) => (
  <div style={{position:'absolute',left:140,right:140,bottom:80,display:'flex',gap:16}}>
    {PASOS.map((p,i)=>(
      <div key={i} style={{flex:1}}>
        <div style={{height:4,background:i<=activo?C.arena:'rgba(27,37,44,.15)',borderRadius:2}}/>
        <div style={{...cuerpo,fontSize:20,marginTop:12,color:i===activo?C.carbon:C.gris,fontWeight:i===activo?600:400}}>{p.n} · {p.t}</div>
      </div>
    ))}
  </div>
);

const Paso = ({i, dur, conCabecera}) => {
  const p = PASOS[i]; const f = useCurrentFrame();
  const off = conCabecera ? 95 : 0; // en el paso 1 primero aparece "Así trabajamos"
  const flota = Math.sin((f)/25)*10;
  const cab = !conCabecera ? 0 : interpolate(f,[0,15,off-12,off],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  return (
    <Salida dur={dur}>
      <AbsoluteFill style={{background:C.crema}}>
        {conCabecera && (
          <AbsoluteFill style={{justifyContent:'center',alignItems:'center',opacity:cab}}>
            <div style={{...cuerpo,color:C.arena,fontSize:26,letterSpacing:'.3em'}}>PROCESO TRANSPARENTE</div>
            <h1 style={{...titulo,color:C.carbon,fontSize:130,margin:'20px 0 0'}}>Así trabajamos, paso a paso</h1>
          </AbsoluteFill>
        )}
        <Sequence from={off} layout="none">
          <AbsoluteFill style={{flexDirection:'row',alignItems:'center',padding:'0 140px 120px'}}>
            <div style={{flex:1}}>
              <Sube><div style={{...titulo,color:C.arena,fontSize:180,lineHeight:1}}>{p.n}</div></Sube>
              <Sube retraso={6}><h2 style={{...titulo,color:C.carbon,fontSize:96,margin:'10px 0 24px',lineHeight:1.02}}>{p.t}</h2></Sube>
              <Sube retraso={14}><p style={{...cuerpo,color:C.gris,fontSize:36,lineHeight:1.45,maxWidth:820,margin:0}}>{p.d}</p></Sube>
              <Sube retraso={40} style={{display:'flex',gap:20,marginTop:44}}>
                <Chip icono="⏱" texto={p.dur}/>
                <Chip icono="▣" texto={p.e} oscuro/>
              </Sube>
            </div>
            <div style={{width:780,display:'flex',justifyContent:'center'}}>
              <PanelVisual p={p} flota={flota} cambio={Math.round((dur-off)*0.42)}/>
            </div>
          </AbsoluteFill>
          <Progreso activo={i}/>
        </Sequence>
      </AbsoluteFill>
    </Salida>
  );
};
const PanelVisual = ({p, flota, cambio}) => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const t = spring({frame:f-cambio, fps, config:{damping:200}, durationInFrames:25});
  const kb = interpolate(f,[cambio,cambio+260],[1.12,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  return (
    <div style={{position:'relative',width:780,height:640,display:'flex',alignItems:'center',justifyContent:'center'}}>
      <div style={{opacity:1-t,transform:`scale(${1-t*.1})`}}>
        <Escala><Img src={staticFile(p.img)} style={{width:700,transform:`translateY(${flota}px)`,filter:'drop-shadow(0 40px 40px rgba(27,37,44,.18))'}}/></Escala>
      </div>
      <div style={{position:'absolute',inset:0,borderRadius:28,overflow:'hidden',opacity:t,
        clipPath:`inset(${(1-t)*50}% 0 ${(1-t)*50}% 0 round 28px)`,boxShadow:'0 40px 80px rgba(27,37,44,.25)'}}>
        <Img src={staticFile(p.r)} style={{width:'100%',height:'100%',objectFit:'cover',transform:`scale(${kb})`}}/>
        <div style={{position:'absolute',left:24,bottom:24,...cuerpo,fontSize:20,color:C.crema,background:'rgba(27,37,44,.75)',padding:'10px 18px',borderRadius:999}}>Proyecto KORA</div>
      </div>
    </div>
  );
};
const Escala = ({children}) => { const p = useEntrada(4); return <div style={{transform:`scale(${.8+.2*p}) rotate(${(1-p)*-6}deg)`,opacity:p}}>{children}</div>; };
const Chip = ({icono,texto,oscuro}) => (
  <div style={{...cuerpo,display:'flex',alignItems:'center',gap:14,padding:'18px 28px',borderRadius:999,fontSize:26,
    background:oscuro?C.carbon:'transparent',color:oscuro?C.crema:C.carbon,border:`2px solid ${oscuro?C.carbon:C.arena}`}}>
    <span style={{color:C.arena}}>{icono}</span>{texto}
  </div>
);

// 7. Beneficios
const BEN = [
  {img:'r/comedor-del-anden.jpg', t:'Menos calor', d:'Paneles térmicos que reducen la temperatura bajo la cubierta.'},
  {img:'r/terraza-04.jpg', t:'Modular', d:'Se adapta a la forma y tamaño de tu terraza.'},
  {img:'r/mirador-del-valle.jpg', t:'Instalación rápida', d:'Montaje limpio en pocos días, sin obra pesada.'},
  {img:'r/terraza-los-sauces.jpg', t:'Presupuesto cerrado', d:'Sabes cuánto pagas desde el inicio.'},
];
const Beneficios = ({dur}) => (
  <Salida dur={dur}>
    <AbsoluteFill style={{background:C.carbon,padding:'110px 140px'}}>
      <Sube><div style={{...cuerpo,color:C.arena,fontSize:26,letterSpacing:'.3em'}}>POR QUÉ KORA</div></Sube>
      <Sube retraso={4}><h2 style={{...titulo,color:C.crema,fontSize:96,margin:'12px 0 50px'}}>Beneficios que se sienten</h2></Sube>
      <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:32}}>
        {BEN.map((b,i)=>(
          <Sube key={i} retraso={18+i*30} dist={60}>
            <div style={{height:520}}>
              <div style={{height:210,borderRadius:18,overflow:'hidden',marginBottom:28,borderBottom:`4px solid ${C.arena}`}}><Img src={staticFile(b.img)} style={{width:'100%',height:'100%',objectFit:'cover'}}/></div>
              <div style={{...titulo,color:C.arena,fontSize:40}}>0{i+1}</div>
              <div style={{...titulo,color:C.crema,fontSize:52,margin:'18px 0 18px',lineHeight:1.05}}>{b.t}</div>
              <div style={{...cuerpo,color:'rgba(246,241,234,.7)',fontSize:28,lineHeight:1.45}}>{b.d}</div>
            </div>
          </Sube>
        ))}
      </div>
    </AbsoluteFill>
  </Salida>
);

// 8. Cierre
const Cierre = ({dur}) => {
  const f = useCurrentFrame();
  const zoom = interpolate(f,[0,dur],[1,1.1],{easing:Easing.out(Easing.quad)});
  return (
    <AbsoluteFill style={{background:C.carbon2}}>
      <Img src={staticFile('terraza-03.jpg')} style={{width:'100%',height:'100%',objectFit:'cover',opacity:.35,transform:`scale(${zoom})`}}/>
      <AbsoluteFill style={{justifyContent:'center',alignItems:'center',textAlign:'center'}}>
        <Sube><Logo alto={130}/></Sube>
        <Sube retraso={12}><p style={{...titulo,fontWeight:400,color:C.crema,fontSize:56,margin:'50px 0 0'}}>Soluciones modulares para espacios más habitables</p></Sube>
        <Sube retraso={90}><div style={{...titulo,fontSize:34,marginTop:60,padding:'24px 56px',borderRadius:999,background:C.arena,color:C.carbon}}>Pide tu estudio previo · Lima y todo el Perú</div></Sube>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const ESC = [
  d=><Intro dur={d}/>, d=><Paso i={0} dur={d} conCabecera/>, d=><Paso i={1} dur={d}/>, d=><Paso i={2} dur={d}/>,
  d=><Paso i={3} dur={d}/>, d=><Paso i={4} dur={d}/>, d=><Beneficios dur={d}/>, d=><Cierre dur={d}/>,
];

export const KoraProceso = () => (
  <AbsoluteFill style={{background:C.carbon}}>
    {ESC.map((e,i)=>(
      <Sequence key={i} from={INI[i]} durationInFrames={DUR[i]}>
        {e(DUR[i])}
        <Audio src={staticFile(`audio/e${i}.wav`)}/>
      </Sequence>
    ))}
  </AbsoluteFill>
);
