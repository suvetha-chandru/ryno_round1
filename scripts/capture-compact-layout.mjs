import { mkdir } from 'node:fs/promises'
import { chromium } from 'playwright'

const viewports = [
  [1440, 900],
  [1366, 768],
  [390, 844],
]
const sections = [
  ['hero', '.hero'],
  ['fleet', '#fleet'],
  ['how-it-works', '#how-it-works'],
  ['ops-pulse', '#ops-pulse'],
  ['trust', '#trust'],
  ['business-drivers', '#business'],
  ['faq', '#faq'],
  ['cta-band', '.footer-cta'],
  ['footer', 'footer.footer'],
]
const outputDirectory = 'screenshots/compact-layout'
const browser = await chromium.launch({ headless: true })

try {
  const page = await browser.newPage()
  await page.emulateMedia({ reducedMotion: 'reduce' })

  for (const [width, height] of viewports) {
    await page.setViewportSize({ width, height })
    for (const theme of ['light', ...(width === 1440 || width === 390 ? ['dark'] : [])]) {
      await page.goto('http://localhost:5173/')
      await page.evaluate((nextTheme) => localStorage.setItem('ryno-theme', nextTheme), theme)
      await page.reload({ waitUntil: 'networkidle' })

      for (const [name, selector] of sections) {
        const element = page.locator(selector)
        if (!(await element.count())) throw new Error(`Missing screenshot target: ${selector}`)
        await element.evaluate((node) => {
          const top = node.getBoundingClientRect().top + window.scrollY - 90
          window.scrollTo(0, Math.max(0, top))
        })
        await page.waitForTimeout(name === 'hero' ? 1000 : 100)
        const directory = `${outputDirectory}/${width}x${height}/${theme}`
        await mkdir(directory, { recursive: true })
        await page.screenshot({ path: `${directory}/${name}.png`, animations: 'disabled' })

        if (width === 390 && theme === 'light' && name === 'business-drivers') {
          await page.getByRole('button', { name: 'Drivers', exact: true }).click()
          await page.locator('.driver-partner-card').evaluate((node) => {
            const top = node.getBoundingClientRect().top + window.scrollY - 90
            window.scrollTo(0, Math.max(0, top))
          })
          await page.waitForTimeout(100)
          await page.screenshot({
            path: `${directory}/drivers-form.png`,
            animations: 'disabled',
          })
        }
      }
    }
  }
} finally {
  await browser.close()
}
