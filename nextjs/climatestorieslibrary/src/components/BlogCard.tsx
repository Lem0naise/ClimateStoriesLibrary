import { generateSlug } from "@/utils/useSupabase";
import Link from "next/link";
import { BlogPost, BlogImages } from "@/utils/useSupabase";

// Helper function to format date
function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const day = date.getDate();
  const month = months[date.getMonth()];
  const year = date.getFullYear();
  return `${day} ${month} ${year}`;
}

// Helper function to truncate content for preview
function truncateContent(content: string | null, maxLength: number = 150): string {
  if (!content) return '';
  const strippedContent = content.replace(/<[^>]*>/g, ''); // Remove HTML tags
  if (strippedContent.length <= maxLength) return strippedContent;
  return strippedContent.substring(0, maxLength).trim() + '...';
}

interface BlogCardProps {
  post: BlogPost;
  firstImage?: BlogImages | null;
}

export default function BlogCard({ post, firstImage }: BlogCardProps) {
  const slug = generateSlug(post.title || '');

  return (
    <Link href={'/news/' + slug} className="editorial-card">
      {firstImage && (
        <img src={firstImage.image_url} alt="" loading="lazy" className="aspect-video w-full object-cover" />
      )}
      <div className="p-3.5 sm:p-4 space-y-2">
        <div className="flex justify-between gap-2 text-xs text-[#52604f]">
          <span>News Article</span>
          {post.created_at && <time dateTime={post.created_at}>{formatDate(post.created_at)}</time>}
        </div>
        <h2 className="text-base sm:text-lg font-bold leading-snug">{post.title}</h2>
        {post.content && <p className="hidden sm:line-clamp-2 text-sm leading-relaxed text-[var(--foreground)]">{truncateContent(post.content)}</p>}
      </div>
    </Link>
  )
}
