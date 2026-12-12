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
      <div className="p-4 space-y-3">
        <div className="flex flex-wrap justify-between gap-1 text-sm text-[#52604f]">
          <span>{[story.region, story.country, story.continent].filter(Boolean).join(', ')}</span>
          {story.story_date && !isNaN(Date.parse(story.story_date)) && (
            <time dateTime={story.story_date}>{date.format(new Date(story.story_date))}</time>
          )}
        </div>
        <h2 className="font-bold text-xl leading-tight">{story.title}</h2>
        <p className="line-clamp-3 text-[var(--foreground)]">{story.description}</p>
        <div className="flex flex-wrap gap-1">
          {topics.map(topic => <span key={topic} className="rounded-md bg-[var(--tint)] px-2 py-1 text-sm">{topic}</span>)}
        </div>
      </div>
    </Link>
  )
}
