import {lazy,Suspense,useEffect,useState,type ReactNode} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Calculator from './components/Calculator';
import * as c from './content';
gsap.registerPlugin(ScrollTrigger);
const Scene=lazy(()=>import('./components/Scene'));

const Block=({id,title,children}:{id:string;title:string;children:ReactNode})=><section id={id}><h2>{title}</h2>{children}</section>;
const List=({items,kind,num}:{items:c.Item[];kind:string;num?:boolean})=><ul className={kind}>{items.map((x,i)=><li key={x.title}>
  {num&&<span className="num">0{i+1}</span>}{x.tag&&<span className="muted">{x.tag}</span>}
  <h3>{x.href?<a href={x.href}>{x.title}</a>:x.title}</h3>{x.text&&<p>{x.text}</p>}</li>)}</ul>;
const anchors=[['top','Demand'],['work','Proof'],['zero','Position zero'],['calculator','Calculator'],['method','Method'],['services','Services']];

export default function App(){
  const [open,setOpen]=useState(false);
  useEffect(()=>{
    const mm=gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)',()=>{
      gsap.utils.toArray<HTMLElement>('main li').forEach(el=>{gsap.from(el,{opacity:0,y:30,scrollTrigger:{trigger:el,start:'top 92%'}})});
    });
    return ()=>mm.revert();
  },[]);
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header><a className="logo" href="#top">POSITION XERO</a>
      <button aria-expanded={open} aria-controls="nav" onClick={()=>setOpen(!open)}>Menu</button>
      <nav id="nav" className={open?'open':''}>{c.nav.map(x=><a key={x} href={`${c.BASE}/${x.toLowerCase()}`}>{x}</a>)}<a className="btn" href={c.WA}>WhatsApp us</a></nav></header>
    <Suspense fallback={null}><Scene/></Suspense>
    <nav className="rail" aria-label="Sections">{anchors.map(([id,t])=><a key={id} href={`#${id}`}>{t}</a>)}</nav>
    <main id="main">
      <section id="top" className="hero"><h1>Web design and SEO for South African businesses</h1>
        <p>Websites that turn visitors into enquiries, with SEO that helps businesses get discovered through Google and AI answers.</p>
        <p className="muted">Web Development · Search & AI Visibility · Lead Systems</p>
        <a className="btn" href={`${c.BASE}/packages`}>Your website built free: see the packages</a><a href="#news">Scroll to explore</a></section>
      <Block id="news" title="News"><p>Someone nearby is searching for what you do. Position zero is where they decide who to call.</p><List items={c.news} kind="rows"/></Block>
      <Block id="specialists" title="Specialists in web design and SEO."><p>Websites that bring in enquiries, and search work that gets you found.</p><a className="btn" href={`${c.BASE}/packages`}>See the packages</a></Block>
      <Block id="work" title="Selected work"><List items={c.work} kind="work"/></Block>
      <Block id="zero" title="Position zero"><p className="big">Every enquiry is tracked. Reports show cost per lead. We judge the work by enquiries.</p><p>Position zero is the answer above the answers: the snippet Google reads out, the source ChatGPT names.</p></Block>
      <Calculator/>
      <Block id="method" title="The first 90 days"><List items={c.method} kind="stack" num/></Block>
      <Block id="services" title="Services"><List items={c.services} kind="rows"/></Block>
      <Block id="founders" title="Founder-led, with open-book reporting"><p>Ronnie James Botes and Keegan Shane Haumann founded Position Xero and still run it. Keegan came from full-stack development, Ronnie from web builds and SEO.</p>
        <ul className="grid">{[['100%','open-book reporting'],['24h','to reply to enquiries'],['0','long-term contracts'],['7 days','to a live package site']].map(([a,b])=><li key={b}><strong>{a}</strong><p>{b}</p></li>)}</ul></Block>
      <Block id="problems" title="Where the leads go missing"><List items={c.problems} kind="rows" num/></Block>
      <Block id="what" title="The website and the search come first"><List items={c.offers} kind="grid"/></Block>
      <Block id="why" title="Why businesses work with us"><List items={c.why} kind="grid"/></Block>
      <Block id="process" title="Up and running in 3 steps"><List items={c.steps} kind="grid" num/></Block>
      <Block id="industries" title="Industries we serve"><ul className="rows">{c.industries.map(x=><li key={x}><h3>{x}</h3></li>)}</ul></Block>
      <Block id="markets" title="Where we work"><p>Based in Centurion, working across South Africa over WhatsApp and video.</p><List items={c.markets} kind="grid"/></Block>
      <Block id="blog" title="Latest posts"><List items={c.posts} kind="grid"/></Block>
      <Block id="cta" title="Your free website, built in code."><p>Built free, then from R499 a month for hosting and care. No contract.</p>
        <a className="btn" href={`${c.BASE}/packages`}>See the packages</a> <a href="tel:+27662412155">Or call +27 66 241 2155</a></Block>
    </main>
    <footer><div>{c.footer.map(([t,h])=><a key={t} href={h}>{t}</a>)}</div>
      <p>© 2026 Position Xero · Centurion, Gauteng, South Africa</p><p>Assessment recreation. Not the official website.</p></footer>
  </>;
}
