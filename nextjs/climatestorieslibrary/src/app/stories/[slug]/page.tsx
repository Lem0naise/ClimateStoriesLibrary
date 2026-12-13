import { cache } from 'react'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import CopyLink from '@/components/CopyLink'
import LinkedText from '@/components/LinkedText'
import { metadataFor, origin } from '@/utils/seo'
import { fetchStoryBySlug } from '@/utils/useSupabase'
import { getYouTubeVideoId } from '@/utils/getYoutubeVideoId'

type Props = { params: Promise<{ slug: string }> }

const load = cache(async (slug: string) => {
  const item = await fetchStoryBySlug(slug)
  if (!item) notFound()
  return item
})

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const item = await load(slug)
  return metadataFor('/stories/' + slug, item.title || 'Climate Stories Library', item.description || '', item.created_at)
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  const url = origin + '/stories/' + slug
  const story = await load(slug)
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getYoutubeEmbedUrl = (url: string) => {
    const videoId = getYouTubeVideoId(url);
    if (!videoId) return null;

    const params = new URLSearchParams({
      'rel': '0',                 // Don't show related videos at the end
      'cc_load_policy': '1',      // Force captions on
      'cc_lang_pref': 'en'        // Default captions to English
    });

    return `https://www.youtube-nocookie.com/embed/${videoId}?${params.toString()}`;
};

const getYoutubeLinkUrl = (url : string) => {
   const videoId = getYouTubeVideoId(url);
  if (!videoId) return null;
  const params = new URLSearchParams({
    'v': videoId
  });
  return `https://www.youtube.com/watch?${params.toString()}`;
}

  const youtubeEmbedUrl = getYoutubeEmbedUrl(story.youtube_url);
  const youtubeWatchUrl = getYoutubeLinkUrl(story.youtube_url);

  return (
    <div className="min-h-screen bg-[color:var(--background)] py-4 sm:py-10">
      <div className="site-width">
        {/* Story Content */}
        <div className="surface">

          {/* Header */}
          <div className="mb-4 sm:mb-6">
            <h1 className="text-[color:var(--lightgreen)] text-[clamp(24px,6vw,42px)] font-bold mb-3 sm:mb-4 leading-tight">
              {story.title}
            </h1>

            {/* Video Section - Moved up for both mobile and desktop */}
            {youtubeEmbedUrl && (
              <div className="mb-4 sm:mb-6">
                <div className="aspect-video bg-black rounded-lg overflow-hidden shadow-lg">
                  <iframe
                    src={youtubeEmbedUrl}
                    title={story.title}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    sandbox="allow-scripts allow-same-origin allow-presentation"
                    className="w-full h-full"
                  ></iframe>
                </div>
              </div>
            )}

            {/* Metadata */}
            <div className="flex flex-wrap gap-2 sm:gap-4 text-[color:var(--lightgreen)] opacity-75 mb-3 sm:mb-4 text-sm sm:text-base">
              {(story.region || story.country || story.continent) && (
                <div className="flex items-center">
                  <svg className="w-3 h-3 sm:w-4 sm:h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {story.region && story.country && `${story.region}, ${story.country}`}
                  {!story.region && story.country && story.continent && `${story.country}, ${story.continent}`}
                  {!story.region && story.country && !story.continent && story.country}
                  {!story.region && !story.country && story.continent && story.continent}
                  {story.region && !story.country && story.region}
                </div>
              )}

              {story.story_date && (
                <div className="flex items-center">
                  <svg className="w-3 h-3 sm:w-4 sm:h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {formatDate(story.story_date)}
                </div>
              )}
            </div>

            {/* Tags */}
            {story.tags && story.tags.length > 0 && (
              <div className="flex flex-wrap gap-1 sm:gap-2 mb-4 sm:mb-6">
                {story.tags.map((tag) => (
                  <span
                    key={tag.id}
                    className="bg-[rgba(140,198,63,0.2)] text-[color:var(--lightgreen)] px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm border border-[rgba(140,198,63,0.3)]"
                  >
                    {tag.name}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Caption Notice */}
          {youtubeEmbedUrl && youtubeWatchUrl && (
            <div className="mb-4 sm:mb-6 p-3 sm:p-4 bg-[rgba(140,198,63,0.1)] border border-[rgba(140,198,63,0.3)] rounded-lg">
              <div className="flex items-start gap-2">
                <svg className="w-4 h-4 sm:w-5 sm:h-5 mt-0.5 text-[color:var(--lightgreen)] opacity-75 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-[color:var(--lightgreen)] text-xs sm:text-sm opacity-75">
                  <strong> English captions may be available for this video</strong>.
                  Click the CC button in the video player and use auto-translate if needed. If you cannot see captions, you can <a className='underline text-black' href={youtubeWatchUrl}>view the video on YouTube here</a>.
                </p>
              </div>
            </div>
          )}

          {/* Story Description */}
          <div className="prose prose-lg max-w-[72ch] mx-auto">
            <div className="text-[color:var(--lightgreen)] leading-relaxed text-[clamp(14px,1.2vw,18px)] opacity-90">
              {story.description && (<p className="mb-3 sm:mb-4" ><LinkedText text={story.description} /></p>
              )}


              <p className="text-xs sm:text-sm opacity-75">
                This story is part of the Climate Stories Library, a platform for individuals and
                grassroots groups to share their experiences of the climate and nature crisis.
              </p>
            </div>
          </div>

          {/* Share Section */}
          <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-[rgba(140,198,63,0.2)]">
            <h3 className="text-[color:var(--lightgreen)] text-lg sm:text-xl font-semibold mb-3 sm:mb-4">
              Share This Story
            </h3>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(story.title)}&url=${encodeURIComponent(url)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[rgba(140,198,63,0.2)] text-[color:var(--lightgreen)] px-3 sm:px-4 py-2 rounded-lg hover:bg-[rgba(140,198,63,0.3)] transition-colors duration-300 text-xs sm:text-sm"
              >
                Share on Twitter
              </a>
              <a
                href={`https://bsky.app/intent/compose?text=${encodeURIComponent(`${story.title} ${url}`)}`}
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
              href="/"
              className="inline-block bg-[color:var(--lightgreen)] text-[color:var(--darkgreen)] py-3 sm:py-4 px-6 sm:px-8 rounded-lg font-semibold text-base sm:text-lg hover:bg-[color:var(--darkgreen)] hover:text-[color:var(--lightgreen)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_5px_15px_rgba(140,198,63,0.3)]"
            >
              Back To Stories
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
