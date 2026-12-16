'use client'

import { useState } from 'react'
import type { TeachingResource } from '@/utils/useSupabase'

const fileTypeLabels: Record<string, string> = {
  pdf: 'PDF',
  pptx: 'PowerPoint'
}

export default function TeachingResourceCard({ resource }: { resource: TeachingResource }) {
  const [previewMissing, setPreviewMissing] = useState(false)
  const fileLabel = fileTypeLabels[resource.file_type] ?? resource.file_type.toUpperCase()

  return (
    <article id={resource.id} className="rounded-xl border border-[var(--line)] overflow-hidden flex flex-col text-left">
      <div className="relative flex aspect-[4/3] items-center justify-center bg-[var(--tint)] p-3 border-b border-[var(--line)]">
        {previewMissing ? (
          <span className="text-2xl font-bold tracking-wide text-[#52604f]" aria-hidden="true">{fileLabel}</span>
        ) : (
          <img
            src={'/teaching-previews/' + resource.id + '.webp'}
            alt={'First page preview of ' + resource.title}
            loading="lazy"
            className="max-h-full max-w-full rounded-sm object-contain shadow-sm"
            onError={() => setPreviewMissing(true)}
          />
        )}
        <span className="absolute right-3 top-3 rounded-md bg-[color:var(--lightgreen)] text-[color:var(--darkgreen)] text-xs font-bold px-2 py-1">
          {fileLabel}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        {resource.category && (
          <span className="text-[color:var(--lightgreen)] text-xs font-medium opacity-70 uppercase tracking-wide mb-2">
            {resource.category}
          </span>
        )}
        <h2 className="text-[color:var(--lightgreen)] text-lg font-semibold leading-snug mb-2">
          {resource.title}
        </h2>
        {resource.description && (
          <p className="text-[color:var(--lightgreen)] text-sm sm:text-base leading-relaxed opacity-90 mb-4 flex-1">
            {resource.description}
          </p>
        )}
        <div className="flex flex-wrap items-center gap-3 justify-between mt-auto pt-4 border-t border-[var(--line)]">
          <span className="text-[color:var(--lightgreen)] text-xs sm:text-sm">
            {resource.file_size}
            {resource.download_count > 0 && (
              <> · {resource.download_count} download{resource.download_count !== 1 ? 's' : ''}</>
            )}
          </span>
          <a
            aria-label={'Download ' + resource.title}
            href={'/api/resources/download/' + resource.id}
            className="primary-action"
          >
            Download
          </a>
        </div>
      </div>
    </article>
  )
}
