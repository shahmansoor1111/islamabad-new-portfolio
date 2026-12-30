import {Mail,MessageCircle,Linkedin,Github} from 'lucide-react'
import {links} from '../data'
const mobile=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
const gmail=mobile?`mailto:${links.email}`:`https://mail.google.com/mail/?view=cm&fs=1&to=${links.email}`
export default function Contact(){
  const send=e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target))
    location.href=`mailto:${links.email}?subject=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(`${f.message}\n\nFrom: ${f.name} (${f.email})`)}`}
  return(<section id="contact" className="wrap block contact"><div><h2>Let’s work together</h2>
    <p><a href={gmail} target={mobile?undefined:'_blank'} rel="noreferrer"><Mail size={20}/>{links.email}</a></p>
<p><a href="https://wa.me/923209683539" target="_blank" rel="noreferrer"><MessageCircle size={20}/>WhatsApp: 0320 9683539</a></p>
<p><a href={links.linkedin} target="_blank" rel="noreferrer"><Linkedin size={20}/>LinkedIn</a></p>
<p><a href={links.github} target="_blank" rel="noreferrer"><Github size={20}/>GitHub</a></p></div>
    <form onSubmit={send}>{['name','email','subject'].map(n=><label key={n}>{n[0].toUpperCase()+n.slice(1)}<input name={n} type={n==='email'?'email':'text'} required/></label>)}
      <label>Message<textarea name="message" rows="5" required/></label><button className="btn solid">Send Message</button>
      <small>This opens your email app with the message ready to send.</small></form></section>)
}
