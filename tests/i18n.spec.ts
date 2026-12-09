import { test, expect } from '@playwright/test'
import { ready, switchLang, noOverflow } from './helpers'

test('language switch toggles rtl/ar, persists, and restores', async ({ page }) => {
  await page.goto('about')
  await ready(page)
  const enH1 = (await page.locator('h1').innerText()).trim()
  await expect(page.locator('html')).toHaveAttribute('dir', 'ltr')
  await switchLang(page)
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl')
  await expect(page.locator('html')).toHaveAttribute('lang', 'ar')
  await ready(page)
  const arH1 = (await page.locator('h1').innerText()).trim()
  expect(arH1).not.toBe(enH1)

  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl')
  expect((await page.locator('h1').innerText()).trim()).toBe(arH1)

  // across navigation (client-side)
  await page.goto('contact')
  await expect(page.locator('html')).toHaveAttribute('lang', 'ar')
  await ready(page)

  await switchLang(page)
  await expect(page.locator('html')).toHaveAttribute('dir', 'ltr')
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
})

test('Arabic persists across in-app navigation', async ({ page }) => {
  await page.goto('')
  await switchLang(page)
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl')
  const link = page.locator('footer a[href*="privacy"]').first()
  await link.click()
  await expect(page).toHaveURL(/privacy/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'ar')
})

for (const route of ['', 'careers', 'contact']) {
  test(`Arabic ${route || 'home'} has no horizontal overflow`, async ({ page }) => {
    await page.goto(route)
    await switchLang(page)
    await ready(page)
    await page.waitForLoadState('networkidle')
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl')
    await noOverflow(page)
  })
}
