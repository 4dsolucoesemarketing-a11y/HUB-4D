import DashboardHeader from '@/components/app/dashboard-header';
import ToolGrid from '@/components/app/tool-grid';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

export default function Home({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const query = typeof searchParams.q === 'string' ? searchParams.q : undefined;
  const category =
    typeof searchParams.category === 'string' ? searchParams.category : undefined;

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <DashboardHeader />
      <main className="flex-1 p-6 md:p-9 space-y-8">
        <Suspense fallback={<ToolGridSkeleton />}>
          <ToolGrid query={query} category={category} />
        </Suspense>
      </main>
    </div>
  );
}

function ToolGridSkeleton() {
  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="flex flex-col gap-4 p-4 rounded-lg bg-card border border-white/5">
            <div className="flex items-center gap-4">
              <Skeleton className="h-10 w-10 rounded-lg" />
              <div className="space-y-2 flex-1">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
              </div>
            </div>
            <Skeleton className="h-12 w-full" />
          </div>
        ))}
      </div>
    </div>
  );
}
