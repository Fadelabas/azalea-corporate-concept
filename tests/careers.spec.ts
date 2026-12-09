import { test, expect } from '@playwright/test'
import { ready } from './helpers'

const cards = (page: import('@playwright/test').Page) => page.locator('#opportunities li')

test.describe('careers board', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('careers')
    await ready(page)
    await expect(cards(page).first()).toBeVisible()
  })

  test('shows demo label and full list', async ({ page }) => {
    await expect(page.getByText('not real vacancies').first()).toBeVisible()
    await expect(page.locator('#opportunities').getByText('Demonstration', { exact: true }).first()).toBeVisible()
    await expect(page.getByRole('status').filter({ hasText: 'openings found' })).toContainText('10')
  })

  test('search filters and updates URL', async ({ page }) => {
    await page.getByLabel('Search roles').fill('manager')
    await expect(page).toHaveURL(/q=manager/)
    await expect(cards(page)).not.toHaveCount(10)
    const n = await cards(page).count()
    expect(n).toBeGreaterThan(0)
    await expect(page.getByRole('status').filter({ hasText: /opening/ })).toContainText(String(n))
  })

  test('department, type and location filters update count', async ({ page }) => {
    const status = page.getByRole('status').filter({ hasText: /opening/ })
    const toggle = page.getByRole('button', { name: /^Filters/ })
    if (await toggle.isVisible()) await toggle.click()
    await page.getByLabel('Department').selectOption('sales')
    await expect(page).toHaveURL(/dept=sales/)
    await expect(status).not.toContainText('10 openings')
    await expect(cards(page)).not.toHaveCount(10)
    expect(await cards(page).count()).toBeGreaterThan(0)
    await page.getByRole('button', { name: 'Clear filters' }).click()
    await page.getByLabel('Job type').selectOption('internship')
    await expect(page).toHaveURL(/type=internship/)
    await expect(status).toContainText('1 opening found')
    await page.getByRole('button', { name: 'Clear filters' }).click()
    await page.getByLabel('Location').selectOption('online')
    await expect(page).toHaveURL(/loc=online/)
    await expect(cards(page)).not.toHaveCount(10)
    const n3 = await cards(page).count()
    await expect(status).toContainText(String(n3))
  })

  test('empty state and reset', async ({ page }) => {
    await page.getByLabel('Search roles').fill('zzzzqqqq')
    await expect(page.getByRole('heading', { name: 'No sample openings match' })).toBeVisible()
    await page.getByRole('button', { name: 'Reset filters' }).click()
    await expect(page.getByRole('heading', { name: 'No sample openings match' })).toBeHidden()
    await expect(cards(page)).toHaveCount(10)
  })

  test('job card opens detail page', async ({ page }) => {
    await page.getByRole('link', { name: /Showroom Manager/ }).first().click()
    await expect(page).toHaveURL(/careers\/showroom-manager/)
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.getByRole('heading', { name: 'Responsibilities' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Qualifications' })).toBeVisible()
  })
})

test.describe('application form', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('careers/showroom-manager')
    await ready(page)
  })

  test('CV upload is disabled, no file input', async ({ page }) => {
    await expect(page.locator('input[type=file]')).toHaveCount(0)
    await expect(page.locator('#apply button[disabled]').first()).toBeDisabled()
  })

  test('valid submit shows demo notice', async ({ page }) => {
    const form = page.locator('#apply form')
    await form.locator('input[name=name]').fill('Test Person')
    await form.locator('input[name=email]').fill('test@example.com')
    await form.locator('input[name=consent]').check()
    await form.locator('button[type=submit]').click()
    await expect(page.getByText(/nothing was sent/i)).toBeVisible()
  })

  test('empty submit does not show result', async ({ page }) => {
    await page.locator('#apply form button[type=submit]').click()
    await expect(page.getByText(/nothing was sent or stored/i)).toHaveCount(0)
  })
})
