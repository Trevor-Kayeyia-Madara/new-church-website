import puppeteer from 'puppeteer'
import serveHandler from 'serve-handler'
import { createServer } from 'node:http'
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)
const distDir = join(__dirname, '..', 'dist')
const port = Number(process.env.PRERENDER_PORT || 4173)
const baseUrl = `http://127.0.0.1:${port}`

const routes = [
  '/',
  '/mission-vision',
  '/our-journey',
  '/pastoral-team',
  '/ministries',
  '/departments',
  '/sermons',
  '/events',
  '/gallery',
  '/prayer-giving',
]

function startServer() {
  const server = createServer((req, res) => {
    // Serve already-built files first; fall back to the SPA entry for routes
    // that are about to be rendered by React Router.
    serveHandler(req, res, {
      public: distDir,
      rewrites: [{ source: '**', destination: '/index.html' }],
    })
  })

  return new Promise((resolve, reject) => {
    server.once('error', reject)
    server.listen(port, '127.0.0.1', () => {
      server.off('error', reject)
      console.log(`Prerender preview server listening on ${port}`)
      resolve(server)
    })
  })
}

async function prerender() {
  if (!existsSync(join(distDir, 'index.html'))) {
    throw new Error('dist/index.html not found. Run the Vite production build first.')
  }

  let server
  let browser

  try {
    server = await startServer()
    try {
      browser = await puppeteer.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox'],
      })
    } catch (error) {
      // Hosts such as Vercel may not provide Chrome; the SPA build is still valid.
      console.warn(`Prerender skipped: could not launch Chrome (${error.message.split('\n')[0]})`)
      return
    }

    for (const route of routes) {
      const page = await browser.newPage()
      try {
        const response = await page.goto(`${baseUrl}${route}`, {
          waitUntil: 'networkidle2',
          timeout: 60000,
        })

        if (!response || !response.ok()) {
          throw new Error(`Route ${route} returned HTTP ${response?.status() ?? 'no response'}`)
        }

        await page.waitForFunction(() => {
          const root = document.querySelector('#root')
          return root && root.children.length > 0 && root.innerText.trim().length > 0
        }, { timeout: 30000 })

        // Allow Helmet and any final React effects to update document metadata.
        await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))

        const html = await page.content()
        if (!html.includes('id="root"') || html.includes('<div id="root"></div>')) {
          throw new Error(`Route ${route} did not produce populated root HTML`)
        }

        const outputDir = route === '/'
          ? distDir
          : join(distDir, route.replace(/^\/+/, ''))
        mkdirSync(outputDir, { recursive: true })
        const outputPath = join(outputDir, 'index.html')
        writeFileSync(outputPath, html, 'utf8')

        console.log(`✓ Prerendered ${route} -> ${outputPath}`)
      } finally {
        await page.close()
      }
    }

    console.log(`Prerender complete: ${routes.length} public routes rendered.`)
  } finally {
    if (browser) await browser.close()
    if (server) await new Promise(resolve => server.close(resolve))
  }
}

prerender().catch(error => {
  console.error('Prerender failed:', error)
  process.exitCode = 1
})
