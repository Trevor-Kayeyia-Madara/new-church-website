import { socialDirectoryUrl, socialLinks } from '../data/socialLinks'

const iconPaths = {
  youtube: 'M23.498 6.186a2.994 2.994 0 0 0-2.107-2.118C19.53 3.568 12 3.568 12 3.568s-7.53 0-9.391.5A2.994 2.994 0 0 0 .502 6.186C0 8.059 0 12 0 12s0 3.941.502 5.814a2.994 2.994 0 0 0 2.107 2.118c1.86.5 9.391.5 9.391.5s7.53 0 9.391-.5a2.994 2.994 0 0 0 2.107-2.118C24 15.941 24 12 24 12s0-3.941-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z',
  facebook: 'M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.095 10.125 24v-8.437H7.078v-3.49h3.047V9.412c0-3.025 1.792-4.696 4.533-4.696 1.313 0 2.686.236 2.686.236v2.972H15.83c-1.49 0-1.955.93-1.955 1.884v2.265h3.328l-.532 3.49h-2.796V24C19.612 23.095 24 18.1 24 12.073Z',
  tiktok: 'M19.589 6.686a4.793 4.793 0 0 1-3.77-4.238A4.816 4.816 0 0 1 15.792 2h-3.263v13.636a2.738 2.738 0 0 1-2.733 2.637 2.738 2.738 0 0 1-2.733-2.733 2.738 2.738 0 0 1 2.733-2.733c.285 0 .559.047.816.128V9.604a6.05 6.05 0 0 0-.816-.059A5.997 5.997 0 0 0 3.806 15.54a5.997 5.997 0 0 0 5.99 5.995 5.997 5.997 0 0 0 5.996-5.995V8.604a8.004 8.004 0 0 0 4.676 1.495V6.82a4.81 4.81 0 0 1-.879-.134Z',
  x: 'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.64 7.584H.47l8.6-9.835L0 1.153h7.594l5.243 6.932 6.064-6.932ZM17.61 20.644h2.039L6.486 3.24H4.298L17.61 20.644Z',
}

export default function SocialLinks({ variant = 'light', showLabels = false, directoryLabel, className = '' }) {
  const isDark = variant === 'dark'
  const linkStyle = isDark
    ? 'text-white hover:text-brand-gold-bright focus-visible:outline-brand-gold-bright'
    : 'text-light-primary hover:text-light-secondary focus-visible:outline-brand-gold'

  return (
    <nav aria-label="Social media" className={className}>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        {socialLinks.map((social) => (
          <a
            key={social.name}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Follow DC Utawala on ${social.name} (opens in a new tab)`}
            className={`inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${linkStyle}`}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 shrink-0" aria-hidden="true">
              <path d={iconPaths[social.icon]} />
            </svg>
            {showLabels && <span className="font-label text-label-md">{social.name}</span>}
          </a>
        ))}
      </div>
      {directoryLabel && (
        <a
          href={socialDirectoryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`mt-2 inline-block rounded-sm font-label text-label-md underline underline-offset-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${linkStyle}`}
        >
          {directoryLabel}<span className="sr-only"> (opens in a new tab)</span>
        </a>
      )}
    </nav>
  )
}
