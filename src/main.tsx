import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, BookOpen,
  ChevronDown, Heart, HeartHandshake, Mail, Menu, Phone, Play, Sunrise, X,
} from 'lucide-react'
import { church, messages, slides, type Message } from './content'
import { Beliefs, Pastors, Resources, Connect, Services } from './Sections'
import { VideoLibrary } from './VideoLibrary'
import './styles.css'

function Brand() {
  return (
    <a className="brand" href="#home" aria-label="Abiding Life Grace and Faith Church home">
      <img src="./mark.svg" alt="" width="58" height="55" />
      <span>Abiding Life<small>Grace &amp; Faith Church</small></span>
    </a>
  )
}

function Header() {
  const [mobile, setMobile] = useState(false)
  const [expanded, setExpanded] = useState('')
  const [compact, setCompact] = useState(false)
  const [current, setCurrent] = useState('home')
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('main [id], footer[id]'))
    function trackLocation() {
      setCompact(window.scrollY > 42)
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3
      const section = sections.filter(node => node.getBoundingClientRect().top < 130).pop()
      setCurrent(atEnd ? 'contact' : section?.id ?? 'home')
    }
    trackLocation()
    window.addEventListener('scroll', trackLocation, { passive: true })
    return () => window.removeEventListener('scroll', trackLocation)
  }, [])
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
  function dropdown(name: string, targets: string[], children: ReactNode) {
    const visible = expanded === name
    return (
      <div className={targets.includes(current) ? "dropdown active" : "dropdown"}>
        <button className="expand" onClick={() => setExpanded(visible ? '' : name)} aria-expanded={visible}>
          {name}<ChevronDown size={15} />
        </button>
        {visible && <div className="links">{children}</div>}
      </div>
    )
  }
  return (
    <header ref={header} className={(mobile ? 'menu-open ' : '') + (compact ? 'compact' : '')}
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
          <a href="#home" aria-current={['home', 'gatherings'].includes(current) ? 'location' : undefined}>Home</a>
          {dropdown('About Us', ['about', 'pastors', 'beliefs'], <>
            <a href="#about">Our Church</a>
            <a href="#pastors">Our Pastors</a>
            <a href="#beliefs">What We Believe</a>
          </>)}
          <a href="#messages" aria-current={current === 'messages' ? 'location' : undefined}>Messages</a>
          {dropdown('Resources', ['resources', 'identity', 'healing', 'study', 'sunday', 'services', 'prayer', 'connect'], <>
            <a href="#sunday">Sunday Worship</a>
            <a href="#study">Bible Study</a>
            <a href="#identity">Your Identity in Christ</a>
            <a href="#healing">Healing Scriptures</a>
            <a href="#prayer">Request Prayer</a>
          </>)}
          <a href="#contact" aria-current={current === 'contact' ? 'location' : undefined}>Contact</a>
        </nav>
        <a className="give outline" href="#give"><Heart size={18} />Give</a>
        <button className="hamburger" ref={toggle} aria-expanded={mobile} aria-controls="navigation"
          onClick={() => {setMobile(!mobile); setExpanded('')}} aria-label={mobile ? 'Close navigation' : 'Open navigation'}>
          {mobile ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}

function Hero() {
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
          <a className="pill gold" href={"#" + slide.target}>{slide.action}<ArrowUpRight size={19}/></a>
          <a className="pill outline" href="#messages"><Play size={16} fill="currentColor" />Watch Online</a>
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
  { icon: Sunrise, title: 'Sunday Worship', detail: 'Sundays at 8:00 AM ET', target: 'sunday' },
  { icon: BookOpen, title: 'Bible Study', detail: 'Tuesdays at 7:00 PM ET', target: 'study' },
  { icon: HeartHandshake, title: 'Need Prayer?', detail: 'Send a prayer request', target: 'prayer' },
] as const

function Gatherings() {
  return <section id="gatherings" aria-label="Gatherings and prayer">
    <div className="wrap gathering-row">
      {gatherings.map(({icon: Icon, title, detail, target}) =>
        <a key={target} href={"#" + target}>
          <span className="symbol"><Icon strokeWidth={1.5} /></span>
          <span><strong>{title}</strong><span>{detail}</span></span>
          <ArrowUpRight className="diagonal" strokeWidth={1.6} />
        </a>
      )}
    </div>
  </section>
}

function About() {
  return <section id="about" className="wrap split">
    <img src="./images/community.webp" alt="" loading="lazy" />
    <div>
      <p className="eyebrow">Our church</p>
      <h2>There’s a place<br/> <em>for you here.</em></h2>
      <p>Abiding Life Grace &amp; Faith Church is a Christian community rooted in Loudoun County, Virginia. We gather online for worship and Bible study with friends near and far.</p>
      <p>In 2004, Pastor Ken Miller brought his teaching, outreach, and broadcast work together as Abiding Life Christian Ministries. Today, our partnership with Project Grace Movement helps families join our services from around the world.</p>
      <p>New here? Start with a Sunday message or bring your questions to our Tuesday study. You’re welcome to listen and learn at your own pace.</p>
      <div className="actions">
        <a className="pill dark" href="#pastors">Meet Our Pastors<ArrowRight size={18}/></a>
        <a className="text-link" href="#beliefs">What We Believe<ArrowUpRight size={17}/></a>
      </div>
    </div>
  </section>
}

function Footer() {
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
          <a href="#sunday">Sunday Worship</a>
          <a href="#study">Bible Study</a>
          <a href="#prayer">Request Prayer</a>
          <a href="#give">Give</a>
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
  const [selection, setSelection] = useState<{message: Message, revision: number}>({message: messages[0], revision: 0})
  const [filter, setFilter] = useState('All')
  function select(message: Message) {
    setSelection(previous => ({message, revision: previous.revision + 1}))
    if (filter !== message.category) setFilter('All')
  }
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1))
    if (target) target.scrollIntoView({ behavior: 'instant' })
  }, [])
  return <>
    <Header />
    <main>
      <Hero />
      <Gatherings />
      <About />
      <Pastors select={select} />
      <Beliefs />
      <VideoLibrary selected={selection.message} revision={selection.revision} select={select} filter={filter} setFilter={setFilter} />
      <Services select={select} />
      <Resources />
      <Connect />
    </main>
    <Footer />
  </>
}

createRoot(document.getElementById('root')!).render(<App />)
