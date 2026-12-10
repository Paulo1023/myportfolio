import React from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowDown, ArrowRight, ArrowUpRight, Terminal, Github, Linkedin, Mail, Cpu, Database, Radio, Layers3, Menu, X } from 'lucide-react'
import './styles.css'

const projects = [
  { n: '01', title: 'Signal Pipeline', type: 'DATA INFRASTRUCTURE', description: 'A real-time event processing platform built for millions of messages a day. Designed for graceful failure and easy observability.', stack: ['Go', 'Kafka', 'Kubernetes'], metric: '2.4M', unit: 'events / day', color: 'mint', icon: Radio },
  { n: '02', title: 'Atlas Runtime', type: 'DEVELOPER TOOLING', description: 'A lightweight container orchestration runtime that gives small teams the confidence to ship without the platform overhead.', stack: ['Rust', 'gRPC', 'Linux'], metric: '38%', unit: 'less infra spend', color: 'lavender', icon: Cpu },
  { n: '03', title: 'Ledger Service', type: 'DISTRIBUTED SYSTEMS', description: 'An idempotent, auditable transaction service. Strong consistency where it matters; sensible tradeoffs everywhere else.', stack: ['TypeScript', 'PostgreSQL', 'Redis'], metric: '99.99%', unit: 'monthly uptime', color: 'peach', icon: Database },
]

