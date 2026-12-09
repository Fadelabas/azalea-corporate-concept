import { test, expect } from '@playwright/test'
import { ROUTES, ready } from './helpers'

for (const route of ROUTES) {
  test(`a11y basics: "${route || 'home'}"`, async ({ page }) => {
    await page.goto(route)
    await ready(page)
    await page.waitForLoadState('networkidle')

    const noAlt = await page.locator('img:not([alt])').evaluateAll((els) => els.map((e) => (e as HTMLImageElement).src))
    expect(noAlt, 'img without alt').toEqual([])

    const unnamed = await page.locator('a[href]').evaluateAll((as) =>
      as
        .filter((a) => {
          const txt = (a.textContent || '').trim()
          const aria = a.getAttribute('aria-label') || a.getAttribute('aria-labelledby')
          const imgAlt = [...a.querySelectorAll('img')].some((i) => i.alt.trim())
          const title = a.getAttribute('title')
          return !txt && !aria && !imgAlt && !title
        })
        .map((a) => a.outerHTML.slice(0, 120)),
    )
    expect(unnamed, 'links without accessible name').toEqual([])

    const ext = await page.locator('a[href^="http"]').evaluateAll((as) =>
      as.filter((a) => new URL((a as HTMLAnchorElement).href).origin !== location.origin).filter((a) => !(a.getAttribute('rel') || '').includes('noopener')).map((a) => (a as HTMLAnchorElement).href),
    )
    expect(ext, 'external links missing noopener').toEqual([])

    const skip = page.getByRole('link', { name: 'Skip to content' })
    await expect(skip).toHaveCount(1)
    await skip.focus()
    await skip.press('Enter')
    await expect(page.locator('main#main')).toBeFocused()
  })
}
