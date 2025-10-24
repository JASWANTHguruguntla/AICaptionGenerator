import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Loader2 } from 'lucide-react';

export default function LoadingSkeleton() {
  return (
    <Card className="w-full" data-testid="card-loading">
      <CardHeader>
        <div className="h-7 w-48 bg-muted animate-pulse rounded" />
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <div className="h-5 w-20 bg-muted animate-pulse rounded" />
          <div className="p-4 rounded-lg bg-muted/50">
            <div className="space-y-2">
              <div className="h-4 w-full bg-muted animate-pulse rounded" />
              <div className="h-4 w-5/6 bg-muted animate-pulse rounded" />
              <div className="h-4 w-4/6 bg-muted animate-pulse rounded" />
            </div>
          </div>
        </div>

        <div className="h-px bg-border" />

        <div className="space-y-2">
          <div className="h-5 w-24 bg-muted animate-pulse rounded" />
          <div className="p-4 rounded-lg bg-muted/50">
            <div className="h-4 w-full bg-muted animate-pulse rounded" />
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex items-center gap-2">
        <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
        <span className="text-sm text-muted-foreground">Generating caption...</span>
      </CardFooter>
    </Card>
  );
}
