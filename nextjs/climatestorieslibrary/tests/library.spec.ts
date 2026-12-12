import { test, expect } from '@playwright/test'

const stories = Array.from({ length: 15 }, (_, index) => ({
  id: String(index),
  title: 'A long story title about farming and flooding in a changing climate ' + index,
  country: index === 14 ? 'Wales' : 'France',
  continent: 'Europe',
  story_tags: [],
  description: 'First-hand accounts from the community',
  latitude: index === 0 ? '0' : null,
  longitude: index === 0 ? '0' : null
}))

test.beforeEach(async ({ page }) => {
  await page.route('**/rest/v1/**', route => route.fulfill({
    json: route.request().url().includes('/stories?') ? stories : []
  }))
  await page.route('https://tiles.stadiamaps.com/**', route => route.abort())
  await page.goto('/')
  await expect(page.locator('.editorial-card')).toHaveCount(12)
})

test('the menu works with the keyboard and restores focus', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 })
  const menu = page.getByRole('button', { name: 'Menu' })
  await menu.press('Enter')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Browse Stories' })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(menu).toBeFocused()
  await expect(menu).toHaveAttribute('aria-expanded', 'false')
})

test('one responsive grid filters stories beyond the first batch', async ({ page }) => {
  for (const width of [320, 390, 768, 1024, 1280, 1440]) {
    await page.setViewportSize({ width, height: 800 })
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
  }
  await page.getByRole('button', { name: 'Countries' }).click()
  await page.getByRole('searchbox').fill('wal')
  await page.getByRole('button', { name: 'Wales' }).click()
  await expect(page.locator('.editorial-card')).toHaveCount(1)
  await expect(page.locator('.editorial-card')).toContainText(stories[14].title)
  await page.getByRole('button', { name: 'Clear All' }).click()
  await page.getByRole('button', { name: 'Show more stories' }).click()
  await expect(page.locator('.editorial-card')).toHaveCount(15)
})

test('public pages keep the shared layout on small screens', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 })
  for (const path of ['/aboutus', '/connect', '/news', '/teaching', '/privacy-policy', '/share']) {
    await page.goto(path)
    await expect(page.locator('main h1')).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBe(320)
  }
  const upload = page.getByRole('button', { name: 'Upload Your Story Here' })
  await upload.click()
  await expect(upload).toHaveAttribute('aria-expanded', 'false')
  await upload.click()
  await expect(upload).toHaveAttribute('aria-expanded', 'true')
})

test('map wheel zoom requires activation and releases on Escape or exit', async ({ page }) => {
  const map = page.locator('.leaflet-container')
  const wheelCaptured = () => map.evaluate(element =>
    !element.dispatchEvent(new WheelEvent('wheel', { deltaY: -100, bubbles: true, cancelable: true }))
  )
  await expect(map.getByRole('button', { name: 'Zoom in' })).toBeVisible()
  expect(await wheelCaptured()).toBe(false)
  await map.click()
  expect(await wheelCaptured()).toBe(true)
  await page.keyboard.press('Escape')
  expect(await wheelCaptured()).toBe(false)
  await map.press('Enter')
  expect(await wheelCaptured()).toBe(true)
  await page.mouse.move(0, 0)
  expect(await wheelCaptured()).toBe(false)
  await map.press('Enter')
  await page.getByRole('button', { name: 'Countries' }).focus()
  expect(await wheelCaptured()).toBe(false)
  await expect(map.getByRole('button', { name: 'Zoom out' })).toBeVisible()
})

test.describe('touch map', () => {
  test.use({ hasTouch: true, viewport: { width: 390, height: 800 } })

  test('tap expands the map to 75% of the viewport and collapse restores it', async ({ page }) => {
    const map = page.locator('.leaflet-container')
    await expect(map).toHaveCSS('height', '300px')
    await map.tap({ position: { x: 70, y: 115 } })
    await expect(map).toHaveCSS('height', '600px')
    await expect(map).toBeInViewport({ ratio: 0.98 })
    await map.locator('.leaflet-marker-icon').tap()
    await expect(map.locator('.leaflet-popup-content a')).toHaveText(stories[0].title)
    await map.locator('.leaflet-popup-close-button').tap()
    await map.getByRole('button', { name: 'Collapse map' }).tap()
    await expect(map).toHaveCSS('height', '300px')
    await map.getByRole('button', { name: 'Expand map' }).tap()
    await expect(map).toHaveCSS('height', '600px')
  })
})
