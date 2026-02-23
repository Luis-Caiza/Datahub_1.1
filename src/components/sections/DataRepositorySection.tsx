import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Database, Search, Download, Filter, ExternalLink, CheckCircle2, Clock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { DownloadModal } from '@/components/organisms/DownloadModal';
import { openDatasets } from '@/data/ecuadorMockData';

type DataStatus = 'all' | 'processed' | 'unprocessed';

// Add processing status to datasets
const datasetsWithStatus = openDatasets.map((dataset, idx) => ({
  ...dataset,
  procesado: idx < 3, // First 3 are processed, rest unprocessed for demo
}));

export function DataRepositorySection() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [dataStatus, setDataStatus] = useState<DataStatus>('all');
  const [downloadModal, setDownloadModal] = useState<{
    open: boolean;
    datasetName: string;
    datasetId: string;
    format: string;
  }>({ open: false, datasetName: '', datasetId: '', format: '' });

  const categories = [...new Set(openDatasets.map(d => d.categoria))];

  // Leer query params al cargar
  useEffect(() => {
    const category = searchParams.get('category');
    const status = searchParams.get('status');
    const modal = searchParams.get('modal');
    const datasetId = searchParams.get('dataset');

    if (category) setSelectedCategory(category);
    if (status && (status === 'all' || status === 'processed' || status === 'unprocessed')) {
      setDataStatus(status as DataStatus);
    }
    if (modal === 'download' && datasetId) {
      const dataset = datasetsWithStatus.find(d => d.id === datasetId);
      if (dataset) {
        setDownloadModal({
          open: true,
          datasetName: dataset.nombre,
          datasetId: dataset.id,
          format: dataset.formato[0]
        });
      }
    }
  }, [searchParams]);

  const filteredDatasets = datasetsWithStatus.filter(dataset => {
    const matchesSearch = dataset.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dataset.descripcion.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || dataset.categoria === selectedCategory;
    const matchesStatus = dataStatus === 'all' ||
      (dataStatus === 'processed' && dataset.procesado) ||
      (dataStatus === 'unprocessed' && !dataset.procesado);
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const handleDownload = (datasetId: string, datasetName: string, format: string) => {
    setDownloadModal({ open: true, datasetId, datasetName, format });
    const params = new URLSearchParams(searchParams);
    params.set('modal', 'download');
    params.set('dataset', datasetId);
    navigate(`/data?${params.toString()}`);
  };

  const handleCloseModal = () => {
    setDownloadModal({ open: false, datasetId: '', datasetName: '', format: '' });
    const params = new URLSearchParams(searchParams);
    params.delete('modal');
    params.delete('dataset');
    navigate(`/data?${params.toString()}`);
  };

  const processedCount = datasetsWithStatus.filter(d => d.procesado).length;
  const unprocessedCount = datasetsWithStatus.filter(d => !d.procesado).length;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Section Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-heading font-semibold">Repositorio de Datos</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Datos abiertos del Ecuador para descarga y análisis
          </p>
        </div>
        <Badge variant="secondary">
          <Database className="mr-1 h-3 w-3" />
          Open Data
        </Badge>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Buscar datasets..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
            data-maze="search-datasets"
            data-maze-label="Search Datasets"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          <Button
            variant={!selectedCategory ? 'default' : 'secondary'}
            onClick={() => {
              setSelectedCategory(null);
              navigate('/data');
            }}
            className="gap-2"
            data-maze="filter-all"
            data-maze-label="Filter All Categories"
          >
            <Filter className="h-4 w-4" />
            Todos
          </Button>
          {categories.map(cat => (
            <Button
              key={cat}
              variant={selectedCategory === cat ? 'default' : 'secondary'}
              onClick={() => {
                setSelectedCategory(cat);
                navigate(`/data?category=${encodeURIComponent(cat)}`);
              }}
              data-maze="filter-category"
              data-maze-label={`Filter ${cat}`}
            >
              {cat}
            </Button>
          ))}
        </div>
      </div>

      {/* Data Status Filter */}
      <div className="flex gap-2 flex-wrap">
        <Button
          variant={dataStatus === 'all' ? 'default' : 'outline'}
          onClick={() => {
            setDataStatus('all');
            const params = new URLSearchParams(searchParams);
            params.delete('status');
            navigate(`/data?${params.toString()}`);
          }}
          size="sm"
          className="gap-2"
          data-maze="status-all"
          data-maze-label="Show All Datasets"
        >
          <Database className="h-4 w-4" />
          Todos ({datasetsWithStatus.length})
        </Button>
        <Button
          variant={dataStatus === 'processed' ? 'default' : 'outline'}
          onClick={() => {
            setDataStatus('processed');
            const params = new URLSearchParams(searchParams);
            params.set('status', 'processed');
            navigate(`/data?${params.toString()}`);
          }}
          size="sm"
          className="gap-2"
          data-maze="status-processed"
          data-maze-label="Show Processed Data"
        >
          <CheckCircle2 className="h-4 w-4" />
          Datos Procesados ({processedCount})
        </Button>
        <Button
          variant={dataStatus === 'unprocessed' ? 'default' : 'outline'}
          onClick={() => {
            setDataStatus('unprocessed');
            const params = new URLSearchParams(searchParams);
            params.set('status', 'unprocessed');
            navigate(`/data?${params.toString()}`);
          }}
          size="sm"
          className="gap-2"
          data-maze="status-unprocessed"
          data-maze-label="Show Unprocessed Data"
        >
          <Clock className="h-4 w-4" />
          Datos No Procesados ({unprocessedCount})
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-4">
        <Card data-maze="kpi-card" data-maze-label="Total Datasets">
          <CardContent className="p-4">
            <p className="text-2xl font-bold">{openDatasets.length}</p>
            <p className="text-sm text-muted-foreground">Datasets disponibles</p>
          </CardContent>
        </Card>
        <Card data-maze="kpi-card" data-maze-label="Total Records">
          <CardContent className="p-4">
            <p className="text-2xl font-bold">{(openDatasets.reduce((a, d) => a + d.registros, 0) / 1000).toFixed(0)}K</p>
            <p className="text-sm text-muted-foreground">Registros totales</p>
          </CardContent>
        </Card>
        <Card data-maze="kpi-card" data-maze-label="Total Categories">
          <CardContent className="p-4">
            <p className="text-2xl font-bold">{categories.length}</p>
            <p className="text-sm text-muted-foreground">Categorías</p>
          </CardContent>
        </Card>
        <Card data-maze="kpi-card" data-maze-label="Export Formats">
          <CardContent className="p-4">
            <p className="text-2xl font-bold">3</p>
            <p className="text-sm text-muted-foreground">Formatos de exportación</p>
          </CardContent>
        </Card>
      </div>

      {/* Datasets Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Dataset</TableHead>
                <TableHead className="hidden sm:table-cell">Categoría</TableHead>
                <TableHead className="hidden md:table-cell">Estado</TableHead>
                <TableHead className="hidden md:table-cell">Registros</TableHead>
                <TableHead className="hidden lg:table-cell">Actualización</TableHead>
                <TableHead>Descargar</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredDatasets.map((dataset) => (
                <TableRow key={dataset.id}>
                  <TableCell>
                    <div className="space-y-1">
                      <p className="font-medium text-sm">{dataset.nombre}</p>
                      <p className="text-xs text-muted-foreground line-clamp-1">{dataset.descripcion}</p>
                      <p className="text-xs text-muted-foreground">Fuente: {dataset.fuente}</p>
                    </div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <Badge variant="secondary">{dataset.categoria}</Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {dataset.procesado ? (
                      <Badge variant="success" className="gap-1">
                        <CheckCircle2 className="h-3 w-3" />
                        Procesado
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="gap-1">
                        <Clock className="h-3 w-3" />
                        No procesado
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    <span className="text-sm font-medium">{dataset.registros.toLocaleString()}</span>
                  </TableCell>
                  <TableCell className="hidden lg:table-cell">
                    <span className="text-sm text-muted-foreground">{dataset.ultimaActualizacion}</span>
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="default"
                      size="sm"
                      onClick={() => handleDownload(dataset.id, dataset.nombre, dataset.formato[0])}
                      className="gap-2"
                      data-maze="download-dataset"
                      data-maze-label={`Download ${dataset.nombre}`}
                    >
                      <Download className="h-4 w-4" />
                      Descargar
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          {filteredDatasets.length === 0 && (
            <div className="p-8 text-center">
              <Database className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
              <p className="text-muted-foreground">No se encontraron datasets</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Download Modal */}
      <DownloadModal
        open={downloadModal.open}
        onOpenChange={(open) => {
          if (!open) {
            handleCloseModal();
          }
        }}
        datasetName={downloadModal.datasetName}
        datasetId={downloadModal.datasetId}
        format={downloadModal.format}
      />
    </motion.div>
  );
}
