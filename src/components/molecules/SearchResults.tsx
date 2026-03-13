import React from 'react';
import { Command } from 'lucide-react';
import { SearchResult } from '@/hooks/useSearch';

interface SearchResultsProps {
    results: SearchResult[];
    query: string;
    onSelect: (result: SearchResult) => void;
    isOpen: boolean;
}

const categoryIcons = {
    section: '📊',
    feature: '⚡',
    data: '📈',
    province: '📍',
};

const categoryLabels = {
    section: 'Sección',
    feature: 'Función',
    data: 'Datos',
    province: 'Provincia',
};

export function SearchResults({ results, query, onSelect, isOpen }: SearchResultsProps) {
    if (!isOpen || !query.trim()) return null;

    return (
        <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-lg border border-border bg-background shadow-lg">
            {results.length > 0 ? (
                <div className="max-h-[400px] overflow-y-auto">
                    {results.map((result) => (
                        <button
                            key={result.id}
                            onClick={() => onSelect(result)}
                            className="flex w-full items-start gap-3 border-b border-border/50 px-4 py-3 text-left transition-colors hover:bg-muted focus:bg-muted focus:outline-none last:border-0"
                        >
                            <div className="mt-0.5 flex h-8 w-8 items-center justify-center rounded bg-primary/10 text-lg">
                                {result.icon || categoryIcons[result.category]}
                            </div>
                            <div className="flex-1 space-y-1">
                                <div className="flex items-center gap-2">
                                    <h4 className="text-sm font-medium text-foreground">
                                        {result.title}
                                    </h4>
                                    <span className="rounded bg-muted px-1.5 py-0.5 text-xs text-muted-foreground">
                                        {categoryLabels[result.category]}
                                    </span>
                                </div>
                                <p className="text-xs text-muted-foreground">
                                    {result.description}
                                </p>
                            </div>
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                <Command className="h-3 w-3" />
                                <span>Enter</span>
                            </div>
                        </button>
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center gap-2 px-4 py-8 text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                        <Command className="h-6 w-6 text-muted-foreground" />
                    </div>
                    <p className="text-sm font-medium text-foreground">
                        No se encontraron resultados
                    </p>
                    <p className="text-xs text-muted-foreground">
                        Intenta con otros términos de búsqueda
                    </p>
                </div>
            )}

            <div className="flex items-center justify-between border-t border-border bg-muted/30 px-4 py-2 text-xs text-muted-foreground">
                <span>Usa ↑↓ para navegar</span>
                <span>Enter para seleccionar</span>
                <span>Esc para cerrar</span>
            </div>
        </div>
    );
}
