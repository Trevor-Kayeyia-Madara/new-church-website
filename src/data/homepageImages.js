/**
 * CENTRAL IMAGE CONFIGURATION FOR HOMEPAGE
 *
 * This file contains all photograph URLs for the homepage.
 * The actual HTTPS URLs will be provided by the user and replaced here.
 *
 * Until actual URLs are supplied, placeholders are used.
 */

export const homepageImages = {
  // HERO SLIDESHOW IMAGES
  hero: {
    slide1: {
      url: 'https://pictime7eus1public-pub-hdf3hecqdpaqeuev.a02.azurefd.net/pictures/54/914/54914692/53j5114gqyrokwze3b/lowres/12804410366.jpg',
      alt: 'Church worship service',
      eyebrow: 'WELCOME TO Deliverance Church Int\'l Utawala',
      heading: 'The Church Of Choice',
      description: 'Join our church family for worship, fellowship, discipleship, and service.',
    },
    slide2: {
      url: 'https://images.pixieset.com/395227521/94376fd083c1dc4cb7112fe8456ce61b-xxlarge.jpg',
      alt: 'Church community fellowship',
      eyebrow: 'COMMUNITY',
      heading: 'Growing Together in Faith',
      description: 'Share life and grow in faith with our church family.',
    },
    slide3: {
      url: 'https://images.pixieset.com/859530621/eb4464332d0799cded36aef5d599ceca-xxlarge.jpg',
      alt: 'Church service and worship',
      eyebrow: 'WORSHIP',
      heading: 'Encounter God\'s Presence',
      description: 'Come worship with us.',
    },
    // Additional slides can be added here
  },

  // SENIOR PASTORS PHOTOGRAPH
  seniorPastors: {
    url: '/768932080_2393298011073920_6953223179218143088_n.jpg',
    alt: 'Rev. Emmanuel & Lucy Kokonyo - Senior Pastors',
  },

  // DORCAS MINISTRY PHOTOGRAPH
  dorcasMinistry: {
    url: 'https://via.placeholder.com/800x500/710b20/ffffff?text=Dorcas+Ministry',
    alt: 'Dorcas Ministry charity work',
  },

  // PAROKIA MINISTRY PHOTOGRAPH
  paroikiaMinistry: {
    url: 'https://via.placeholder.com/800x500/fff5e7/710b20?text=Parokia+Ministry',
    alt: 'Paroikia Ministry welcoming visitors',
  },

  // DOMINION EDUCATIONAL CENTER PHOTOGRAPH
  dominionSchool: {
    url: 'https://via.placeholder.com/800x500/710b20/ffffff?text=Dominion+School',
    alt: 'Dominion Educational Center school building',
  },

  // LATEST SERMON THUMBNAIL
  latestSermon: {
    url: 'https://via.placeholder.com/400x300/710b20/ffffff?text=Sermon+Thumbnail',
    alt: 'Latest sermon thumbnail',
    title: 'The Little Foxes That Spoil the Double Harvest',
    date: 'May 17, 2024',
    duration: '45:00',
  },

  // MINISTRY CARD ICONS (using Lucide React, no images needed)
  // These are handled in the component with Lucide icons
}

/**
 * SERVICE SCHEDULE DATA
 * Editable central data source for service times
 */
export const serviceSchedule = {
  sundayServices: {
    first: '6:30 AM – 9:00 AM',
    second: '9:30 AM – 12:00 PM',
  },
  igniteService: {
    day: 'Fridays',
    time: '6:30 PM',
  },
  microChurchFellowships: {
    tuesday: '6:30 PM',
    saturday: '3:00 PM',
    sunday: 'After Sunday Services, both first and second',
  },
  anchoredService:{
    day: 'Wednesday',
    time: '6:30 PM'
  },
}

export const youtubeChannelId =
  import.meta.env.VITE_YOUTUBE_CHANNEL_ID || 'UCRAdHhMSvLBgFXrJOJinaLA'

/**
 * MICRO CHURCH ZONES DATA
 * Zone E marked as requiring confirmation
 */
export const microChurchZones = [
  { letter: 'A', places: 'Kincar, MC, Airways' },
  { letter: 'B', places: 'Githunguri, Bahkita, Ruai' },
  { letter: 'C', places: 'Utawala Centre and Church' },
  { letter: 'D', places: 'Mihango' },
  { letter: 'E', places: 'Diaspora', requiresConfirmation: true },
]

/**
 * MINISTRIES DATA
 */
