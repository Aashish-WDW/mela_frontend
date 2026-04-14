export default function HomeLoading() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Header skeleton */}
      <div className="h-20 bg-primary" />

      {/* Hero skeleton */}
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-orange-100/30 flex flex-col justify-center">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-2xl space-y-4">
            <div className="h-12 w-3/4 rounded-2xl bg-black/5 animate-pulse" />
            <div className="h-12 w-1/2 rounded-2xl bg-black/5 animate-pulse" />
            <div className="h-5 w-full rounded-xl bg-black/5 animate-pulse" />
            <div className="h-5 w-2/3 rounded-xl bg-black/5 animate-pulse" />
            <div className="h-12 w-36 rounded-2xl bg-primary/20 animate-pulse mt-6" />
          </div>
          <div className="mt-8 flex gap-2">
            <div className="h-2 w-8 rounded-full bg-primary/30 animate-pulse" />
            <div className="h-2 w-2 rounded-full bg-black/10 animate-pulse" />
            <div className="h-2 w-2 rounded-full bg-black/10 animate-pulse" />
          </div>
        </div>
      </div>

      {/* Stats skeleton */}
      <div className="border-b border-border bg-background">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-2 gap-4 py-8 md:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex flex-col items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-secondary animate-pulse" />
              <div className="h-8 w-20 rounded-xl bg-secondary animate-pulse" />
              <div className="h-3 w-24 rounded bg-secondary animate-pulse" />
            </div>
          ))}
        </div>
      </div>

      {/* Categories skeleton */}
      <div className="bg-background py-10">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="h-7 w-48 rounded-xl bg-secondary animate-pulse mb-6" />
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="h-24 rounded-xl bg-secondary animate-pulse" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
