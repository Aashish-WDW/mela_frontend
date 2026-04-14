const SkeletonCategoryCard = () => (
  <div className="flex flex-col items-center gap-2 rounded-xl border border-border p-4">
    <div className="h-12 w-12 skeleton-pulse rounded-full" />
    <div className="h-4 w-20 skeleton-pulse" />
    <div className="h-3 w-14 skeleton-pulse" />
  </div>
);

export default SkeletonCategoryCard;
