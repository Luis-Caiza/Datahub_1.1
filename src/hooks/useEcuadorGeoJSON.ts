import { useState, useEffect } from 'react';

export interface EcuadorProvinceProperties {
  id_prov: number;
  nombre: string;
  pob_tot: number;
  pob_mas: number;
  pob_fem: number;
  densidad: number;
  pobres_nbi: number;
  analfabeti: number;
  edad_media: number;
  promedio_e: number;
  seguridad: number;
  [key: string]: unknown;
}

export interface EcuadorGeoJSONData {
  type: 'FeatureCollection';
  features: Array<{
    type: 'Feature';
    properties: EcuadorProvinceProperties;
    geometry: GeoJSON.Geometry;
  }>;
}

export function useEcuadorGeoJSON() {
  const [data, setData] = useState<EcuadorGeoJSONData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    fetch('/data/ecuador.geojson')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load GeoJSON');
        return res.json();
      })
      .then((json: EcuadorGeoJSONData) => {
        // Calcular índice de seguridad para cada provincia
        const processedData = {
          ...json,
          features: json.features.map(feature => {
            const props = feature.properties;

            // Fórmula de seguridad basada en factores socioeconómicos
            // Mayor pobreza, analfabetismo y desempleo = menor seguridad
            const pobreza_pct = (props.pobres_nbi / props.pob_tot) * 100;
            const densidad_normalizada = Math.min(props.densidad / 300, 1) * 100;
            const educacion_factor = (props.promedio_e / 12) * 100;

            // Índice de seguridad (0-100, mayor es mejor)
            const seguridad = Math.max(0, Math.min(100,
              100 - (pobreza_pct * 0.35) - (props.analfabeti * 2.5) - (densidad_normalizada * 0.15) + (educacion_factor * 0.2)
            ));

            return {
              ...feature,
              properties: {
                ...props,
                seguridad: parseFloat(seguridad.toFixed(1)),
              },
            };
          }),
        };

        setData(processedData);
        setLoading(false);
      })
      .catch((err) => {
        setError(err);
        setLoading(false);
      });
  }, []);

  return { data, loading, error };
}
