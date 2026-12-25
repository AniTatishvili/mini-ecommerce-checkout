import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

export function ProductSkeleton() {
  return (
    <Card className="overflow-hidden py-0">
      <Skeleton className="aspect-square w-full rounded-none" />

      <CardContent className="space-y-3">
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-8 w-24" />
        <Skeleton className="h-4 w-20" />
      </CardContent>

      <CardFooter className="pb-5">
        <Skeleton className="h-10 w-full" />
      </CardFooter>
    </Card>
  );
}
