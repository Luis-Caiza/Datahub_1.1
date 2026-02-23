import { useEffect, useState, useCallback, lazy, Suspense } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import type { EcuadorProvinceProperties } from '@/hooks/useEcuadorGeoJSON';

// Fix for default marker icons in Leaflet with Vite
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

export type MapIndicatorType = 'poblacion' | 'densidad' | 'pobreza' | 'analfabetismo' | 'seguridad';

interface IndicatorConfig {
  label: string;
  field: 'pob_tot' | 'densidad' | 'pobres_nbi' | 'analfabeti' | 'seguridad';
  colorScale: string[];
  format: (value: number) => string;
  ranges: number[];
  calculated?: boolean;
}

export const indicatorConfigs: Record<MapIndicatorType, IndicatorConfig> = {
  poblacion: {
    label: 'Población Total',
    field: 'pob_tot',
    colorScale: ['#eff6ff', '#bfdbfe', '#60a5fa', '#2563eb', '#1e40af'],
    format: (v) => `${(v / 1000000).toFixed(2)}M habitantes`,
    ranges: [200000, 500000, 1000000, 2000000],
  },
  densidad: {
    label: 'Densidad Poblacional',
    field: 'densidad',
    colorScale: ['#ecfdf5', '#a7f3d0', '#34d399', '#059669', '#064e3b'],
    format: (v) => `${v.toFixed(1)} hab/km²`,
    ranges: [20, 50, 100, 200],
  },
  pobreza: {
    label: 'Pobreza (NBI)',
    field: 'pobres_nbi',
    colorScale: ['#fef3c7', '#fcd34d', '#f59e0b', '#d97706', '#92400e'],
    format: (v) => `${(v / 1000).toFixed(0)}K personas`,
    ranges: [50000, 150000, 400000, 800000],
  },
  analfabetismo: {
    label: 'Analfabetismo',
    field: 'analfabeti',
    colorScale: ['#fce7f3', '#f9a8d4', '#ec4899', '#be185d', '#831843'],
    format: (v) => `${v.toFixed(1)}%`,
    ranges: [5, 8, 12, 18],
  },
  seguridad: {
    label: 'Índice de Seguridad',
    field: 'seguridad',
    colorScale: ['#fee2e2', '#fca5a5', '#f87171', '#dc2626', '#991b1b'],
    format: (v) => `${v.toFixed(1)}/100`,
    ranges: [30, 50, 65, 80],
    calculated: true,
  },
};

interface EcuadorMapProps {
  indicator: MapIndicatorType;
  geoData: GeoJSON.FeatureCollection | null;
  loading: boolean;
  onProvinceSelect?: (province: EcuadorProvinceProperties | null) => void;
  className?: string;
}

// Lazy load the map inner component to avoid SSR/hydration issues with react-leaflet
const MapInner = lazy(() => import('./EcuadorMapInner'));

export function EcuadorMap({ indicator, geoData, loading, onProvinceSelect, className }: EcuadorMapProps) {
  const config = indicatorConfigs[indicator];

  if (loading) {
    return (
      <Card className={className}>
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-heading">Mapa Coroplético</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Skeleton className="h-[500px] w-full rounded-b-lg" />
        </CardContent>
      </Card>
    );
  }

  if (!geoData) {
    return (
      <Card className={className}>
        <CardContent className="h-[500px] flex items-center justify-center">
          <p className="text-destructive">Error al cargar el mapa</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={className}>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-heading">Mapa Coroplético</CardTitle>
          <Badge variant="secondary">{config.label}</Badge>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="relative h-[500px] w-full overflow-hidden rounded-b-lg">
          <Suspense fallback={<Skeleton className="h-full w-full" />}>
            <MapInner
              indicator={indicator}
              geoData={geoData}
              config={config}
              onProvinceSelect={onProvinceSelect}
            />
          </Suspense>
        </div>
      </CardContent>
    </Card>
  );
}
