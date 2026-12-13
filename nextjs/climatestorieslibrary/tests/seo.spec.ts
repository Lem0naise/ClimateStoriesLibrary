import { expect, test } from '@playwright/test'

const origin = 'https://www.climatestorieslibrary.com'

test('public pages expose canonical links and social cards without JavaScript', async ({ request }) => {
  const titles = new Set<string>()
  for (const path of ['/', '/news', '/share', '/aboutus', '/privacy-policy', '/connect', '/teaching']) {
    const response = await request.get(path, { headers: { 'User-Agent': 'Twitterbot/1.0' } })
    expect(response.ok()).toBeTruthy()
    const head = (await response.text()).split('</head>')[0]
    const url = path === '/' ? origin : origin + path
    expect(head).toContain('rel="canonical" href="' + url + '"')
    expect(head).toContain('property="og:url" content="' + url + '"')
    expect(head).toContain('property="og:image" content="' + origin + '/climate-stories-map.jpg"')
    expect(head).toContain('name="twitter:card" content="summary_large_image"')
    const title = head.match(/<title>(.+?)<\/title>/)?.[1]
    expect(title).toContain('Climate Stories Library')
    titles.add(title!)
  }
  expect(titles.size).toBe(7)
  const image = await request.get('/climate-stories-map.jpg')
  expect(image.headers()['content-type']).toBe('image/jpeg')
  expect(await (await request.get('/robots.txt')).text()).toContain(origin + '/sitemap.xml')
})

test('account pages opt out of indexing', async ({ request }) => {
  for (const path of ['/login', '/admin']) {
    const html = await (await request.get(path)).text()
    expect(html).toContain('name="robots" content="noindex, nofollow"')
  }
})
