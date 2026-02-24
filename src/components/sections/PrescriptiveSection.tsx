import { useState, useMemo, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Layers,
  Lightbulb,
  Target,
  Zap,
  Sparkles,
  TrendingUp,
  TrendingDown,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { prescriptiveConfigsByIndicator } from '@/data/ecuadorMockData';
import { ExportButton } from '@/components/molecules/ExportButton';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ComposedChart,
  Line,
  Area,
} from 'recharts';

type IndicatorKey = keyof typeof prescriptiveConfigsByIndicator;

const indicatorOptions = [
  { id: 'pib', label: 'PIB Nacional', icon: '📈' },
  { id: 'pobreza', label: 'Índice de Pobreza', icon: '📉' },
  { id: 'poblacion', label: 'Población', icon: '👥' },
  { id: 'inseguridad', label: 'Tasa de Inseguridad', icon: '🔒' },
  { id: 'desempleo', label: 'Tasa de Desempleo', icon: '💼' },
];

export function PrescriptiveSection() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [selectedIndicator, setSelectedIndicator] = useState<IndicatorKey>('pib');
  const [sliderValues, setSliderValues] = useState<Record<string, number>>({});

  const currentConfig = prescriptiveConfigsByIndicator[selectedIndicator];

  // Inicializar sliders con valores por defecto
  useEffect(() => {
    const defaults: Record<string, number> = {};
    Object.entries(currentConfig.sliders).forEach(([key, config]) => {
      defaults[key] = config.default;
    });
    setSliderValues(defaults);
  }, [selectedIndicator, currentConfig]);

  // Leer valores desde URL
  useEffect(() => {
    const indicator = searchParams.get('indicator') as IndicatorKey;
    if (indicator && indicatorOptions.some(opt => opt.id === indicator)) {
      setSelectedIndicator(indicator);
    }
  }, [searchParams]);

  // Leer valores de sliders desde URL (después de que el indicador esté actualizado)
  useEffect(() => {
    const newValues: Record<string, number> = {};
    Object.keys(currentConfig.sliders).forEach(key => {
      const param = searchParams.get(key);
      if (param) {
        newValues[key] = Number(param);
      }
    });
    if (Object.keys(newValues).length > 0) {
      setSliderValues(prev => ({ ...prev, ...newValues }));
    }
  }, [searchParams, currentConfig, selectedIndicator]);

  const updateURL = (updates: { indicator?: string; sliders?: Record<string, number> }) => {
    const params = new URLSearchParams();

    if (updates.indicator) {
      params.set('indicator', updates.indicator);
    } else {
      params.set('indicator', selectedIndicator);
    }

    const valuesToUse = updates.sliders || sliderValues;
    Object.entries(valuesToUse).forEach(([key, value]) => {
      params.set(key, value.toString());
    });

    navigate(`/scenarios?${params.toString()}`);
  };

  const impactResults = useMemo(() => {
    const baseValue = currentConfig.baseValue;
    let totalImpact = 0;

    // Calcular impacto según indicador
    Object.entries(sliderValues).forEach(([key, value]) => {
      const sliderConfig = currentConfig.sliders[key as keyof typeof currentConfig.sliders];
      if (sliderConfig) {
        const normalized = (value - sliderConfig.default) / (sliderConfig.max - sliderConfig.min);

        // Para indicadores negativos (pobreza, desempleo, inseguridad), invertir el efecto
        const isNegativeIndicator = ['pobreza', 'inseguridad', 'desempleo'].includes(selectedIndicator);
        const factor = isNegativeIndicator ? -normalized : normalized;

        // Ajustar impacto según el tipo de slider
        if (key.includes('inversion') || key.includes('Inversion')) {
          totalImpact += factor * baseValue * 0.05; // 5% máximo de impacto por inversión
        } else if (key.includes('precio') || key.includes('Precio')) {
          totalImpact += factor * baseValue * 0.08; // 8% máximo por  precio petróleo
        } else if (key.includes('tasa') || key.includes('Tasa')) {
          totalImpact += factor * baseValue * 0.03; // 3% máximo por tasa de interés
        } else {
          totalImpact += factor * baseValue * 0.04; // 4% por defecto
        }
      }
    });

    return {
      value: baseValue + totalImpact,
      percentChange: (totalImpact / baseValue) * 100,
      absoluteChange: totalImpact,
    };
  }, [sliderValues, selectedIndicator, currentConfig]);

  const chartData = useMemo(() => {
    const years = ['2020', '2021', '2022', '2023', '2024', '2025', '2026'];
    const base = currentConfig.baseValue;
    const impact = impactResults.value - base;

    return years.map((year, idx) => {
      const yearNum = parseInt(year);
      const factor = Math.max(0, (idx - 3) / 3); // 0 para 2020-2023, luego escala 0 a 1

      // Real data (histórico hasta 2023)
      const real = yearNum <= 2023 ? base - (3 - idx) * (base * 0.015) : null;

      // Predicho (empieza en 2023, proyección conservadora)
      const predicho = yearNum >= 2023 ? base + (impact * factor * 0.6) : null;

      // Prescriptivo (empieza en 2023, proyección optimizada con políticas)
      const prescriptivo = yearNum >= 2023 ? base + (impact * factor) : null;

      return {
        year,
        real,
        predicho,
        prescriptivo,
      };
    });
  }, [impactResults, currentConfig]);

  const impactChartData = useMemo(() => {
    const baseValue = currentConfig.baseValue;
    const projectedValue = impactResults.value;
    const percentChange = impactResults.percentChange;

    // Crear datos simulados de impacto en múltiples indicadores relacionados
    const indicators: Array<{ name: string; value: number; unit: string }> = [];

    if (selectedIndicator === 'pib') {
      indicators.push(
        { name: 'PIB', value: projectedValue, unit: 'B' },
        { name: 'Empleo %', value: 95.5 + (percentChange * 0.3), unit: '%' },
        { name: 'IDH x100', value: 74 + (percentChange * 0.5), unit: '' },
        { name: 'Esp. Vida', value: 77 + (percentChange * 0.1), unit: '' }
      );
    } else if (selectedIndicator === 'pobreza') {
      indicators.push(
        { name: 'Pobreza', value: projectedValue, unit: '%' },
        { name: 'Desigualdad', value: 45 - (percentChange * 0.4), unit: '' },
        { name: 'Acceso Salud', value: 70 + (percentChange * 0.6), unit: '%' },
        { name: 'Educ. Básica', value: 92 + (percentChange * 0.3), unit: '%' }
      );
    } else if (selectedIndicator === 'desempleo') {
      indicators.push(
        { name: 'Desempleo', value: projectedValue, unit: '%' },
        { name: 'Empleo Formal', value: 52 - (percentChange * 0.5), unit: '%' },
        { name: 'Salario Prom', value: 450 + (percentChange * 5), unit: '$' },
        { name: 'Productividad', value: 100 - (percentChange * 0.7), unit: '' }
      );
    } else if (selectedIndicator === 'poblacion') {
      indicators.push(
        { name: 'Población', value: projectedValue, unit: 'M' },
        { name: 'Urb. %', value: 64 + (percentChange * 0.2), unit: '%' },
        { name: 'Densidad', value: 71 + (percentChange * 0.3), unit: '' },
        { name: 'Natalidad', value: 16.8 + (percentChange * 0.1), unit: '‰' }
      );
    } else {
      indicators.push(
        { name: 'Inseguridad', value: projectedValue, unit: '' },
        { name: 'Homicidios', value: 25 - (percentChange * 0.4), unit: '' },
        { name: 'Robos', value: 180 - (percentChange * 0.6), unit: '' },
        { name: 'Percepción', value: 35 - (percentChange * 0.5), unit: '%' }
      );
    }

    return indicators;
  }, [impactResults, currentConfig, selectedIndicator]);

  const aiExplanation = useMemo(() => {
    const changes: string[] = [];
    const impacts: string[] = [];

    Object.entries(sliderValues).forEach(([key, value]) => {
      const sliderConfig = currentConfig.sliders[key as keyof typeof currentConfig.sliders];
      if (!sliderConfig) return;

      const deviation = ((value - sliderConfig.default) / sliderConfig.default * 100);

      if (Math.abs(deviation) > 10) {
        const direction = deviation > 0 ? 'incrementó' : 'redujo';
        changes.push(`Se ${direction} ${sliderConfig.label} a ${value}${sliderConfig.unit}`);

        // Impactos específicos por tipo de slider
        if (key.includes('inversion') || key.includes('Inversion')) {
          if (deviation > 0) {
            impacts.push(`mejorando la capacidad de ${sliderConfig.label.toLowerCase()} del país`);
          } else {
            impacts.push(`reduciendo recursos para ${sliderConfig.label.toLowerCase()}`);
          }
        } else if (key.includes('precio')) {
          if (deviation > 0) {
            impacts.push(`aumentando los ingresos fiscales por exportaciones`);
          } else {
            impacts.push(`presionando el presupuesto fiscal`);
          }
        } else if (key.includes('control') || key.includes('Control')) {
          if (deviation > 0) {
            impacts.push(`fortaleciendo las medidas de prevención`);
          } else {
            impacts.push(`debilitando los controles preventivos`);
          }
        }
      }
    });

    let summary = '';
    if (changes.length === 0) {
      summary = `Los parámetros están en sus valores base. ${currentConfig.targetMetric} se mantiene en ${currentConfig.baseValue}${currentConfig.unit}. Ajusta los controles para simular diferentes escenarios de política pública.`;
    } else {
      summary = `Con los ajustes actuales, ${changes.join(', además ')}. `;
      summary += `Estos cambios están ${impacts.join(', ')}. `;

      const changePercent = Math.abs(impactResults.percentChange);
      if (changePercent > 1) {
        const direction = impactResults.percentChange > 0 ? 'aumenta' : 'disminuye';
        summary += `${currentConfig.targetMetric} ${direction} un ${changePercent.toFixed(1)}% respecto al escenario base, `;
        summary += impactResults.percentChange > 0
          ? 'reflejando una mejora en el indicador.'
          : 'indicando un deterioro del indicador.';
      }
    }

    return summary;
  }, [sliderValues, impactResults, currentConfig]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Section Header with Indicator Selector */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-heading font-bold">Laboratorio Prescriptivo</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Simulación de escenarios y recomendaciones optimizadas
          </p>
          <p className="mt-2 text-xs font-medium text-foreground/80">
            ⚗️ Simula diferentes políticas públicas y descubre qué acciones generan mayor impacto
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Select
            value={selectedIndicator}
            onValueChange={(v) => {
              setSelectedIndicator(v as IndicatorKey);
              updateURL({ indicator: v });
            }}
            data-maze="prescriptive-indicator-select"
          >
            <SelectTrigger className="w-[200px] bg-secondary/50 border-0">
              <SelectValue placeholder="Seleccionar indicador" />
            </SelectTrigger>
            <SelectContent>
              {indicatorOptions.map((option) => (
                <SelectItem key={option.id} value={option.id}>
                  <span className="flex items-center gap-2">
                    <span>{option.icon}</span>
                    {option.label}
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Badge variant="secondary">
            <Lightbulb className="mr-1 h-3 w-3" />
            Interactivo
          </Badge>
        </div>
      </div>

      {/* Current Indicator Info + Quick Scenario Cards */}
      <div className="grid gap-3 lg:grid-cols-7">
        {/* Current Indicator Info - Larger card on the left */}
        <Card className="lg:col-span-2 border-accent/30 bg-accent/5 border-t-2 border-t-accent">
          <CardContent className="p-3">
            <div className="flex flex-col gap-2">
              <div>
                <h3 className="text-lg font-heading font-semibold">{currentConfig.targetMetric}</h3>
                <p className="text-xs text-muted-foreground">
                  Valor base: {currentConfig.baseValue}{currentConfig.unit}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <p className="text-[10px] text-muted-foreground uppercase">Proyección Optimizada</p>
                  <div className="flex items-center gap-1">
                    <p className="text-lg font-bold">
                      {impactResults.value.toFixed(1)}{currentConfig.unit}
                    </p>
                    {Math.abs(impactResults.percentChange) > 0.5 && (
                      impactResults.percentChange > 0 ? (
                        <TrendingUp className="h-4 w-4 text-success" />
                      ) : (
                        <TrendingDown className="h-4 w-4 text-destructive" />
                      )
                    )}
                  </div>
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground uppercase">Cambio vs. Base</p>
                  <p className={cn(
                    "text-lg font-bold",
                    impactResults.percentChange > 0 ? "text-success" :
                      impactResults.percentChange < 0 ? "text-destructive" :
                        "text-muted-foreground"
                  )}>
                    {impactResults.percentChange > 0 ? '+' : ''}{impactResults.percentChange.toFixed(1)}%
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Scenario Cards - Clickable filters */}
        {indicatorOptions.map((option, index) => {
          const isSelected = selectedIndicator === option.id;
          const optionConfig = prescriptiveConfigsByIndicator[option.id as IndicatorKey];

          return (
            <motion.div
              key={option.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="lg:col-span-1"
            >
              <Card
                className={cn(
                  "cursor-pointer transition-all duration-300 hover:shadow-md hover:-translate-y-1 h-full",
                  isSelected && "border-accent ring-2 ring-accent/20"
                )}
                onClick={() => {
                  setSelectedIndicator(option.id as IndicatorKey);
                  updateURL({ indicator: option.id });
                }}
                data-maze="prescriptive-scenario-card"
                data-maze-indicator={option.id}
              >
                <CardContent className="p-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xl">{option.icon}</span>
                    <Target className="h-3.5 w-3.5 text-accent" />
                  </div>
                  <p className="text-xs font-medium text-muted-foreground truncate mb-1">
                    {option.label}
                  </p>
                  <p className="text-xl font-bold text-accent">
                    {optionConfig.baseValue}{optionConfig.unit}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Simulation Panel + AI Analysis (left) and Chart (right) */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Left Column: Simulation Panel + AI Analysis */}
        <div className="space-y-6">
          {/* Panel de Simulación - Compacto */}
          <Card className="border-t-2 border-t-primary">
            <CardHeader className="pb-2 pt-3 px-4">
              <CardTitle className="flex items-center gap-2 text-base">
                <Zap className="h-4 w-4 text-primary" />
                Panel de Simulación
              </CardTitle>
              <CardDescription className="text-xs">
                Ajusta las políticas para el indicador seleccionado
              </CardDescription>
            </CardHeader>
            <CardContent className="px-4 pb-3">
              <div className="space-y-2">
                {Object.entries(currentConfig.sliders).map(([key, config]) => (
                  <div
                    key={key}
                    className="space-y-1"
                    data-maze="simulation-control"
                    data-maze-label={config.label}
                  >
                    <div className="flex items-start justify-between text-sm">
                      <div className="flex-1">
                        <span className="font-medium text-sm">{config.label}</span>
                        <p className="text-[10px] text-muted-foreground mt-0.5 line-clamp-1">{config.description}</p>
                      </div>
                      <span className="text-primary font-semibold ml-2 text-sm">
                        {sliderValues[key] || config.default}{config.unit}
                      </span>
                    </div>
                    <Slider
                      value={[sliderValues[key] || config.default]}
                      onValueChange={([value]) => {
                        const newValues = { ...sliderValues, [key]: value };
                        setSliderValues(newValues);
                        updateURL({ sliders: newValues });
                      }}
                      min={config.min}
                      max={config.max}
                      step={1}
                      className="w-full"
                      data-maze="slider"
                      data-maze-parameter={key}
                    />
                    <div className="flex justify-between text-[10px] text-muted-foreground">
                      <span>{config.min}{config.unit}</span>
                      <span>{config.max}{config.unit}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* AI-Powered Explanation Card */}
          <Card className="border-primary/20 bg-gradient-to-br from-primary/5 via-background to-background border-t-2 border-t-primary">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Sparkles className="h-4 w-4 text-primary animate-pulse" />
                Análisis en Tiempo Real
              </CardTitle>
              <CardDescription className="text-xs">
                Explicación automática de los cambios y su impacto proyectado
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative">
                <div className="absolute -left-2 top-0 h-full w-1 bg-gradient-to-b from-primary via-primary/50 to-transparent rounded-full" />
                <div className="pl-4 space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="mt-1 rounded-full bg-primary/10 p-1.5">
                      {Math.abs(impactResults.percentChange) < 0.5 ? (
                        <Target className="h-3.5 w-3.5 text-muted-foreground" />
                      ) : impactResults.percentChange > 0 ? (
                        <TrendingUp className="h-3.5 w-3.5 text-success" />
                      ) : (
                        <TrendingDown className="h-3.5 w-3.5 text-destructive" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="text-xs leading-relaxed text-foreground/90">
                        {aiExplanation}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 pt-3 border-t border-border/50">
                    <div className="grid grid-cols-3 gap-2">
                      <div className="text-center p-2 rounded-lg bg-secondary/30">
                        <p className="text-[9px] text-muted-foreground mb-0.5">Valor Base</p>
                        <p className="text-sm font-bold text-muted-foreground">
                          {currentConfig.baseValue}{currentConfig.unit}
                        </p>
                      </div>
                      <div className="text-center p-2 rounded-lg bg-secondary/30">
                        <p className="text-[9px] text-muted-foreground mb-0.5">Proyectado</p>
                        <p className="text-sm font-bold text-primary">
                          {impactResults.value.toFixed(1)}{currentConfig.unit}
                        </p>
                      </div>
                      <div className="text-center p-2 rounded-lg bg-secondary/30">
                        <p className="text-[9px] text-muted-foreground mb-0.5">Cambio</p>
                        <p className={cn(
                          "text-sm font-bold",
                          impactResults.percentChange > 0 ? "text-success" :
                            impactResults.percentChange < 0 ? "text-destructive" :
                              "text-muted-foreground"
                        )}>
                          {impactResults.percentChange > 0 ? '+' : ''}{impactResults.percentChange.toFixed(1)}%
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Impact Chart */}
        <Card className="border-t-2 border-t-accent">
          <CardHeader>
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <CardTitle className="font-heading text-base">Proyección con Simulación</CardTitle>
                <CardDescription className="text-xs">
                  Comparación: Histórico, Predicción y Prescripción
                </CardDescription>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-3 text-xs">
                  <span className="flex items-center gap-1.5">
                    <span className="inline-block h-2 w-4 rounded-sm" style={{ background: 'hsl(var(--foreground))' }} />
                    Real
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="inline-block h-2 w-4 rounded-sm" style={{ background: 'hsl(var(--primary))' }} />
                    Predicción
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="inline-block h-2 w-4 rounded-sm" style={{ background: '#f97316' }} />
                    Prescriptivo
                  </span>
                </div>
                <ExportButton
                  elementId="prescriptive-chart"
                  data={chartData}
                  filename={`${selectedIndicator}-prescriptive`}
                  size="sm"
                  variant="ghost"
                  showDataExport={false}
                />
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div id="prescriptive-chart" className="h-[280px] sm:h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart
                  data={chartData}
                  margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis
                    dataKey="year"
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                  />
                  <YAxis
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                    tickFormatter={(v) => `${v.toFixed(0)}${currentConfig.unit}`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                    formatter={(value: number | null) =>
                      value !== null ? `${value.toFixed(1)}${currentConfig.unit}` : 'N/A'
                    }
                  />

                  {/* Areas - orden: real (abajo), predicho (medio), prescriptivo (arriba) */}
                  <Area
                    type="monotone"
                    dataKey="real"
                    fill="hsl(var(--foreground))"
                    fillOpacity={0.15}
                    stroke="none"
                    name="Real"
                  />
                  <Area
                    type="monotone"
                    dataKey="predicho"
                    fill="hsl(var(--primary))"
                    fillOpacity={0.2}
                    stroke="none"
                    name="Predicción"
                  />
                  <Area
                    type="monotone"
                    dataKey="prescriptivo"
                    fill="#f97316"
                    fillOpacity={0.25}
                    stroke="none"
                    name="Prescriptivo"
                  />

                  {/* Lines - para mayor claridad */}
                  <Line
                    type="monotone"
                    dataKey="real"
                    stroke="hsl(var(--foreground))"
                    strokeWidth={2.5}
                    dot={{ r: 4, fill: 'hsl(var(--foreground))' }}
                    name="Real"
                    connectNulls={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="predicho"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    strokeDasharray="6 3"
                    dot={{ r: 4, fill: 'hsl(var(--primary))' }}
                    name="Predicción"
                    connectNulls={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="prescriptivo"
                    stroke="#f97316"
                    strokeWidth={2.5}
                    dot={{ r: 5, fill: '#f97316' }}
                    name="Prescriptivo"
                    connectNulls={false}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-muted/50 rounded-lg p-4 border border-border flex flex-col items-center justify-center text-center">
                <p className="text-xs text-muted-foreground mb-2">
                  {selectedIndicator === 'pib' ? 'PIB Proyectado' :
                    selectedIndicator === 'pobreza' ? 'Pobreza Proyectada' :
                      selectedIndicator === 'desempleo' ? 'Desempleo Proyectado' :
                        selectedIndicator === 'poblacion' ? 'Población Proyectada' :
                          'Inseguridad Proyectada'}
                </p>
                <p className="text-lg font-bold text-foreground">
                  {selectedIndicator === 'pib' && '$'}
                  {impactResults.value.toFixed(selectedIndicator === 'poblacion' ? 2 : 1)}
                  {currentConfig.unit}
                  <span className={impactResults.percentChange > 0 ? 'text-success' : 'text-destructive'}>
                    {impactResults.percentChange > 0 ? ' ↗' : impactResults.percentChange < 0 ? ' ↘' : ''}
                  </span>
                </p>
              </div>
              <div className="bg-muted/50 rounded-lg p-4 border border-border flex flex-col items-center justify-center text-center">
                <p className="text-xs text-muted-foreground mb-2">
                  {selectedIndicator === 'pib' ? 'IDH Proyectado' :
                    selectedIndicator === 'pobreza' ? 'Acceso Salud' :
                      selectedIndicator === 'desempleo' ? 'Empleo Formal' :
                        selectedIndicator === 'poblacion' ? 'Urbanización' :
                          'Percepción Seguridad'}
                </p>
                <p className="text-lg font-bold text-foreground">
                  {selectedIndicator === 'pib' ? (((74 + (impactResults.percentChange * 0.5)) / 100).toFixed(3)) :
                    selectedIndicator === 'pobreza' ? `${(70 + (impactResults.percentChange * 0.6)).toFixed(1)}%` :
                      selectedIndicator === 'desempleo' ? `${(52 - (impactResults.percentChange * 0.5)).toFixed(1)}%` :
                        selectedIndicator === 'poblacion' ? `${(64 + (impactResults.percentChange * 0.2)).toFixed(1)}%` :
                          `${(35 - (impactResults.percentChange * 0.5)).toFixed(1)}%`}
                  <span className={impactResults.percentChange > 0 ? 'text-success' : 'text-destructive'}>
                    {impactResults.percentChange > 0 ? ' ↗' : impactResults.percentChange < 0 ? ' ↘' : ''}
                  </span>
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
}
