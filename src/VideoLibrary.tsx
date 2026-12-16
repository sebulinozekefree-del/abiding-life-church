import { useRef } from 'react'
import { ArrowUpRight, Play } from 'lucide-react'
import { church, messages, type Message } from './content'

type Props = {
  selected: Message
  revision: number
  select: (message: Message) => void
  filter: string
  setFilter: (filter: string) => void
}

export function VideoLibrary({selected, revision, select, filter, setFilter}: Props) {
  const player = useRef<HTMLDivElement>(null)
  const visible = messages.filter(item => filter === 'All' || item.category === filter)

  function choose(item: Message) {
    select(item)
    const bounds = player.current?.getBoundingClientRect()
    if (bounds && (bounds.top < 80 || bounds.bottom > window.innerHeight)) {
      player.current?.scrollIntoView({block: 'center'})
    }
  }

  return <section className="band" id="messages">
    <div className="wrap">
      <p className="eyebrow">Messages</p>
      <div className="library-heading">
        <h2>From the <em>Word.</em></h2>
        <a href={church.youtube} className="text-link" target="_blank" rel="noreferrer">YouTube Channel<ArrowUpRight size={18}/></a>
      </div>
      <div className="library">
        <div className="screen" ref={player}>
          <iframe key={revision} title={selected.title} loading={revision ? 'eager' : 'lazy'}
            src={'https://www.youtube-nocookie.com/embed/' + selected.video + '?playsinline=1&rel=0&autoplay=' + Number(revision > 0)}
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin" />
          <div aria-live="polite">
            <h3>{selected.title}</h3>
            <div className="byline">
              <span>{selected.speaker} · {selected.duration}</span>
              <a href={'https://www.youtube.com/watch?v=' + selected.video} target="_blank" rel="noreferrer">Open on YouTube<ArrowUpRight size={15}/></a>
            </div>
          </div>
        </div>
        <div>
          <div className="filters" role="group" aria-label="Filter messages">
            {['All', 'Sermons', 'Bible Studies'].map(label =>
              <button key={label} onClick={() => setFilter(label)} aria-pressed={label === filter}>{label}</button>
            )}
          </div>
          <div className="playlist">
            {visible.map(item => <button key={item.video} aria-current={selected === item} onClick={() => choose(item)}>
              <span className="circle"><Play size={14} fill="currentColor"/></span>
              <span>{item.title}<small>{item.speaker}</small></span>
              <span className="duration">{item.duration}</span>
            </button>)}
          </div>
        </div>
      </div>
    </div>
  </section>
}
