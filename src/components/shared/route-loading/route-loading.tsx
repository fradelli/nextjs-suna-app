import { LoadingRegion } from "@fradelli/ui/loading-region";
import { Skeleton } from "@fradelli/ui/skeleton";

type RouteLoadingProps = Readonly<{ label: string }>;

/** A page that is loading. */
function RouteLoading({ label }: RouteLoadingProps) {
  return (
    <LoadingRegion className="mx-auto w-full max-w-6xl py-4" label={label}>
      <div className="flex items-center justify-between gap-4">
        <Skeleton className="h-7 w-32" />
        <Skeleton className="h-7 w-32" />
      </div>
      <Skeleton className="h-[60svh] w-full" />
    </LoadingRegion>
  );
}

export { RouteLoading };
export type { RouteLoadingProps };
