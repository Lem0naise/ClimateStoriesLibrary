import { origin, pageMetadata, siteName } from '@/utils/seo'
import Library from './Library'

export const metadata = pageMetadata('/')

export default function Home() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteName,
    url: origin + '/',
    publisher: { '@type': 'Organization', name: siteName, url: origin + '/', logo: origin + '/imgs/logo.webp' }
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
      <Library />
    </>
  )
}
