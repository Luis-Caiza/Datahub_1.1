import { toPng, toJpeg, toSvg } from 'html-to-image';
import { toast } from '@/components/ui/sonner';

/**
 * Export data to CSV format
 */
export const exportToCSV = (data: any[], filename: string) => {
    try {
        if (!data || data.length === 0) {
            toast.error('No hay datos para exportar');
            return;
        }

        // Get headers from first object
        const headers = Object.keys(data[0]);

        // Create CSV content
        const csvContent = [
            headers.join(','), // Header row
            ...data.map(row =>
                headers.map(header => {
                    const value = row[header];
                    // Handle values with commas or quotes
                    if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
                        return `"${value.replace(/"/g, '""')}"`;
                    }
                    return value ?? '';
                }).join(',')
            )
        ].join('\n');

        // Create blob and download
        const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);

        link.setAttribute('href', url);
        link.setAttribute('download', `${filename}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        toast.success('Datos exportados correctamente', {
            description: `Archivo: ${filename}.csv`
        });
    } catch (error) {
        console.error('Error exporting to CSV:', error);
        toast.error('Error al exportar datos');
    }
};

/**
 * Export chart/element to PNG image
 */
export const exportToPNG = async (elementId: string, filename: string) => {
    try {
        const element = document.getElementById(elementId);

        if (!element) {
            toast.error('Elemento no encontrado');
            return;
        }

        toast.loading('Generando imagen...', { id: 'export-loading' });

        const dataUrl = await toPng(element, {
            quality: 0.95,
            pixelRatio: 2, // Higher quality
            backgroundColor: '#ffffff',
        });

        const link = document.createElement('a');
        link.download = `${filename}.png`;
        link.href = dataUrl;
        link.click();

        toast.success('Gráfico exportado correctamente', {
            id: 'export-loading',
            description: `Archivo: ${filename}.png`
        });
    } catch (error) {
        console.error('Error exporting to PNG:', error);
        toast.error('Error al exportar gráfico', { id: 'export-loading' });
    }
};

/**
 * Export chart/element to JPG image
 */
export const exportToJPG = async (elementId: string, filename: string) => {
    try {
        const element = document.getElementById(elementId);

        if (!element) {
            toast.error('Elemento no encontrado');
            return;
        }

        toast.loading('Generando imagen...', { id: 'export-loading' });

        const dataUrl = await toJpeg(element, {
            quality: 0.95,
            pixelRatio: 2,
            backgroundColor: '#ffffff',
        });

        const link = document.createElement('a');
        link.download = `${filename}.jpg`;
        link.href = dataUrl;
        link.click();

        toast.success('Gráfico exportado correctamente', {
            id: 'export-loading',
            description: `Archivo: ${filename}.jpg`
        });
    } catch (error) {
        console.error('Error exporting to JPG:', error);
        toast.error('Error al exportar gráfico', { id: 'export-loading' });
    }
};

/**
 * Export chart/element to SVG
 */
export const exportToSVG = async (elementId: string, filename: string) => {
    try {
        const element = document.getElementById(elementId);

        if (!element) {
            toast.error('Elemento no encontrado');
            return;
        }

        toast.loading('Generando imagen...', { id: 'export-loading' });

        const dataUrl = await toSvg(element, {
            backgroundColor: '#ffffff',
        });

        const link = document.createElement('a');
        link.download = `${filename}.svg`;
        link.href = dataUrl;
        link.click();

        toast.success('Gráfico exportado correctamente', {
            id: 'export-loading',
            description: `Archivo: ${filename}.svg`
        });
    } catch (error) {
        console.error('Error exporting to SVG:', error);
        toast.error('Error al exportar gráfico', { id: 'export-loading' });
    }
};

/**
 * Copy data to clipboard
 */
export const copyToClipboard = async (text: string) => {
    try {
        await navigator.clipboard.writeText(text);
        toast.success('Copiado al portapapeles');
    } catch (error) {
        console.error('Error copying to clipboard:', error);
        toast.error('Error al copiar');
    }
};

/**
 * Share URL with query parameters
 */
export const shareURL = (params?: Record<string, string>) => {
    try {
        const url = new URL(window.location.href);

        if (params) {
            Object.entries(params).forEach(([key, value]) => {
                url.searchParams.set(key, value);
            });
        }

        navigator.clipboard.writeText(url.toString());
        toast.success('URL copiada al portapapeles', {
            description: 'Comparte este enlace con otros usuarios'
        });
    } catch (error) {
        console.error('Error sharing URL:', error);
        toast.error('Error al compartir');
    }
};
