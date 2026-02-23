import { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { MapPin, TrendingUp, DollarSign, Users, BookOpen, Layers2, Shield } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { TimeSelector } from '@/components/molecules/TimeSelector';
import { EcuadorMap, MapIndicatorType, indicatorConfigs } from '@/components/organisms/EcuadorMap';
import { useEcuadorGeoJSON, EcuadorProvinceProperties } from '@/hooks/useEcuadorGeoJSON';
import { clusterPoblacional, regionesEcuador } from '@/data/ecuadorMockData';

type TimePeriod = 'past' | 'present' | 'future';

const indicatorIcons = {
  poblacion: Users,
  densidad: MapPin,
  pobreza: DollarSign,
  analfabetismo: BookOpen,
  seguridad: Shield,
};

// Helper to get cluster for a province
function getClusterForProvince(provinceName: string) {
  for (const cluster of clusterPoblacional) {
    if (cluster.provincias.some(p => p.toLowerCase() === provinceName.toLowerCase())) {
      return cluster;
    }
  }
  return null;
}

// Helper to get region for a province
function getRegionForProvince(provinceName: string) {
  for (const [key, region] of Object.entries(regionesEcuador)) {
    if (region.provincias.some(p => p.toLowerCase() === provinceName.toLowerCase())) {
      return { key, ...region };
    }
  }
  return null;
}

// Profile data based on cluster
const clusterProfiles: Record<string, { ingreso: string; educacion: number; salud: number; empleo: number }> = {
  'Urbano Desarrollado': { ingreso: 'Alto', educacion: 92, salud: 95, empleo: 91 },
  'Urbano Emergente': { ingreso: 'Medio', educacion: 72, salud: 78, empleo: 76 },
  'Rural Agrícola': { ingreso: 'Bajo-Medio', educacion: 55, salud: 62, empleo: 68 },
  'Vulnerable': { ingreso: 'Bajo', educacion: 38, salud: 48, empleo: 42 },
};

export function GeographicSection() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { data: ecuadorGeoJSON, loading } = useEcuadorGeoJSON();
  const [activeIndicator, setActiveIndicator] = useState<MapIndicatorType>('poblacion');
  const [selectedProvince, setSelectedProvince] = useState<EcuadorProvinceProperties | null>(null);
  const [timePeriod, setTimePeriod] = useState<TimePeriod>('present');

  // Read query params on mount
  useEffect(() => {
    const indicator = searchParams.get('indicator') as MapIndicatorType | null;
    const period = searchParams.get('period') as TimePeriod | null;
    const province = searchParams.get('province');

    if (indicator && ['poblacion', 'densidad', 'pobreza', 'analfabetismo', 'seguridad'].includes(indicator)) {
      setActiveIndicator(indicator);
    }
    if (period && ['past', 'present', 'future'].includes(period)) {
      setTimePeriod(period);
    }
    if (province && ecuadorGeoJSON?.features) {
      const found = ecuadorGeoJSON.features.find(f => f.properties.nombre === province);
      if (found) setSelectedProvince(found.properties);
    }
  }, [searchParams, ecuadorGeoJSON]);

  // Navigation helpers
  const updateURL = (updates: { indicator?: string; period?: string; province?: string }) => {
    const params = new URLSearchParams(searchParams);
    if (updates.indicator) params.set('indicator', updates.indicator);
    if (updates.period) params.set('period', updates.period);
    if (updates.province) {
      params.set('province', updates.province);
    } else if (updates.province === '') {
      params.delete('province');
    }
    navigate(`/geographic?${params.toString()}`);
  };

  const config = indicatorConfigs[activeIndicator];
  const Icon = indicatorIcons[activeIndicator];

  const sortedProvinces = ecuadorGeoJSON?.features
    ? [...ecuadorGeoJSON.features]
      .sort((a, b) => {
        const valA = a.properties[config.field] as number;
        const valB = b.properties[config.field] as number;
        if (activeIndicator === 'analfabetismo') return valA - valB;
        return valB - valA;
      })
      .slice(0, 5)
    : [];

  const getMaxValue = () => {
    if (!ecuadorGeoJSON?.features) return 1;
    const values = ecuadorGeoJSON.features.map(f => f.properties[config.field] as number);
    return Math.max(...values);
  };

  const formatValue = (value: number) => config.format(value);

  // Get cluster and region info for selected province
  const provinceCluster = useMemo(() => {
    if (!selectedProvince) return null;
    return getClusterForProvince(selectedProvince.nombre);
  }, [selectedProvince]);

  const provinceRegion = useMemo(() => {
    if (!selectedProvince) return null;
    return getRegionForProvince(selectedProvince.nombre);
  }, [selectedProvince]);

  const clusterProfile = provinceCluster ? clusterProfiles[provinceCluster.cluster] : null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Section Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="lg:max-w-md">
          <h2 className="text-2xl font-heading font-bold">Análisis Geográfico</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Visualización espacial de indicadores por provincia
          </p>
          <p className="mt-2 text-xs font-medium text-foreground/80">
            🗺️ Explora datos socioeconómicos distribuidos geográficamente en todo Ecuador
          </p>
        </div>
        <div className="flex items-center gap-3 flex-wrap lg:justify-end">
          <Select
            value={activeIndicator}
            onValueChange={(v) => {
              setActiveIndicator(v as MapIndicatorType);
              updateURL({ indicator: v });
            }}
            data-maze="geographic-indicator-select"
          >
            <SelectTrigger className="w-[200px] bg-card border shadow-sm">
              <SelectValue placeholder="Indicador" />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(indicatorConfigs).map(([key, cfg]) => {
                const IconComp = indicatorIcons[key as MapIndicatorType];
                return (
                  <SelectItem key={key} value={key}>
                    <span className="flex items-center gap-2">
                      <IconComp className="h-4 w-4" />
                      {cfg.label}
                    </span>
                  </SelectItem>
                );
              })}
            </SelectContent>
          </Select>
          <TimeSelector
            value={timePeriod}
            onChange={(period) => {
              setTimePeriod(period);
              updateURL({ period });
            }}
            data-maze="geographic-period-selector"
          />
          <Badge variant="secondary" className="h-9 px-3">
            <MapPin className="mr-1 h-3 w-3" />
            Ecuador
          </Badge>
        </div>
      </div>

      {/* Full-width map with overlay panels */}
      <div className="relative">
        <EcuadorMap
          indicator={activeIndicator}
          geoData={ecuadorGeoJSON as GeoJSON.FeatureCollection | null}
          loading={loading}
          onProvinceSelect={(province) => {
            setSelectedProvince(province);
            if (province) {
              updateURL({ province: province.nombre });
            }
          }}
          className="w-full [&_.relative]:h-[650px]"
        />

        {/* Floating Top Provinces Panel - top-right */}
        <div className="absolute top-14 right-3 z-[1000] w-72 max-h-[280px] overflow-y-auto">
          <Card className="bg-background/90 backdrop-blur-md shadow-xl border-border/60">
            <CardHeader className="pb-2 pt-3 px-4">
              <CardTitle className="text-sm flex items-center gap-2">
                <TrendingUp className="h-3.5 w-3.5 text-primary" />
                Top 5 - {config.label}
              </CardTitle>
            </CardHeader>
            <CardContent className="px-4 pb-3">
              {loading ? (
                <div className="space-y-2">
                  {[...Array(5)].map((_, i) => (
                    <Skeleton key={i} className="h-6 w-full" />
                  ))}
                </div>
              ) : (
                <div className="space-y-2">
                  {sortedProvinces.map((feature, idx) => {
                    const value = feature.properties[config.field] as number;
                    const maxVal = getMaxValue();
                    return (
                      <div
                        key={feature.properties.id_prov}
                        className="flex items-center gap-2 cursor-pointer hover:bg-secondary/50 rounded p-1 -mx-1 transition-colors"
                        onClick={() => {
                          setSelectedProvince(feature.properties);
                          updateURL({ province: feature.properties.nombre });
                        }}
                        data-maze="top-province-item"
                        data-maze-label={feature.properties.nombre}
                      >
                        <span className="text-xs font-medium text-muted-foreground w-3">
                          {idx + 1}
                        </span>
                        <div className="flex-1">
                          <div className="flex items-center justify-between text-xs">
                            <span>{feature.properties.nombre}</span>
                            <span className="font-medium">{formatValue(value)}</span>
                          </div>
                          <Progress
                            value={(value / maxVal) * 100}
                            className="mt-0.5 h-1"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Floating Province Detail Panel - bottom-left */}
        {selectedProvince && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="absolute bottom-3 left-3 z-[1000] w-80 max-h-[320px] overflow-y-auto"
          >
            <Card className="bg-background/90 backdrop-blur-md shadow-xl border-border/60">
              <CardHeader className="pb-2 pt-3 px-4">
                <CardTitle className="text-sm font-heading flex items-center justify-between">
                  <span>{selectedProvince.nombre}</span>
                  {provinceRegion && (
                    <Badge
                      variant="outline"
                      className="text-xs"
                      style={{ borderColor: provinceRegion.color, color: provinceRegion.color }}
                    >
                      {provinceRegion.nombre}
                    </Badge>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="px-4 pb-3">
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-secondary/50 rounded-lg p-2">
                      <p className="text-[10px] text-muted-foreground">Población</p>
                      <p className="text-sm font-bold">{(selectedProvince.pob_tot / 1000000).toFixed(2)}M</p>
                    </div>
                    <div className="bg-secondary/50 rounded-lg p-2">
                      <p className="text-[10px] text-muted-foreground">Densidad</p>
                      <p className="text-sm font-bold">{selectedProvince.densidad.toFixed(1)}/km²</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground flex items-center gap-1">
                          <DollarSign className="h-3 w-3" /> Pobreza NBI
                        </span>
                        <span className="font-medium">{(selectedProvince.pobres_nbi / 1000).toFixed(0)}K</span>
                      </div>
                      <Progress value={(selectedProvince.pobres_nbi / selectedProvince.pob_tot) * 100} className="mt-0.5 h-1.5 [&>div]:bg-warning" />
                    </div>
                    <div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground flex items-center gap-1">
                          <BookOpen className="h-3 w-3" /> Analfabetismo
                        </span>
                        <span className="font-medium">{selectedProvince.analfabeti.toFixed(1)}%</span>
                      </div>
                      <Progress value={selectedProvince.analfabeti} className="mt-0.5 h-1.5" />
                    </div>
                  </div>
                  <div className="pt-2 border-t border-border grid grid-cols-3 gap-2 text-xs">
                    <div>
                      <p className="text-[10px] text-muted-foreground">Hombres</p>
                      <p className="font-medium">{(selectedProvince.pob_mas / 1000).toFixed(0)}K</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-muted-foreground">Mujeres</p>
                      <p className="font-medium">{(selectedProvince.pob_fem / 1000).toFixed(0)}K</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-muted-foreground">Edad Media</p>
                      <p className="font-medium">{selectedProvince.edad_media.toFixed(1)}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Floating Segmentation Panel - bottom-right */}
        {selectedProvince && provinceCluster && clusterProfile && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.05 }}
            className="absolute bottom-3 right-3 z-[1000] w-72 max-h-[320px] overflow-y-auto"
          >
            <Card className="bg-background/90 backdrop-blur-md shadow-xl border-border/60">
              <CardHeader className="pb-2 pt-3 px-4">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Layers2 className="h-3.5 w-3.5 text-primary" />
                  Segmentación
                </CardTitle>
              </CardHeader>
              <CardContent className="px-4 pb-3">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full flex-shrink-0" style={{ backgroundColor: provinceCluster.color }} />
                    <div>
                      <p className="text-xs font-semibold">{provinceCluster.cluster}</p>
                      <p className="text-[10px] text-muted-foreground">{provinceCluster.poblacion} pob. nacional</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {provinceCluster.caracteristicas.map((char, i) => (
                      <Badge key={i} variant="secondary" className="text-[10px] px-1.5 py-0">
                        {char}
                      </Badge>
                    ))}
                  </div>
                  <div className="space-y-1.5 pt-2 border-t border-border">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Ingreso</span>
                      <Badge variant={clusterProfile.ingreso === 'Alto' ? 'success' : clusterProfile.ingreso === 'Medio' ? 'default' : clusterProfile.ingreso === 'Bajo-Medio' ? 'warning' : 'destructive'} className="text-[10px]">
                        {clusterProfile.ingreso}
                      </Badge>
                    </div>
                    <div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Educación</span>
                        <span className="font-medium">{clusterProfile.educacion}%</span>
                      </div>
                      <Progress value={clusterProfile.educacion} className="mt-0.5 h-1" />
                    </div>
                    <div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Salud</span>
                        <span className="font-medium">{clusterProfile.salud}%</span>
                      </div>
                      <Progress value={clusterProfile.salud} className="mt-0.5 h-1 [&>div]:bg-accent" />
                    </div>
                    <div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Empleo</span>
                        <span className="font-medium">{clusterProfile.empleo}%</span>
                      </div>
                      <Progress value={clusterProfile.empleo} className="mt-0.5 h-1 [&>div]:bg-success" />
                    </div>
                  </div>
                  <div className="pt-2 border-t border-border">
                    <p className="text-[10px] text-muted-foreground mb-1">Mismo cluster:</p>
                    <div className="flex flex-wrap gap-1">
                      {provinceCluster.provincias
                        .filter(p => p.toLowerCase() !== selectedProvince.nombre.toLowerCase())
                        .slice(0, 4)
                        .map((prov, i) => (
                          <Badge key={i} variant="outline" className="text-[10px] px-1.5 py-0">
                            {prov}
                          </Badge>
                        ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
