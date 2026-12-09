import { test, expect } from '@playwright/test'
import { ROUTES, ready, noOverflow, collectErrors } from './helpers'

for (const route of ROUTES) {
  test(`route "${route || 'home'}" loads cleanly`, async ({ page }) => {
    const errors = collectErrors(page)
    const res = await page.goto(route)
    expect(res?.status()).toBe(200)
    await ready(page)
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.getByRole('note').filter({ hasText: /Independent (website design )?concept/ }).locator('span:visible').last()).toBeVisible()
    await page.waitForLoadState('networkidle')
    await noOverflow(page)
    const h1 = (await page.locator('h1').innerText()).trim()
    await page.reload()
    await ready(page)
    expect((await page.locator('h1').innerText()).trim()).toBe(h1)
    expect(errors).toEqual([])
  })
}

test('unknown URL returns 404 but renders custom not-found page', async ({ page }) => {
  const res = await page.goto('this-does-not-exist')
  expect(res?.status()).toBe(404)
  await ready(page)
  await expect(page.locator('h1')).toHaveCount(1)
  await expect(page.getByRole('heading', { level: 1 })).toContainText(/\S/)
  await expect(page.getByText('404').first()).toBeVisible()
})

for (const bad of ['collections/not-a-collection', 'careers/not-a-job']) {
  test(`unknown slug "${bad}" shows not-found page`, async ({ page }) => {
    await page.goto(bad)
    await ready(page)
    await expect(page.getByText('404').first()).toBeVisible()
    await expect(page.locator('h1')).toHaveCount(1)
  })
}
