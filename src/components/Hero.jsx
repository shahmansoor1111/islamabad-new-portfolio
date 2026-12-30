import {useState} from 'react'
import {motion} from 'framer-motion'
import {Github,Linkedin,Download,ArrowUpRight} from 'lucide-react'
import {links,CV} from '../data'
const rise=d=>({initial:{opacity:0,y:24},animate:{opacity:1,y:0},transition:{delay:d,duration:.7}})
export default function Hero(){
  const [msg,setMsg]=useState('')
  const cv=async()=>{try{const r=await fetch(CV,{method:'HEAD'})
    if(r.ok&&r.headers.get('content-type')?.includes('pdf')){const a=document.createElement('a');a.href=CV;a.download='Shah-Mansoor-CV.pdf';a.click();setMsg('')}
    else setMsg('CV not added yet. Please request it by email.')}catch{setMsg('Could not download the CV. Please try again.')}}
  return(<section id="home" className="hero"><div className="stage">
    <motion.img src="/shah-mansoor.webp" alt="Shah Mansoor" width="1735" height="906" fetchpriority="high" initial={{opacity:0}} animate={{opacity:1}} transition={{duration:1}}/>
    <div className="orbit" aria-hidden="true"/><span className="star" aria-hidden="true">✦</span>
    <div className="copy">
      <motion.h1 {...rise(.2)}>Frontend<br/>Developer</motion.h1>
      <motion.p className="lead" {...rise(.35)}>I’m a Frontend Developer passionate about building modern, responsive, and user-friendly web applications. I specialize in creating beautiful digital experiences using React.js and modern frontend technologies.</motion.p>
      <motion.div className="actions" {...rise(.5)}>
        <a className="btn solid" href="#projects">View My Work<ArrowUpRight size={17}/></a>
        <button className="btn ghost" onClick={cv}>Download CV<Download size={17}/></button>
        <a className="btn" href="#contact">Contact Me</a>
        <a className="icon" href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a>
        <a className="icon" href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a>
      </motion.div>
      <p role="status" className="note">{msg}</p>
    </div>
    <a className="avail" href="#contact">Available for<strong>Hire</strong><span>Get in touch <ArrowUpRight size={14}/></span></a>
  </div></section>)
}
