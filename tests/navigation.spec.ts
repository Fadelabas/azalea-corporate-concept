import { test, expect } from '@playwright/test'
import { SHOP, ready } from './helpers'

test.describe('desktop navigation', () => {
  test.skip(({ isMobile }, ) => isMobile, 'desktop only')

  for (const name of ['About', 'Collections']) {
    test(`${name} dropdown opens, has links, Escape closes`, async ({ page }) => {
      await page.goto('')
      const nav = page.getByRole('navigation', { name: 'Primary' }).first()
      const btn = nav.getByRole('button', { name })
      await btn.click()
      await expect(btn).toHaveAttribute('aria-expanded', 'true')
      const panel = page.locator(name === 'About' ? '#panel-about' : '#panel-collections')
      await expect(panel).toBeVisible()
      expect(await panel.getByRole('link').count()).toBeGreaterThan(1)
      await page.keyboard.press('Escape')
      await expect(btn).toHaveAttribute('aria-expanded', 'false')
    })
  }

  test('dropdown link navigates', async ({ page }) => {
    await page.goto('')
    await page.getByRole('navigation', { name: 'Primary' }).getByRole('button', { name: 'Collections' }).click()
    await page.locator('#panel-collections').getByRole('link', { name: 'Furniture' }).first().click()
    await expect(page).toHaveURL(/collections\/furniture/)
    await ready(page)
  })

  for (const [name, url] of [['Showrooms', /showrooms/], ['Services', /services/], ['Business', /business/], ['Careers', /careers/]] as const) {
    test(`nav link ${name} navigates`, async ({ page }) => {
      await page.goto('')
      await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name }).first().click()
      await expect(page).toHaveURL(url)
      await ready(page)
    })
  }

  test('Shop Online links are safe external links', async ({ page }) => {
    await page.goto('')
    const links = page.locator('a[href^="https://azaleaonline.com"]')
    expect(await links.count()).toBeGreaterThan(0)
    for (const a of await links.all()) {
      await expect(a).toHaveAttribute('href', SHOP)
      await expect(a).toHaveAttribute('target', '_blank')
      expect(await a.getAttribute('rel')).toContain('noopener')
    }
  })

  test('footer internal links resolve to pages with an h1', async ({ page }) => {
    await page.goto('')
    const hrefs = await page.locator('footer a[href]').evaluateAll((as) =>
      [...new Set((as as HTMLAnchorElement[]).map((a) => a.getAttribute('href')!))].filter((h) => !/^(https?:|mailto:|tel:|#)/.test(h)),
    )
    expect(hrefs.length).toBeGreaterThan(3)
    for (const h of hrefs) {
      const rel = h.replace(/^\/azalea-corporate-concept\//, '').replace(/^\//, '')
      const res = await page.goto(rel)
      expect(res?.status(), h).toBe(200)
      await expect(page.locator('h1'), h).toHaveCount(1)
    }
  })
})

test.describe('mobile menu', () => {
  test.skip(({ isMobile }) => !isMobile, 'mobile only')

  test('opens as modal dialog, accordion expands, link closes it', async ({ page }) => {
    await page.goto('')
    await page.getByRole('button', { name: 'Open menu' }).click()
    const dlg = page.getByRole('dialog')
    await expect(dlg).toBeVisible()
    await expect(dlg).toHaveAttribute('aria-modal', 'true')
    const acc = dlg.getByRole('button', { name: 'Collections' })
    await acc.click()
    await expect(acc).toHaveAttribute('aria-expanded', 'true')
    await dlg.getByRole('link', { name: 'Furniture' }).click()
    await expect(page).toHaveURL(/collections\/furniture/)
    await expect(dlg).toBeHidden()
  })

  test('Escape closes menu', async ({ page }) => {
    await page.goto('')
    await page.getByRole('button', { name: 'Open menu' }).click()
    await expect(page.getByRole('dialog')).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.getByRole('dialog')).toBeHidden()
  })
})
