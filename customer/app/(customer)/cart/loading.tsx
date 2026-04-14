export default function CartLoading() {
  return (
    <div className="flex min-h-screen flex-col">
      <div className="h-20 bg-primary" />

      <div className="bg-secondary/30 border-b border-black/5">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="h-3 w-32 rounded bg-secondary animate-pulse mb-3" />
          <div className="h-10 w-44 rounded-2xl bg-secondary animate-pulse" />
        </div>
      </div>

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex gap-6 rounded-[32px] border border-black/5 bg-white p-6">
                <div className="h-24 w-24 shrink-0 rounded-2xl bg-secondary animate-pulse" />
                <div className="flex-1 space-y-3">
                  <div className="h-3 w-20 rounded bg-secondary animate-pulse" />
                  <div className="h-6 w-2/3 rounded-xl bg-secondary animate-pulse" />
                  <div className="flex items-center justify-between mt-6">
                    <div className="h-10 w-28 rounded-xl bg-secondary animate-pulse" />
                    <div className="h-6 w-24 rounded-xl bg-secondary animate-pulse" />
                  </div>
                </div>
              </div>
            ))}
          </div>
          {/* Summary */}
          <aside>
            <div className="rounded-[40px] border border-black/5 bg-white p-8 space-y-4">
              <div className="h-7 w-36 rounded-xl bg-secondary animate-pulse" />
              <div className="space-y-3 py-4 border-b border-black/5">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="flex justify-between">
                    <div className="h-4 w-20 rounded bg-secondary animate-pulse" />
                    <div className="h-4 w-16 rounded bg-secondary animate-pulse" />
                  </div>
                ))}
              </div>
              <div className="flex justify-between pt-2">
                <div className="h-6 w-28 rounded-xl bg-secondary animate-pulse" />
                <div className="h-8 w-24 rounded-xl bg-primary/20 animate-pulse" />
              </div>
              <div className="h-14 w-full rounded-[24px] bg-primary/20 animate-pulse mt-4" />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
