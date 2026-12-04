import { Helmet } from 'react-helmet-async'
import { ArrowRight, UserRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import AboutHero from '../components/AboutHero'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { homepageImages } from '../data/homepageImages'

// Put photos in public/pastors/ and set `image` (e.g. '/pastors/william-ouna.jpg').
// Optional `images` (two URLs) shows a couple side by side in one frame.
// Optional `position` adjusts the crop, e.g. 'center 0%' shows more headroom.
const pastors = [
  { name: 'Pst. William Ouna', image: '' },
  { name: 'Pst. David and Electina Miyera', image: '' },
  { name: 'Pst. Denis and Nelly Kirogo', image: '' },
  { name: 'Pst. Abubakar Seif', image: 'https://images.pixieset.com/926531021/a9ea14c7545e716c66aa6f8dde10f860-medium.jpg' },
  { name: 'Pst. James and Olive Theuri', image: 'https://images.pixieset.com/182312721/d2106645e413a1c716b33ff51c7a9819-large.jpg', imageScale: 1.65, imageOrigin: '61% 50%' },
  { name: 'Pst. Gershon and Phoebe Mwau', image: '' },
  { name: 'Pst. Anderson and Rose Mureithi', image: 'https://images.pixieset.com/859530621/b09967713902397837d25cb1af68503e-large.jpg', imageScale: 1.7 },
  { name: 'Pst. Charles and Mary', image: '' },
  { name: 'Pst. Josiah and Lucy Kamau', image: '' },
  { name: 'Pst. Beatrice and Amos Mwasamwanja', images: [
    'https://images.pixieset.com/472938421/c9d4e020ded9a034b580aacf0c153e7f-large.jpg',
    'https://images.pixieset.com/472938421/394cdf9401447a3b430e9a971a399b0b-large.jpg',
  ] },
  { name: 'Pst. Daniel and Monica Gitei', image: '' },
  { name: 'Pst. Steve and Patricia Nganya', image: 'https://images.pixieset.com/926531021/3ab940930fd0b89d67459ebf1253158c-medium.jpg' },
  { name: 'Pst Pacifique and Valerine Ukok', image: '' }
]

export default function PastoralTeam() {
  return (
    <>
      <Helmet>
        <title>Pastoral Team | Deliverance Church Int'l Utawala</title>
        <meta name="description" content="Meet the pastoral team serving at Deliverance Church International – Utawala, led by Senior Pastors Rev. Emmanuel and Lucy Kokonyo." />
        <link rel="canonical" href="https://new-church-website-nine.vercel.app/pastoral-team" />
        <meta property="og:title" content="Pastoral Team | Deliverance Church Int'l Utawala" />
        <meta property="og:description" content="Meet the pastoral team serving at Deliverance Church International – Utawala." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://new-church-website-nine.vercel.app/pastoral-team" />
      </Helmet>
      <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased">
        <Header />
        <main className="flex-1">
          <AboutHero
            title="Pastoral Team"
            emphasis="Pastoral"
            ending="Team"
            description="Meet the pastors serving Deliverance Church International – Utawala."
            photoLabel="Pastoral Team Group Photograph"
            image="https://images.pixieset.com/472938421/86cacf6fe84bec554edace08d1a9b454-large.jpg"
          />

        <section className="border-b border-light-outline-variant bg-light-surface py-10 md:py-20">
          <div className="mx-auto max-w-7xl px-5 md:px-page-margin">
            <h2 className="font-headline text-[26px] leading-[32px] font-bold text-light-primary md:text-[36px] md:leading-[42px]">Senior Pastors</h2>
            <article className="mt-6 grid overflow-hidden rounded-3xl border border-light-outline-variant bg-light-surface-container-lowest md:grid-cols-3">
              <div className="aspect-[4/3] overflow-hidden bg-light-surface-container md:aspect-auto md:min-h-80">
                <img
                  src={homepageImages.seniorPastors.url}
                  alt={homepageImages.seniorPastors.alt}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-center gap-4 p-6 md:col-span-2 md:p-10">
                <h3 className="font-headline text-headline-md text-light-primary">Rev. Emmanuel &amp; Lucy Kokonyo</h3>
                <div className="h-0.5 w-14 bg-brand-gold" aria-hidden="true" />
                <p className="max-w-prose font-body text-body-lg text-light-on-surface-variant">
                  Rev. Emmanuel Kokonyo has served in ministry since the 2000s. In 2009, he and Lucy became Senior Pastors of Deliverance Church International – Utawala, coming from Athi River Deliverance Church.
                </p>
                <p className="max-w-prose font-body text-body-lg text-light-on-surface-variant">
                  Rev. Emmanuel teaches about prayer, the Holy Spirit, and the teachings of Jesus. He also speaks about evangelism, giving, and the importance of order in church life.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section className="border-b border-light-outline-variant bg-light-surface-container-low py-10 md:py-20">
          <div className="mx-auto max-w-7xl px-5 md:px-page-margin">
            <h2 className="font-headline text-[26px] leading-[32px] font-bold text-light-primary md:text-[36px] md:leading-[42px]">Pastoral Team</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {pastors.map((pastor) => (
                <li key={pastor.name} className="flex items-center gap-4 overflow-hidden rounded-3xl border border-light-outline-variant bg-light-surface-container-lowest p-4 lg:flex-col lg:items-stretch lg:gap-0 lg:p-0">
                  <div className="flex aspect-[4/3] w-28 shrink-0 items-center justify-center overflow-hidden rounded-xl sm:w-32 bg-light-surface-container text-light-primary lg:aspect-[4/3] lg:h-auto lg:w-full lg:rounded-none lg:border-b lg:border-light-outline-variant">
                    {pastor.images?.length ? (
                      <div className="grid h-full w-full grid-cols-2 gap-px bg-light-outline-variant">
                        {pastor.images.map((src, i) => (
                          <img key={src} src={src} alt={i === 0 ? pastor.name : ''} loading="lazy" style={{ objectPosition: pastor.position || 'center 15%' }} className="h-full w-full object-cover" />
                        ))}
                      </div>
                    ) : pastor.image ? (
                      <img src={pastor.image} alt={pastor.name} loading="lazy" style={{ objectPosition: pastor.position || 'center 15%', transform: pastor.imageScale ? `scale(${pastor.imageScale})` : undefined, transformOrigin: pastor.imageScale ? pastor.imageOrigin || '40% 42%' : undefined }} className="h-full w-full object-cover" />
                    ) : (
                      <UserRound size={28} aria-hidden="true" />
                    )}
                  </div>
                  <h3 className="font-title text-title-md text-light-primary lg:p-5">{pastor.name}</h3>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-light-surface px-5 py-10 md:px-page-margin md:py-16">
          <div className="mx-auto flex max-w-6xl flex-col gap-6 rounded-3xl bg-light-primary-container p-6 text-light-on-primary md:flex-row md:items-center md:justify-between md:p-10">
            <div className="max-w-xl">
              <h2 className="font-headline text-headline-md">Connect With Our Pastoral Team</h2>
              <p className="mt-2 font-body text-body-md text-light-on-primary-container">
                Get in touch with our pastoral team to learn more about church life and ways to serve.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="mailto:contact@dciutawala.org" className="inline-flex items-center gap-2 rounded-full bg-light-secondary-container px-6 py-3 font-label text-label-lg text-light-on-secondary-container hover:bg-brand-gold">
                Contact Us <ArrowRight size={18} aria-hidden="true" />
              </a>
              <Link to="/mission-vision" className="inline-flex items-center rounded-full border border-brand-gold-bright px-6 py-3 font-label text-label-lg text-light-on-primary hover:bg-brand-maroon">
                Mission &amp; Vision
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
    </>
  )
}
