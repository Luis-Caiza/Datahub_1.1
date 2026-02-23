import { X, Filter } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useDashboardFilters, type FilterKey } from '@/hooks/useDashboardFilters';
import { cn } from '@/lib/utils';

const filterLabels: Record<FilterKey, string> = {
    province: 'Provincia',
    year: 'Año',
    indicator: 'Indicador',
    region: 'Región',
    nivel: 'Nivel',
    variable: 'Variable',
};

export function FilterIndicator() {
    const { filters, hasActiveFilters, clearFilter, clearAllFilters } = useDashboardFilters();

    if (!hasActiveFilters) {
        return null;
    }

    const activeFilters = Object.entries(filters)
        .filter(([_, value]) => value !== undefined)
        .map(([key, value]) => ({
            key: key as FilterKey,
            label: filterLabels[key as FilterKey],
            value: value!,
        }));

    return (
        <Card className="border-primary/30 bg-primary/5">
            <CardContent className="p-3">
                <div className="flex items-center justify-between gap-3 flex-wrap">
                    <div className="flex items-center gap-2">
                        <Filter className="h-4 w-4 text-primary" />
                        <span className="text-sm font-medium">Filtros activos:</span>
                    </div>

                    <div className="flex items-center gap-2 flex-wrap">
                        {activeFilters.map(({ key, label, value }) => (
                            <Badge
                                key={key}
                                variant="secondary"
                                className={cn(
                                    "gap-1.5 pr-1",
                                    "bg-primary/10 hover:bg-primary/20",
                                    "border border-primary/30"
                                )}
                            >
                                <span className="text-xs">
                                    <span className="font-semibold">{label}:</span> {value}
                                </span>
                                <button
                                    onClick={() => clearFilter(key)}
                                    className={cn(
                                        "ml-1 rounded-sm p-0.5",
                                        "hover:bg-primary/30 transition-colors"
                                    )}
                                    aria-label={`Eliminar filtro ${label}`}
                                >
                                    <X className="h-3 w-3" />
                                </button>
                            </Badge>
                        ))}

                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={clearAllFilters}
                            className="h-7 text-xs"
                        >
                            Limpiar todos
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
