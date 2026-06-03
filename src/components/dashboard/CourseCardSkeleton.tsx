export default function CourseCardSkeleton() {
  return (
    <article
      className="relative card-glass overflow-hidden p-5 flex flex-col gap-4 min-h-[160px]"
      aria-label="Loading course card"
      aria-busy="true"
    >
      {/* Icon + title skeleton */}
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl skeleton-pulse shrink-0" />
        <div className="flex-1 flex flex-col gap-2 pt-1">
          <div className="h-3.5 rounded-full skeleton-pulse w-3/4" />
          <div className="h-3 rounded-full skeleton-pulse w-1/2" />
        </div>
      </div>

      {/* Progress skeleton */}
      <div className="flex flex-col gap-2 mt-auto">
        <div className="flex justify-between">
          <div className="h-2.5 rounded-full skeleton-pulse w-16" />
          <div className="h-2.5 rounded-full skeleton-pulse w-8" />
        </div>
        <div className="h-1.5 rounded-full skeleton-pulse w-full" />
      </div>

      {/* Footer skeleton */}
      <div className="flex items-center justify-between">
        <div className="h-2.5 rounded-full skeleton-pulse w-20" />
        <div className="h-5 rounded-full skeleton-pulse w-12" />
      </div>
    </article>
  );
}