const skills = [
  { title: 'LANGUAGES', icon: Terminal, items: 'Go · Rust · TypeScript · Python · SQL' },
  { title: 'INFRASTRUCTURE', icon: Layers3, items: 'Kubernetes · Docker · Terraform · Linux' },
  { title: 'DATA & MESSAGING', icon: Database, items: 'PostgreSQL · Kafka · Redis · ClickHouse' },
]

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false)
  const [copied, setCopied] = React.useState(false)
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText('hello@alexmorgan.dev'); setCopied(true); setTimeout(() => setCopied(false), 1800) }
    catch { window.location.href = 'mailto:hello@alexmorgan.dev' }
  }
  const closeMenu = () => setMenuOpen(false)

  return <>
    <header className="topbar">
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark"><Terminal size={17} strokeWidth={2.4}/></span><span>am<span className="brand-dot">.</span></span></a>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Main navigation">
        <a href="#work" onClick={closeMenu}>Work</a><a href="#about" onClick={closeMenu}>About</a><a href="#stack" onClick={closeMenu}>Stack</a>
        <a className="nav-contact" href="#contact" onClick={closeMenu}>Let’s talk <ArrowUpRight size={14}/></a>
      </nav>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot"/> SYSTEMS DEVELOPER <span className="eyebrow-divider">/</span> SEATTLE, WA</div>
          <h1>Making the<br/>complex feel<br/><span className="serif">simple.</span></h1>
          <p className="hero-sub">I build reliable systems for the people who<br className="desktop-break"/> build everything else.</p>
          <div className="hero-actions"><a href="#work" className="button button-dark">Explore my work <ArrowDown size={15}/></a><a href="#contact" className="text-link">Get in touch <ArrowRight size={15}/></a></div>
        </div>
        <div className="hero-art" aria-label="Abstract illustration of connected system nodes">
          <div className="art-grid"/><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-orbit orbit-three"/>
          <div className="node node-center"><Terminal size={26}/></div><div className="node node-a"><Database size={17}/></div><div className="node node-b"><Cpu size={17}/></div><div className="node node-c"><Radio size={17}/></div><div className="node node-d"><Layers3 size={16}/></div>
          <span className="art-label label-a">INGEST</span><span className="art-label label-b">PROCESS</span><span className="art-label label-c">DELIVER</span>
          <div className="art-caption"><span>FIG 01</span><span>SYSTEMS, IN MOTION</span></div>
        </div>
        <a href="#work" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={14}/></a>
        <div className="hero-index">01 — 04</div>
      </section>

      <section className="work section" id="work">
        <div className="section-heading"><div><div className="eyebrow section-kicker">SELECTED WORK <span className="eyebrow-divider">/</span> 2022—26</div><h2>Built to <span className="serif">hold up.</span></h2></div><p className="section-intro">The best systems are the ones you don’t have to think about. Here are a few I’ve helped bring to life.</p></div>
        <div className="project-list">{projects.map(p => { const Icon = p.icon; return <article className="project" key={p.n}>
          <div className="project-number">{p.n}</div><div className={`project-icon ${p.color}`}><Icon size={21}/></div>
          <div className="project-main"><span className="project-type">{p.type}</span><h3>{p.title}</h3><p>{p.description}</p><div className="tags">{p.stack.map(x => <span key={x}>{x}</span>)}</div></div>
          <div className="project-metric"><strong>{p.metric}</strong><span>{p.unit}</span></div><a className="project-arrow" href="#contact" aria-label={`Discuss ${p.title}`}><ArrowUpRight size={19}/></a>
        </article> })}</div>
        <div className="work-note"><span className="note-line"/>More in the works<span className="note-dot">↗</span></div>
      </section>

      <section className="about section" id="about">
        <div className="about-left"><div className="eyebrow section-kicker">A LITTLE ABOUT ME</div><h2>Curious by<br/>nature. <span className="serif">Engineer</span><br/><span className="serif">by trade.</span></h2><div className="about-stamp"><span>THINK<br/>IN SYSTEMS</span><span className="stamp-symbol">✳</span></div></div>
        <div className="about-right"><p className="about-lead">I’m Alex — a systems developer who likes understanding what happens <em>under the hood.</em></p><p>I work across the stack, from the Linux kernel up to the APIs that make a product feel effortless. My sweet spot is the tricky middle: distributed systems, platform tooling, and the quiet engineering that makes software dependable.</p><p>When I’m not tracing a race condition, I’m probably out on a trail, rebuilding a mechanical keyboard, or making an unreasonable amount of coffee.</p><div className="about-facts"><div><strong>8<span>+</span></strong><span>YEARS BUILDING</span></div><div><strong>14</strong><span>SYSTEMS SHIPPED</span></div><div><strong>∞</strong><span>THINGS TO LEARN</span></div></div></div>
      </section>

      <section className="stack section" id="stack"><div className="section-heading stack-heading"><div><div className="eyebrow section-kicker">TOOLS OF THE TRADE</div><h2>The right tool<br/><span className="serif">for the job.</span></h2></div><p className="section-intro">A practical toolkit, picked for solving real problems — not collecting logos.</p></div>
        <div className="skill-grid">{skills.map(({title, icon: Icon, items}) => <div className="skill-card" key={title}><div className="skill-top"><Icon size={19}/><span>{title}</span></div><p>{items}</p><div className="skill-rule"/></div>)}</div>
      </section>

      <section className="contact section" id="contact"><div className="contact-inner"><div className="eyebrow"><span className="status-dot"/> OPEN TO THE RIGHT CONVERSATION</div><h2>Have a good<br/><span className="serif">problem?</span></h2><p>I’d love to hear what you’re building. Let’s figure out how I can help.</p><div className="contact-actions"><a className="button button-lime" href="mailto:hello@alexmorgan.dev">Say hello <ArrowUpRight size={16}/></a><button className="copy-email" onClick={copyEmail}><Mail size={16}/>{copied ? 'Copied to clipboard!' : 'hello@alexmorgan.dev'}</button></div><div className="contact-decoration"><span>LET’S MAKE IT WORK.</span><ArrowUpRight size={21}/></div></div></section>
    </main>
    <footer className="footer" id="contact-footer"><a className="brand footer-brand" href="#home"><span className="brand-mark"><Terminal size={16}/></span><span>am<span className="brand-dot">.</span></span></a><span className="footer-copy">DESIGNED & BUILT WITH INTENTION <span>© 2026 ALEX MORGAN</span></span><div className="socials"><a href="https://github.com" aria-label="GitHub"><Github size={17}/></a><a href="https://linkedin.com" aria-label="LinkedIn"><Linkedin size={17}/></a></div></footer>
  </>
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>)
