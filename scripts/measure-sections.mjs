import { chromium } from 'playwright'

const viewports = [
  [1920, 1080],
  [1440, 900],
  [1366, 768],
  [1024, 768],
  [768, 1024],
  [390, 844],
  [360, 640],
]

const url = process.env.BASE_URL ?? 'http://localhost:5173/'
const browser = await chromium.launch({ headless: true })

try {
  const page = await browser.newPage()
  const table = []

  for (const [width, height] of viewports) {
    await page.setViewportSize({ width, height })
    await page.goto(url, { waitUntil: 'networkidle' })
    const sections = page.locator('main > section, .footer-cta, footer.footer')

    for (let index = 0; index < (await sections.count()); index += 1) {
      await sections.nth(index).scrollIntoViewIfNeeded()
      await page.waitForTimeout(100)
    }

    table.push(
      await page.evaluate(() =>
        [...document.querySelectorAll('main > section, .footer-cta, footer.footer')].map(
          (element) => {
            const name = element.id
              ? element.id
              : element.classList.contains('footer-cta')
                ? 'cta-band'
                : element.matches('footer.footer')
                  ? 'footer'
                  : element.classList[0]
            return {
              name,
              ratio: (element.getBoundingClientRect().height / window.innerHeight).toFixed(2),
            }
          },
        ),
      ),
    )
  }

  const names = table[0].map(({ name }) => name)
  const rows = table.map((sections, index) => {
    const [width, height] = viewports[index]
    return [
      `${width}x${height}`,
      ...names.map((name) => sections.find((section) => section.name === name)?.ratio ?? 'n/a'),
    ]
  })
  const widths = [
    12,
    ...names.map((name) =>
      Math.max(name.length, ...rows.map((row) => row[names.indexOf(name) + 1].length)),
    ),
  ]
  const header = ['Viewport', ...names]
  console.log(
    [header, ...rows]
      .map((row) => row.map((cell, index) => String(cell).padEnd(widths[index])).join(' | '))
      .join('\n'),
  )
} finally {
  await browser.close()
}
