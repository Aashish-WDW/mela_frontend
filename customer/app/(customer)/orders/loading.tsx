export default function OrdersLoading() {
  return (
    <div className="flex min-h-screen flex-col">
      <div className="h-20 bg-primary" />

      <div className="bg-secondary/30 border-b border-black/5">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="h-3 w-32 rounded bg-secondary animate-pulse mb-3" />
          <div className="h-10 w-52 rounded-2xl bg-secondary animate-pulse" />
        </div>
      </div>

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="space-y-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex flex-col md:flex-row md:items-center justify-between gap-6 rounded-[32px] border border-black/5 bg-white p-6">
              <div className="flex items-center gap-6">
                <div className="h-16 w-16 shrink-0 rounded-2xl bg-secondary animate-pulse" />
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <div className="h-6 w-32 rounded-xl bg-secondary animate-pulse" />
                    <div className="h-5 w-20 rounded-full bg-secondary animate-pulse" />
                  </div>
                  <div className="h-3 w-48 rounded bg-secondary animate-pulse" />
                </div>
              </div>
              <div className="flex items-center gap-8">
                <div className="h-8 w-24 rounded-xl bg-secondary animate-pulse" />
                <div className="h-10 w-28 rounded-2xl bg-secondary animate-pulse" />
                <div className="h-12 w-12 rounded-2xl bg-secondary animate-pulse" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
