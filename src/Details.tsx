import { ArrowUpRight, Clock3, Mail } from 'lucide-react'
import { church, type Panel } from './content'

function External({ label, href }: { label: string, href: string }) {
  return <a href={href} target="_blank" rel="noreferrer" className="external">
    {label}<ArrowUpRight size={19}/>
  </a>
}

function Email({ subject, label }: { subject: string, label: string }) {
  return <a className="pill dark" href={'mailto:' + church.email + '?subject=' + encodeURIComponent(subject)}>
    <Mail size={18}/>{label}
  </a>
}

function WatchLinks() {
  return <>
    <External label="Watch on YouTube" href={church.youtube}/>
    <External label="Visit Facebook" href={church.facebook}/>
  </>
}

export function Details({ panel }: { panel: Panel }) {
  switch (panel) {
    case 'sunday':
    case 'study': {
      const sunday = panel === 'sunday'
      return <>
        <strong className="time"><Clock3 size={19}/>{sunday ? 'Sundays at 8:00 AM' : 'Tuesdays at 7:00 PM'} Eastern Time</strong>
        <p>{sunday
          ? 'Join us online for worship and a message from Scripture. Watch the livestream below or message our partner, Project Grace Movement, on Facebook for the Zoom invitation.'
          : 'Read along with us as we work through the Bible chapter by chapter. Email Pastor Ken for this week’s passage and joining details.'}</p>
        {sunday ? <>
          <a className="pill dark" href="https://www.facebook.com/projectgracemovement/" target="_blank" rel="noreferrer">Request Zoom Link<ArrowUpRight size={18}/></a>
          <WatchLinks />
        </> : <>
          <Email subject="Joining the Tuesday Bible study" label="Request Study Details" />
          <External label="Watch past studies" href={church.youtube}/>
        </>}
      </>
    }
    case 'watch':
      return <>
        <p>Join us live on Sundays at 8 AM and Tuesdays at 7 PM Eastern Time. You can catch up on past services anytime on YouTube.</p>
        <WatchLinks/>
      </>
    case 'prayer':
      return <>
        <p>How can we pray for you? Send a note directly to Pastor Ken at {church.email} or call <a href="tel:+17038673615">{church.phone}</a>.</p>
        <Email subject="Prayer request" label="Write Prayer Request"/>
      </>
    case 'give':
      return <>
        <p>Your gift supports the work of Abiding Life Christian Ministries. Choose a one-time or recurring donation on the church’s giving page.</p>
        <External label="Continue to Abiding Life giving" href={church.giving}/>
      </>
    case 'leaders':
      return <>
        <article><img src="./images/ken.jpg" alt="Ken Miller"/><div>
          <h3>Ken Miller</h3><small>Lead Pastor</small>
          <p>Ken is a Bible teacher and author who founded Abiding Life Christian Ministries in 2004. He also hosts the program <i>Rivers of Living Water</i>.</p>
        </div></article>
        <article><img src="./images/eve.jpg" alt="Eve Miller"/><div>
          <h3>Eve Miller</h3><small>Co-Pastor</small>
          <p>Eve shares her faith through teaching and devotional writing, drawing on her daily practice of prayer and reading Scripture.</p>
        </div></article>
        <External label="Read the full leadership profiles" href="https://abidinglife.net/leadership"/>
      </>
    case 'beliefs':
      return <>
        <p>We believe that Jesus Christ finished the work of salvation on the cross. We receive God’s gift of righteousness by faith, and we can rest in His grace.</p>
        <blockquote>“For by grace are ye saved through faith…”<cite>Ephesians 2:8 · KJV</cite></blockquote>
      </>
    case 'identity':
      return <>
        <p>What does it mean to be a new creation in Christ? Begin with these passages about how God sees you.</p>
        <ul><li>A child of God · John 1:12</li><li>A friend of Jesus · John 15:14–15</li><li>A new creation · 2 Corinthians 5:17</li></ul>
        <External label="Read the full study" href="https://abidinglife.net/about_you"/>
      </>
    case 'healing':
      return <>
        <p>Explore passages on healing and prayer from the church’s Bible study collection. Start with the account of Jesus caring for the crowds in Matthew 14:13–21.</p>
        <External label="Read the scripture collection" href="https://abidinglife.net/healing"/>
      </>
  }
}
