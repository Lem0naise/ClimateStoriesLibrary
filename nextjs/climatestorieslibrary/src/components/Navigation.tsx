'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

const links = [
  ['/', 'Browse Stories'],
  ['/news', 'News'],
  ['/aboutus', 'About'],
  ['/teaching', 'Resources'],
  ['/share', 'Add Your Story']
]

export default function Navigation() {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => setOpen(false), [path])

  return (
    <nav aria-label="Main" className="sticky top-0 z-[1100] bg-white border-b border-[var(--line)]"
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
      onKeyDown={event => {
        if (open && event.key === 'Escape') {
          setOpen(false)
          toggle.current?.focus()
        }
      }}
    >
      <div className="site-width flex min-h-16 lg:min-h-19 items-center justify-between gap-3">
        <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-2 font-bold text-base leading-tight sm:text-xl">
          <Image src="/imgs/logo.webp" alt="" width={64} height={48} className="w-12 sm:w-16 h-auto" />
          Climate Stories Library
        </Link>
        <button ref={toggle} type="button" aria-expanded={open} aria-controls="site-links"
          className="lg:hidden flex items-center gap-2 min-h-11 px-2 font-semibold"
          onClick={() => setOpen(!open)}>
          Menu
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d={open ? 'M3 3L17 17M3 17L17 3' : 'M1 4H19M1 10H19M1 16H19'} />
          </svg>
        </button>
        <ul id="site-links" className={`${open ? 'flex' : 'hidden'} absolute top-full inset-x-0 bg-white flex-col gap-1 p-4 shadow-lg max-h-[75dvh] overflow-auto lg:static lg:flex lg:flex-row lg:overflow-visible lg:shadow-none lg:p-0 lg:gap-2`}>
          {links.map(([href, label]) => (
            <li key={href}>
              <Link href={href} onClick={() => setOpen(false)}
                aria-current={path === href ? 'page' : path.startsWith(href === '/' ? '/stories/' : href + '/') ? 'location' : undefined}
                className={href === '/share' ? 'primary-action' : 'block rounded-lg px-4 py-2.5 font-semibold hover:bg-[var(--tint)] aria-[current]:bg-[var(--tint)]'}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
