import { expect, type Page } from '@playwright/test'

export const COLLECTIONS = ['furniture', 'home-appliances', 'kitchen', 'electronics', 'outdoor-living', 'home-decor', 'carpets-rugs', 'heating-comfort']
export const JOBS = [
  'showroom-sales-consultant', 'showroom-manager', 'digital-marketing-specialist', 'it-support-officer', 'accounts-assistant',
  'hr-coordinator', 'logistics-coordinator', 'installation-supervisor', 'customer-service-representative', 'sales-intern',
]
export const ROUTES = [
  '', 'about', 'about/our-story', 'about/vision-mission-values', 'showrooms', 'collections',
  ...COLLECTIONS.map((s) => `collections/${s}`),
  'brands', 'services', 'business', 'careers',
  ...JOBS.map((s) => `careers/${s}`),
  'news', 'contact', 'privacy',
]

export const SHOP = 'https://azaleaonline.com/'

/** Wait until the lazy page has rendered its h1. */
export async function ready(page: Page) {
  await expect(page.locator('h1').first()).toBeVisible()
}

export async function switchLang(page: Page) {
  const btn = page.getByRole('button', { name: /Switch language to Arabic|التبديل إلى اللغة الإنجليزية/ }).filter({ visible: true })
  if (await btn.count()) {
    await btn.first().click()
    return
  }
  await page.getByRole('button', { name: /Open menu|افتح القائمة/ }).click()
  const dlg = page.getByRole('dialog')
  await expect(dlg).toBeVisible()
  await dlg.getByRole('button', { name: /Switch language to Arabic|التبديل إلى اللغة الإنجليزية/ }).click()
  await page.keyboard.press('Escape')
  await expect(dlg).toBeHidden()
}

export async function noOverflow(page: Page) {
  const m = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }))
  expect(m.sw, `scrollWidth ${m.sw} vs innerWidth ${m.iw}`).toBeLessThanOrEqual(m.iw + 1)
}

export function collectErrors(page: Page) {
  const errors: string[] = []
  page.on('console', (m) => m.type() === 'error' && errors.push(`console: ${m.text()}`))
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`))
  return errors
}
