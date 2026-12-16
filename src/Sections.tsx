import { ArrowUpRight, BookOpen, Heart, Mail, Play, Sunrise } from 'lucide-react'
import { church, messages, type Message } from './content'

type SelectProps = { select: (message: Message) => void }

const pastors = [
  {
    name: 'Ken Miller', role: 'Lead Pastor', photo: 'ken', message: messages[0],
    bio: <>Ken teaches about the New Covenant and what it means to live by grace. He began hosting <i>Rivers of Living Water</i> in 2000, bringing Bible teaching into homes through local television.</>,
    background: 'A graduate of Rhema Bible Training College, Ken earned a master’s degree in theology from Life Christian University. He founded its Fairfax County campus in 2002 and spent nine years directing the campus and teaching students.',
  },
  {
    name: 'Eve Miller', role: 'Co-Pastor', photo: 'eve', message: messages[1],
    bio: <>Eve draws on her daily practice of Scripture reading and prayer when she teaches. Her first devotional, <i>Moments With Grace &amp; Truth</i>, invites readers to spend 100 days reflecting on their relationship with Jesus.</>,
    background: 'Eve studied accounting at the University of Mindanao and completed the Partners in Ministry program at the International Graduate School of Leadership. She also prays with people going through difficult seasons.',
  },
]

export function Pastors({select}: SelectProps) {
  return <section id="pastors" className="band tinted">
    <div className="wrap">
      <p className="eyebrow">Church leadership</p>
      <h2>Meet our <em>pastors.</em></h2>
      <div className="pair profiles">
        {pastors.map(pastor => <article key={pastor.name}>
          <div className="person">
            <div className={'portrait ' + pastor.photo}>
              <img src={'./images/' + pastor.photo + '.jpg'} alt={pastor.name} loading="lazy" />
            </div>
            <div><span className="role">{pastor.role}</span><h3>{pastor.name}</h3></div>
          </div>
          <p>{pastor.bio}</p>
          <p>{pastor.background}</p>
          <a href="#messages" className="text-link" onClick={() => select(pastor.message)}>
            <Play size={15} fill="currentColor"/> Watch Pastor {pastor.name.split(' ')[0]}’s Message
          </a>
        </article>)}
      </div>
    </div>
  </section>
}

const beliefs = [
  ['Grace is a gift', 'We trust in the work Jesus finished on the cross. Through faith we receive forgiveness and a new life with God. His grace is a gift we could never earn.', 'Ephesians 2:8–9'],
  ['A new identity', 'Our past need not define us. In Christ we belong to God’s family. That belonging shapes how we treat ourselves and how we welcome one another.', '2 Corinthians 5:17'],
  ['Faith in daily life', 'The Holy Spirit guides us as we read Scripture and pray. We put what we learn into practice by caring for one another and sharing the good news of Jesus.', 'Galatians 5:22–25'],
]

export function Beliefs() {
  return <section id="beliefs" className="band wrap">
    <p className="eyebrow">Our faith</p>
    <h2>What we <em>believe.</em></h2>
    <div className="foundations">
      {beliefs.map(([title, description, verse]) => <article key={title}>
        <h3>{title}</h3><p>{description}</p><cite><BookOpen size={18}/>{verse}</cite>
      </article>)}
    </div>
  </section>
}

export function Services({select}: SelectProps) {
  return <section id="services" className="wrap band">
    <p className="eyebrow">Weekly gatherings</p>
    <h2>Join us <em>online.</em></h2>
    <div className="pair">
      <article id="sunday">
        <span className="time"><Sunrise size={22}/>Sundays at 8:00 AM Eastern Time</span>
        <h3>Sunday Worship</h3>
        <p>Gather with us for worship, prayer, communion, and a message from Scripture. If you’re joining communion from home, have bread and wine ready before the service.</p>
        <p>Watch the livestream on YouTube or Facebook. To join us on Zoom, message our partner Project Grace Movement on Facebook for an invitation.</p>
        <div className="actions">
          <a className="pill dark" href={church.youtube} target="_blank" rel="noreferrer"><Play size={16}/>YouTube Live</a>
          <a className="text-link" href="https://www.facebook.com/projectgracemovement/" target="_blank" rel="noreferrer">Request Zoom Link<ArrowUpRight size={17}/></a>
        </div>
      </article>
      <article id="study">
        <span className="time"><BookOpen size={22}/>Tuesdays at 7:00 PM Eastern Time</span>
        <h3>Bible Study</h3>
        <p>We read a book of the Bible chapter by chapter, following the story and asking how it speaks to us today. Bring a Bible, a place to take notes, and your questions.</p>
        <p>Email Pastor Ken for the week’s reading and joining details. To get a feel for a session, watch our study of Numbers 10 on following God’s direction.</p>
        <div className="actions">
          <a className="pill dark" href={'mailto:' + church.email + '?subject=Joining%20Bible%20study'}><Mail size={17}/>Email Pastor Ken</a>
          <a className="text-link" href="#messages" onClick={() => select(messages[4])}>Watch Study<Play size={15}/></a>
        </div>
      </article>
    </div>
  </section>
}

export function Resources() {
  return <section id="resources" className="tinted">
    <div className="wrap split">
      <img src="./images/study.webp" alt="" loading="lazy"/>
      <div>
        <p className="eyebrow">Resources</p>
        <h2>Study <em>guides.</em></h2>
        <article id="identity">
          <h3>Your identity in Christ</h3>
          <p>Read John 1:12, John 15:14–15, and 2 Corinthians 5:17. As you read, write down what it means to be God’s child, a friend of Jesus, and a new creation. Which of those descriptions do you most need to hear today?</p>
          <a className="text-link" href="https://abidinglife.net/about_you" target="_blank" rel="noreferrer">Read the Full Study<ArrowUpRight size={17}/></a>
        </article>
        <article id="healing">
          <h3>Healing scriptures</h3>
          <p>Start with Matthew 14:13–21 and notice how Jesus responds to a crowd in need. Then read James 5:16. Think of someone you could pray with this week and ask how you can support them.</p>
          <a className="text-link" href="https://abidinglife.net/healing" target="_blank" rel="noreferrer">Explore the Passages<ArrowUpRight size={17}/></a>
        </article>
      </div>
    </div>
  </section>
}

export function Connect() {
  return <section className="band wrap pair" id="connect" aria-label="Prayer and giving">
    <article id="prayer">
      <p className="eyebrow">Request prayer</p>
      <h2>How can we <em>pray?</em></h2>
      <p>Share a prayer request directly with Pastor Ken by email or call <a href="tel:+17038673615">{church.phone}</a>. A few words are enough. If you’d like a call back, include the best time to reach you.</p>
      <a className="pill dark" href={'mailto:' + church.email + '?subject=Prayer%20request'}><Mail size={18}/>Write Prayer Request</a>
    </article>
    <article id="give">
      <p className="eyebrow">Giving</p>
      <h2>Support the <em>ministry.</em></h2>
      <p>Give to Abiding Life Christian Ministries to support its work in Bible teaching and outreach. Choose a one-time gift or set up a recurring donation on the church’s giving page.</p>
      <a className="pill dark" href={church.giving} target="_blank" rel="noreferrer"><Heart size={18}/>Give Online<ArrowUpRight size={17}/></a>
    </article>
  </section>
}
