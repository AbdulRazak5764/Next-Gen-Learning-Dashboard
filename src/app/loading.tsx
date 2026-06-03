import CourseCardSkeleton from "@/components/dashboard/CourseCardSkeleton";

/**
 * loading.tsx — shown while the async page.tsx RSC is fetching from Supabase.
 * Uses pure CSS skeleton pulses (no JS) for maximum performance.
 */
export default function DashboardLoading() {
  return (
    <div className="bento-grid p-4 md:p-6" aria-busy="true" aria-label="Loading dashboard">
      {/* Hero skeleton */}
      <div className="col-span-3 md:col-span-2">
        <article className="relative card-glass overflow-hidden p-6 min-h-[200px] flex flex-col justify-between">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-3 flex-1">
              <div className="h-3 rounded-full skeleton-pulse w-24" />
              <div className="h-8 rounded-xl skeleton-pulse w-64" />
              <div className="h-3 rounded-full skeleton-pulse w-48" />
            </div>
            <div className="w-20 h-20 rounded-2xl skeleton-pulse shrink-0" />
          </div>
          <div className="flex gap-2 mt-4">
            {Array.from({ length: 7 }).map((_, i) => (
              <div key={i} className="w-7 h-7 rounded-lg skeleton-pulse" />
            ))}
          </div>
        </article>
      </div>

      {/* Stats tile skeleton */}
      <div className="hidden lg:block">
        <article className="card-glass p-5 min-h-[200px] flex flex-col gap-4">
          <div className="h-2.5 rounded-full skeleton-pulse w-16" />
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex justify-between items-center">
              <div className="h-2.5 rounded-full skeleton-pulse w-24" />
              <div className="h-6 rounded-lg skeleton-pulse w-12" />
            </div>
          ))}
        </article>
      </div>

      {/* Course card skeletons */}
      {Array.from({ length: 4 }).map((_, i) => (
        <CourseCardSkeleton key={i} />
      ))}

      {/* Activity tile skeleton */}
      <div className="col-span-3 md:col-span-2">
        <article className="card-glass p-5 min-h-[200px] flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg skeleton-pulse" />
              <div className="flex flex-col gap-1.5">
                <div className="h-3 rounded-full skeleton-pulse w-24" />
                <div className="h-2 rounded-full skeleton-pulse w-16" />
              </div>
            </div>
            <div className="h-5 rounded-full skeleton-pulse w-24" />
          </div>
          <div className="h-32 rounded-xl skeleton-pulse w-full mt-2" />
        </article>
      </div>
    </div>
  );
}
