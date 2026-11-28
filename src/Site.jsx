import React,{useEffect,useState} from 'react';
import ThemeToggle from './ThemeToggle.jsx';
const API=import.meta.env.VITE_API_URL||'https://eslam-osama-api.pages.dev';
const DEFAULT_SKILLS=['Vue.js','React','TypeScript','JavaScript','HTML & CSS','Tailwind','ASP.NET Core','C#','SQL Server'].map(name=>({id:name,name}));
const safe=u=>{try{const x=new URL(u);return /^https?:$/.test(x.protocol)?x.href:null}catch{return null}};
function Card({p}){
 const links=[['Live site',p.liveUrl],['LinkedIn post',p.linkedinUrl]].map(([l,u])=>[l,safe(u)]).filter(x=>x[1]);
 return <article className="card">
  <div className="thumb">{p.thumbnail&&<img src={p.thumbnail} alt={p.title} loading="lazy"/>}</div>
  <div className="body"><h3>{p.title}</h3>{p.description&&<p>{p.description}</p>}
   {p.tags?.length>0&&<div className="tags">{p.tags.map(t=><i key={t}>{t}</i>)}</div>}
   <div className="links">{links.map(([l,u])=><a key={l} href={u} target="_blank" rel="noopener noreferrer">{l}</a>)}</div></div></article>}
export default function Site(){
 const [list,setList]=useState(null),[err,setErr]=useState(false),[skills,setSkills]=useState(DEFAULT_SKILLS),[photo,setPhoto]=useState('/me.jpg');
 useEffect(()=>{
  fetch(API+'/api/skills').then(r=>r.json()).then(l=>Array.isArray(l)&&setSkills(l)).catch(()=>{});
  fetch(API+'/api/profile').then(r=>r.json()).then(p=>p&&p.photo&&setPhoto(p.photo)).catch(()=>{});
  fetch(API+'/api/projects').then(r=>r.json()).then(setList).catch(()=>setErr(true))},[]);
 return <>
  <header><div className="in"><b>Eslam Osama</b><nav><a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a><ThemeToggle/></nav></div></header>
  <section className="hero" id="about"><div><p className="kicker">Full-Stack Developer · Egypt</p><p className="hi">Hi, I'm Eslam Osama</p><h1>I build clean, fast web apps.</h1>
   <p>Full-stack developer from Gamasa, Dakahlia, Egypt. I build responsive front ends with Vue and React, and back ends with ASP.NET Core and SQL Server.</p>
   <div className="cta"><a className="solid" href="#work">See my work</a><a href="#contact">Get in touch</a></div></div>
   <div className="photo"><img src={photo} alt="Eslam Osama"/></div></section>
  <section id="work"><h2>Work</h2><div className="grid">
   {err?<div className="empty" style={{gridColumn:'1/-1'}}>Could not load projects.</div>
   :list&&list.length===0?<div className="empty" style={{gridColumn:'1/-1'}}>Projects are coming soon.</div>
   :(list||[]).map(p=><Card key={p.id} p={p}/>)}</div></section>
  <section className="band"><h2>Skills</h2><div className="skills">{skills.map(s=><span key={s.id}>{s.name}</span>)}</div></section>
  <section id="contact"><h2>Contact</h2><div className="contact"><a href="https://github.com/eslam-osamaa" target="_blank" rel="noopener noreferrer">GitHub</a><a href="mailto:esllam.work@gmail.com">esllam.work@gmail.com</a></div></section>
 </>}
