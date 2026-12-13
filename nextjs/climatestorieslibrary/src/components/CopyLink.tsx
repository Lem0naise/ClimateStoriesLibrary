'use client'

export default function CopyLink({ url }: { url: string }) {
  return (
    <button
      onClick={() => navigator.clipboard.writeText(url)}
      className="cursor-pointer bg-[rgba(140,198,63,0.2)] text-[color:var(--lightgreen)] px-3 sm:px-4 py-2 rounded-lg hover:bg-[rgba(140,198,63,0.3)] transition-colors duration-300 text-xs sm:text-sm"
    >
      Copy Link
    </button>
  )
}
