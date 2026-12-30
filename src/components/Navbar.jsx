import {useEffect,useState} from 'react'
import {Menu,X,Sun,Moon} from 'lucide-react'
import {motion} from 'framer-motion'
import {nav} from '../data'
const initial=()=>{try{const t=localStorage.getItem('theme');if(t)return t}catch{}return matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}
export default function Navbar({active}){
  const [open,setOpen]=useState(false),[theme,setTheme]=useState(initial)
  useEffect(()=>{document.documentElement.dataset.theme=theme;try{localStorage.setItem('theme',theme)}catch{}},[theme])
  return(<header className="bar"><div className="wrap row">
    <a href="#home" className="logo" aria-label="Shah Mansoor, home"></a>
    <nav className={open?'open':''} aria-label="Main">{nav.map(n=>{const id=n.toLowerCase();return(
      <a key={id} href={'#'+id} className={active===id?'on':''} onClick={()=>setOpen(false)}>{n}{active===id&&<motion.i layoutId="pill"/>}</a>)})}</nav>
    <button className="icon" aria-label="Toggle color theme" onClick={()=>setTheme(theme==='dark'?'light':'dark')}>{theme==='dark'?<Sun/>:<Moon/>}</button>
    <button className="icon burger" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
  </div></header>)
}
