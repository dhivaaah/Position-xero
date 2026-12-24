import {lazy,Suspense,useEffect,useState,type ReactNode} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Calculator from './components/Calculator';
import * as c from './content';
gsap.registerPlugin(ScrollTrigger);
const Scene=lazy(()=>import('./components/Scene'));

const Block=({id,title,children,className=''}:{id:string;title:string;children:ReactNode;className?:string})=><section id={id} className={className}><div className="section-inner"><h2 data-reveal>{title}</h2>{children}</div></section>;
const List=({items,kind,num}:{items:c.Item[];kind:string;num?:boolean})=><ul className={kind}>{items.map((x,i)=><li key={x.title} data-reveal>
  {num&&<span className="num">{String(i+1).padStart(2,'0')}</span>}{x.tag&&<span className="muted">{x.tag}</span>}
  <h3>{x.href?<a href={x.href}>{x.title}</a>:x.title}</h3>{x.text&&<p>{x.text}</p>}</li>)}</ul>;
const anchors=[['top','Demand'],['work','Proof'],['zero','Position zero'],['calculator','Calculator'],['method','Method'],['services','Services']];

export default function App(){
  const [open,setOpen]=useState(false);
  useEffect(()=>{
    const mm=gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)',()=>{
      const ctx=gsap.context(()=>{
        gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach(el=>{
          gsap.fromTo(el,{autoAlpha:0,y:26},{autoAlpha:1,y:0,duration:.72,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}});
        });
        gsap.utils.toArray<HTMLElement>('section').forEach(section=>{
          const items=section.querySelectorAll('li[data-reveal]');
          if(items.length>1) gsap.fromTo(items,{autoAlpha:0,y:22},{autoAlpha:1,y:0,duration:.55,stagger:.09,ease:'power2.out',scrollTrigger:{trigger:section,start:'top 78%',once:true}});
        });
      });
      return ()=>ctx.revert();
    });
    return ()=>{mm.revert();ScrollTrigger.getAll().forEach(t=>t.kill());};
  },[]);
  const closeMenu=()=>setOpen(false);
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header><a className="logo" href="#top" onClick={closeMenu}>POSITION XERO<span>®</span></a>
      <button className="menu-toggle" aria-expanded={open} aria-controls="nav" onClick={()=>setOpen(!open)}>{open?'Close':'Menu'}</button>
      <nav id="nav" className={open?'open':''}>{c.nav.map(x=><a key={x} href={`${c.BASE}/${x.toLowerCase()}`} onClick={closeMenu}>{x}</a>)}<a className="btn" href={c.WA}>WhatsApp us</a></nav></header>
    <Suspense fallback={<div className="scene-fallback" aria-hidden="true"/>}><Scene/></Suspense>
    <nav className="rail" aria-label="Sections">{anchors.map(([id,t])=><a key={id} href={`#${id}`}>{t}</a>)}</nav>
    <main id="main">
      <section id="top" className="hero"><div className="hero-copy"><span className="eyebrow" data-reveal>WEB DESIGN · SEO · LEAD SYSTEMS</span><h1 data-reveal>Web design and SEO for South African businesses</h1>
        <p data-reveal>Websites that turn visitors into enquiries, with SEO that helps businesses get discovered through Google and AI answers.</p>
        <p className="muted hero-services" data-reveal>Web Development <i/> Search & AI Visibility <i/> Lead Systems</p>
        <div className="hero-actions" data-reveal><a className="btn" href={`${c.BASE}/packages`}>Explore packages</a><a className="text-link" href="#work">See selected work <span>↘</span></a></div></div><a className="scroll-cue" href="#news">SCROLL TO EXPLORE <span>↓</span></a></section>
      <Block id="news" title="Latest from Position Xero"><p className="intro">Ideas and practical guidance on building a stronger online presence.</p><List items={c.news} kind="rows"/></Block>
      <Block id="specialists" title="Specialists in web design and SEO."><p className="intro">Websites that bring in enquiries, and search work that gets you found.</p><a className="btn" href={`${c.BASE}/packages`}>See the packages</a></Block>
      <Block id="work" title="Selected work"><p className="section-kicker">A selection of projects across digital experiences, commerce and lead generation.</p><List items={c.work} kind="work"/></Block>
      <Block id="zero" title="Position zero"><p className="big">Every enquiry is tracked. Reports show cost per lead. We judge the work by enquiries.</p><p>Position zero is the answer above the answers: the snippet Google reads out, the source ChatGPT names.</p></Block>
      <Calculator/>
      <Block id="method" title="The first 90 days"><List items={c.method} kind="stack" num/></Block>
      <Block id="services" title="Services"><List items={c.services} kind="rows"/></Block>
      <Block id="founders" title="Founder-led"><p className="intro">A hands-on team focused on web development, search visibility and measurable lead generation.</p><p>Meet the people behind Position Xero and learn more about how the team works on the <a href={`${c.BASE}/about`}>About page</a>.</p></Block>
      <Block id="problems" title="Where the leads go missing"><List items={c.problems} kind="rows" num/></Block>
      <Block id="what" title="The website and the search come first"><List items={c.offers} kind="grid"/></Block>
      <Block id="why" title="Why businesses work with us"><List items={c.why} kind="grid"/></Block>
      <Block id="process" title="Up and running in 3 steps"><List items={c.steps} kind="grid" num/></Block>
      <Block id="industries" title="Industries we serve"><ul className="rows">{c.industries.map(x=><li key={x} data-reveal><h3>{x}</h3></li>)}</ul></Block>
      <Block id="markets" title="Where we work"><p>Based in Centurion, working across South Africa over WhatsApp and video.</p><List items={c.markets} kind="grid"/></Block>
      <Block id="blog" title="Latest posts"><List items={c.posts} kind="grid"/></Block>
      <Block id="cta" title="Let's build something that brings in business."><p className="intro">Explore the available packages or start a conversation about what your business needs.</p><a className="btn" href={`${c.BASE}/packages`}>See the packages</a> <a className="text-link" href="tel:+27662412155">Or call +27 66 241 2155</a></Block>
    </main>
    <footer><div className="footer-top"><a className="logo" href="#top">POSITION XERO<span>®</span></a><p>Web design, SEO and lead systems for South African businesses.</p></div><div className="footer-links">{c.footer.map(([t,h])=><a key={t} href={h}>{t}</a>)}</div>
      <p className="footer-meta">© 2026 Position Xero · Centurion, Gauteng, South Africa</p><p className="assessment-note">Independent assessment recreation. Not the official Position Xero website.</p></footer>
  </>;
}
