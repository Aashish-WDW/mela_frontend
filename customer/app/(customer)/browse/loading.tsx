export default function BrowseLoading() {
  return (
    <div className="flex min-h-screen flex-col">
      <div className="h-20 bg-primary" />

      {/* Page header */}
      <div className="bg-secondary/30 border-b border-black/5">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="h-3 w-32 rounded bg-secondary animate-pulse mb-3" />
          <div className="h-10 w-56 rounded-2xl bg-secondary animate-pulse" />
          {/* Filter pills */}
          <div className="flex items-center gap-2 mt-8 overflow-hidden">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className={`h-10 rounded-full bg-secondary animate-pulse shrink-0 ${i === 0 ? "w-32" : "w-24"}`} />
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Sidebar skeleton */}
          <aside className="w-full shrink-0 lg:w-64">
            <div className="rounded-[32px] border border-black/5 bg-white p-6">
              <div className="h-4 w-24 rounded bg-secondary animate-pulse mb-5" />
              <div className="space-y-2">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="h-10 w-full rounded-xl bg-secondary animate-pulse" />
                ))}
              </div>
            </div>
          </aside>

          {/* Product grid skeleton */}
          <div className="flex-1 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="rounded-[48px] bg-secondary animate-pulse aspect-[3/4]" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
