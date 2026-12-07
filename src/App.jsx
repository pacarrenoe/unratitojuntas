import {useEffect,useRef,useState} from 'react'
import {activities,art,defs,hero,community} from './activities.js'
import {whatsappUrl,instagram} from './config.js'

const key='ratito-favorites-v1'
const categories=['Todos','Conversación','Creatividad','Lectura','Aire libre']
const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
function loadFavorites(){
  try{const data=JSON.parse(localStorage.getItem(key)||'[]');return Array.isArray(data)?data.filter(id=>activities.some(a=>a.id===id)):[]}catch{return []}
}
function Logo(){
  return <a className="logo" href="#inicio" aria-label="Un ratito juntas"><span>un ratito<br/>juntas</span><span className="brand-flower" aria-hidden="true">✿</span></a>
}
function WhatsApp({activity,children,className=''}) {
  return <a className={'wa '+className} href={whatsappUrl(activity)} target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true"><path d="M20.8 11.8a8.8 8.8 0 0 1-13 7.7L3 21l1.4-4.8a8.8 8.8 0 1 1 16.4-4.4Z"/><path d="M9 7.5c-.6-.5-1.4.2-1.5 1.1-.2 2.7 3.4 6.6 6.2 7.1.8.1 2-.5 2-1.2 0-.4-2-1.4-2.4-1.3-.4.1-.6.8-1 .7-1.5-.5-3.1-2.1-3.4-3.6-.1-.4.7-.6.7-1 0-.3-.4-1.6-.6-1.8Z"/></svg>{children||'¡Quiero participar!'}</a>
}
function Art({activity}){
  return <svg viewBox="0 0 360 184" aria-hidden="true"><circle cx="180" cy="92" r="78" fill="#fbf5e9" opacity=".23"/><g dangerouslySetInnerHTML={{__html:art[activity.art]}}/></svg>
}
function Card({a,saved,toggle,open,index}){
  return <article className="event" style={{'--order':index}}><div className="event-art" style={{background:a.color}}><Art activity={a}/><button className="heart" aria-label={(saved?'Quitar de favoritos: ':'Guardar: ')+a.title} aria-pressed={saved} onClick={()=>toggle(a.id)}>{saved?'♥':'♡'}</button></div><div className="event-body"><div className="tag">{a.category}</div><h3>{a.title}</h3><p>{a.description}</p><div className="meta">◷ {a.duration} · {a.place}</div><div className="event-bottom"><span className="tag">Consulta disponibilidad</span><button onClick={()=>open(a)}>Ver detalles ↗</button></div><WhatsApp activity={a}/><p className="wa-note">Consulta fechas y cupos por WhatsApp.</p></div></article>
}
function Reveal({id,className,children}){
  const ref=useRef(null)
  const [visible,setVisible]=useState(false)
  useEffect(()=>{
    if(!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches){setVisible(true);return}
    const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){setVisible(true);observer.disconnect()}},{threshold:0})
    observer.observe(ref.current)
    return ()=>observer.disconnect()
  },[])
  return <section id={id} ref={ref} className={className+' reveal '+(visible?'visible':'')}>{children}</section>
}
function Details({a,saved,toggle,close}){
  const ref=useRef(null)
  useEffect(()=>{const el=ref.current;if(!el.open)el.showModal();return()=>{if(el.open)el.close()}},[])
  return <dialog ref={ref} aria-labelledby="detail-title" onCancel={e=>{e.preventDefault();close()}}><button className="close" aria-label="Cerrar" onClick={close}>×</button><div className="eyebrow">{a.category}</div><h2 id="detail-title">{a.title}</h2><div className="dialog-art" style={{background:a.color}}><Art activity={a}/></div><p>{a.description}</p><p>{a.duration} · {a.place}</p><WhatsApp activity={a}/><button className="pill outline" aria-pressed={saved} onClick={()=>toggle(a.id)}>{saved?'Quitar de favoritos ♥':'Guardar en favoritos ♡'}</button></dialog>
}
export default function App(){
  const [saved,setSaved]=useState(loadFavorites)
  const [category,setCategory]=useState('Todos')
  const [favorites,setFavorites]=useState(false)
  const [search,setSearch]=useState('')
  const [selected,setSelected]=useState(null)
  const [notice,setNotice]=useState('')
  const timer=useRef(null)
  useEffect(()=>{try{localStorage.setItem(key,JSON.stringify(saved))}catch{}},[saved])
  useEffect(()=>()=>clearTimeout(timer.current),[])
  const toggle=id=>{setNotice(saved.includes(id)?'Eliminado de tus favoritos':'Guardado con cariño ♡');setSaved(prev=>prev.includes(id)?prev.filter(x=>x!==id):[...prev,id]);clearTimeout(timer.current);timer.current=setTimeout(()=>setNotice(''),2300)}
  const show=f=>{setFavorites(f);setCategory('Todos');setSearch('');document.getElementById('panoramas')?.scrollIntoView()}
  const list=activities.filter(a=>(!favorites||saved.includes(a.id))&&(category==='Todos'||a.category===category)&&normalize(a.title+' '+a.description+' '+a.category).includes(normalize(search.trim())))
  return <>
    <svg width="0" height="0" style={{position:'absolute'}} aria-hidden="true" dangerouslySetInnerHTML={{__html:defs}}/>
    <div className="top">✿ &nbsp; Un espacio para conectar, compartir y ser tú misma &nbsp; ✿</div>
    <header className="wrap nav"><Logo/><nav className="links" aria-label="Navegación"><a href="#panoramas" onClick={()=>{setFavorites(false);setCategory('Todos');setSearch('')}}>Panoramas</a><a href="#nosotras">Sobre nosotras</a><a href="#como">Cómo funciona</a><button className="pill outline" onClick={()=>show(true)}>♡ Favoritos {saved.length}</button></nav></header>
    <main id="inicio">
      <section className="wrap hero"><div className="hero-copy"><div className="eyebrow">Tu próximo ratito empieza aquí</div><h1>La vida es más linda <span>juntas.</span></h1><p className="intro">Un café, una caminata, una conversación sin apuros. Regálate un ratito para salir de la rutina, conocer personas y crear nuevas amistades.</p><div className="actions"><button className="pill" onClick={()=>show(false)}>Explorar panoramas ↗</button><a className="pill outline" href="#nosotras">Conócenos</a></div><p className="tiny">♡ No tienes que conocer a nadie para venir.</p></div><div className="hero-art paper"><div className="illustration" dangerouslySetInnerHTML={{__html:hero}}/><div className="sticker">Los pequeños<br/>momentos importan ♡</div></div></section>
      <div className="ribbon"><div className="wrap"><span>Un café sin apuros</span><span>Nuevas amistades</span><span>Tiempo para ti</span></div></div>
      <Reveal id="panoramas" className="wrap section"><div className="section-head"><div><div className="eyebrow">Hagamos algo lindo</div><h2>{favorites?'Tus ratitos favoritos':'Encuentra tu ratito'}</h2><p>Elige el panorama que más vaya contigo.</p></div><div className="nav-tabs"><button className="chip" aria-pressed={!favorites} onClick={()=>show(false)}>Todos</button><button className="chip" aria-pressed={favorites} onClick={()=>show(true)}>♡ Guardados ({saved.length})</button></div></div><div className="tools"><div className="filters">{categories.map(c=><button className="chip" key={c} aria-pressed={category===c} onClick={()=>setCategory(c)}>{c}</button>)}</div><input className="search" type="search" aria-label="Buscar panoramas" placeholder="Busca tu ratito…" value={search} onChange={e=>setSearch(e.target.value)}/></div><div className="cards" key={category+'-'+favorites}>{list.length?list.map((a,i)=><Card key={a.id} a={a} index={i} saved={saved.includes(a.id)} toggle={toggle} open={setSelected}/>):<p className="empty">Todavía no hay ratitos en esta selección. Explora otros panoramas ♡</p>}</div><p className="demo">Ideas de panoramas de ejemplo. Confirma con la organización cuáles estarán disponibles.</p></Reveal>
      <Reveal id="nosotras" className="community paper"><div className="wrap community-inner"><div className="community-art" dangerouslySetInnerHTML={{__html:community}}/><div><div className="eyebrow">Mucho más que un panorama</div><h2>No tienes que ser la más conversadora.</h2><p>Este es un espacio para llegar tal como eres. Para quienes quieren conocer gente nueva, compartir intereses o simplemente disfrutar una tarde diferente. Aquí hay lugar para ti.</p><WhatsApp className="wa-inline">Hablemos ♡</WhatsApp></div></div></Reveal>
      <Reveal id="como" className="wrap section"><div className="eyebrow">Así de simple</div><h2>Un pequeño paso, una linda historia.</h2><div className="steps"><article className="step"><i>01.</i><h3>Elige tu panorama</h3><p>Busca una actividad que te entusiasme: conversar, crear, leer o estar al aire libre.</p></article><article className="step"><i>02.</i><h3>Escríbenos</h3><p>Abre WhatsApp con un mensajito listo para consultar fechas y cupos.</p></article><article className="step"><i>03.</i><h3>Ven tal como eres</h3><p>Coordina tu participación con nosotras. Sin presiones, solo ganas de compartir.</p></article></div></Reveal>
    </main>
    <footer className="footer"><div className="wrap footer-inner"><Logo/><small>Hecho para compartir los pequeños momentos.</small><a href={instagram} target="_blank" rel="noopener noreferrer">Instagram ↗</a><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">WhatsApp ↗</a></div></footer>
    {selected&&<Details key={selected.id} a={selected} saved={saved.includes(selected.id)} toggle={toggle} close={()=>setSelected(null)}/>}
    <div className="save-status" role="status">{notice}</div>
  </>
}
