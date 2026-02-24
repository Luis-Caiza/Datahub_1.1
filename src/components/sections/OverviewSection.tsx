import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Users,
  GraduationCap,
  HeartPulse,
  TrendingUp,
  DollarSign,
  Building2,
  Activity,
  Clock,
  CheckCircle,
  RefreshCw,
  MapPin,
  type LucideIcon,
} from 'lucide-react';
import { KPICard } from '@/components/molecules/KPICard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { kpiData, pibTemporal, educacionPorNivel, provinciasEcuador } from '@/data/ecuadorMockData';
import { useDashboardFilters } from '@/hooks/useDashboardFilters';
import { ExportButton } from '@/components/molecules/ExportButton';
import { ComparisonSelector } from '@/components/molecules/ComparisonSelector';
import { ChartSkeleton, KPICardSkeleton } from '@/components/molecules/ChartSkeleton';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Area, ComposedChart, Cell, PieChart, Pie, Legend, ScatterChart, Scatter,
} from 'recharts';

// ── Variable filter config ──────────────────────────────────────────
type VariableKey = 'todos' | 'poblacion' | 'alfabetizacion' | 'esperanzaVida' | 'pib' | 'idh' | 'desempleo';

interface SecondaryChart {
  title: string;
  type: 'bar' | 'line' | 'pie';
  data: any[];
  dataKey?: string;
  xKey?: string;
  yFormatter?: (v: number) => string;
}

interface VariableConfig {
  label: string;
  icon: LucideIcon;
  accent: string;
  kpis: { title: string; value: string; change: number; trend: 'up' | 'down'; accent: 'primary' | 'accent' | 'success' | 'warning'; icon: LucideIcon }[];
  chartTitle: string;
  chartData: { year: string; real: number | null; predicho: number | null; prescriptivo?: number | null; lower?: number | null; upper?: number | null }[];
  yFormatter: (v: number) => string;
  tooltipFormatter: (v: number) => string;
  topLabel: string;
  getTopValue: (p: typeof provinciasEcuador[0]) => number;
  topFormatter: (v: number) => string;
  topMax: number;
  secondaryCharts: SecondaryChart[];
}