export const ministries = [
  { name: 'EAGLES', subtitle: "Men's Ministry", icon: 'Shield', slug: 'eagles', url: 'https://images.pixieset.com/859530621/1d4209752b305ed92b4f58ecc98805f1-xxlarge.jpg' },
  { name: 'Daughters of Faith', subtitle: "Women's Ministry", icon: 'Sprout', slug: 'daughters-of-faith', url: 'https://images.pixieset.com/859530621/67faf8c8b4211a84a1c81161283349b1-xxlarge.jpg' },
  { name: 'Sunday School', subtitle: 'Children', icon: 'Baby', slug: 'sunday-school', url: '/547A5371.jpg' },
  { name: 'Teens & Young Adults', subtitle: 'Ministry', icon: 'Users', slug: 'teens-young-adults', url: '/547A5365.jpg' },
  { name: 'Music Ministry', subtitle: 'Worship', icon: 'Music', slug: 'music-ministry', url: 'http://images.pixieset.com/182312721/c18eded1618210ed31434bee0f36785a-xlarge.jpg' },
  { name: 'Medical Team', subtitle: '', icon: 'Users', slug: 'medical-team' },
  { name: 'Dorcas', subtitle: '', icon: 'Users', slug: 'dorcas' },
  { name: 'Paroikia', subtitle: '', icon: 'Users', slug: 'paroikia' },
  { name: 'Evangelism & Discipleship', subtitle: '', icon: 'Users', slug: 'evangelism-discipleship' },
]

/**
 * FELLOWSHIPS DATA
 */
export const fellowships = [
  { name: 'Legacy Church', subtitle: 'Youth', icon: 'Users', slug: 'legacy-church', url: 'https://images.pixieset.com/859530621/588acbef8412f328ff99ba7a038ca46e-xxlarge.jpg' },
  { name: 'Micro Churches', subtitle: '', icon: 'Users', slug: 'micro-churches' },
]

/**
 * CHURCH DEPARTMENTS DATA
 */
export const churchDepartments = [
  {
    name: 'Ushering',
    slug: 'ushering',
    icon: 'DoorOpen',
    description: 'Welcoming people, helping them find seats, and supporting the smooth running of services.',
  },
  {
    name: 'Protocol',
    slug: 'protocol',
    icon: 'ShieldCheck',
    imgUrl: 'https://images.pixieset.com/926531021/f58a6ab06947fe5b6001e19ece59e9ec-medium.jpg',
    description: 'Supporting our pastors, visiting ministers, and formal church programmes.',
  },
  {
    name: 'Security',
    slug: 'security',
    icon: 'Shield',
    description: 'Helping keep the church grounds, parking areas, and congregation safe during gatherings.',
  },
  {
    name: 'Hospitality',
    slug: 'hospitality',
    icon: 'Coffee',
    description: 'Welcoming and caring for guests, including providing refreshments.',
  },
  {
    name: 'Media Team',
    slug: 'media-team',
    icon: 'Video',
    description: 'Helping with sound, livestreams, photography, and visuals during services.',
  },
]

/**
 * CORE VALUES DATA
 */
export const coreValues = [
  {
    title: 'Worship',
    description: 'Encounter God together.',
    icon: 'Book',
  },
  {
    title: 'Fellowship',
    description: 'Grow in community.',
    icon: 'Users',
  },
  {
    title: 'Discipleship',
    description: 'Be equipped to serve.',
    icon: 'Sprout',
  },
]

/**
 * ACTION PANELS DATA
 */
export const actionPanels = [
  {
    title: 'Need Prayer?',
    description: 'Send us your prayer request. We are here to stand with you.',
    icon: 'HandHeart',
    link: '/prayer',
    linkText: 'Submit a Prayer Request',
  },
  {
    title: 'Support the Work',
    description: 'Partner with us through tithes, offerings and giving.',
    icon: 'Heart',
    link: '/give',
    linkText: 'Give Online',
  },
  {
    title: 'Get Involved',
    description: 'Discover ways to serve, grow and make an impact.',
    icon: 'Users',
    link: '/ministries',
    linkText: 'Explore Ministries',
  },
]

/**
 * FOOTER CONTACT DATA
 * These details from the mockup require verification before publication
 */
export const footerContact = {
  address: 'Utawala, Nairobi, Kenya',
  phone: '+254 723 102 273',
  email: 'info@dcutawala.org',
  // Social media accounts - only add verified accounts
  social: {
    youtube: null, // To be verified
    facebook: null, // To be verified
    instagram: null, // To be verified
    tiktok: null, // To be verified
  },
}

/**
 * UPCOMING EVENT DATA
 * This is reference content from the mockup - requires verification
 */
export const upcomingEvent = {
  date: 'May 17',
  title: 'Sunday Second Service',
  description: 'The Little Foxes That Spoil the Double Harvest',
  // This is reference content - not confirmed as current
  isPlaceholder: true,
}
