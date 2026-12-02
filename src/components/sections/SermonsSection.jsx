import { useState, useEffect } from 'react'
import { ArrowUpRight, Play } from 'lucide-react'
import { youtubeChannelId } from '../../data/homepageImages'

const youtubeChannelUrl = `https://www.youtube.com/channel/${youtubeChannelId}`

function formatDuration(duration) {
  const match = duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/)
  if (!match) return '00:00'

  const hours = Number(match[1]) || 0
  const minutes = Number(match[2]) || 0
  const seconds = Number(match[3]) || 0

  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
  }
  return `${minutes}:${String(seconds).padStart(2, '0')}`
}

export default function SermonsSection() {
  const [sermon, setSermon] = useState(null)
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    const controller = new AbortController()

    async function fetchLatestSermon() {
      const channelId = import.meta.env.VITE_YOUTUBE_CHANNEL_ID || youtubeChannelId
      const apiKey = import.meta.env.VITE_YOUTUBE_API_KEY

      try {
        if (!apiKey) {
          setStatus('unconfigured')
          return
        }

        const searchUrl = new URL('https://www.googleapis.com/youtube/v3/search')
        searchUrl.search = new URLSearchParams({
          key: apiKey,
          channelId,
          part: 'snippet',
          order: 'date',
          maxResults: '1',
          type: 'video',
        }).toString()

        const response = await fetch(searchUrl, { signal: controller.signal })
        if (!response.ok) {
          throw new Error(`YouTube search failed with status ${response.status}`)
        }

        const data = await response.json()
        const videoItem = data.items?.[0]
        if (!videoItem?.id?.videoId) {
          setStatus('empty')
          return
        }

        const detailsUrl = new URL('https://www.googleapis.com/youtube/v3/videos')
        detailsUrl.search = new URLSearchParams({
          key: apiKey,
          id: videoItem.id.videoId,
          part: 'contentDetails,snippet',
        }).toString()

        const detailsResponse = await fetch(detailsUrl, { signal: controller.signal })
        if (!detailsResponse.ok) {
          throw new Error(`YouTube video details failed with status ${detailsResponse.status}`)
        }
        const detailsData = await detailsResponse.json()
        const videoDetails = detailsData.items?.[0]
        if (!videoDetails) {
          setStatus('empty')
          return
        }

        const publishedAt = new Date(videoDetails.snippet.publishedAt)
        setSermon({
          videoId: videoItem.id.videoId,
          title: videoDetails.snippet.title,
          description: videoDetails.snippet.description,
          thumbnail: videoDetails.snippet.thumbnails.high?.url
            || videoDetails.snippet.thumbnails.medium?.url
            || videoDetails.snippet.thumbnails.default.url,
          date: publishedAt.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          }),
          duration: formatDuration(videoDetails.contentDetails.duration),
        })
        setStatus('ready')
      } catch (error) {
        if (error.name === 'AbortError') return
        console.error('Unable to load the latest sermon from YouTube.', error)
        setStatus('error')
      }
    }

    fetchLatestSermon()
    return () => controller.abort()
  }, [])

  if (status === 'loading') {
    return (
      <section id="sermons" className="bg-light-surface-container-low py-section-lg border-b border-light-outline-variant">
        <div className="mx-auto flex max-w-7xl flex-col gap-gutter-xl px-5 md:px-6 lg:px-8 xl:px-page-margin">
          <div className="animate-pulse flex flex-col gap-4">
            <div className="h-8 w-1/3 rounded bg-light-secondary-container"></div>
            <div className="h-72 rounded-xl bg-light-secondary-container md:h-96"></div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="sermons" className="border-b border-light-outline-variant bg-light-surface-container-low py-10 md:py-14 xl:py-section-lg">
      <div className="mx-auto flex max-w-7xl flex-col gap-gutter-xl px-5 md:px-6 lg:px-8 xl:px-page-margin">
        <div className="flex max-w-2xl flex-col gap-gutter-sm">
          <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
            Spiritual Growth
          </span>
          <h2 className="font-headline text-headline-lg-mobile text-light-primary md:text-headline-lg">
            Latest Sermon
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Watch recent messages from Deliverance Church International – Utawala.
          </p>
        </div>

        {sermon ? (
          <article className="grid grid-cols-1 items-stretch overflow-hidden rounded-xl border border-light-outline-variant bg-light-surface-container-lowest md:grid-cols-2 md:gap-gutter-lg">
            <div className="group relative aspect-video overflow-hidden bg-brand-maroon md:aspect-auto md:min-h-72">
              <img src={sermon.thumbnail} alt="" className="h-full w-full object-cover" />
              <a
                href={`https://www.youtube.com/watch?v=${sermon.videoId}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Watch ${sermon.title} on YouTube`}
                className="absolute inset-0 flex items-center justify-center bg-black/35 transition-colors hover:bg-black/50 focus-visible:outline-2 focus-visible:outline-brand-gold-bright"
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-gold-bright text-brand-maroon transition-transform group-hover:scale-110">
                  <Play size={30} fill="currentColor" aria-hidden="true" />
                </span>
              </a>
            </div>

            <div className="flex flex-col justify-between gap-gutter-lg p-5 md:p-8">
              <div className="flex flex-col gap-gutter-md">
                <div>
                  <span className="mb-2 inline-block font-label text-label-sm uppercase tracking-widest text-light-secondary">
                    Most Recent
                  </span>
                  <h3 className="font-headline text-headline-md text-light-primary">
                    {sermon.title}
                  </h3>
                </div>
                <p className="line-clamp-4 font-body text-body-md text-light-on-surface-variant text-pretty">
                  {sermon.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-gutter-md border-t border-light-outline-variant pt-4">
                <div>
                  <p className="font-label text-label-sm uppercase text-light-secondary">Published</p>
                  <p className="font-title text-title-sm text-light-primary">{sermon.date} · {sermon.duration}</p>
                </div>
                <a
                  href={`https://www.youtube.com/watch?v=${sermon.videoId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-light-secondary px-5 py-3 font-label text-label-md text-light-on-secondary transition-colors hover:bg-light-secondary-container hover:text-light-on-secondary-container"
                >
                  <Play size={16} aria-hidden="true" />
                  Watch sermon
                </a>
              </div>
            </div>
          </article>
        ) : (
          <div role="status" className="flex flex-col items-start gap-4 rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-6 md:flex-row md:items-center md:justify-between md:p-8">
            <p className="max-w-2xl font-body text-body-md text-light-on-surface-variant">
              {status === 'empty'
                ? 'There are no recent sermons to show right now.'
                : 'Recent sermons are temporarily unavailable. You can still browse the church YouTube channel.'}
            </p>
            <a
              href={youtubeChannelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-light-secondary-container px-5 py-3 font-label text-label-md text-light-on-secondary-container transition-colors hover:bg-brand-gold"
            >
              Browse YouTube
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </section>
  )
}
