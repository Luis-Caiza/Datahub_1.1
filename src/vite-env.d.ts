/// <reference types="vite/client" />

declare module '*.geojson' {
  const value: {
    type: 'FeatureCollection';
    features: Array<{
      type: 'Feature';
      properties: {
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
        [key: string]: unknown;
      };
      geometry: GeoJSON.Geometry;
    }>;
  };
  export default value;
}
