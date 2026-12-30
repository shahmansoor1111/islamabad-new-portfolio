import {useEffect,useRef,useState} from 'react'
import {ChevronLeft,ChevronRight,Pause,Play,ExternalLink,Github} from 'lucide-react'
import {useReducedMotion} from 'framer-motion'
import {projects} from '../data'
const Action=({url,icon,label})=>url?<a className="btn" href={url} target="_blank" rel="noreferrer">{icon}{label}</a>:<span className="btn off">{icon}{label} soon</span>
export default function Slider(){
  const n=projects.length,[i,setI]=useState(0),[stop,setStop]=useState(false),[hold,setHold]=useState(false),x=useRef(null),reduce=useReducedMotion()
  const go=k=>setI((k+n)%n)
  useEffect(()=>{if(stop||hold||reduce)return;const t=setTimeout(()=>go(i+1),3000);return()=>clearTimeout(t)},[i,stop,hold,reduce])
  return(<div className="slider" role="region" aria-roledescription="carousel" aria-label="Projects"
    onPointerEnter={e=>e.pointerType==='mouse'&&setHold(true)} onPointerLeave={e=>e.pointerType==='mouse'&&setHold(false)}
    onFocus={e=>e.target.matches(':focus-visible')&&setHold(true)} onBlur={()=>setHold(false)}>
    <div className="window" onTouchStart={e=>{x.current=e.touches[0].clientX;setHold(true)}} onTouchCancel={()=>setHold(false)}
      onTouchEnd={e=>{const d=e.changedTouches[0].clientX-x.current;if(Math.abs(d)>45)go(i+(d<0?1:-1));setHold(false)}}>
      <div className="track" style={{transform:`translateX(-${i*100}%)`}}>{projects.map((p,k)=>
        <article className="project" key={p.name} inert={k===i?undefined:''} aria-hidden={k!==i}>
          <div className="shot">{p.image?<img src={p.image} alt={p.name+' screenshot'} loading="lazy"/>:<div className="mock"><strong>{p.short}</strong><small>Screenshot coming soon</small></div>}</div>
          <div><h3>{p.name}</h3><span>{p.kind}</span><p>{p.text}</p>{p.mine&&<><h4>My contribution</h4><p>{p.mine}</p></>}
            <ul className="chips">{p.tags.map(t=><li key={t}>{t}</li>)}</ul>
            <div className="actions"><Action url={p.live} label="Live Demo" icon={<ExternalLink size={16}/>}/>{p.github&&<Action url={p.github} label="GitHub" icon={<Github size={16}/>}/>}</div></div>
        </article>)}</div></div>
    <div className="nav">
      <button className="icon" aria-label="Previous project" onClick={()=>go(i-1)}><ChevronLeft/></button>
      <div className="dots">{projects.map((p,k)=><button key={p.name} aria-label={'Show '+p.name} aria-current={k===i} onClick={()=>go(k)}/>)}</div>
      <button className="icon" aria-label="Next project" onClick={()=>go(i+1)}><ChevronRight/></button>
      <button className="icon" aria-label={stop?'Start autoplay':'Pause autoplay'} onClick={()=>setStop(!stop)}>{stop?<Play size={17}/>:<Pause size={17}/>}</button>
    </div></div>)
}
