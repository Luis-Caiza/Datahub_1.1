import { useEffect, useCallback, useMemo } from 'react';
import { MapContainer, TileLayer, GeoJSON, useMap } from 'react-leaflet';
import L from 'leaflet';
import type { EcuadorProvinceProperties } from '@/hooks/useEcuadorGeoJSON';
import type { MapIndicatorType } from './EcuadorMap';

interface IndicatorConfig {
  label: string;
  field: 'pob_tot' | 'densidad' | 'pobres_nbi' | 'analfabeti';
  colorScale: string[];
  format: (value: number) => string;
  ranges: number[];
}

interface MapInnerProps {
  indicator: MapIndicatorType;
  geoData: GeoJSON.FeatureCollection;
  config: IndicatorConfig;
  onProvinceSelect?: (province: EcuadorProvinceProperties | null) => void;
}

function MapBounds() {
  const map = useMap();
  
  useEffect(() => {
    map.setView([-1.8312, -78.1834], 7);
    map.setMaxBounds([
      [-5.5, -92],
      [2, -74],
    ]);
  }, [map]);
  
  return null;
}

function MapInner({ indicator, geoData, config, onProvinceSelect }: MapInnerProps) {
  const getColor = useCallback((value: number): string => {
    const { ranges, colorScale } = config;
    for (let i = 0; i < ranges.length; i++) {
      if (value < ranges[i]) return colorScale[i];
    }
    return colorScale[colorScale.length - 1];
  }, [config]);

  const style = useCallback((feature: GeoJSON.Feature | undefined) => {
    if (!feature?.properties) return {};
    const value = feature.properties[config.field] as number;
    
    return {
      fillColor: getColor(value),
      weight: 1,
      opacity: 1,
      color: '#ffffff',
      fillOpacity: 0.7,
    };
  }, [config, getColor]);

  const onEachFeature = useCallback((feature: GeoJSON.Feature, layer: L.Layer) => {
    if (!feature.properties) return;
    
    const props = feature.properties;
    const value = props[config.field] as number;
    
    layer.bindTooltip(
      `<div class="font-sans">
        <strong class="text-sm">${props.nombre}</strong><br/>
        <span class="text-xs text-gray-600">${config.label}: ${config.format(value)}</span>
      </div>`,
      { 
        permanent: false, 
        direction: 'top',
        className: 'bg-card border border-border rounded-lg shadow-lg px-3 py-2'
      }
    );
    
    layer.on({
      mouseover: (e) => {
        const l = e.target;
        l.setStyle({
          weight: 3,
          color: '#3b82f6',
          fillOpacity: 0.9,
        });
        l.bringToFront();
      },
      mouseout: (e) => {
        const l = e.target;
        l.setStyle({
          weight: 1,
          color: '#ffffff',
          fillOpacity: 0.7,
        });
      },
      click: () => onProvinceSelect?.(props as EcuadorProvinceProperties),
    });
  }, [config, onProvinceSelect]);

  // Use unique key to force re-render when indicator changes
  const geoJsonKey = useMemo(() => `${indicator}-${Date.now()}`, [indicator]);

  return (
    <>
      <MapContainer
        center={[-1.8312, -78.1834]}
        zoom={7}
        scrollWheelZoom={true}
        className="h-full w-full z-0"
        style={{ background: 'hsl(var(--secondary))' }}
      >
        <MapBounds />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <GeoJSON
          key={geoJsonKey}
          data={geoData}
          style={style}
          onEachFeature={onEachFeature}
        />
      </MapContainer>
      
      <div className="absolute bottom-4 left-4 z-[1000] bg-card/95 backdrop-blur-sm rounded-lg border border-border p-3 shadow-lg">
        <p className="text-xs font-medium mb-2">{config.label}</p>
        <div className="flex items-center gap-1">
          {config.colorScale.map((color, idx) => (
            <div
              key={idx}
              className="h-3 w-6 first:rounded-l last:rounded-r"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-[10px] text-muted-foreground">Bajo</span>
          <span className="text-[10px] text-muted-foreground">Alto</span>
        </div>
      </div>
    </>
  );
}

export default MapInner;
