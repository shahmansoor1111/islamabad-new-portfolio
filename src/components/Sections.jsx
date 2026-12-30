import {motion} from 'framer-motion'
import Slider from './Slider.jsx'
import {skills,jobs,education,training} from '../data'
const Reveal=({children,delay=0,className})=><motion.div className={className} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.6,delay}}>{children}</motion.div>
const Section=({id,title,children})=><section id={id} className="wrap block"><Reveal><h2>{title}</h2></Reveal>{children}</section>
export const About=()=><Section id="about" title="About me"><Reveal className="about">
  <p>I’m Shah Mansoor, a Frontend Developer from Pakistan with practical experience building responsive websites and modern web applications. I enjoy transforming ideas into clean, functional, and visually appealing digital products.</p>
  <p>I have worked on real-world projects, including educational platforms, learning management systems, business websites, and interactive web applications. My focus is on writing clean code, creating excellent user experiences, and continuously improving my development skills.</p></Reveal></Section>
export const Skills=()=><Section id="skills" title="Technical skills">{Object.entries(skills).map(([g,l],i)=>
  <Reveal key={g} delay={i*.08} className="line"><h3>{g}</h3><ul className="chips">{l.map(s=><li key={s}>{s}</li>)}</ul></Reveal>)}</Section>
export const Experience=()=><Section id="experience" title="Experience">{jobs.map(j=>
  <Reveal key={j.org} className="line job"><div><h3>{j.org}</h3><span>{j.when}</span></div><div><h4>{j.role}</h4><p>{j.text}</p></div></Reveal>)}</Section>
export const Projects=()=><Section id="projects" title="Featured projects"><Slider/></Section>
export const Education=()=><Section id="education" title="Education">{education.map(([a,b,c])=>
  <Reveal key={a} className="line job"><h3>{a}</h3><div><h4>{b}</h4><p>{c}</p></div></Reveal>)}
  <Reveal className="line job"><h3>Additional training</h3><div>{training.map(([a,b])=><h4 key={b}>{b}: {a}</h4>)}</div></Reveal></Section>
