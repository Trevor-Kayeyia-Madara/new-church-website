import { useEffect, useRef, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { ArrowRight, Camera, ChevronLeft, ChevronRight, ExternalLink, Images, Maximize2, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { galleryAlbums, galleryCategories, galleryHero, galleryPhotos } from '../data/galleryData'

const container = 'mx-auto max-w-7xl px-5 md:px-6 lg:px-8 xl:px-page-margin'
const focus = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold'
const photoSizes = [
  'md:col-span-2 lg:col-span-7 lg:row-span-2 xl:col-span-8',
  'lg:col-span-5 xl:col-span-4',
  'lg:col-span-5 xl:col-span-4',
  'lg:col-span-5',
  'lg:col-span-7',
]

function PhotoFrame({ photo, index, editorial, onOpen }) {
  const [failed, setFailed] = useState(false)
  const hasImage = Boolean(photo.imageUrl) && !failed
  const aspect = index === 0 ? 'aspect-[4/3] md:aspect-[16/10]' : index === 4 ? 'aspect-[16/10] lg:aspect-[16/9]' : 'aspect-[16/10] md:aspect-[4/3]'

  return (
    <figure className={`flex h-full flex-col overflow-hidden rounded-xl border border-light-outline-variant bg-light-surface-container-lowest ${editorial ? (photoSizes[index] || 'lg:col-span-6') : ''}`}>
      {hasImage ? (
        <button type="button" onClick={onOpen} aria-label={`View ${photo.title || photo.alt}`} className={`group relative block w-full flex-1 overflow-hidden ${aspect} ${focus}`}>
          <img src={photo.imageUrl} alt={photo.alt} loading="lazy" onError={() => setFailed(true)} className="absolute inset-0 h-full w-full object-cover" />
          <span className="absolute bottom-3 right-3 rounded-full bg-light-primary-container p-2 text-white"><Maximize2 size={17} aria-hidden="true" /></span>
        </button>
      ) : (
        <div className={`flex w-full flex-1 flex-col items-center justify-center gap-2 bg-light-surface-container p-6 text-center ${aspect}`}>
          <Camera size={24} className="text-light-primary" aria-hidden="true" />
          <span className="font-label text-label-sm text-light-on-surface-variant">{failed ? 'Photograph could not be loaded' : 'Photograph coming soon'}</span>
        </div>
      )}
      <figcaption className="flex items-center justify-between gap-3 border-t border-light-outline-variant p-4">
        <div>
          {photo.category && <span className="block font-label text-label-sm text-light-secondary">{photo.category}</span>}
          <span className="font-body text-body-sm text-light-on-surface-variant">{photo.caption || photo.title || 'Photo and caption to be added'}</span>
        </div>
      </figcaption>
    </figure>
  )
}

function PhotoViewer({ photos, selectedId, onSelect, onClose }) {
  const dialogRef = useRef(null)
  const index = photos.findIndex((photo) => photo.id === selectedId)
  const photo = photos[index]

  useEffect(() => {
    const dialog = dialogRef.current
    if (photo && !dialog.open) dialog.showModal()
    if (!photo && dialog.open) dialog.close()
  }, [photo])

  function move(amount) {
    onSelect(photos[(index + amount + photos.length) % photos.length].id)
  }

  function handleKeyDown(event) {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      move(event.key === 'ArrowLeft' ? -1 : 1)
    }
  }

  return (
    <dialog ref={dialogRef} onClose={onClose} onKeyDown={handleKeyDown} aria-label="Photograph viewer" className="m-auto max-h-[95vh] w-[min(96vw,1100px)] overflow-auto rounded-xl border border-brand-gold/50 bg-light-primary-container p-4 text-white backdrop:bg-black/80 md:p-6">
      {photo && (
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-sm text-brand-gold-bright" aria-live="polite">Photo {index + 1} / {photos.length}{photo.category ? ` · ${photo.category}` : ''}</span>
            <button type="button" onClick={() => dialogRef.current.close()} aria-label="Close photograph viewer" className={`flex h-11 w-11 items-center justify-center rounded-full border border-brand-gold/50 ${focus}`}><X size={20} /></button>
          </div>
          <div className="flex items-center gap-2 md:gap-4">
            <button type="button" onClick={() => move(-1)} disabled={photos.length < 2} aria-label="Previous photograph" className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-brand-gold/50 disabled:opacity-40 ${focus}`}><ChevronLeft size={22} /></button>
            <img key={photo.id} src={photo.imageUrl} alt={photo.alt} className="max-h-[65vh] min-w-0 flex-1 object-contain" />
            <button type="button" onClick={() => move(1)} disabled={photos.length < 2} aria-label="Next photograph" className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-brand-gold/50 disabled:opacity-40 ${focus}`}><ChevronRight size={22} /></button>
          </div>
          {(photo.title || photo.caption) && <p className="font-body text-body-md text-light-on-primary-container">{photo.caption || photo.title}</p>}
        </div>
      )}
    </dialog>
  )
}

