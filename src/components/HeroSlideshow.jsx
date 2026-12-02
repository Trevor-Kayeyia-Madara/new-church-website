import { useState, useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, Play } from 'lucide-react'
import { homepageImages } from '../data/homepageImages'
import Button from './Button'

export default function HeroSlideshow() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const intervalRef = useRef(null)
  const touchStartRef = useRef(0)

  const slides = Object.values(homepageImages.hero)

  // Auto-transition
  useEffect(() => {
    if (isPaused) return

    intervalRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length)
    }, 6000)

    return () => clearInterval(intervalRef.current)
  }, [isPaused, currentIndex, slides.length])

  // Pause on hover/focus
  const handleMouseEnter = () => setIsPaused(true)
  const handleMouseLeave = () => setIsPaused(false)

  // Tab visibility
  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsPaused(document.hidden)
    }
    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange)
  }, [])

  // Reduced motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // Touch swipe
  const handleTouchStart = (e) => {
    touchStartRef.current = e.touches[0].clientX
  }
  const handleTouchEnd = (e) => {
    const diff = touchStartRef.current - e.changedTouches[0].clientX
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        setCurrentIndex((prev) => (prev + 1) % slides.length)
      } else {
        setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length)
      }
    }
  }

  const goToSlide = (index) => {
    setCurrentIndex(index)
  }

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length)
  }

  if (prefersReducedMotion) {
    // Show static first slide only
    const slide = slides[0]
    return (
      <section
        className="relative min-h-screen bg-primary-dark overflow-hidden flex items-center"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div className="w-full px-6 md:px-12 py-12 md:py-16 lg:py-20 flex flex-col lg:flex-row items-center gap-8 md:gap-12">
          <div className="flex-1 text-white z-10">
            <p className="text-accent font-semibold text-xs md:text-sm tracking-wider mb-4 uppercase">
              {slide.eyebrow}
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight">
              {slide.heading}
            </h1>
            <p className="text-base md:text-lg text-white/90 mb-8 max-w-xl">
              {slide.description}
            </p>
            <div className="flex flex-wrap gap-4 md:gap-5">
              <Button variant="primary" className="px-6 md:px-7 py-2.5 md:py-3 text-sm md:text-base">
                <Play size={18} aria-hidden="true" />
                Watch Live Service
              </Button>
              <Button variant="outline" className="border-2 px-6 md:px-7 py-2.5 md:py-3 text-sm md:text-base">
                I'm New Here (Parokia)
              </Button>
            </div>
          </div>
          <div className="flex-1 w-full relative min-h-[300px] md:min-h-[400px]">
            <img
              src={slide.url}
              alt={slide.alt}
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
        </div>
      </section>
    )
  }

  return (
    <section
      className="relative min-h-screen bg-primary-dark overflow-hidden flex items-center"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            index === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="w-full px-6 md:px-12 py-12 md:py-16 lg:py-20 flex flex-col lg:flex-row items-center gap-8 md:gap-12 h-full">
            <div className="flex-1 text-white z-10">
              <p className="text-accent font-semibold text-xs md:text-sm tracking-wider mb-4 uppercase">
                {slide.eyebrow}
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight">
                {slide.heading}
              </h1>
              <p className="text-base md:text-lg text-white/90 mb-8 max-w-xl">
                {slide.description}
              </p>
              <div className="flex flex-wrap gap-4 md:gap-5">
                <Button variant="primary" className="px-6 md:px-7 py-2.5 md:py-3 text-sm md:text-base">
                  <Play size={18} aria-hidden="true" />
                  Watch Live Service
                </Button>
                <Button variant="outline" className="border-2 px-6 md:px-7 py-2.5 md:py-3 text-sm md:text-base">
                  I'm New Here (Paroikia)
                </Button>
              </div>
            </div>
            <div className="flex-1 w-full relative min-h-[300px] md:min-h-[400px]">
              <img
                src={slide.url}
                alt={slide.alt}
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      ))}

      {/* Controls */}
      <button
        onClick={goToPrevious}
        className="absolute left-8 top-1/2 -translate-y-1/2 w-16 h-16 bg-white/90 rounded-full flex items-center justify-center border-2 border-accent hover:bg-accent hover:text-primary-dark transition-all z-20"
        aria-label="Previous slide"
      >
        <ChevronLeft size={32} aria-hidden="true" />
      </button>
      <button
        onClick={goToNext}
        className="absolute right-8 top-1/2 -translate-y-1/2 w-16 h-16 bg-white/90 rounded-full flex items-center justify-center border-2 border-accent hover:bg-accent hover:text-primary-dark transition-all z-20"
        aria-label="Next slide"
      >
        <ChevronRight size={32} aria-hidden="true" />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full border-2 border-accent transition-all ${
              index === currentIndex ? 'bg-accent' : 'bg-white/50'
            }`}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === currentIndex ? 'true' : 'false'}
          />
        ))}
      </div>

      {/* Curved transition at bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          className="w-full h-24 lg:h-32"
          preserveAspectRatio="none"
        >
          <path
            d="M0,120 L0,40 C360,80 720,0 1080,40 C1260,60 1380,40 1440,30 L1440,120 Z"
            fill="#faf9f6"
          />
        </svg>
      </div>
    </section>
  )
}
