import puppeteer from 'puppeteer'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'
import { existsSync, mkdirSync, writeFileSync } from 'fs'
import { createServer } from 'http'
import serveHandler from 'serve-handler'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const routes = [
  '/',
  '/mission-vision',
  '/our-journey',
  '/pastoral-team',
  '/ministries',
  '/departments',
  '/sermons',
  '/events'
]

const baseUrl = 'http://localhost:4173'
const distDir = join(__dirname, '..', 'dist')

async function startServer() {
  return new Promise((resolve) => {
    const server = createServer(async (req, res) => {
      await handler(req, res, {
        public: distDir,
        cleanUrls: true,
        rewrites: [
          { source: '/(.*)', destination: '/index.html' }
        ]
      })
    })

    server.listen(4173, () => {
      console.log('Preview server started on port 4173')
      resolve(server)
    })
  })
}

async function prerender() {
  console.log('Starting prerendering...')

  // Check if dist directory exists
  if (!existsSync(distDir)) {
    console.error('Error: dist directory not found. Please run "npm run build" first.')
    process.exit(1)
  }

  let server
  try {
    // Start the server
    server = await startServer()

    // Wait for server to be ready
    await new Promise(resolve => setTimeout(resolve, 1000))

    const browser = await puppeteer.launch({
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    })

    try {
      for (const route of routes) {
        console.log(`Prerendering: ${route}`)
        const page = await browser.newPage()
        const url = `${baseUrl}${route}`

        await page.goto(url, { waitUntil: 'networkidle0' })

        // Get the HTML after JavaScript execution
        const html = await page.content()

        // Determine the output path
        let outputPath
        if (route === '/') {
          outputPath = join(distDir, 'index.html')
        } else {
          // Create directory structure for nested routes
          const routePath = route.slice(1) // Remove leading slash
          const dirPath = join(distDir, routePath)
          if (!existsSync(dirPath)) {
            mkdirSync(dirPath, { recursive: true })
          }
          outputPath = join(dirPath, 'index.html')
        }

        // Write the prerendered HTML
        writeFileSync(outputPath, html)
        console.log(`✓ Saved: ${outputPath}`)

        await page.close()
      }

      console.log('Prerendering complete!')
    } catch (error) {
      console.error('Prerendering error:', error)
      throw error
    } finally {
      await browser.close()
    }
  } finally {
    if (server) {
      server.close()
      console.log('Preview server stopped')
    }
  }
}

// Run prerendering
prerender().catch(console.error)
