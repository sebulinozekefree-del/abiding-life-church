import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, BookOpen,
  ChevronDown, Heart, HeartHandshake, Mail, Menu, Phone, Play, Sunrise, X,
} from 'lucide-react'
import { church, messages, panels, slides, type OpenPanel, type Panel } from './content'
import { Details } from './Details'
import './styles.css'

function Brand() {
  return (
    <a className="brand" href="#home" aria-label="Abiding Life Grace and Faith Church home">
      <img src="./mark.svg" alt="" width="58" height="55" />
      <span>Abiding Life<small>Grace &amp; Faith Church</small></span>
    </a>
  )
}

function Header({ open }: { open: OpenPanel }) {
  const [mobile, setMobile] = useState(false)
  const [expanded, setExpanded] = useState('')
  const header = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  function closeMenu() {
    setMobile(false)
    setExpanded('')
  }
  useEffect(() => {
    function clickOutside(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) closeMenu()
    }
    document.addEventListener('pointerdown', clickOutside)
    return () => document.removeEventListener('pointerdown', clickOutside)
  }, [])
  function dropdown(name: string, children: ReactNode) {
    const visible = expanded === name
    return (
      <div className="dropdown">
        <button className="expand" onClick={() => setExpanded(visible ? '' : name)} aria-expanded={visible}>
          {name}<ChevronDown size={15} />
        </button>
        {visible && <div className="links">{children}</div>}
      </div>
    )
  }
  return (
    <header ref={header} className={mobile ? 'menu-open' : ''}
      onClick={event => {
        if ((event.target as Element).closest('a,button:not(.expand,.hamburger)')) closeMenu()
      }}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) closeMenu() }}
      onKeyDown={event => {
        if (event.key !== 'Escape') return
        if (expanded) {
          header.current?.querySelector<HTMLButtonElement>('[aria-expanded=true].expand')?.focus()
          setExpanded('')
        } else if (mobile) {
          toggle.current?.focus()
          closeMenu()
        }
      }}>
      <div className="wrap nav-row">
        <Brand />
        <nav id="navigation" aria-label="Main">
          <a href="#home" aria-current="page">Home</a>
          {dropdown('About Us', <>
            <a href="#about">Our Church</a>
            <button onClick={() => open('leaders')}>Our Pastors</button>
            <button onClick={() => open('beliefs')}>What We Believe</button>
          </>)}
          <a href="#messages">Messages</a>
          {dropdown('Resources', <>
            <button onClick={() => open('study')}>Bible Study</button>
            <button onClick={() => open('identity')}>Your Identity in Christ</button>
            <button onClick={() => open('healing')}>Healing Scriptures</button>
            <button onClick={() => open('prayer')}>Request Prayer</button>
          </>)}
          <a href="#contact">Contact</a>
        </nav>
        <button className="give outline" onClick={() => open('give')}><Heart size={18} />Give</button>
        <button className="hamburger" ref={toggle} aria-expanded={mobile} aria-controls="navigation"
          onClick={() => {setMobile(!mobile); setExpanded('')}} aria-label={mobile ? 'Close navigation' : 'Open navigation'}>
          {mobile ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}

function Hero({ open }: { open: OpenPanel }) {
  const [index, setIndex] = useState(0)
  const start = useRef<{x: number, y: number} | null>(null)
  const slide = slides[index]
  function change(direction: number) {
    setIndex(current => (current + direction + slides.length) % slides.length)
  }
  return (
    <section aria-label="Welcome" aria-roledescription="carousel" className="hero" id="home"
      onTouchStart={event => {
        const touch = event.touches[0]
        start.current = { x: touch.clientX, y: touch.clientY }
      }}
      onTouchEnd={event => {
        if (!start.current) return
        const touch = event.changedTouches[0]
        const dx = touch.clientX - start.current.x
        if (Math.abs(dx) > Math.max(55, Math.abs(touch.clientY - start.current.y) * 1.6)) change(dx < 0 ? 1 : -1)
        start.current = null
      }}>
      {slides.map(({ image }, i) =>
        <img key={image} className={'scene ' + image + (index === i ? ' current' : '')}
          alt="" src={'./images/' + image + '.webp'} fetchPriority={i ? 'low' : 'high'} />
      )}
      <div className="wrap hero-inner">
        <div aria-live="polite" aria-atomic="true">
          <div key={index} className="copy">
            <p className="eyebrow">{slide.label}</p>
            <h1>{slide.title}<em>{slide.accent}</em></h1>
            <p className="intro">{slide.description}</p>
          </div>
        </div>
        <div className="actions">
          <button className="pill gold" onClick={() => open(slide.panel)}>{slide.action}<ArrowUpRight size={19}/></button>
          <button className="pill outline" onClick={() => open('watch')}><Play size={16} fill="currentColor" />Watch Online</button>
        </div>
      </div>
      <div className="wrap hero-controls">
        <a href="#gatherings" className="scroll"><ArrowDown size={17}/>Scroll to explore</a>
        <div className="pager">
          <div className="counter" aria-hidden="true">0{index+1}<span><i style={{transform: 'translateX(' + index * 100 + '%)'}} /></span>0{slides.length}</div>
          <button className="circle outline" aria-label="Previous slide" onClick={() => change(-1)}><ArrowLeft /></button>
          <button className="circle outline" aria-label="Next slide" onClick={() => change(1)}><ArrowRight /></button>
        </div>
      </div>
    </section>
  )
}

