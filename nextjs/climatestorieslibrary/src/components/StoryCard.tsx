import Link from 'next/link'
import { getYouTubeVideoId } from '@/utils/getYoutubeVideoId'
import { generateSlug, type Story } from '@/utils/useSupabase'

const date = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeZone: 'UTC' })

export default function StoryCard({ story, priority }: { story: Story, priority: boolean }) {
  const video = story.youtube_url && getYouTubeVideoId(story.youtube_url)
  const topics = story.tags?.length ? story.tags.map(tag => tag.name) : [story.classification].filter(Boolean)

  return (
    <Link href={'/stories/' + generateSlug(story.title)} className="editorial-card">
      {video && (
        <div className="relative aspect-video bg-[var(--tint)]">
          <img src={'https://img.youtube.com/vi/' + video + '/hqdefault.jpg'} alt=""
            loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'}
            className="absolute inset-0 size-full object-cover" />
          <svg viewBox="0 0 48 48" aria-hidden="true" className="absolute inset-0 m-auto size-11">
            <circle cx="24" cy="24" r="23" fill="white" opacity=".92" />
            <path d="M19 14L34 24L19 34Z" fill="currentColor" />
          </svg>
        </div>
      )}
      <div className="p-3.5 sm:p-4 space-y-2">
        <div className="flex flex-wrap justify-between gap-x-2 gap-y-0.5 text-xs text-[#52604f]">
          <span>{[story.region, story.country, story.continent].filter(Boolean).join(', ')}</span>
          {story.story_date && !isNaN(Date.parse(story.story_date)) && (
            <time dateTime={story.story_date}>{date.format(new Date(story.story_date))}</time>
          )}
        </div>
        <h2 className="font-bold text-base sm:text-lg leading-snug">{story.title}</h2>
        <p className="hidden sm:line-clamp-2 text-sm leading-relaxed text-[var(--foreground)]">{story.description}</p>
        <div className="flex gap-1 overflow-x-auto [scrollbar-width:none]">
          {topics.map(topic => <span key={topic} className="shrink-0 whitespace-nowrap rounded bg-[var(--tint)] px-1.5 py-0.5 text-xs text-[#52604f]">{topic}</span>)}
        </div>
      </div>
    </Link>
  )
}
