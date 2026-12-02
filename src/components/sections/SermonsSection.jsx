import React, { useState, useEffect } from 'react'
import { Play } from 'lucide-react'

export default function SermonsSection() {
  const [sermon, setSermon] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Fetch latest sermon from YouTube channel
    const fetchLatestSermon = async () => {
      try {
        const YOUTUBE_CHANNEL_ID = import.meta.env.VITE_YOUTUBE_CHANNEL_ID || 'UCYourChannelIdHere'
        const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY

        if (!API_KEY || API_KEY === 'your_youtube_api_key_here') {
          console.warn('YouTube API key not configured. Using fallback sermon data.')
          setSermon(getFallbackSermon())
          setLoading(false)
          return
        }

        const url = `https://www.googleapis.com/youtube/v3/search?key=${API_KEY}&channelId=${YOUTUBE_CHANNEL_ID}&part=snippet&order=date&maxResults=1&type=video`

        const response = await fetch(url)
        const data = await response.json()

        if (data.items && data.items.length > 0) {
          const videoItem = data.items[0]
          const videoId = videoItem.id.videoId

          // Fetch video details to get duration
          const detailsUrl = `https://www.googleapis.com/youtube/v3/videos?key=${API_KEY}&id=${videoId}&part=contentDetails,snippet`
          const detailsResponse = await fetch(detailsUrl)
          const detailsData = await detailsResponse.json()

          if (detailsData.items && detailsData.items.length > 0) {
            const videoDetails = detailsData.items[0]
            const duration = formatDuration(videoDetails.contentDetails.duration)
            const publishedAt = new Date(videoDetails.snippet.publishedAt)

            setSermon({
              videoId,
              title: videoDetails.snippet.title,
              description: videoDetails.snippet.description,
              thumbnail: videoDetails.snippet.thumbnails.high.url,
              date: publishedAt.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
              duration,
              channelTitle: videoDetails.snippet.channelTitle,
            })
          }
        } else {
          setSermon(getFallbackSermon())
        }
      } catch (error) {
        console.error('Error fetching sermon:', error)
        setSermon(getFallbackSermon())
      } finally {
        setLoading(false)
      }
    }

    fetchLatestSermon()
  }, [])

  const getFallbackSermon = () => ({
    videoId: 'dQw4w9WgXcQ', // Replace with actual video ID
    title: 'The Little Foxes That Spoil the Double Harvest',
    description: 'A powerful message about overcoming the small hindrances that threaten spiritual abundance and kingdom advancement in your personal life and church community.',
    thumbnail: 'https://via.placeholder.com/400x300/710b20/ffffff?text=Sermon+Thumbnail',
    date: 'December 1, 2024',
    duration: '45:00',
    channelTitle: 'DCI Utawala',
  })

  const formatDuration = (duration) => {
    // Convert ISO 8601 duration to readable format (e.g., PT45M30S -> 45:30)
    const match = duration.match(/PT(\d+H)?(\d+M)?(\d+S)?/)
    if (!match) return '00:00'

    const hours = parseInt(match[1]) || 0
    const minutes = parseInt(match[2]) || 0
    const seconds = parseInt(match[3]) || 0

    if (hours > 0) {
      return `${hours}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
    }
    return `${minutes}:${String(seconds).padStart(2, '0')}`
  }

  if (loading) {
    return (
      <section id="sermons" className="bg-light-surface-container-low py-section-lg border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
          <div className="animate-pulse flex flex-col gap-4">
            <div className="h-8 bg-light-secondary-container rounded w-1/3"></div>
            <div className="h-96 bg-light-secondary-container rounded-xl"></div>
          </div>
        </div>
      </section>
    )
  }

  if (!sermon) {
    return null
  }

  return (
    <section id="sermons" className="bg-light-surface-container-low py-section-lg border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">

        {/* Header */}
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <span className="font-label text-label-md uppercase text-light-secondary tracking-widest">
            Spiritual Growth
          </span>
          <h2 className="font-headline text-headline-lg text-light-primary">
            Latest Sermon
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Encounter powerful biblical teaching that transforms lives and deepens your walk with Christ.
          </p>
        </div>

        {/* Featured Sermon Card */}
        <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-center">
          
          {/* Video Embed */}
          <div className="aspect-video md:aspect-auto md:min-h-72 bg-black flex items-center justify-center md:rounded-l-lg overflow-hidden relative group">
            <img 
              src={sermon.thumbnail}
              alt={sermon.title}
              className="w-full h-full object-cover"
            />
            <a 
              href={`https://www.youtube.com/watch?v=${sermon.videoId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/50 transition-colors duration-state-change"
            >
              <div className="w-16 h-16 rounded-full bg-brand-gold-bright/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-state-change">
                <Play size={40} className="text-brand-gold-bright fill-brand-gold-bright" aria-hidden="true" />
              </div>
            </a>
          </div>

          {/* Sermon Details */}
          <div className="p-8 flex flex-col justify-between gap-gutter-md md:min-h-72 md:justify-start md:gap-6">
            <div className="flex flex-col gap-gutter-md">
              <div>
                <span className="inline-block font-label text-label-sm uppercase text-light-secondary tracking-widest mb-2">
                  Most Recent
                </span>
                <h3 className="font-headline text-headline-md text-light-primary line-clamp-3">
                  {sermon.title}
                </h3>
              </div>
              <div className="w-10 h-0.5 bg-brand-gold" aria-hidden="true"></div>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty line-clamp-4">
                {sermon.description}
              </p>
            </div>

            {/* Sermon Meta */}
            <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-light-outline-variant">
              <div className="flex items-center gap-2">
                <span className="font-label text-label-sm uppercase text-light-secondary">Date:</span>
                <span className="font-title text-title-sm text-light-primary">{sermon.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-label text-label-sm uppercase text-light-secondary">Duration:</span>
                <span className="font-title text-title-sm text-light-primary">{sermon.duration}</span>
              </div>
            </div>

            <a 
              href={`https://www.youtube.com/watch?v=${sermon.videoId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-secondary text-light-on-secondary hover:bg-light-secondary-container transition-colors duration-state-change ease-state-change w-fit"
            >
              <Play size={16} aria-hidden="true" />
              <span className="font-label text-label-lg">Watch on YouTube</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
