import type { MetadataRoute } from 'next'
import { origin, pages } from '@/utils/seo'
import { fetchPublicSlugs } from '@/utils/useSupabase'

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [stories, news] = await Promise.all([fetchPublicSlugs('stories'), fetchPublicSlugs('blog_posts')])
  return [
    ...Object.keys(pages),
    ...Array.from(stories.keys(), slug => '/stories/' + slug),
    ...Array.from(news.keys(), slug => '/news/' + slug)
  ].map(path => ({ url: origin + path }))
}
