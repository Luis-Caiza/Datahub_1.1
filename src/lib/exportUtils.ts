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

/**
 * Export data to Excel format (.xlsx)
 */
export const exportToExcel = async (data: any[], filename: string, sheetName: string = 'Datos') => {
    try {
        if (!data || data.length === 0) {
            toast.error('No hay datos para exportar');
            return;
        }

        // Dynamically import xlsx to reduce bundle size
        const XLSX = await import('xlsx');

        // Create worksheet from data
        const worksheet = XLSX.utils.json_to_sheet(data);

        // Auto-size columns
        const maxWidth = 50;
        const columnWidths = Object.keys(data[0]).map(key => {
            const maxLength = Math.max(
                key.length,
                ...data.map(row => String(row[key] || '').length)
            );
            return { wch: Math.min(maxLength + 2, maxWidth) };
        });
        worksheet['!cols'] = columnWidths;

        // Create workbook and add worksheet
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);

        // Generate Excel file and trigger download
        XLSX.writeFile(workbook, `${filename}.xlsx`);

        toast.success('Datos exportados correctamente', {
            description: `Archivo: ${filename}.xlsx`
        });
    } catch (error) {
        console.error('Error exporting to Excel:', error);
        toast.error('Error al exportar a Excel');
    }
};

/**
 * Export element to PDF
 */
export const exportToPDF = async (elementId: string, filename: string, options?: {
    orientation?: 'portrait' | 'landscape';
    format?: 'a4' | 'letter';
    title?: string;
}) => {
    try {
        const element = document.getElementById(elementId);

        if (!element) {
            toast.error('Elemento no encontrado');
            return;
        }

        toast.loading('Generando PDF...', { id: 'pdf-loading' });

        // Dynamically import libraries
        const [jsPDF, html2canvas] = await Promise.all([
            import('jspdf').then(m => m.default),
            import('html2canvas').then(m => m.default)
        ]);

        // Capture element as canvas
        const canvas = await html2canvas(element, {
            scale: 2,
            useCORS: true,
            logging: false,
            backgroundColor: '#ffffff',
        });

        const imgData = canvas.toDataURL('image/png');
        const imgWidth = canvas.width;
        const imgHeight = canvas.height;

        // Create PDF
        const orientation = options?.orientation || 'portrait';
        const format = options?.format || 'a4';
        const pdf = new jsPDF({
            orientation,
            unit: 'mm',
            format,
        });

        // Calculate dimensions to fit page
        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();
        const ratio = Math.min(pageWidth / imgWidth, pageHeight / imgHeight);
        const finalWidth = imgWidth * ratio;
        const finalHeight = imgHeight * ratio;

        // Add title if provided
        if (options?.title) {
            pdf.setFontSize(16);
            pdf.text(options.title, pageWidth / 2, 15, { align: 'center' });
            pdf.addImage(imgData, 'PNG', 0, 25, finalWidth, finalHeight);
        } else {
            pdf.addImage(imgData, 'PNG', 0, 0, finalWidth, finalHeight);
        }

        // Add metadata
        pdf.setProperties({
            title: options?.title || filename,
            subject: 'Reporte generado desde Analytics Dashboard',
            author: 'Analytics Dashboard',
            creator: 'Data Hub Ecuador'
        });

        // Save PDF
        pdf.save(`${filename}.pdf`);

        toast.success('PDF generado correctamente', {
            id: 'pdf-loading',
            description: `Archivo: ${filename}.pdf`
        });
    } catch (error) {
        console.error('Error exporting to PDF:', error);
        toast.error('Error al generar PDF', { id: 'pdf-loading' });
    }
};

/**
 * Export multiple charts/sections to a single PDF report
 */
export const exportMultiPagePDF = async (
    sections: { elementId: string; title?: string }[],
    filename: string,
    options?: {
        orientation?: 'portrait' | 'landscape';
        format?: 'a4' | 'letter';
        coverTitle?: string;
        coverSubtitle?: string;
    }
) => {
    try {
        if (sections.length === 0) {
            toast.error('No hay secciones para exportar');
            return;
        }

        toast.loading('Generando reporte PDF...', { id: 'pdf-report-loading' });

        const [jsPDF, html2canvas] = await Promise.all([
            import('jspdf').then(m => m.default),
            import('html2canvas').then(m => m.default)
        ]);

        const orientation = options?.orientation || 'portrait';
        const format = options?.format || 'a4';
        const pdf = new jsPDF({
            orientation,
            unit: 'mm',
            format,
        });

        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();

        // Add cover page if title provided
        if (options?.coverTitle) {
            pdf.setFontSize(24);
            pdf.text(options.coverTitle, pageWidth / 2, pageHeight / 3, { align: 'center' });

            if (options?.coverSubtitle) {
                pdf.setFontSize(14);
                pdf.text(options.coverSubtitle, pageWidth / 2, pageHeight / 3 + 15, { align: 'center' });
            }

            pdf.setFontSize(10);
            pdf.text(`Generado: ${new Date().toLocaleDateString('es-EC')}`, pageWidth / 2, pageHeight / 3 + 30, { align: 'center' });

            pdf.addPage();
        }

        // Add each section
        for (let i = 0; i < sections.length; i++) {
            const section = sections[i];
            const element = document.getElementById(section.elementId);

            if (!element) {
                console.warn(`Element ${section.elementId} not found, skipping...`);
                continue;
            }

            // Capture element
            const canvas = await html2canvas(element, {
                scale: 2,
                useCORS: true,
                logging: false,
                backgroundColor: '#ffffff',
            });

            const imgData = canvas.toDataURL('image/png');
            const imgWidth = canvas.width;
            const imgHeight = canvas.height;

            // Calculate dimensions
            const ratio = Math.min((pageWidth - 20) / imgWidth, (pageHeight - 40) / imgHeight);
            const finalWidth = imgWidth * ratio;
            const finalHeight = imgHeight * ratio;

            // Add section title
            if (section.title) {
                pdf.setFontSize(14);
                pdf.text(section.title, 10, 15);
            }

            // Add image
            pdf.addImage(imgData, 'PNG', 10, section.title ? 25 : 10, finalWidth, finalHeight);

            // Add page number at bottom
            pdf.setFontSize(8);
            pdf.text(`Página ${i + 1} de ${sections.length}`, pageWidth / 2, pageHeight - 10, { align: 'center' });

            // Add new page if not last section
            if (i < sections.length - 1) {
                pdf.addPage();
            }
        }

        // Save PDF
        pdf.save(`${filename}.pdf`);

        toast.success('Reporte PDF generado correctamente', {
            id: 'pdf-report-loading',
            description: `Archivo: ${filename}.pdf con ${sections.length} secciones`
        });
    } catch (error) {
        console.error('Error generating PDF report:', error);
        toast.error('Error al generar reporte PDF', { id: 'pdf-report-loading' });
    }
};
