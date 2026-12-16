import type { Metadata } from 'next'

export const origin = 'https://www.climatestorieslibrary.com'
export const siteName = 'Climate Stories Library'
export const cover = {
  url: origin + '/climate-stories-map.jpg',
  width: 1200,
  height: 630,
  type: 'image/jpeg',
  alt: 'Climate Stories Library — a watercolour world map with blue story pins'
}

export const pages = {
  '/': [siteName, 'The Climate Stories Library provides a platform for individuals and grassroots groups to share their experiences of, and responses to, the climate and nature crisis.'],
  '/aboutus': ['About Us', 'Learn about the Climate Stories Library, a platform amplifying voices from the frontlines of the climate and nature crisis. Meet our team and discover our mission.'],
  '/connect': ['Connect with Climate Organisations', 'Find and contact organisations working on climate, nature, and social justice.'],
  '/news': ['News', 'Stay updated with the latest news, insights, and developments from the Climate Stories Library project.'],
  '/share': ['Share Your Climate Story', 'Learn how to record and share a short video about your experience of the climate and nature crisis, in your own language.'],
  '/teaching': ['Climate Teaching Resources', 'Free climate teaching resources for schools: download classroom-ready PDFs, lesson plans, worksheets, presentations and zines on climate change, nature and social justice.'],
  '/privacy-policy': ['Privacy Policy', 'How we collect, use, and protect your personal information when you share your climate story.']
}

export function pageMetadata(path: keyof typeof pages): Metadata {
  const [title, description] = pages[path]
  return metadataFor(path, title, description)
}

export function metadataFor(path: string, heading: string, text: string, publishedTime?: string): Metadata {
  const title = heading === siteName ? siteName : heading + ' | ' + siteName
  const plain = text.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim() || title
  const description = publishedTime && plain.length > 160 ? plain.slice(0, 157).replace(/\s+\S*$/, '') + '…' : plain
  const url = origin + path
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title, description, url, siteName, locale: 'en_GB', images: [cover],
      ...(publishedTime ? { type: 'article', publishedTime } : { type: 'website' })
    },
    twitter: { card: 'summary_large_image', title, description, images: [cover] }
  }
}