export default function GalleryPage() {
  const [category, setCategory] = useState('All Moments')
  const [selectedId, setSelectedId] = useState(null)
  const [heroFailed, setHeroFailed] = useState(false)
  const filtered = category === 'All Moments' ? galleryPhotos : galleryPhotos.filter((photo) => photo.category === category)
  const viewable = filtered.filter((photo) => photo.imageUrl)

  return (
    <>
      <Helmet>
        <title>Church Gallery | Deliverance Church Int'l Utawala</title>
        <meta name="description" content="Explore photographs and photo albums from worship, fellowship and church life at Deliverance Church International – Utawala." />
        <link rel="canonical" href="https://new-church-website-nine.vercel.app/gallery" />
        <meta property="og:title" content="Church Gallery | Deliverance Church Int'l Utawala" />
        <meta property="og:description" content="Explore photo albums and moments from church life at DC Utawala." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://new-church-website-nine.vercel.app/gallery" />
      </Helmet>
      <div className="flex min-h-screen flex-col bg-light-surface font-body text-light-on-surface antialiased">
        <Header />
        <main id="top" className="flex-1">
          <section className="border-b-4 border-brand-gold bg-light-primary-container text-light-on-primary">
            <div className="mx-auto flex max-w-7xl flex-col-reverse md:gap-4 md:px-6 md:py-10 lg:grid lg:grid-cols-12 lg:items-center lg:gap-6 lg:px-8 lg:py-12 xl:gap-8 xl:px-page-margin xl:py-16">
              <div className="flex flex-col gap-2 px-5 py-8 md:gap-4 md:p-0 lg:col-span-5">
                <nav aria-label="Breadcrumb" className="flex items-center gap-1 font-label text-label-md text-brand-gold-bright"><Link to="/" className="hover:underline">Home</Link><ChevronRight size={14} aria-hidden="true" /><span className="text-white" aria-current="page">Gallery</span></nav>
                <h1 className="font-display text-display-lg-mobile text-balance md:text-display-md xl:text-display-lg">Moments That Tell Our <span className="italic text-brand-gold-bright">Story</span></h1>
                <p className="max-w-prose font-body text-body-md text-light-on-primary-container xl:text-body-lg">Celebrating our journey of faith, worship, fellowship and community.</p>
                <div className="hidden flex-wrap gap-4 pt-2 xl:flex">
                  <a href="#albums" className={`inline-flex min-h-11 items-center gap-2 rounded-full bg-light-secondary-container px-6 py-3 font-label text-label-lg text-light-on-secondary-container ${focus}`}><Images size={18} aria-hidden="true" />View Photo Albums</a>
                  <a href="#featured-moments" className={`inline-flex min-h-11 items-center rounded-full border border-brand-gold-bright px-6 py-3 font-label text-label-lg ${focus}`}>Explore Moments</a>
                </div>
              </div>
              <div className="flex aspect-[4/3] items-center justify-center overflow-hidden border-b border-brand-gold/40 bg-brand-maroon text-center md:aspect-video md:rounded-xl md:border md:border-brand-gold/50 lg:col-span-7 lg:aspect-[16/10]">
                {galleryHero.imageUrl && !heroFailed ? <img src={galleryHero.imageUrl} alt={galleryHero.alt} onError={() => setHeroFailed(true)} className="h-full w-full object-cover" /> : <div className="flex flex-col items-center gap-2 p-6"><Camera size={30} className="text-brand-gold-bright" aria-hidden="true" /><span className="font-title text-title-sm">{heroFailed ? 'Hero photograph could not be loaded' : 'Gallery hero photograph coming soon'}</span></div>}
              </div>
            </div>
          </section>

          <section aria-label="Gallery categories" className="border-b border-light-outline-variant bg-light-surface-container-lowest py-5 lg:py-6 xl:py-8">
            <div className={container}>
              <p className="mb-4 hidden font-label text-label-md uppercase tracking-widest text-light-secondary xl:block">Browse By Category</p>
              <div className="flex flex-wrap gap-2">
                {['All Moments', ...galleryCategories].map((item) => (
                  <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)} className={`min-h-11 rounded-full border px-3 py-2 font-label text-label-sm md:px-4 ${focus} ${category === item ? 'border-light-primary bg-light-primary text-white' : 'border-light-outline-variant bg-light-surface-container text-light-on-surface hover:border-light-primary'}`}>{item}</button>
                ))}
              </div>
            </div>
          </section>

          <section id="featured-moments" className="scroll-mt-24 border-b border-light-outline-variant bg-light-surface py-8 md:py-10 lg:py-12 xl:py-section-lg">
            <div className={`${container} flex flex-col gap-4 lg:gap-6 xl:gap-8`}>
              <div className="flex flex-wrap items-end justify-between gap-2">
                <h2 className="font-headline text-headline-lg-mobile text-light-primary md:text-headline-md xl:text-headline-lg">Featured Moments</h2>
                {viewable.length > 0 && <p className="font-body text-body-sm text-light-on-surface-variant">Select a photograph to open the viewer.</p>}
              </div>
              <div aria-live="polite">
                {filtered.length ? <div className={`grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-6 ${category === 'All Moments' ? 'lg:grid-cols-12' : 'lg:grid-cols-3'}`}>
                  {filtered.map((photo, index) => <PhotoFrame key={photo.id} photo={photo} index={index} editorial={category === 'All Moments'} onOpen={() => setSelectedId(photo.id)} />)}
                </div> : <p className="rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-6 font-body text-body-md text-light-on-surface-variant">No photographs have been added to this category yet.</p>}
              </div>
            </div>
          </section>

          <section id="albums" className="scroll-mt-24 border-b border-light-outline-variant bg-light-surface-container-low py-8 md:py-10 lg:py-12 xl:py-section-lg">
            <div className={`${container} flex flex-col gap-4 lg:gap-6 xl:gap-8`}>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <h2 className="font-headline text-headline-lg-mobile text-light-primary md:text-headline-md xl:text-headline-lg">Photo Album Collections</h2>
                <span className="hidden rounded-full border border-light-outline-variant bg-white px-4 py-1.5 font-mono text-sm text-light-primary xl:block">{galleryAlbums.length} Linked Albums</span>
              </div>
              <div className="grid gap-4 md:grid-cols-2 lg:gap-6">
                {galleryAlbums.map((album) => <AlbumCard key={album.id} album={album} />)}
              </div>
            </div>
          </section>

          <section className="hidden border-b border-light-outline-variant bg-light-surface py-10 lg:block xl:py-section-lg">
            <div className={`${container} flex flex-col gap-4`}>
              <h2 className="hidden font-headline text-headline-md text-light-primary xl:block">Photograph Viewing Experience</h2>
              <div className="rounded-xl border border-brand-gold/50 bg-light-primary-container p-6 text-light-on-primary">
                <p className="font-body text-body-md text-light-on-primary-container">Select a photograph to view it full screen and use the arrow keys to browse.</p>
                <div className="mt-4 hidden aspect-[16/7] flex-col items-center justify-center gap-2 rounded-lg border border-brand-gold/40 bg-brand-maroon text-center xl:flex"><Camera size={32} className="text-brand-gold-bright" aria-hidden="true" /><span className="font-title text-title-md">Photograph viewer</span><span className="font-body text-body-sm text-light-on-primary-container">Select a photograph above to open the viewer.</span></div>
              </div>
            </div>
          </section>

          <section className="bg-light-surface-container-low py-8 md:py-10 xl:py-section">
            <div className={container}>
              <div className="flex flex-col gap-4 rounded-xl bg-light-primary-container p-6 text-white md:p-8 lg:flex-row lg:items-center lg:justify-between xl:p-10">
                <div className="flex max-w-xl flex-col gap-2"><h2 className="font-headline text-headline-md">Share in Our Church Life</h2><p className="font-body text-body-md text-light-on-primary-container">We would love to welcome you this Sunday and walk with you in faith, worship, and fellowship at Deliverance Church International – Utawala.</p></div>
                <div className="flex flex-wrap gap-3">
                  <Link to="/events" className={`inline-flex min-h-11 items-center gap-2 rounded-full bg-light-secondary-container px-6 py-3 font-label text-label-md text-light-on-secondary-container ${focus}`}>Plan Your Visit <ArrowRight size={16} aria-hidden="true" /></Link>
                  <Link to="/sermons" className={`inline-flex min-h-11 items-center rounded-full border border-brand-gold-bright px-6 py-3 font-label text-label-md ${focus}`}>Watch Live Service</Link>
                </div>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
      <PhotoViewer photos={viewable} selectedId={selectedId} onSelect={setSelectedId} onClose={() => setSelectedId(null)} />
    </>
  )
}

