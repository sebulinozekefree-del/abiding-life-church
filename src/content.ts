export const church = {
  email: 'pastor@abidinglife.net',
  phone: '(703) 867-3615',
  youtube: 'https://www.youtube.com/channel/UC_h_Mjo8SB2n8ZY_lggR1Bw/streams',
  facebook: 'https://www.facebook.com/abidinglifegrace/',
  giving: 'https://abidinglife.net/donate',
  newsletter: 'https://abidinglife.net/inc/userreg',
}

export const messages = [
  { title: 'What Is Peace?', speaker: 'Pastor Ken Miller', video: '6xhQjXPTNG0', duration: '56:40', category: 'Sermons' },
  { title: 'The Glorious Gospel of Grace and Truth', speaker: 'Pastor Eve Miller', video: 'm-TIpu1RTLM', duration: '57:35', category: 'Sermons' },
  { title: 'Are You Truly Saved?', speaker: 'Hesed Bariuan', video: 'ZTYdr7Wkicg', duration: '1:16:45', category: 'Sermons' },
  { title: 'What Is Love?', speaker: 'Hesed Bariuan', video: 'wbc1--euulU', duration: '1:04:10', category: 'Sermons' },
  { title: 'Following God’s Direction', speaker: 'Numbers 10', video: '8IW9Ak55PJc', duration: '52:40', category: 'Bible Studies' },
  { title: 'Humility and a Report of Faith', speaker: 'Numbers 12–13', video: 'dVsStORjlt4', duration: '1:04:55', category: 'Bible Studies' },
] as const

export type Message = typeof messages[number]

export const slides = [
  {
    image: 'worship', label: 'Welcome to Abiding Life',
    title: 'Rooted in Grace.', accent: 'Living by Faith.',
    description: 'Experience the love of Jesus and the freedom of His finished work on the cross. You belong here.',
    action: 'Join Us Sunday', target: 'sunday',
  },
  {
    image: 'study', label: 'Tuesday Bible Study',
    title: 'Open the Word.', accent: 'Grow in Faith.',
    description: 'Bring your Bible and your questions. We meet every Tuesday at 7 PM Eastern.',
    action: 'Join Bible Study', target: 'study',
  },
  {
    image: 'community', label: 'Our church family',
    title: 'Come as You Are.', accent: 'Find Community.',
    description: 'Meet the pastors who lead our church in worship, prayer, and Bible study.',
    action: 'Meet Our Pastors', target: 'pastors',
  },
] as const
