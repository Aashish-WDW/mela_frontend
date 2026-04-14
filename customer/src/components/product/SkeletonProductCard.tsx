const SkeletonProductCard = () => (
  <div className="group relative flex flex-col h-full bg-background">
    {/* Top Image Section Skeleton */}
    <div className="relative aspect-square w-full rounded-2xl border border-border/60 bg-secondary/10 p-4">
      <div className="h-full w-full rounded-xl skeleton-pulse opacity-50" />
    </div>

    {/* Content Section Skeleton */}
    <div className="flex flex-1 flex-col pt-6 pb-2">
      {/* Title */}
      <div className="h-4 w-full rounded-full skeleton-pulse mb-1" />
      <div className="h-4 w-2/3 rounded-full skeleton-pulse mb-3" />
      
      {/* Quick Stats: Pack size & Rating */}
      <div className="flex items-center gap-2 mb-3">
        <div className="h-3 w-12 rounded-full skeleton-pulse" />
        <div className="h-3 w-16 rounded-full skeleton-pulse" />
      </div>

      {/* Pricing and Add Button Skeleton */}
      <div className="mt-auto flex items-center justify-between pt-1 mb-2">
         <div className="flex items-baseline gap-2">
            <div className="h-6 w-16 rounded-full skeleton-pulse" />
            <div className="h-3 w-10 rounded-full skeleton-pulse" />
         </div>
         <div className="h-8 w-[72px] rounded-lg skeleton-pulse" />
      </div>

      {/* Offer Badges */}
      <div className="flex flex-wrap items-center gap-2 mb-2">
        <div className="h-5 w-20 rounded skeleton-pulse" />
        <div className="h-3 w-16 rounded-full skeleton-pulse" />
      </div>

      {/* Best Rate Callout */}
      <div className="mt-2">
        <div className="h-5 w-32 rounded-full skeleton-pulse" />
      </div>
    </div>
  </div>
);

export default SkeletonProductCard;