const variableConfigs: Record<Exclude<VariableKey, 'todos'>, VariableConfig> = {
  poblacion: {
    label: 'Población Total',
    icon: Users,
    accent: 'primary',
    kpis: [
      { title: 'Población Total', value: '17.8M', change: 1.4, trend: 'up', accent: 'primary', icon: Users },
      { title: 'Tasa Natalidad', value: '16.8‰', change: -0.3, trend: 'down', accent: 'accent', icon: HeartPulse },
      { title: 'Densidad Poblacional', value: '71 hab/km²', change: 1.2, trend: 'up', accent: 'success', icon: MapPin },
      { title: 'Población Urbana', value: '64.2%', change: 0.8, trend: 'up', accent: 'warning', icon: Building2 },
    ],
    chartTitle: 'Población Total (Millones)',
    chartData: [
      { year: '2018', real: 17100, predicho: null, prescriptivo: null },
      { year: '2019', real: 17300, predicho: null, prescriptivo: null },
      { year: '2020', real: 17500, predicho: null, prescriptivo: null },
      { year: '2021', real: 17600, predicho: null, prescriptivo: null },
      { year: '2022', real: 17700, predicho: null, prescriptivo: null },
      { year: '2023', real: 17800, predicho: 17800, prescriptivo: 17850 },
      { year: '2024', real: null, predicho: 18000, prescriptivo: 18100, lower: 17900, upper: 18100 },
      { year: '2025', real: null, predicho: 18200, prescriptivo: 18400, lower: 18000, upper: 18400 },
      { year: '2026', real: null, predicho: 18400, prescriptivo: 18700, lower: 18100, upper: 18700 },
    ],
    yFormatter: (v) => `${(v / 1000).toFixed(1)}M`,
    tooltipFormatter: (v) => `${(v / 1000).toFixed(2)}M`,
    topLabel: 'Población',
    getTopValue: (p) => p.poblacion,
    topFormatter: (v) => `${(v / 1000000).toFixed(2)}M`,
    topMax: 5000000,
    secondaryCharts: [
      {
        title: 'Distribución Urbana vs Rural',
        type: 'pie',
        data: [
          { name: 'Urbana', value: 64.2, fill: 'hsl(var(--primary))' },
          { name: 'Rural', value: 35.8, fill: 'hsl(var(--accent))' },
        ],
      },
      {
        title: 'Crecimiento Poblacional por Año',
        type: 'line',
        data: [
          { year: '2019', crecimiento: 1.5 },
          { year: '2020', crecimiento: 1.3 },
          { year: '2021', crecimiento: 1.1 },
          { year: '2022', crecimiento: 1.2 },
          { year: '2023', crecimiento: 1.4 },
        ],
        dataKey: 'crecimiento',
        xKey: 'year',
        yFormatter: (v) => `${v}%`,
      },
      {
        title: 'Pirámide Poblacional por Grupos de Edad',
        type: 'bar',
        data: [
          { grupo: '0-14', porcentaje: 26.8 },
          { grupo: '15-24', porcentaje: 17.2 },
          { grupo: '25-54', porcentaje: 41.5 },
          { grupo: '55-64', porcentaje: 8.3 },
          { grupo: '65+', porcentaje: 6.2 },
        ],
        dataKey: 'porcentaje',
        xKey: 'grupo',
        yFormatter: (v) => `${v}%`,
      },
    ],
  },
  alfabetizacion: {
    label: 'Tasa Alfabetización',
    icon: GraduationCap,
    accent: 'accent',
    kpis: [
      { title: 'Tasa Alfabetización', value: '94.4%', change: 0.3, trend: 'up', accent: 'accent', icon: GraduationCap },
      { title: 'Cobertura Primaria', value: '96.8%', change: 0.2, trend: 'up', accent: 'primary', icon: GraduationCap },
      { title: 'Cobertura Superior', value: '31.2%', change: 1.5, trend: 'up', accent: 'success', icon: TrendingUp },
      { title: 'Deserción Escolar', value: '4.8%', change: -0.4, trend: 'down', accent: 'warning', icon: Activity },
    ],
    chartTitle: 'Tasa de Alfabetización (%)',
    chartData: [
      { year: '2018', real: 930, predicho: null, prescriptivo: null },
      { year: '2019', real: 935, predicho: null, prescriptivo: null },
      { year: '2020', real: 938, predicho: null, prescriptivo: null },
      { year: '2021', real: 940, predicho: null, prescriptivo: null },
      { year: '2022', real: 942, predicho: null, prescriptivo: null },
      { year: '2023', real: 944, predicho: 943, prescriptivo: 946 },
      { year: '2024', real: null, predicho: 948, prescriptivo: 955, lower: 945, upper: 951 },
      { year: '2025', real: null, predicho: 952, prescriptivo: 962, lower: 948, upper: 956 },
      { year: '2026', real: null, predicho: 955, prescriptivo: 968, lower: 950, upper: 960 },
    ],
    yFormatter: (v) => `${(v / 10).toFixed(1)}%`,
    tooltipFormatter: (v) => `${(v / 10).toFixed(1)}%`,
    topLabel: 'Alfabetización',
    getTopValue: (p) => 100 - (p.pobreza * 30),
    topFormatter: (v) => `${v.toFixed(1)}%`,
    topMax: 100,
    secondaryCharts: [
      {
        title: 'Cobertura Educativa por Nivel',
        type: 'bar',
        data: educacionPorNivel,
        dataKey: 'cobertura',
        xKey: 'nivel',
        yFormatter: (v) => `${v}%`,
      },
      {
        title: 'Tendencia de Deserción Escolar',
        type: 'line',
        data: [
          { year: '2019', desercion: 5.8 },
          { year: '2020', desercion: 6.2 },
          { year: '2021', desercion: 5.5 },
          { year: '2022', desercion: 5.1 },
          { year: '2023', desercion: 4.8 },
        ],
        dataKey: 'desercion',
        xKey: 'year',
        yFormatter: (v) => `${v}%`,
      },
      {
        title: 'Inversión en Educación por Nivel (Millones USD)',
        type: 'bar',
        data: [
          { nivel: 'Inicial', inversion: 450 },
          { nivel: 'Básica', inversion: 1200 },
          { nivel: 'Bachillerato', inversion: 850 },
          { nivel: 'Universidad', inversion: 680 },
          { nivel: 'Posgrado', inversion: 120 },
        ],
        dataKey: 'inversion',
        xKey: 'nivel',
        yFormatter: (v) => `$${v}M`,
      },
    ],
  },
  esperanzaVida: {
    label: 'Esperanza de Vida',
    icon: HeartPulse,
    accent: 'success',
    kpis: [
      { title: 'Esperanza de Vida', value: '77.1 años', change: 0.2, trend: 'up', accent: 'success', icon: HeartPulse },
      { title: 'Mortalidad Infantil', value: '12.8‰', change: -2.1, trend: 'down', accent: 'primary', icon: Activity },
      { title: 'Camas Hospitalarias', value: '1.5/1000', change: 0.1, trend: 'up', accent: 'accent', icon: HeartPulse },
      { title: 'Vacunación DPT', value: '84.2%', change: -1.5, trend: 'down', accent: 'warning', icon: CheckCircle },
    ],
    chartTitle: 'Esperanza de Vida (Años)',
    chartData: [
      { year: '2018', real: 762, predicho: null, prescriptivo: null },
      { year: '2019', real: 766, predicho: null, prescriptivo: null },
      { year: '2020', real: 758, predicho: null, prescriptivo: null },
      { year: '2021', real: 764, predicho: null, prescriptivo: null },
      { year: '2022', real: 768, predicho: null, prescriptivo: null },
      { year: '2023', real: 771, predicho: 770, prescriptivo: 773 },
      { year: '2024', real: null, predicho: 774, prescriptivo: 779, lower: 771, upper: 777 },
      { year: '2025', real: null, predicho: 777, prescriptivo: 784, lower: 773, upper: 781 },
      { year: '2026', real: null, predicho: 780, prescriptivo: 789, lower: 775, upper: 785 },
    ],
    yFormatter: (v) => `${(v / 10).toFixed(1)}`,
    tooltipFormatter: (v) => `${(v / 10).toFixed(1)} años`,
    topLabel: 'Esperanza Vida',
    getTopValue: (p) => 75 + (1 - p.pobreza) * 8,
    topFormatter: (v) => `${v.toFixed(1)} años`,
    topMax: 85,
    secondaryCharts: [
      {
        title: 'Acceso a Servicios de Salud',
        type: 'bar',
        data: [
          { servicio: 'Hospitales Públicos', acceso: 68 },
          { servicio: 'Centros de Salud', acceso: 82 },
          { servicio: 'Farmacias', acceso: 91 },
          { servicio: 'Laboratorios', acceso: 54 },
        ],
        dataKey: 'acceso',
        xKey: 'servicio',
        yFormatter: (v) => `${v}%`,
      },
      {
        title: 'Causas de Mortalidad (%)',
        type: 'pie',
        data: [
          { name: 'Cardiovascular', value: 28, fill: 'hsl(var(--destructive))' },
          { name: 'Cáncer', value: 18, fill: 'hsl(var(--warning))' },
          { name: 'Accidentes', value: 12, fill: 'hsl(var(--accent))' },
          { name: 'Diabetes', value: 9, fill: 'hsl(var(--primary))' },
          { name: 'Otras', value: 33, fill: 'hsl(var(--muted))' },
        ],
      },
      {
        title: 'Evolución Mortalidad Infantil (por 1000)',
        type: 'line',
        data: [
          { year: '2019', mortalidad: 15.2 },
          { year: '2020', mortalidad: 14.8 },
          { year: '2021', mortalidad: 14.1 },
          { year: '2022', mortalidad: 13.5 },
          { year: '2023', mortalidad: 12.8 },
        ],
        dataKey: 'mortalidad',
        xKey: 'year',
        yFormatter: (v) => `${v}‰`,
      },
    ],
  },
  pib: {
    label: 'PIB per cápita',
    icon: DollarSign,
    accent: 'warning',
    kpis: [
      { title: 'PIB per cápita', value: '$6,184', change: 2.8, trend: 'up', accent: 'warning', icon: DollarSign },
      { title: 'PIB Nacional', value: '$118.8B', change: 3.2, trend: 'up', accent: 'primary', icon: TrendingUp },
      { title: 'Inflación', value: '2.1%', change: -0.4, trend: 'down', accent: 'accent', icon: Activity },
      { title: 'Balanza Comercial', value: '-$1.2B', change: -5.2, trend: 'down', accent: 'warning', icon: DollarSign },
    ],
    chartTitle: 'PIB Nacional (Miles de millones USD)',
    chartData: pibTemporal,
    yFormatter: (v) => `$${(v / 1000).toFixed(0)}B`,
    tooltipFormatter: (v) => `$${(v / 1000).toFixed(1)}B`,
    topLabel: 'PIB Nacional',
    getTopValue: (p) => p.pib,
    topFormatter: (v) => `${v}%`,
    topMax: 40,
    secondaryCharts: [
      {
        title: 'Distribución Sectorial del PIB',
        type: 'pie',
        data: [
          { name: 'Servicios', value: 52, fill: 'hsl(var(--primary))' },
          { name: 'Industria', value: 28, fill: 'hsl(var(--accent))' },
          { name: 'Agricultura', value: 12, fill: 'hsl(var(--success))' },
          { name: 'Petróleo', value: 8, fill: 'hsl(var(--warning))' },
        ],
      },
      {
        title: 'Exportaciones por Sector (Millones USD)',
        type: 'bar',
        data: [
          { sector: 'Petróleo', valor: 8500 },
          { sector: 'Banano', valor: 3200 },
          { sector: 'Camarón', valor: 2800 },
          { sector: 'Flores', valor: 950 },
          { sector: 'Cacao', valor: 780 },
        ],
        dataKey: 'valor',
        xKey: 'sector',
        yFormatter: (v) => `$${v}M`,
      },
      {
        title: 'Variación Trimestral del PIB (%)',
        type: 'line',
        data: [
          { trimestre: 'T1-22', variacion: 2.1 },
          { trimestre: 'T2-22', variacion: 3.5 },
          { trimestre: 'T3-22', variacion: 2.8 },
          { trimestre: 'T4-22', variacion: 3.9 },
          { trimestre: 'T1-23', variacion: 3.2 },
          { trimestre: 'T2-23', variacion: 2.6 },
        ],
        dataKey: 'variacion',
        xKey: 'trimestre',
        yFormatter: (v) => `${v}%`,
      },
    ],
  },
  idh: {
    label: 'Índice Desarrollo Humano',
    icon: TrendingUp,
    accent: 'primary',
    kpis: [
      { title: 'IDH Nacional', value: '0.740', change: 0.8, trend: 'up', accent: 'primary', icon: TrendingUp },
      { title: 'IDH Educación', value: '0.712', change: 0.5, trend: 'up', accent: 'accent', icon: GraduationCap },
      { title: 'IDH Salud', value: '0.835', change: 0.3, trend: 'up', accent: 'success', icon: HeartPulse },
      { title: 'IDH Ingreso', value: '0.674', change: 1.2, trend: 'up', accent: 'warning', icon: DollarSign },
    ],
    chartTitle: 'Índice de Desarrollo Humano',
    chartData: [
      { year: '2018', real: 7280, predicho: null, prescriptivo: null },
      { year: '2019', real: 7310, predicho: null, prescriptivo: null },
      { year: '2020', real: 7250, predicho: null, prescriptivo: null },
      { year: '2021', real: 7330, predicho: null, prescriptivo: null },
      { year: '2022', real: 7370, predicho: null, prescriptivo: null },
      { year: '2023', real: 7400, predicho: 7390, prescriptivo: 7420 },
      { year: '2024', real: null, predicho: 7450, prescriptivo: 7510, lower: 7410, upper: 7490 },
      { year: '2025', real: null, predicho: 7500, prescriptivo: 7590, lower: 7450, upper: 7550 },
      { year: '2026', real: null, predicho: 7550, prescriptivo: 7680, lower: 7480, upper: 7620 },
    ],
    yFormatter: (v) => (v / 10000).toFixed(3),
    tooltipFormatter: (v) => (v / 10000).toFixed(3),
    topLabel: 'IDH',
    getTopValue: (p) => 0.65 + (1 - p.pobreza) * 0.2,
    topFormatter: (v) => v.toFixed(3),
    topMax: 1,
    secondaryCharts: [
      {
        title: 'Componentes del IDH',
        type: 'bar',
        data: [
          { componente: 'Salud', valor: 0.835 },
          { componente: 'IDH Total', valor: 0.740 },
          { componente: 'Educación', valor: 0.712 },
          { componente: 'Ingreso', valor: 0.674 },
        ],
        dataKey: 'valor',
        xKey: 'componente',
        yFormatter: (v) => v.toFixed(3),
      },
      {
        title: 'Comparativa Regional IDH',
        type: 'line',
        data: [
          { year: '2019', Ecuador: 0.726, Andina: 0.745, Latam: 0.759 },
          { year: '2020', Ecuador: 0.725, Andina: 0.742, Latam: 0.756 },
          { year: '2021', Ecuador: 0.733, Andina: 0.748, Latam: 0.761 },
          { year: '2022', Ecuador: 0.737, Andina: 0.752, Latam: 0.765 },
          { year: '2023', Ecuador: 0.740, Andina: 0.755, Latam: 0.768 },
        ],
        dataKey: 'Ecuador',
        xKey: 'year',
        yFormatter: (v) => v.toFixed(3),
      },
      {
        title: 'Índice de Desigualdad (Coef. Gini)',
        type: 'line',
        data: [
          { year: '2019', gini: 0.474 },
          { year: '2020', gini: 0.489 },
          { year: '2021', gini: 0.468 },
          { year: '2022', gini: 0.458 },
          { year: '2023', gini: 0.452 },
        ],
        dataKey: 'gini',
        xKey: 'year',
        yFormatter: (v) => v.toFixed(3),
      },
    ],
  },
  desempleo: {
    label: 'Tasa de Desempleo',
    icon: Building2,
    accent: 'accent',
    kpis: [
      { title: 'Tasa Desempleo', value: '3.8%', change: -0.5, trend: 'down', accent: 'accent', icon: Building2 },
      { title: 'Empleo Formal', value: '42.3%', change: 1.1, trend: 'up', accent: 'primary', icon: CheckCircle },
      { title: 'Subempleo', value: '22.1%', change: -0.8, trend: 'down', accent: 'warning', icon: Activity },
      { title: 'Empleo Juvenil', value: '7.2%', change: -0.3, trend: 'down', accent: 'success', icon: Users },
    ],
    chartTitle: 'Tasa de Desempleo (%)',
    chartData: [
      { year: '2018', real: 370, predicho: null, prescriptivo: null },
      { year: '2019', real: 380, predicho: null, prescriptivo: null },
      { year: '2020', real: 620, predicho: null, prescriptivo: null },
      { year: '2021', real: 420, predicho: null, prescriptivo: null },
      { year: '2022', real: 390, predicho: null, prescriptivo: null },
      { year: '2023', real: 380, predicho: 390, prescriptivo: 365 },
      { year: '2024', real: null, predicho: 360, prescriptivo: 340, lower: 320, upper: 400 },
      { year: '2025', real: null, predicho: 350, prescriptivo: 320, lower: 300, upper: 400 },
      { year: '2026', real: null, predicho: 340, prescriptivo: 300, lower: 280, upper: 400 },
    ],
    yFormatter: (v) => `${(v / 100).toFixed(1)}%`,
    tooltipFormatter: (v) => `${(v / 100).toFixed(1)}%`,
    topLabel: 'Desempleo',
    getTopValue: (p) => p.pobreza * 15,
    topFormatter: (v) => `${v.toFixed(1)}%`,
    topMax: 10,
    secondaryCharts: [
      {
        title: 'Empleo por Sector Económico',
        type: 'pie',
        data: [
          { name: 'Servicios', value: 48, fill: 'hsl(var(--primary))' },
          { name: 'Agricultura', value: 25, fill: 'hsl(var(--success))' },
          { name: 'Comercio', value: 15, fill: 'hsl(var(--accent))' },
          { name: 'Manufactura', value: 8, fill: 'hsl(var(--warning))' },
          { name: 'Construcción', value: 4, fill: 'hsl(var(--muted))' },
        ],
      },
      {
        title: 'Evolución del Subempleo',
        type: 'line',
        data: [
          { year: '2019', subempleo: 24.5 },
          { year: '2020', subempleo: 28.2 },
          { year: '2021', subempleo: 25.8 },
          { year: '2022', subempleo: 23.4 },
          { year: '2023', subempleo: 22.1 },
        ],
        dataKey: 'subempleo',
        xKey: 'year',
        yFormatter: (v) => `${v}%`,
      },
      {
        title: 'Tasa de Empleo por Género (%)',
        type: 'bar',
        data: [
          { genero: 'Hombres', tasa: 96.8 },
          { genero: 'Mujeres', tasa: 95.6 },
          { genero: 'Jóvenes (18-29)', tasa: 92.8 },
          { genero: 'Adultos (30-64)', tasa: 97.2 },
        ],
        dataKey: 'tasa',
        xKey: 'genero',
        yFormatter: (v) => `${v}%`,
      },
    ],
  },
};

