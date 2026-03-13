import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface DashboardFilters {
    province?: string;
    year?: string;
    indicator?: string;
    region?: string;
    nivel?: string;
    variable?: string;
}

interface DashboardState {
    filters: DashboardFilters;
    setFilter: (key: keyof DashboardFilters, value: string | null) => void;
    setFilters: (filters: Partial<DashboardFilters>) => void;
    clearAllFilters: () => void;
    clearFilter: (key: keyof DashboardFilters) => void;
    toggleFilter: (key: keyof DashboardFilters, value: string) => void;
}

export const useDashboardStore = create<DashboardState>()(
    persist(
        (set, get) => ({
            filters: {},

            setFilter: (key, value) =>
                set((state) => ({
                    filters: {
                        ...state.filters,
                        [key]: value === null ? undefined : value,
                    },
                })),

            setFilters: (newFilters) =>
                set((state) => ({
                    filters: {
                        ...state.filters,
                        ...Object.fromEntries(
                            Object.entries(newFilters).map(([k, v]) => [k, v === null ? undefined : v])
                        ),
                    },
                })),

            clearAllFilters: () => set({ filters: {} }),

            clearFilter: (key) =>
                set((state) => {
                    const newFilters = { ...state.filters };
                    delete newFilters[key];
                    return { filters: newFilters };
                }),

            toggleFilter: (key, value) => {
                const currentValue = get().filters[key];
                if (currentValue === value) {
                    get().clearFilter(key);
                } else {
                    get().setFilter(key, value);
                }
            },
        }),
        {
            name: 'dashboard-storage',
            partialize: (state) => ({ filters: state.filters }),
        }
    )
);
