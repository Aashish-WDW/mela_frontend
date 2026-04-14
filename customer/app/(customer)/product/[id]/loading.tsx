export default function ProductLoading() {
  return (
    <div className="flex min-h-screen flex-col">
      <div className="h-20 bg-primary" />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        {/* Breadcrumb */}
        <div className="h-3 w-48 rounded bg-secondary animate-pulse mb-8" />

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Image area */}
          <div className="flex flex-col gap-6">
            <div className="aspect-square rounded-[40px] bg-secondary animate-pulse" />
            <div className="flex gap-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-24 w-24 shrink-0 rounded-[24px] bg-secondary animate-pulse" />
              ))}
            </div>
          </div>

          {/* Details */}
          <div className="flex flex-col gap-5 pt-2">
            <div className="h-3 w-32 rounded bg-secondary animate-pulse" />
            <div className="h-12 w-full rounded-2xl bg-secondary animate-pulse" />
            <div className="h-12 w-3/4 rounded-2xl bg-secondary animate-pulse" />
            <div className="flex items-center gap-3">
              <div className="h-7 w-16 rounded-xl bg-secondary animate-pulse" />
              <div className="h-4 w-24 rounded bg-secondary animate-pulse" />
            </div>
            <div className="mt-4">
              <div className="h-4 w-24 rounded bg-secondary animate-pulse mb-2" />
              <div className="h-14 w-48 rounded-2xl bg-secondary animate-pulse" />
            </div>
            <div className="space-y-2 mt-2">
              <div className="h-4 w-full rounded bg-secondary animate-pulse" />
              <div className="h-4 w-5/6 rounded bg-secondary animate-pulse" />
              <div className="h-4 w-2/3 rounded bg-secondary animate-pulse" />
            </div>
            <div className="h-24 w-full rounded-[32px] bg-secondary animate-pulse mt-6" />
            <div className="flex gap-4 mt-2">
              <div className="h-16 flex-1 rounded-2xl bg-primary/20 animate-pulse" />
              <div className="h-16 w-40 rounded-2xl bg-secondary animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
