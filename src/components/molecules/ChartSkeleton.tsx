import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

interface ChartSkeletonProps {
    showHeader?: boolean;
    height?: string;
    showLegend?: boolean;
}

export function ChartSkeleton({
    showHeader = true,
    height = 'h-72',
    showLegend = false
}: ChartSkeletonProps) {
    return (
        <Card>
            {showHeader && (
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <Skeleton className="h-6 w-48" />
                        <Skeleton className="h-8 w-24" />
                    </div>
                </CardHeader>
            )}
            <CardContent>
                <div className={`${height} flex items-end justify-around gap-2 px-4 pb-4`}>
                    {/* Simula barras/líneas de gráfico */}
                    <div className="flex-1 flex flex-col justify-end gap-2">
                        <Skeleton className="h-32 w-full" />
                        <Skeleton className="h-3 w-8 mx-auto" />
                    </div>
                    <div className="flex-1 flex flex-col justify-end gap-2">
                        <Skeleton className="h-48 w-full" />
                        <Skeleton className="h-3 w-8 mx-auto" />
                    </div>
                    <div className="flex-1 flex flex-col justify-end gap-2">
                        <Skeleton className="h-40 w-full" />
                        <Skeleton className="h-3 w-8 mx-auto" />
                    </div>
                    <div className="flex-1 flex flex-col justify-end gap-2">
                        <Skeleton className="h-56 w-full" />
                        <Skeleton className="h-3 w-8 mx-auto" />
                    </div>
                    <div className="flex-1 flex flex-col justify-end gap-2">
                        <Skeleton className="h-44 w-full" />
                        <Skeleton className="h-3 w-8 mx-auto" />
                    </div>
                </div>
                {showLegend && (
                    <div className="flex items-center justify-center gap-4 mt-4">
                        <Skeleton className="h-3 w-20" />
                        <Skeleton className="h-3 w-24" />
                        <Skeleton className="h-3 w-20" />
                    </div>
                )}
            </CardContent>
        </Card>
    );
}

export function KPICardSkeleton() {
    return (
        <Card>
            <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-8 w-8 rounded-full" />
                </div>
                <Skeleton className="h-8 w-32 mb-2" />
                <div className="flex items-center gap-2">
                    <Skeleton className="h-5 w-16" />
                    <Skeleton className="h-4 w-20" />
                </div>
            </CardContent>
        </Card>
    );
}

export function MapSkeleton() {
    return (
        <Card>
            <CardHeader>
                <div className="flex items-center justify-between">
                    <Skeleton className="h-6 w-48" />
                    <Skeleton className="h-10 w-32" />
                </div>
            </CardHeader>
            <CardContent>
                <div className="h-[600px] bg-muted rounded-lg flex items-center justify-center">
                    <div className="text-center space-y-3">
                        <Skeleton className="h-64 w-64 mx-auto rounded-full" />
                        <Skeleton className="h-4 w-48 mx-auto" />
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

export function TableSkeleton({ rows = 5 }: { rows?: number }) {
    return (
        <Card>
            <CardHeader>
                <div className="flex items-center justify-between">
                    <Skeleton className="h-6 w-40" />
                    <Skeleton className="h-10 w-32" />
                </div>
            </CardHeader>
            <CardContent>
                <div className="space-y-3">
                    {/* Header */}
                    <div className="flex gap-4 pb-3 border-b">
                        <Skeleton className="h-4 w-32" />
                        <Skeleton className="h-4 w-48" />
                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="h-4 w-20" />
                    </div>
                    {/* Rows */}
                    {Array.from({ length: rows }).map((_, i) => (
                        <div key={i} className="flex gap-4">
                            <Skeleton className="h-4 w-32" />
                            <Skeleton className="h-4 w-48" />
                            <Skeleton className="h-4 w-24" />
                            <Skeleton className="h-4 w-20" />
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