const gatherings = [
  { icon: Sunrise, title: 'Sunday Worship', detail: 'Sundays at 8:00 AM ET', panel: 'sunday' },
  { icon: BookOpen, title: 'Bible Study', detail: 'Tuesdays at 7:00 PM ET', panel: 'study' },
  { icon: HeartHandshake, title: 'Need Prayer?', detail: 'Send a prayer request', panel: 'prayer' },
] as const

function Gatherings({ open }: { open: OpenPanel }) {
  return <section id="gatherings" aria-label="Gatherings and prayer">
    <div className="wrap gathering-row">
      {gatherings.map(({icon: Icon, title, detail, panel}) =>
        <button key={panel} onClick={() => open(panel)}>
          <span className="symbol"><Icon strokeWidth={1.5} /></span>
          <span><strong>{title}</strong><span>{detail}</span></span>
          <ArrowUpRight className="diagonal" strokeWidth={1.6} />
        </button>
      )}
    </div>
  </section>
}

function About({ open }: { open: OpenPanel }) {
  return <section id="about" className="wrap split">
    <img src="./images/community.webp" alt="" loading="lazy" />
    <div>
      <p className="eyebrow">Our church</p>
      <h2>There’s a place<br/> <em>for you here.</em></h2>
      <p>Abiding Life Grace &amp; Faith Church is a Christian community rooted in Loudoun County, Virginia. We gather online for worship and Bible study with friends near and far.</p>
      <p>Whether you’re opening a Bible for the first time or have followed Jesus for years, we’d love to get to know you.</p>
      <div className="actions">
        <button className="pill dark" onClick={() => open('leaders')}>Meet Our Pastors<ArrowRight size={18}/></button>
        <button className="text-link" onClick={() => open('beliefs')}>What We Believe<ArrowUpRight size={17}/></button>
      </div>
    </div>
  </section>
}

function Messages() {
  return <section id="messages">
    <div className="wrap split">
      <div>
        <p className="eyebrow">Messages</p>
        <h2>From the <em>Word.</em></h2>
        <div className="sermons">
          {messages.map(({title, video, speaker}) =>
            <a key={video} href={'https://www.youtube.com/watch?v=' + video} target="_blank" rel="noreferrer">
              <span className="circle"><Play size={15} fill="currentColor" /></span>
              <span>{title}<small>{speaker}</small></span>
              <ArrowUpRight size={20}/>
            </a>
          )}
        </div>
        <a className="text-link" href={church.youtube} target="_blank" rel="noreferrer">View All Messages<ArrowUpRight size={18}/></a>
      </div>
      <img src="./images/study.webp" alt="" loading="lazy" />
    </div>
  </section>
}

function Footer({ open }: { open: OpenPanel }) {
  return <footer id="contact">
    <div className="wrap">
      <div className="footer-top">
        <div>
          <p className="eyebrow">Contact us</p>
          <h2>Get in <em>touch.</em></h2>
          <a href={'mailto:' + church.email}><Mail size={18}/>{church.email}</a>
          <a href="tel:+17038673615"><Phone size={18}/>{church.phone}</a>
        </div>
        <div>
          <h3>Connect</h3>
          <button onClick={() => open('sunday')}>Sunday Worship</button>
          <button onClick={() => open('study')}>Bible Study</button>
          <button onClick={() => open('prayer')}>Request Prayer</button>
          <button onClick={() => open('give')}>Give</button>
        </div>
        <div>
          <h3>Follow along</h3>
          <a href={church.youtube} target="_blank" rel="noreferrer">YouTube<ArrowUpRight size={15}/></a>
          <a href={church.facebook} target="_blank" rel="noreferrer">Facebook<ArrowUpRight size={15}/></a>
          <a href={church.newsletter} target="_blank" rel="noreferrer">Email Newsletter<ArrowUpRight size={15}/></a>
        </div>
      </div>
      <div className="footer-bottom">
        <Brand />
        <small>© {new Date().getFullYear()} Abiding Life Christian Ministries</small>
        <a href="#home" aria-label="Back to top" className="circle outline"><ArrowUp size={20}/></a>
      </div>
    </div>
  </footer>
}

function App() {
  const [panel, setPanel] = useState<Panel | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    if (panel) dialog.current?.showModal()
  }, [panel])
  return <>
    <Header open={setPanel} />
    <main>
      <Hero open={setPanel} />
      <Gatherings open={setPanel} />
      <About open={setPanel} />
      <Messages />
    </main>
    <Footer open={setPanel} />
    <dialog ref={dialog} onClose={() => setPanel(null)} aria-labelledby="panel-heading"
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}>
      {panel && <div className="panel">
        <button className="close circle" aria-label="Close" onClick={() => dialog.current?.close()}><X size={21}/></button>
        <p className="eyebrow">Abiding Life</p>
        <h2 id="panel-heading">{panels[panel]}</h2>
        <Details panel={panel} />
      </div>}
    </dialog>
  </>
}

createRoot(document.getElementById('root')!).render(<App />)