const filterOptions: { key: VariableKey; label: string; icon: LucideIcon }[] = [
  { key: 'todos', label: 'Resumen General', icon: Activity },
  { key: 'poblacion', label: 'Población', icon: Users },
  { key: 'alfabetizacion', label: 'Alfabetización', icon: GraduationCap },
  { key: 'esperanzaVida', label: 'Esperanza de Vida', icon: HeartPulse },
  { key: 'pib', label: 'PIB', icon: DollarSign },
  { key: 'idh', label: 'IDH', icon: TrendingUp },
  { key: 'desempleo', label: 'Desempleo', icon: Building2 },
];

export function OverviewSection() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [activeFilter, setActiveFilter] = useState<VariableKey>('todos');
  const [isLoading, setIsLoading] = useState(false);
  const [comparisonMode, setComparisonMode] = useState<{
    active: boolean;
    indicator1?: VariableKey;
    indicator2?: VariableKey;
  }>({ active: false });
  const { filters, toggleFilter } = useDashboardFilters();

  // Leer filtro desde URL
  useEffect(() => {
    const filter = searchParams.get('filter') as VariableKey;
    if (filter && (filter === 'todos' || variableConfigs[filter as Exclude<VariableKey, 'todos'>])) {
      setActiveFilter(filter);
    }
  }, [searchParams]);

  const handleFilterChange = (key: VariableKey) => {
    setIsLoading(true);
    setActiveFilter(key);
    if (key === 'todos') {
      navigate('/');
    } else {
      navigate(`/?filter=${key}`);
    }
    // Simular carga de datos
    setTimeout(() => setIsLoading(false), 500);
  };

  const handleCompare = (option1: string, option2: string) => {
    setComparisonMode({
      active: true,
      indicator1: option1 as VariableKey,
      indicator2: option2 as VariableKey,
    });
  };

  const handleDisableComparison = () => {
    setComparisonMode({ active: false });
  };

  const config = activeFilter !== 'todos' ? variableConfigs[activeFilter] : null;

  // Top provinces depend on active filter
  const topProvincias = config
    ? [...provinciasEcuador].sort((a, b) => {
      const va = config.getTopValue(a);
      const vb = config.getTopValue(b);
      // For desempleo lower is better, but we still show top values for ranking
      return vb - va;
    }).slice(0, 5)
    : [...provinciasEcuador].sort((a, b) => b.pib - a.pib).slice(0, 5);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      {/* Section Header with Filter Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex-shrink-0 lg:max-w-md">
          <h2 className="text-2xl font-heading font-bold">Panel de Vista General</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Visión general de indicadores clave de Ecuador
          </p>
          <p className="mt-2 text-xs font-medium text-foreground/80">
            📊 Monitorea métricas esenciales y tendencias históricas en tiempo real
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex items-center gap-2 flex-wrap lg:justify-end relative">
          <ComparisonSelector
            options={filterOptions
              .filter(opt => opt.key !== 'todos')
              .map(opt => ({ value: opt.key, label: opt.label }))}
            onCompare={handleCompare}
            onDisable={handleDisableComparison}
            isActive={comparisonMode.active}
          />
          {filterOptions.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => handleFilterChange(key)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-all ${activeFilter === key
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'bg-secondary/50 text-muted-foreground hover:bg-secondary hover:text-foreground'
                }`}
              data-maze="variable-filter"
              data-maze-label={`Filter ${label}`}
              data-maze-variable={key}
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* System Status */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card
          className="border-success/30 bg-success/5"
          data-maze="status-card"
          data-maze-label="System Status"
        >
          <CardContent className="p-4 flex items-center gap-3">
            <div className="rounded-lg bg-success/10 p-2">
              <Activity className="h-5 w-5 text-success" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Estado del Sistema</p>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-success" />
                <span className="font-semibold">Operativo</span>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card data-maze="status-card" data-maze-label="Uptime">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="rounded-lg bg-primary/10 p-2">
              <TrendingUp className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Uptime</p>
              <span className="text-xl font-bold">99.9%</span>
            </div>
          </CardContent>
        </Card>
        <Card data-maze="status-card" data-maze-label="ETL Pipeline">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="rounded-lg bg-accent/10 p-2">
              <RefreshCw className="h-5 w-5 text-accent" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Pipeline ETL</p>
              <span className="text-sm font-medium">Hace 2h</span>
            </div>
          </CardContent>
        </Card>
        <Card data-maze="status-card" data-maze-label="Last Update">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="rounded-lg bg-warning/10 p-2">
              <Clock className="h-5 w-5 text-warning" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Próxima actualización</p>
              <span className="text-sm font-medium">En 4h</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* KPI Grid — dynamic based on filter */}
      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <KPICardSkeleton key={i} />
          ))}
        </div>
      ) : comparisonMode.active && comparisonMode.indicator1 && comparisonMode.indicator2 ? (
        // Comparison View: Two columns
        <div className="grid gap-6 lg:grid-cols-2">
          {[comparisonMode.indicator1, comparisonMode.indicator2].map((indicatorKey) => {
            const indicatorConfig = variableConfigs[indicatorKey as Exclude<VariableKey, 'todos'>];
            return (
              <div key={indicatorKey} className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">{indicatorConfig.label}</h3>
                  <Badge variant="outline">{indicatorConfig.label}</Badge>
                </div>
                <div className="grid gap-4 grid-cols-2">
                  {indicatorConfig.kpis.slice(0, 2).map((kpi) => (
                    <KPICard
                      key={kpi.title}
                      title={kpi.title}
                      value={kpi.value}
                      change={kpi.change}
                      icon={kpi.icon}
                      trend={kpi.trend}
                      accentColor={kpi.accent}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : activeFilter === 'todos' ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          <KPICard title={kpiData.poblacion.label} value={kpiData.poblacion.value} change={kpiData.poblacion.change} icon={Users} trend="up" accentColor="primary" />
          <KPICard title={kpiData.alfabetizacion.label} value={kpiData.alfabetizacion.value} change={kpiData.alfabetizacion.change} icon={GraduationCap} trend="up" accentColor="accent" />
          <KPICard title={kpiData.esperanzaVida.label} value={kpiData.esperanzaVida.value} change={kpiData.esperanzaVida.change} icon={HeartPulse} trend="up" accentColor="success" />
          <KPICard title={kpiData.pibPerCapita.label} value={kpiData.pibPerCapita.value} change={kpiData.pibPerCapita.change} icon={DollarSign} trend="up" accentColor="warning" />
          <KPICard title={kpiData.idh.label} value={kpiData.idh.value} change={kpiData.idh.change} icon={TrendingUp} trend="up" accentColor="primary" />
          <KPICard title={kpiData.desempleo.label} value={kpiData.desempleo.value} change={kpiData.desempleo.change} icon={Building2} trend="down" accentColor="accent" />
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {config!.kpis.map((kpi) => (
            <KPICard
              key={kpi.title}
              title={kpi.title}
              value={kpi.value}
              change={kpi.change}
              icon={kpi.icon}
              trend={kpi.trend}
              accentColor={kpi.accent}
            />
          ))}
        </div>
      )}

      {/* Top Provinces Card — dynamic (no mostrar en Resumen General) */}
      {activeFilter !== 'todos' && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="font-heading flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                Provincias Principales del Ecuador
              </CardTitle>
              <Badge variant="secondary">
                Top 5 por {config ? config.topLabel : 'PIB'}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-5">
              {topProvincias.map((provincia, idx) => {
                const topValue = config ? config.getTopValue(provincia) : provincia.pib;
                const topMax = config ? config.topMax : 40;
                const formattedValue = config ? config.topFormatter(topValue) : `${provincia.pib}%`;

                return (
                  <motion.div
                    key={provincia.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="rounded-lg border border-border bg-secondary/30 p-4"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-muted-foreground">#{idx + 1}</span>
                      <Badge variant="outline" className="text-xs">{provincia.region.toUpperCase()}</Badge>
                    </div>
                    <h4 className="font-semibold">{provincia.nombre}</h4>
                    <div className="mt-3 space-y-2">
                      <div>
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>{config ? config.topLabel : 'PIB Nacional'}</span>
                          <span className="font-medium text-foreground">{formattedValue}</span>
                        </div>
                        <Progress value={(topValue / topMax) * 100} className="mt-1 h-1.5" />
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground">Población</span>
                        <span className="font-medium">{(provincia.poblacion / 1000000).toFixed(2)}M</span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Forecasting Chart — dynamic */}
      {isLoading ? (
        <ChartSkeleton showHeader showLegend height="h-64 sm:h-80" />
      ) : comparisonMode.active && comparisonMode.indicator1 && comparisonMode.indicator2 ? (
        // Comparison: Two charts side by side
        <div className="grid gap-6 lg:grid-cols-2">
          {[comparisonMode.indicator1, comparisonMode.indicator2].map((indicatorKey) => {
            const indicatorConfig = variableConfigs[indicatorKey as Exclude<VariableKey, 'todos'>];
            return (
              <Card key={indicatorKey}>
                <CardHeader>
                  <CardTitle className="font-heading text-base">
                    {indicatorConfig.label} — Forecasting
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-56 sm:h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart data={indicatorConfig.chartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="year" stroke="hsl(var(--muted-foreground))" fontSize={11} />
                        <YAxis
                          stroke="hsl(var(--muted-foreground))"
                          fontSize={11}
                          tickFormatter={indicatorConfig.yFormatter}
                        />
                        <Tooltip
                          contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px' }}
                          formatter={(value: number) => [indicatorConfig.tooltipFormatter(value)]}
                        />
                        <Line type="monotone" dataKey="real" stroke="hsl(var(--foreground))" strokeWidth={2} dot={{ r: 3 }} name="Real" connectNulls={false} />
                        <Line type="monotone" dataKey="predicho" stroke="hsl(var(--primary))" strokeWidth={1.5} strokeDasharray="5 5" dot={{ r: 3 }} name="Predicción" connectNulls={false} />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : activeFilter === 'todos' ? (
        // En modo "Resumen General" no mostramos el gráfico principal individual
        null
      ) : (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between flex-wrap gap-2">
              <CardTitle className="font-heading">
                {config ? `${config.label} — Forecasting Integral` : 'PIB Nacional — Forecasting Integral'}
              </CardTitle>
              <div className="flex items-center gap-2 flex-wrap">
                <div className="flex items-center gap-4 text-xs">
                  <span className="flex items-center gap-1.5"><span className="inline-block h-2.5 w-5 rounded-sm" style={{ background: 'hsl(var(--foreground))' }} />Real</span>
                  <span className="flex items-center gap-1.5"><span className="inline-block h-2.5 w-5 rounded-sm" style={{ background: 'hsl(var(--primary))' }} />Predicción</span>
                  <span className="flex items-center gap-1.5"><span className="inline-block h-2.5 w-5 rounded-sm" style={{ background: '#f97316' }} />Prescriptivo</span>
                </div>
                <ExportButton
                  elementId="overview-main-chart"
                  data={config ? config.chartData : pibTemporal}
                  filename={`${config ? config.label : 'PIB'}-forecast`}
                  showDataExport={false}
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div id="overview-main-chart" className="h-64 sm:h-80">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={config ? config.chartData : pibTemporal}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="year" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                    tickFormatter={config ? config.yFormatter : (v) => `$${(v / 1000).toFixed(0)}B`}
                  />
                  <Tooltip
                    contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px' }}
                    formatter={(value: number) => [config ? config.tooltipFormatter(value) : `$${(value / 1000).toFixed(1)}B`]}
                  />
                  <Area type="monotone" dataKey="upper" stroke="none" fill="hsl(var(--primary))" fillOpacity={0.08} name="Límite superior" />
                  <Area type="monotone" dataKey="lower" stroke="none" fill="hsl(var(--background))" fillOpacity={1} name="Límite inferior" />
                  <Line type="monotone" dataKey="real" stroke="hsl(var(--foreground))" strokeWidth={2.5} dot={{ r: 4, fill: 'hsl(var(--foreground))' }} name="Real" connectNulls={false} />
                  <Line type="monotone" dataKey="predicho" stroke="hsl(var(--primary))" strokeWidth={2} strokeDasharray="6 3" dot={{ r: 4, fill: 'hsl(var(--primary))' }} name="Predicción" connectNulls={false} />
                  <Line type="monotone" dataKey="prescriptivo" stroke="#f97316" strokeWidth={2} strokeDasharray="3 3" dot={{ r: 4, fill: '#f97316' }} name="Prescriptivo" connectNulls={false} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Secondary Charts — Dynamic based on filter */}
      {isLoading ? (
        <div className="grid gap-6 lg:grid-cols-3">
          <ChartSkeleton showHeader height="h-56 sm:h-72" />
          <ChartSkeleton showHeader height="h-56 sm:h-72" />
          <ChartSkeleton showHeader height="h-56 sm:h-72" />
        </div>
      ) : comparisonMode.active && comparisonMode.indicator1 && comparisonMode.indicator2 ? (
        // Comparison Mode: Additional comparison visualizations
        <div className="space-y-6">
          {/* Direct Comparison Chart */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="font-heading">Comparación Directa de Indicadores</CardTitle>
                <ExportButton
                  elementId="comparison-direct-chart"
                  data={[]}
                  filename="comparacion-directa"
                  size="sm"
                  variant="ghost"
                  showDataExport={false}
                />
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {variableConfigs[comparisonMode.indicator1 as Exclude<VariableKey, 'todos'>].label} vs {variableConfigs[comparisonMode.indicator2 as Exclude<VariableKey, 'todos'>].label} (Normalizado Base 100 = 2019)
              </p>
            </CardHeader>
            <CardContent>
              <div id="comparison-direct-chart" className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart
                    data={(() => {
                      const config1 = variableConfigs[comparisonMode.indicator1 as Exclude<VariableKey, 'todos'>];
                      const config2 = variableConfigs[comparisonMode.indicator2 as Exclude<VariableKey, 'todos'>];

                      // Normalize data to base 100 for fair comparison
                      const data1 = config1.chartData;
                      const data2 = config2.chartData;

                      const base1 = data1.find(d => d.year === 2019)?.real || 1;
                      const base2 = data2.find(d => d.year === 2019)?.real || 1;

                      return data1.map((d1, i) => {
                        const d2 = data2[i];
                        return {
                          year: d1.year,
                          indicator1: d1.real ? (d1.real / base1) * 100 : null,
                          indicator2: d2?.real ? (d2.real / base2) * 100 : null,
                        };
                      });
                    })()}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="year" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} domain={[90, 115]} />
                    <Tooltip
                      contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px' }}
                      formatter={(value: number) => value?.toFixed(1)}
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="indicator1"
                      stroke="hsl(var(--primary))"
                      strokeWidth={3}
                      dot={{ r: 5 }}
                      name={variableConfigs[comparisonMode.indicator1 as Exclude<VariableKey, 'todos'>].label}
                      connectNulls={false}
                    />
                    <Line
                      type="monotone"
                      dataKey="indicator2"
                      stroke="#f59e0b"
                      strokeWidth={3}
                      dot={{ r: 5 }}
                      name={variableConfigs[comparisonMode.indicator2 as Exclude<VariableKey, 'todos'>].label}
                      connectNulls={false}
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Comparative Statistics */}
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="font-heading">Análisis Estadístico Comparativo</CardTitle>
                <p className="text-xs text-muted-foreground mt-1">Métricas de crecimiento y variabilidad</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[comparisonMode.indicator1, comparisonMode.indicator2].map((indicatorKey) => {
                    const indicatorConfig = variableConfigs[indicatorKey as Exclude<VariableKey, 'todos'>];
                    const realData = indicatorConfig.chartData.filter(d => d.real).map(d => d.real!);
                    const growth = realData.length > 1 ? ((realData[realData.length - 1] / realData[0] - 1) * 100) : 0;
                    const avg = realData.reduce((a, b) => a + b, 0) / realData.length;

                    return (
                      <div key={indicatorKey} className="rounded-lg border p-4">
                        <h4 className="font-semibold mb-3">{indicatorConfig.label}</h4>
                        <div className="grid grid-cols-2 gap-3 text-sm">
                          <div>
                            <p className="text-muted-foreground text-xs">Crecimiento Total</p>
                            <p className="font-bold text-lg">{growth > 0 ? '+' : ''}{growth.toFixed(1)}%</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground text-xs">Promedio 2019-2030</p>
                            <p className="font-bold text-lg">{indicatorConfig.tooltipFormatter(avg)}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground text-xs">Valor Actual (2023)</p>
                            <p className="font-medium">{indicatorConfig.tooltipFormatter(realData[realData.length - 1])}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground text-xs">Tendencia</p>
                            <Badge variant={growth > 0 ? 'default' : 'destructive'}>
                              {growth > 0 ? '↑ Creciente' : '↓ Decreciente'}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-heading">Análisis de Correlación</CardTitle>
                <p className="text-xs text-muted-foreground mt-1">Relación entre indicadores</p>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <ScatterChart
                      data={(() => {
                        const config1 = variableConfigs[comparisonMode.indicator1 as Exclude<VariableKey, 'todos'>];
                        const config2 = variableConfigs[comparisonMode.indicator2 as Exclude<VariableKey, 'todos'>];

                        return config1.chartData
                          .filter(d => d.real)
                          .map((d1, i) => {
                            const d2 = config2.chartData[i];
                            return {
                              x: d1.real,
                              y: d2?.real,
                              year: d1.year,
                            };
                          })
                          .filter(d => d.x && d.y);
                      })()}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis
                        type="number"
                        dataKey="x"
                        name={variableConfigs[comparisonMode.indicator1 as Exclude<VariableKey, 'todos'>].label}
                        stroke="hsl(var(--muted-foreground))"
                        fontSize={11}
                      />
                      <YAxis
                        type="number"
                        dataKey="y"
                        name={variableConfigs[comparisonMode.indicator2 as Exclude<VariableKey, 'todos'>].label}
                        stroke="hsl(var(--muted-foreground))"
                        fontSize={11}
                      />
                      <Tooltip
                        contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px' }}
                        formatter={(value: number, name: string) => {
                          const formatter = name === 'x'
                            ? variableConfigs[comparisonMode.indicator1 as Exclude<VariableKey, 'todos'>].tooltipFormatter
                            : variableConfigs[comparisonMode.indicator2 as Exclude<VariableKey, 'todos'>].tooltipFormatter;
                          return formatter(value);
                        }}
                      />
                      <Scatter
                        dataKey="y"
                        fill="hsl(var(--primary))"
                        name="Correlación"
                      />
                    </ScatterChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-4 text-center">
                  <p className="text-xs text-muted-foreground">
                    Cada punto representa un año. Una tendencia lineal indica alta correlación.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">{config && config.secondaryCharts ? (
          // Render dynamic charts based on active filter config
          config.secondaryCharts.map((chart, index) => (
            <Card key={index}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="font-heading">{chart.title}</CardTitle>
                  <ExportButton
                    elementId={`overview-secondary-chart-${index}`}
                    data={chart.data}
                    filename={`${chart.title.replace(/\s+/g, '-')}`}
                    size="sm"
                    variant="ghost"
                    showDataExport={false}
                  />
                </div>
              </CardHeader>
              <CardContent>
                <div id={`overview-secondary-chart-${index}`} className="h-56 sm:h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    {chart.type === 'bar' && (
                      <BarChart data={chart.data}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis
                          dataKey={chart.xKey}
                          stroke="hsl(var(--muted-foreground))"
                          fontSize={12}
                        />
                        <YAxis
                          stroke="hsl(var(--muted-foreground))"
                          fontSize={12}
                          tickFormatter={chart.yFormatter}
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: 'hsl(var(--card))',
                            border: '1px solid hsl(var(--border))',
                            borderRadius: '8px',
                          }}
                        />
                        <Bar dataKey={chart.dataKey} radius={[4, 4, 0, 0]} fill="hsl(var(--primary))" />
                      </BarChart>
                    )}
                    {chart.type === 'line' && (
                      <LineChart data={chart.data}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis
                          dataKey={chart.xKey}
                          stroke="hsl(var(--muted-foreground))"
                          fontSize={12}
                        />
                        <YAxis
                          stroke="hsl(var(--muted-foreground))"
                          fontSize={12}
                          tickFormatter={chart.yFormatter}
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: 'hsl(var(--card))',
                            border: '1px solid hsl(var(--border))',
                            borderRadius: '8px',
                          }}
                        />
                        <Line
                          type="monotone"
                          dataKey={chart.dataKey}
                          stroke="hsl(var(--primary))"
                          strokeWidth={2}
                          dot={{ r: 4 }}
                        />
                      </LineChart>
                    )}
                    {chart.type === 'pie' && (
                      <PieChart>
                        <Pie
                          data={chart.data}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={(entry) => `${entry.name}: ${entry.value}%`}
                          outerRadius={100}
                          dataKey="value"
                        >
                          {chart.data.map((entry: any, i: number) => (
                            <Cell key={`cell-${i}`} fill={entry.fill || 'hsl(var(--primary))'} />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{
                            backgroundColor: 'hsl(var(--card))',
                            border: '1px solid hsl(var(--border))',
                            borderRadius: '8px',
                          }}
                        />
                        <Legend />
                      </PieChart>
                    )}
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          // Resumen General charts - Información consolidada de todos los indicadores
          <>
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="font-heading">Evolución de Indicadores Clave (2019-2023)</CardTitle>
                  <ExportButton
                    elementId="overview-resumen-multiline"
                    data={[]}
                    filename="resumen-indicadores-evolucion"
                    size="sm"
                    variant="ghost"
                    showDataExport={false}
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-1">Índice base 100 = 2019</p>
              </CardHeader>
              <CardContent>
                <div id="overview-resumen-multiline" className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={[
                      { year: '2019', poblacion: 100, pib: 100, alfabetizacion: 100, esperanzaVida: 100, idh: 100 },
                      { year: '2020', poblacion: 101.2, pib: 92.5, alfabetizacion: 100.3, esperanzaVida: 99.0, idh: 99.5 },
                      { year: '2021', poblacion: 101.7, pib: 96.2, alfabetizacion: 100.5, esperanzaVida: 99.7, idh: 100.7 },
                      { year: '2022', poblacion: 102.3, pib: 103.8, alfabetizacion: 100.8, esperanzaVida: 100.3, idh: 101.4 },
                      { year: '2023', poblacion: 102.9, pib: 107.5, alfabetizacion: 101.1, esperanzaVida: 100.7, idh: 101.9 },
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="year" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                      <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} domain={[90, 110]} />
                      <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px' }} />
                      <Legend />
                      <Line type="monotone" dataKey="poblacion" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ r: 4 }} name="Población" />
                      <Line type="monotone" dataKey="pib" stroke="#f59e0b" strokeWidth={2} dot={{ r: 4 }} name="PIB" />
                      <Line type="monotone" dataKey="alfabetizacion" stroke="#10b981" strokeWidth={2} dot={{ r: 4 }} name="Alfabetización" />
                      <Line type="monotone" dataKey="esperanzaVida" stroke="#ec4899" strokeWidth={2} dot={{ r: 4 }} name="Esperanza Vida" />
                      <Line type="monotone" dataKey="idh" stroke="#8b5cf6" strokeWidth={2} dot={{ r: 4 }} name="IDH" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="font-heading">Indicadores Sociales Ecuador 2023</CardTitle>
                  <ExportButton
                    elementId="overview-resumen-comparison"
                    data={[]}
                    filename="resumen-indicadores-sociales"
                    size="sm"
                    variant="ghost"
                    showDataExport={false}
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-1">Valores actuales y meta nacional 2025</p>
              </CardHeader>
              <CardContent>
                <div id="overview-resumen-comparison" className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={[
                      { indicador: 'Alfabetización', actual: 94.4, meta: 96.0 },
                      { indicador: 'Cobertura Educ.', actual: 96.8, meta: 98.0 },
                      { indicador: 'Empleo Formal', actual: 42.3, meta: 50.0 },
                      { indicador: 'Acceso Salud', actual: 68.0, meta: 75.0 },
                      { indicador: 'IDH (×100)', actual: 74.0, meta: 78.0 },
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="indicador" stroke="hsl(var(--muted-foreground))" fontSize={11} />
                      <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} domain={[0, 100]} />
                      <Tooltip
                        contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px' }}
                        formatter={(value) => `${value}%`}
                      />
                      <Legend />
                      <Bar dataKey="actual" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} name="Actual 2023" />
                      <Bar dataKey="meta" fill="hsl(var(--success))" radius={[4, 4, 0, 0]} name="Meta 2025" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="font-heading">Composición Sectorial del PIB</CardTitle>
                  <ExportButton
                    elementId="overview-resumen-sectores"
                    data={[]}
                    filename="resumen-pib-sectores"
                    size="sm"
                    variant="ghost"
                    showDataExport={false}
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-1">Contribución al PIB nacional 2023</p>
              </CardHeader>
              <CardContent>
                <div id="overview-resumen-sectores" className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={[
                          { name: 'Servicios', value: 52.0, fill: 'hsl(var(--primary))' },
                          { name: 'Industria', value: 28.0, fill: '#f59e0b' },
                          { name: 'Agricultura', value: 12.0, fill: '#10b981' },
                          { name: 'Petróleo', value: 8.0, fill: '#ef4444' },
                        ]}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={(entry) => `${entry.name}: ${entry.value}%`}
                        outerRadius={100}
                        dataKey="value"
                      >
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'hsl(var(--card))',
                          border: '1px solid hsl(var(--border))',
                          borderRadius: '8px',
                        }}
                      />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="font-heading">Componentes del Desarrollo Humano</CardTitle>
                  <ExportButton
                    elementId="overview-resumen-social"
                    data={[]}
                    filename="resumen-desarrollo-humano"
                    size="sm"
                    variant="ghost"
                    showDataExport={false}
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-1">Índice IDH por dimensión 2023</p>
              </CardHeader>
              <CardContent>
                <div id="overview-resumen-social" className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      layout="vertical"
                      data={[
                        { dimension: 'Salud (Esp. Vida)', valor: 0.835 },
                        { dimension: 'IDH Total', valor: 0.740 },
                        { dimension: 'Educación', valor: 0.712 },
                        { dimension: 'Ingreso per cápita', valor: 0.674 },
                        { dimension: 'Gini (Desigualdad)', valor: 0.452 },
                      ]}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis type="number" domain={[0, 1]} stroke="hsl(var(--muted-foreground))" fontSize={12} />
                      <YAxis type="category" dataKey="dimension" stroke="hsl(var(--muted-foreground))" fontSize={11} width={120} />
                      <Tooltip
                        contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px' }}
                        formatter={(value: number) => value.toFixed(3)}
                      />
                      <Bar dataKey="valor" radius={[0, 4, 4, 0]} name="Índice (0-1)">
                        {[
                          { color: 'hsl(var(--success))' },
                          { color: 'hsl(var(--primary))' },
                          { color: 'hsl(var(--accent))' },
                          { color: 'hsl(var(--warning))' },
                          { color: '#ef4444' },
                        ].map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="font-heading">Mercado Laboral 2022-2023</CardTitle>
                  <ExportButton
                    elementId="overview-resumen-empleo"
                    data={[]}
                    filename="resumen-mercado-laboral"
                    size="sm"
                    variant="ghost"
                    showDataExport={false}
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-1">Evolución trimestral del empleo</p>
              </CardHeader>
              <CardContent>
                <div id="overview-resumen-empleo" className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={[
                      { trimestre: 'T1-22', empleo: 42.1, desempleo: 3.9, subempleo: 23.4 },
                      { trimestre: 'T2-22', empleo: 42.5, desempleo: 3.6, subempleo: 23.0 },
                      { trimestre: 'T3-22', empleo: 42.8, desempleo: 3.4, subempleo: 22.5 },
                      { trimestre: 'T4-22', empleo: 43.1, desempleo: 3.2, subempleo: 22.1 },
                      { trimestre: 'T1-23', empleo: 43.5, desempleo: 2.9, subempleo: 21.8 },
                      { trimestre: 'T2-23', empleo: 43.8, desempleo: 2.6, subempleo: 21.5 },
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="trimestre" stroke="hsl(var(--muted-foreground))" fontSize={11} />
                      <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} domain={[0, 50]} />
                      <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px' }} />
                      <Legend />
                      <Bar dataKey="empleo" fill="hsl(var(--success))" radius={[4, 4, 0, 0]} name="Empleo Formal %" />
                      <Line type="monotone" dataKey="desempleo" stroke="#ef4444" strokeWidth={2} dot={{ r: 4 }} name="Desempleo %" />
                      <Line type="monotone" dataKey="subempleo" stroke="#f59e0b" strokeWidth={2} dot={{ r: 4 }} name="Subempleo %" />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="font-heading">Formación Bruta Capital Fijo</CardTitle>
                  <ExportButton
                    elementId="overview-resumen-inversion"
                    data={[]}
                    filename="resumen-inversion-fbcf"
                    size="sm"
                    variant="ghost"
                    showDataExport={false}
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-1">Inversión pública y privada (Miles Millones USD)</p>
              </CardHeader>
              <CardContent>
                <div id="overview-resumen-inversion" className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={[
                      { año: '2019', publica: 5.8, privada: 16.3 },
                      { año: '2020', publica: 4.9, privada: 12.1 },
                      { año: '2021', publica: 5.3, privada: 14.2 },
                      { año: '2022', publica: 6.1, privada: 17.5 },
                      { año: '2023', publica: 6.8, privada: 19.2 },
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="año" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                      <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                      <Tooltip
                        contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px' }}
                        formatter={(value) => `$${value}B`}
                      />
                      <Legend />
                      <Bar dataKey="publica" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} name="Pública" />
                      <Bar dataKey="privada" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} name="Privada" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </>
        )}
        </div>
      )}
    </motion.div>
  );
}
