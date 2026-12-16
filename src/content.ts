export const church = {
  email: 'pastor@abidinglife.net',
  phone: '(703) 867-3615',
  youtube: 'https://www.youtube.com/channel/UC_h_Mjo8SB2n8ZY_lggR1Bw/streams',
  facebook: 'https://www.facebook.com/abidinglifegrace/',
  giving: 'https://abidinglife.net/donate',
  newsletter: 'https://abidinglife.net/inc/userreg',
}

export const messages = [
  { title: 'Are You Truly Saved?', speaker: 'Hesed Bariuan', video: 'ZTYdr7Wkicg' },
  { title: 'The Glorious Gospel of Grace and Truth', speaker: 'Pastor Eve Miller', video: 'm-TIpu1RTLM' },
  { title: 'What Is Peace?', speaker: 'Pastor Ken Miller', video: '6xhQjXPTNG0' },
]

export const panels = {
  sunday: 'Sunday Worship',
  study: 'Bible Study',
  watch: 'Watch online',
  prayer: 'Request prayer',
  leaders: 'Our pastors',
  beliefs: 'What we believe',
  identity: 'Your identity in Christ',
  healing: 'Healing scriptures',
  give: 'Give to Abiding Life',
}
export type Panel = keyof typeof panels
export type OpenPanel = (name: Panel) => void

export const slides = [
  {
    image: 'worship', label: 'Welcome to Abiding Life',
    title: 'Rooted in Grace.', accent: 'Living by Faith.',
    description: 'Experience the love of Jesus and the freedom of His finished work on the cross. You belong here.',
    action: 'Join Us Sunday', panel: 'sunday',
  },
  {
    image: 'study', label: 'Tuesday Bible Study',
    title: 'Open the Word.', accent: 'Grow in Faith.',
    description: 'Bring your Bible and your questions. We meet every Tuesday at 7 PM Eastern.',
    action: 'Join Bible Study', panel: 'study',
  },
  {
    image: 'community', label: 'Our church family',
    title: 'Come as You Are.', accent: 'Find Community.',
    description: 'Meet the pastors who lead our church in worship, prayer, and Bible study.',
    action: 'Meet Our Pastors', panel: 'leaders',
  },
] as const
