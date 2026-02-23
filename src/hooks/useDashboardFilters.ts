import { useCallback, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

export type FilterKey =
    | 'province'
    | 'year'
    | 'indicator'
    | 'region'
    | 'nivel'
    | 'variable';

export interface DashboardFilters {
    province?: string;
    year?: string;
    indicator?: string;
    region?: string;
    nivel?: string;
    variable?: string;
}

export function useDashboardFilters() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    // Obtener filtros actuales desde URL
    const filters = useMemo<DashboardFilters>(() => ({
        province: searchParams.get('province') || undefined,
        year: searchParams.get('year') || undefined,
        indicator: searchParams.get('indicator') || undefined,
        region: searchParams.get('region') || undefined,
        nivel: searchParams.get('nivel') || undefined,
        variable: searchParams.get('variable') || undefined,
    }), [searchParams]);

    // Verificar si hay filtros activos
    const hasActiveFilters = useMemo(() => {
        return Object.values(filters).some(value => value !== undefined);
    }, [filters]);

    // Actualizar un filtro específico
    const setFilter = useCallback((key: FilterKey, value: string | null) => {
        const params = new URLSearchParams(searchParams);

        if (value === null || value === '') {
            params.delete(key);
        } else {
            params.set(key, value);
        }

        navigate(`?${params.toString()}`, { replace: true });
    }, [navigate, searchParams]);

    // Actualizar múltiples filtros a la vez
    const setFilters = useCallback((newFilters: Partial<DashboardFilters>) => {
        const params = new URLSearchParams(searchParams);

        Object.entries(newFilters).forEach(([key, value]) => {
            if (value === null || value === undefined || value === '') {
                params.delete(key);
            } else {
                params.set(key, value);
            }
        });

        navigate(`?${params.toString()}`, { replace: true });
    }, [navigate, searchParams]);

    // Limpiar todos los filtros
    const clearAllFilters = useCallback(() => {
        const params = new URLSearchParams(searchParams);

        // Mantener solo parámetros que no sean filtros (ej: tabs, modales)
        const keysToKeep = ['tab', 'modal', 'page', 'view', 'scenario', 'xai'];
        const newParams = new URLSearchParams();

        keysToKeep.forEach(key => {
            const value = params.get(key);
            if (value) {
                newParams.set(key, value);
            }
        });

        navigate(`?${newParams.toString()}`, { replace: true });
    }, [navigate, searchParams]);

    // Limpiar un filtro específico
    const clearFilter = useCallback((key: FilterKey) => {
        setFilter(key, null);
    }, [setFilter]);

    // Toggle de un filtro (útil para clicks repetidos)
    const toggleFilter = useCallback((key: FilterKey, value: string) => {
        const currentValue = filters[key];
        if (currentValue === value) {
            clearFilter(key);
        } else {
            setFilter(key, value);
        }
    }, [filters, clearFilter, setFilter]);

    return {
        filters,
        hasActiveFilters,
        setFilter,
        setFilters,
        clearFilter,
        clearAllFilters,
        toggleFilter,
    };
}
