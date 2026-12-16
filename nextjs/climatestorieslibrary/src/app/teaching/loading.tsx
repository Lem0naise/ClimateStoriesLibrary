export default function Loading() {
  return (
    <div className="min-h-fit bg-[color:var(--background)] transition-colors duration-300">
      <div className="site-width page-spacing">
        <div className="surface text-center mb-4 md:mb-8">
          <div className="h-10 bg-[rgba(140,198,63,0.2)] rounded mb-4 w-64 mx-auto animate-pulse" />
          <div className="h-4 bg-[rgba(140,198,63,0.15)] rounded mb-6 w-96 mx-auto animate-pulse" />
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {[...Array(3)].map((_, index) => (
              <div
                key={index}
                className="rounded-xl border border-[var(--line)] overflow-hidden animate-pulse"
              >
                <div className="aspect-[4/3] bg-[var(--tint)]" />
                <div className="p-5">
                  <div className="h-5 bg-[var(--tint)] rounded mb-3 w-3/4" />
                  <div className="h-3 bg-[var(--tint)] rounded mb-2" />
                  <div className="h-3 bg-[var(--tint)] rounded mb-4 w-5/6" />
                  <div className="h-9 bg-[var(--tint)] rounded w-32" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
