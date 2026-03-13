import { useState, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

export interface SearchResult {
    id: string;
    title: string;
    description: string;
    category: 'section' | 'feature' | 'data' | 'province';
    path?: string;
    icon?: string;
    keywords?: string[];
}

// Definición de elementos buscables
const searchableItems: SearchResult[] = [
    // Secciones
    {
        id: 'overview',
        title: 'Vista General',
        description: 'Análisis general y KPIs principales',
        category: 'section',
        path: '/overview',
        icon: '📊',
        keywords: ['general', 'kpi', 'indicadores', 'dashboard', 'resumen'],
    },
    {
        id: 'geographic',
        title: 'Análisis Geográfico',
        description: 'Mapas interactivos y análisis por provincias',
        category: 'section',
        path: '/geographic',
        icon: '🗺️',
        keywords: ['mapa', 'provincias', 'geografico', 'regional', 'ubicacion'],
    },
    {
        id: 'analysis',
        title: 'Correlación y Factores',
        description: 'Análisis de correlaciones y variables clave',
        category: 'section',
        path: '/analysis',
        icon: '🔍',
        keywords: ['correlacion', 'factores', 'variables', 'analisis', 'estadistica'],
    },
    {
        id: 'prediction',
        title: 'Centro de Predicción',
        description: 'Modelos predictivos y forecasting',
        category: 'section',
        path: '/prediction',
        icon: '🔮',
        keywords: ['prediccion', 'forecast', 'modelo', 'futuro', 'proyeccion'],
    },
    {
        id: 'scenarios',
        title: 'Laboratorio Prescriptivo',
        description: 'Simulación de escenarios y políticas',
        category: 'section',
        path: '/scenarios',
        icon: '⚗️',
        keywords: ['escenarios', 'simulacion', 'prescriptivo', 'politicas', 'laboratorio'],
    },
    {
        id: 'data',
        title: 'Repositorio de Datos',
        description: 'Exploración y descarga de datasets',
        category: 'section',
        path: '/data',
        icon: '📚',
        keywords: ['datos', 'dataset', 'repositorio', 'descarga', 'exploracion'],
    },

    // Features
    {
        id: 'export-excel',
        title: 'Exportar a Excel',
        description: 'Descargar datos en formato Excel (.xlsx)',
        category: 'feature',
        icon: '📗',
        keywords: ['excel', 'exportar', 'descargar', 'xlsx'],
    },
    {
        id: 'export-pdf',
        title: 'Exportar a PDF',
        description: 'Generar reportes en formato PDF',
        category: 'feature',
        icon: '📕',
        keywords: ['pdf', 'reporte', 'exportar', 'descargar'],
    },
    {
        id: 'dark-mode',
        title: 'Modo Oscuro',
        description: 'Cambiar entre tema claro y oscuro',
        category: 'feature',
        icon: '🌓',
        keywords: ['tema', 'oscuro', 'claro', 'dark', 'light'],
    },

    // Provincias
    {
        id: 'pichincha',
        title: 'Pichincha',
        description: 'Datos y análisis de la provincia de Pichincha',
        category: 'province',
        path: '/geographic?province=pichincha',
        icon: '📍',
        keywords: ['quito', 'pichincha', 'provincia'],
    },
    {
        id: 'guayas',
        title: 'Guayas',
        description: 'Datos y análisis de la provincia de Guayas',
        category: 'province',
        path: '/geographic?province=guayas',
        icon: '📍',
        keywords: ['guayaquil', 'guayas', 'provincia'],
    },
    {
        id: 'azuay',
        title: 'Azuay',
        description: 'Datos y análisis de la provincia de Azuay',
        category: 'province',
        path: '/geographic?province=azuay',
        icon: '📍',
        keywords: ['cuenca', 'azuay', 'provincia'],
    },
];

export function useSearch() {
    const [query, setQuery] = useState('');
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();

    // Filtrar resultados basados en el query
    const results = useMemo(() => {
        if (!query.trim()) return [];

        const searchTerm = query.toLowerCase().trim();

        return searchableItems
            .filter((item) => {
                const titleMatch = item.title.toLowerCase().includes(searchTerm);
                const descriptionMatch = item.description.toLowerCase().includes(searchTerm);
                const keywordsMatch = item.keywords?.some((keyword) =>
                    keyword.toLowerCase().includes(searchTerm)
                );

                return titleMatch || descriptionMatch || keywordsMatch;
            })
            .slice(0, 8); // Limitar a 8 resultados
    }, [query]);

    // Navegar a un resultado
    const selectResult = useCallback(
        (result: SearchResult) => {
            if (result.path) {
                navigate(result.path);
            }
            setQuery('');
            setIsOpen(false);
        },
        [navigate]
    );

    // Limpiar búsqueda
    const clear = useCallback(() => {
        setQuery('');
    }, []);

    return {
        query,
        setQuery,
        results,
        isOpen,
        setIsOpen,
        selectResult,
        clear,
    };
}
