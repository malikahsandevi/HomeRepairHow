/**
 * Route-change skeletons in handbook paper tones. Each mirrors the
 * real layout it stands in for (hero block, thumbnail rows, title
 * lines) so nothing jumps when content lands. Pure server
 * components — used by the loading.tsx files.
 */

function Bar({ className = '' }: { className?: string }) {
  return <span className={`skel block rounded ${className}`} aria-hidden />;
}

function ThumbRow() {
  return (
    <div className="grid grid-cols-[5.25rem_minmax(0,1fr)] items-center gap-x-3.5 px-4 py-4 sm:grid-cols-[8.5rem_minmax(0,1fr)_auto] sm:gap-x-5 sm:px-5">
      <span className="skel block aspect-[4/3] rounded-[5px]" aria-hidden />
      <span className="min-w-0">
        <Bar className="h-3 w-24" />
        <Bar className="mt-2.5 h-5 w-3/4" />
        <Bar className="mt-2 h-3.5 w-1/2" />
      </span>
      <span className="hidden flex-col items-end gap-2 sm:flex">
        <Bar className="h-3 w-16" />
        <Bar className="h-3 w-20" />
      </span>
    </div>
  );
}

function CardGrid({ count = 6 }: { count?: number }) {
  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="panel-soft overflow-hidden">
          <span className="skel block aspect-[16/10] w-full" aria-hidden />
          <div className="p-5">
            <Bar className="h-3 w-20" />
            <Bar className="mt-2.5 h-5 w-full" />
            <Bar className="mt-2 h-5 w-2/3" />
            <Bar className="mt-3 h-3.5 w-1/2" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function HomeSkeleton() {
  return (
    <div className="wrap py-10 sm:py-12" aria-busy="true" aria-label="Opening the handbook">
      <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_26rem]">
        <div>
          <Bar className="h-4 w-44" />
          <Bar className="mt-4 h-12 w-full max-w-xl" />
          <Bar className="mt-3 h-12 w-3/4 max-w-md" />
          <Bar className="mt-5 h-4 w-full max-w-lg" />
          <Bar className="mt-2 h-4 w-5/6 max-w-lg" />
          <div className="mt-6 flex gap-3">
            <Bar className="h-11 w-40 rounded-[6px]" />
            <Bar className="h-11 w-36 rounded-[6px]" />
          </div>
        </div>
        <div className="panel dotgrid p-5">
          <span className="skel block aspect-[4/3] w-full rounded-[5px]" aria-hidden />
          <Bar className="mt-4 h-3 w-2/3" />
        </div>
      </div>
      <div className="panel mt-10 divide-y divide-dashed divide-line overflow-hidden">
        <ThumbRow />
        <ThumbRow />
        <ThumbRow />
        <ThumbRow />
      </div>
    </div>
  );
}

export function ArticleSkeleton({ label }: { label: string }) {
  return (
    <div className="wrap py-10 sm:py-12" aria-busy="true" aria-label={label}>
      <Bar className="h-3.5 w-64 max-w-full" />
      <div className="mt-5 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_24rem]">
        <div>
          <div className="flex gap-2.5">
            <Bar className="h-6 w-24" />
            <Bar className="h-6 w-20" />
          </div>
          <Bar className="mt-4 h-11 w-full" />
          <Bar className="mt-3 h-11 w-2/3" />
          <div className="mt-5 flex items-center gap-3">
            <span className="skel block h-10 w-10 flex-none rounded-full" aria-hidden />
            <span className="min-w-0 flex-1">
              <Bar className="h-4 w-32" />
              <Bar className="mt-2 h-3 w-48 max-w-full" />
            </span>
          </div>
          <Bar className="mt-5 h-6 w-36" />
        </div>
        <div className="panel dotgrid p-5">
          <span className="skel block aspect-[4/3] w-full rounded-[5px]" aria-hidden />
          <Bar className="mt-4 h-3 w-3/4" />
        </div>
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-[14rem_minmax(0,1fr)]">
        <div className="panel-soft hidden p-5 lg:block">
          <Bar className="h-3 w-20" />
          {Array.from({ length: 6 }).map((_, i) => (
            <Bar key={i} className="mt-3.5 h-4 w-full" />
          ))}
        </div>
        <div>
          <div className="panel-soft p-6">
            <Bar className="h-6 w-56 max-w-full" />
            <Bar className="mt-3 h-4 w-full" />
            <Bar className="mt-2 h-4 w-5/6" />
            <Bar className="mt-2 h-4 w-2/3" />
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="panel-soft p-5">
                <Bar className="h-9 w-9 rounded-[5px]" />
                <Bar className="mt-3 h-5 w-3/4" />
                <Bar className="mt-2 h-3.5 w-full" />
                <Bar className="mt-2 h-3.5 w-5/6" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function BlogIndexSkeleton() {
  return (
    <div className="wrap py-10 sm:py-12" aria-busy="true" aria-label="Opening repair tips">
      <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_24rem]">
        <div>
          <Bar className="h-4 w-48" />
          <Bar className="mt-4 h-12 w-72 max-w-full" />
          <Bar className="mt-5 h-4 w-full max-w-lg" />
          <Bar className="mt-2 h-4 w-5/6 max-w-lg" />
          <Bar className="mt-5 h-6 w-36" />
        </div>
        <div className="panel dotgrid p-5">
          <span className="skel block aspect-[4/3] w-full rounded-[5px]" aria-hidden />
          <Bar className="mt-4 h-3 w-2/3" />
        </div>
      </div>
      <div className="panel mt-10 p-5">
        <Bar className="h-11 w-full rounded-[6px]" />
        <div className="mt-4 flex flex-wrap gap-2">
          {[96, 120, 140, 150, 110].map((w) => (
            <span key={w} className="skel block h-9 rounded-full" style={{ width: w }} aria-hidden />
          ))}
        </div>
      </div>
      <CardGrid count={6} />
    </div>
  );
}
