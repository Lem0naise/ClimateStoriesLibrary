import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-white text-sm">
      <div className="site-width flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-5">
        <span>© {new Date().getFullYear()} Climate Stories Library</span>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 font-semibold">
          <Link className="py-3 hover:underline" href="/teaching">Teaching</Link>
          <Link className="py-3 hover:underline" href="/connect">Connect</Link>
          <Link className="py-3 hover:underline" href="/privacy-policy">Privacy Policy</Link>
        </nav>
      </div>
    </footer>
  )
}
