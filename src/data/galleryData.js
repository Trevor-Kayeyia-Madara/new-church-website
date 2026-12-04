export const galleryCategories = [
  'Sunday Services',
  'Worship & Praise',
  'Church Events & Celebrations',
  'Conferences & Special Services',
  'Ministries',
  'Community Outreach',
  'Church Life & Fellowship',
]

// Add photographs with a category, image URL, descriptive alt text and optional caption.
export const galleryHero = {
  imageUrl: 'https://pictime7eus1public-pub-hdf3hecqdpaqeuev.a02.azurefd.net/pictures/54/914/54914692/53j5114gqyrokwze3b/lowres/12804410366.jpg',
  alt: 'Church worship service',
}

export const galleryPhotos = [
  { id: 'feature-1', title: 'Church worship service', category: 'Worship & Praise', imageUrl: galleryHero.imageUrl, alt: galleryHero.alt, caption: '' },
  { id: 'ministries', title: "Men's Ministry", category: 'Ministries', imageUrl: 'https://images.pixieset.com/859530621/1d4209752b305ed92b4f58ecc98805f1-xxlarge.jpg', alt: "EAGLES men's ministry", caption: '' },
  { id: 'fellowship', title: 'Church community fellowship', category: 'Church Life & Fellowship', imageUrl: 'https://images.pixieset.com/395227521/94376fd083c1dc4cb7112fe8456ce61b-xxlarge.jpg', alt: 'Church community fellowship', caption: '' },
]

export const galleryAlbums = [
  {
    id: 'sunday-15-november',
    title: 'Sunday 15th November',
    provider: 'Pixieset',
    url: 'https://dcutawala.pixieset.com/sunday15thnov/',
    imageUrl: '',
    alt: '',
  },
  {
    id: '29-november',
    title: '29th November',
    provider: 'Pic-Time',
    url: 'https://dcutawala.pic-time.com/client/29th-november',
    imageUrl: 'https://pictime7eus1public-pub-hdf3hecqdpaqeuev.a02.azurefd.net/pictures/54/914/54914692/homepage/smallres/homepage.jpg?rs=134404348292857548',
    alt: '29th November album cover',
  },
]