function AlbumCard({ album }) {
  const [failed, setFailed] = useState(false)

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-light-outline-variant bg-light-surface-container-lowest">
      <div className="flex aspect-[16/10] items-center justify-center bg-light-surface-container">
        {album.imageUrl && !failed ? <img src={album.imageUrl} alt={album.alt} loading="lazy" onError={() => setFailed(true)} className="h-full w-full object-cover" /> : <div className="flex flex-col items-center gap-2 p-4 text-center"><Images size={28} className="text-light-primary" aria-hidden="true" /><span className="font-label text-label-sm text-light-on-surface-variant">{failed ? 'Album cover could not be loaded' : 'Album cover coming soon'}</span></div>}
      </div>
      <div className="flex flex-1 flex-col items-start gap-2 border-t border-light-outline-variant p-4 md:p-5 xl:p-6">
        <span className="font-label text-label-sm uppercase text-light-secondary">{album.provider} Album</span>
        <h3 className="font-title text-title-md text-light-primary xl:font-headline xl:text-headline-md">{album.title}</h3>
        <a href={album.url} target="_blank" rel="noopener noreferrer" aria-label={`View ${album.title} album on ${album.provider} (opens in a new tab)`} className={`mt-2 inline-flex min-h-11 items-center gap-2 font-label text-label-md hover:underline max-xl:text-light-primary xl:rounded-full xl:bg-light-primary xl:px-5 xl:text-white ${focus}`}>View Album <ExternalLink size={16} aria-hidden="true" /></a>
      </div>
    </article>
  )
}
