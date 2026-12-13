import { cache } from 'react'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import CopyLink from '@/components/CopyLink'
import LinkedText from '@/components/LinkedText'
import { metadataFor, origin } from '@/utils/seo'
import { fetchBlogPostBySlug } from '@/utils/useSupabase'
import { fetchBlogImages } from '@/utils/useSupabase'

type Props = { params: Promise<{ slug: string }> }

const load = cache(async (slug: string) => {
  const item = await fetchBlogPostBySlug(slug)
  if (!item) notFound()
  return item
})

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const item = await load(slug)
  return metadataFor('/news/' + slug, item.title || 'Climate Stories Library', item.content || '', item.created_at)
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  const url = origin + '/news/' + slug
  const blogPost = await load(slug)
  const blogImages = await fetchBlogImages(blogPost.id)
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-[color:var(--background)] py-4 sm:py-10">
      <div className="site-width">
        {/* Blog Post Content */}
        <div className="surface">

          {/* Header */}
          <div className="mb-4 sm:mb-6">
            <h1 className="text-[color:var(--lightgreen)] text-[clamp(24px,6vw,42px)] font-bold mb-3 sm:mb-4 leading-tight">
              {blogPost.title}
            </h1>

            {/* Metadata */}
            <div className="flex flex-wrap gap-2 sm:gap-4 text-[color:var(--lightgreen)] opacity-75 mb-3 sm:mb-4 text-sm sm:text-base">
              {blogPost.created_at && (
                <div className="flex items-center">
                  <span>Published {formatDate(blogPost.created_at)}</span>
                </div>
              )}
            </div>
          </div>

          {/* Images */}
          {blogImages.length > 0 && (
            <div className="mb-4 sm:mb-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {blogImages.map((image) => (
                  <div key={image.id} className="rounded-lg overflow-hidden shadow-lg">
                    <img
                      src={image.image_url}
                      alt={`${blogPost.title} - Image`}
                      className="w-full h-auto object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Blog Post Content */}
          <div className="prose prose-lg max-w-[72ch] mx-auto">
            <div className="text-[color:var(--lightgreen)] leading-relaxed text-[clamp(14px,1.2vw,18px)] opacity-90">
              {blogPost.content && (
                <div
                  className="mb-4 sm:mb-6"
                  ><LinkedText text={blogPost.content} /></div>
              )}

              <p className="text-xs sm:text-sm opacity-75 mt-6 pt-4 border-t border-[rgba(140,198,63,0.2)]">
                This article is part of the Climate Stories Library news section,
                sharing updates and insights from our platform and community.
              </p>
            </div>
          </div>

          {/* Share Section */}
          <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-[rgba(140,198,63,0.2)]">
            <h3 className="text-[color:var(--lightgreen)] text-lg sm:text-xl font-semibold mb-3 sm:mb-4">
              Share This Article
            </h3>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(blogPost.title || '')}&url=${encodeURIComponent(url)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[rgba(140,198,63,0.2)] text-[color:var(--lightgreen)] px-3 sm:px-4 py-2 rounded-lg hover:bg-[rgba(140,198,63,0.3)] transition-colors duration-300 text-xs sm:text-sm"
              >
                Share on Twitter
              </a>
              <a
                href={`https://bsky.app/intent/compose?text=${encodeURIComponent(`${blogPost.title} ${url}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[rgba(140,198,63,0.2)] text-[color:var(--lightgreen)] px-3 sm:px-4 py-2 rounded-lg hover:bg-[rgba(140,198,63,0.3)] transition-colors duration-300 text-xs sm:text-sm"
              >
                Share on Bluesky
              </a>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[rgba(140,198,63,0.2)] text-[color:var(--lightgreen)] px-3 sm:px-4 py-2 rounded-lg hover:bg-[rgba(140,198,63,0.3)] transition-colors duration-300 text-xs sm:text-sm"
              >
                Share on Facebook
              </a>
              <CopyLink url={url} />
            </div>
          </div>

          {/* Call to Action */}
          <div className="mt-6 sm:mt-8 text-center">
            <Link
              href="/news"
              className="inline-block bg-[color:var(--lightgreen)] text-[color:var(--darkgreen)] py-3 sm:py-4 px-6 sm:px-8 rounded-lg font-semibold text-base sm:text-lg hover:bg-[color:var(--darkgreen)] hover:text-[color:var(--lightgreen)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_5px_15px_rgba(140,198,63,0.3)] mr-2 sm:mr-4"
            >
              Back To News
            </Link>
            <Link
              href="/"
              className="inline-block bg-transparent text-[color:var(--lightgreen)] py-3 sm:py-4 px-6 sm:px-8 rounded-lg font-semibold text-base sm:text-lg border-2 border-[color:var(--lightgreen)] hover:bg-[color:var(--lightgreen)] hover:text-[color:var(--darkgreen)] transition-all duration-300 hover:-translate-y-0.5"
            >
              View Stories
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
