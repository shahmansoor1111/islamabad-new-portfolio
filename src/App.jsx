import {useEffect,useState} from 'react'
import {ArrowUp} from 'lucide-react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import {About,Skills,Experience,Projects,Education} from './components/Sections.jsx'
import Contact from './components/Contact.jsx'
export default function App(){
  const [active,setActive]=useState('home'),[up,setUp]=useState(false)
  useEffect(()=>{
    const on=()=>{let id='home';document.querySelectorAll('section[id]').forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.35)id=s.id})
      if(innerHeight+scrollY>=document.body.scrollHeight-4)id='contact';setActive(id);setUp(scrollY>600)}
    on();addEventListener('scroll',on,{passive:true});return()=>removeEventListener('scroll',on)},[])
  return(<><Navbar active={active}/><main><Hero/><About/><Skills/><Experience/><Projects/><Education/><Contact/></main>
    <footer className="wrap">© {new Date().getFullYear()} Shah Mansoor. Built with React and Vite.</footer>
    {up&&<button className="icon top" aria-label="Scroll to top" onClick={()=>scrollTo({top:0})}><ArrowUp/></button>}</>)
}
