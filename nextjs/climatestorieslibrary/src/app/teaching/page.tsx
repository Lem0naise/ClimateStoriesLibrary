import TeachingResourceCard from '@/components/TeachingResourceCard'
import { origin, siteName } from '@/utils/seo'
import { fetchTeachingResources } from '@/utils/useSupabase'

export const revalidate = 300

export default async function TeachingResources() {
  const resources = await fetchTeachingResources()
  const description = 'Free climate teaching resources for schools, including downloadable PDFs, lesson plans, worksheets, presentations and zines about climate change, nature and social justice.'

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Climate Teaching Resources',
    url: origin + '/teaching',
    description,
    inLanguage: 'en-GB',
    isPartOf: { '@type': 'WebSite', name: siteName, url: origin + '/' },
    about: ['Climate change education', 'Climate justice', 'Environmental education'],
    publisher: { '@type': 'Organization', name: siteName, url: origin + '/', logo: origin + '/imgs/logo.webp' },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: resources.length,
      itemListElement: resources.map((resource, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'LearningResource',
          name: resource.title,
          description: resource.description || undefined,
          learningResourceType: resource.category || (resource.file_type === 'pptx' ? 'Presentation' : 'Printable resource'),
          educationalLevel: 'Primary and secondary school',
          isAccessibleForFree: true,
          inLanguage: 'en-GB',
          url: origin + '/teaching#' + resource.id,
          thumbnailUrl: origin + '/teaching-previews/' + resource.id + '.webp'
        }
      }))
    }
  }

  return (
    <div className="min-h-fit bg-[color:var(--background)] transition-colors duration-300">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />
      <div className="site-width page-spacing">
        <div className="surface text-center mb-4 md:mb-8">
          <h1 className="text-[color:var(--lightgreen)] page-title font-bold">
            Climate Teaching Resources
          </h1>
          <p className="text-[color:var(--lightgreen)] text-base md:text-lg leading-relaxed opacity-90 max-w-[700px] mx-auto mb-6 md:mb-10">
            Free downloadable resources for teachers to use in the classroom.
            Each resource is designed to help students explore climate stories and
            understand the social justice dimensions of the climate and nature
            crisis.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {resources.map(resource => (
              <TeachingResourceCard key={resource.id} resource={resource} />
            ))}

            {resources.length === 0 && (
              <div className="col-span-full text-center py-10">
                <p className="text-[color:var(--lightgreen)] text-lg">
                  No teaching resources available yet. Check back soon!
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
