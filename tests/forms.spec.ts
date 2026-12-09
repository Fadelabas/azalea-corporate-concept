import { test, expect, type Page } from '@playwright/test'
import { ready } from './helpers'

async function fill(page: Page, form: ReturnType<Page['locator']>, route: string) {
  await form.locator('input[name=name]').fill('Test Person')
  await form.locator('input[name=email]').fill('test@example.com')
  if (route === 'business') await form.locator('input[name=company]').fill('Test Co')
  await form.locator('textarea[required]').fill('Hello, this is a test message.')
  const sel = form.locator('select[required]')
  await sel.selectOption({ index: 1 })
  await form.locator('input[name=consent]').check()
}

for (const route of ['contact', 'business']) {
  test(`${route} form: notice before submit, demo result after, no POST`, async ({ page }) => {
    await page.goto(route)
    await ready(page)
    const form = page.locator('main form').first()
    await expect(form.getByText('Demonstration form.', { exact: true })).toBeVisible()
    await expect(page.getByText(/nothing was sent or stored/)).toHaveCount(0)

    const reqs: { method: string; url: string }[] = []
    page.on('request', (r) => reqs.push({ method: r.method(), url: r.url() }))
    await fill(page, form, route)
    await form.locator('button[type=submit]').click()
    await expect(page.getByText(/Demonstration only/)).toBeVisible()
    await page.waitForTimeout(500)

    expect(reqs.filter((r) => r.method !== 'GET')).toEqual([])
    const origin = new URL(page.url()).origin
    expect(reqs.filter((r) => !r.url.startsWith(origin))).toEqual([])
  })
}
