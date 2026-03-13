import { useState } from 'react';
import { Download, Image, FileSpreadsheet, Share2, FileImage, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { exportToPNG, exportToJPG, exportToSVG, exportToCSV, exportToExcel, exportToPDF, shareURL } from '@/lib/exportUtils';

interface ExportButtonProps {
    elementId?: string;
    data?: any[];
    filename: string;
    showChartExport?: boolean;
    showDataExport?: boolean;
    showShare?: boolean;
    variant?: 'default' | 'outline' | 'ghost';
    size?: 'default' | 'sm' | 'lg' | 'icon';
}

export function ExportButton({
    elementId,
    data,
    filename,
    showChartExport = true,
    showDataExport = true,
    showShare = true,
    variant = 'outline',
    size = 'sm',
}: ExportButtonProps) {
    const [open, setOpen] = useState(false);

    const handleExportPNG = () => {
        if (elementId) {
            exportToPNG(elementId, filename);
            setOpen(false);
        }
    };

    const handleExportJPG = () => {
        if (elementId) {
            exportToJPG(elementId, filename);
            setOpen(false);
        }
    };

    const handleExportSVG = () => {
        if (elementId) {
            exportToSVG(elementId, filename);
            setOpen(false);
        }
    };

    const handleExportCSV = () => {
        if (data) {
            exportToCSV(data, filename);
            setOpen(false);
        }
    };

    const handleExportExcel = () => {
        if (data) {
            exportToExcel(data, filename);
            setOpen(false);
        }
    };

    const handleExportPDF = () => {
        if (elementId) {
            exportToPDF(elementId, filename, { title: filename });
            setOpen(false);
        }
    };

    const handleShare = () => {
        shareURL();
        setOpen(false);
    };

    return (
        <DropdownMenu open={open} onOpenChange={setOpen}>
            <DropdownMenuTrigger asChild>
                <Button variant={variant} size={size} className="gap-2">
                    <Download className="h-4 w-4" />
                    <span className="hidden sm:inline">Exportar</span>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
                {showChartExport && elementId && (
                    <>
                        <DropdownMenuLabel>Exportar Gráfico</DropdownMenuLabel>
                        <DropdownMenuItem onClick={handleExportPNG} className="gap-2">
                            <Image className="h-4 w-4" />
                            Guardar como PNG
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={handleExportJPG} className="gap-2">
                            <FileImage className="h-4 w-4" />
                            Guardar como JPG
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={handleExportSVG} className="gap-2">
                            <FileImage className="h-4 w-4" />
                            Guardar como SVG
                        </DropdownMenuItem>
                    </>
                )}

                {showChartExport && showDataExport && elementId && data && (
                    <DropdownMenuSeparator />
                )}

                {showDataExport && data && (
                    <>
                        {!showChartExport && <DropdownMenuLabel>Exportar Datos</DropdownMenuLabel>}
                        <DropdownMenuItem onClick={handleExportCSV} className="gap-2">
                            <FileSpreadsheet className="h-4 w-4" />
                            Exportar a CSV
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={handleExportExcel} className="gap-2">
                            <FileSpreadsheet className="h-4 w-4 text-green-600" />
                            Exportar a Excel
                        </DropdownMenuItem>
                    </>
                )}

                {showChartExport && elementId && (
                    <>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={handleExportPDF} className="gap-2">
                            <FileText className="h-4 w-4 text-red-600" />
                            Exportar a PDF
                        </DropdownMenuItem>
                    </>
                )}

                {showShare && (showChartExport || showDataExport) && (
                    <>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={handleShare} className="gap-2">
                            <Share2 className="h-4 w-4" />
                            Compartir enlace
                        </DropdownMenuItem>
                    </>
                )}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
