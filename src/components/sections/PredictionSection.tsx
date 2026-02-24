import { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Brain,
  Target,
  AlertTriangle,
  CheckCircle,
  Sparkles,
  TrendingUp,
  TrendingDown,
  Info,
  ChevronDown,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { predictionIndicators, shapValuesByIndicator, desempleoPorRegion, provinciasEcuador } from '@/data/ecuadorMockData';
import { useDashboardFilters } from '@/hooks/useDashboardFilters';
import { ExportButton } from '@/components/molecules/ExportButton';
import { ComparisonSelector } from '@/components/molecules/ComparisonSelector';
import { ChartSkeleton, KPICardSkeleton } from '@/components/molecules/ChartSkeleton';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  ComposedChart,
  BarChart,
  Bar,
  Cell,
  Legend,
  ReferenceLine,
} from 'recharts';

type IndicatorKey = keyof typeof predictionIndicators;

const indicatorOptions = [
  { id: 'pib', label: 'PIB Nacional', icon: '📈' },
  { id: 'pobreza', label: 'Índice de Pobreza', icon: '📉' },
  { id: 'poblacion', label: 'Población', icon: '👥' },
  { id: 'inseguridad', label: 'Tasa de Inseguridad', icon: '🔒' },
  { id: 'desempleo', label: 'Tasa de Desempleo', icon: '💼' },
];

export function PredictionSection() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [showXAI, setShowXAI] = useState(true);
  const [selectedIndicator, setSelectedIndicator] = useState<IndicatorKey>('pib');
  const [isLoading, setIsLoading] = useState(false);
  const [comparisonMode, setComparisonMode] = useState<{
    active: boolean;
    indicator1?: IndicatorKey;
    indicator2?: IndicatorKey;
  }>({ active: false });
  const { filters, toggleFilter } = useDashboardFilters();

  // Leer valores desde URL
  useEffect(() => {
    const indicator = searchParams.get('indicator') as IndicatorKey;
    const xai = searchParams.get('xai');

    if (indicator && indicatorOptions.some(opt => opt.id === indicator)) {
      setSelectedIndicator(indicator);
    }
    if (xai !== null) {
      setShowXAI(xai === 'true');
    }
  }, [searchParams]);

  // Helper para actualizar URL
  const updateURL = (updates: { indicator?: string; xai?: boolean }) => {
    setIsLoading(true);
    const params = new URLSearchParams(searchParams);
    if (updates.indicator) {
      params.set('indicator', updates.indicator);
    }
    if (updates.xai !== undefined) {
      params.set('xai', updates.xai.toString());
    }
    navigate(`/prediction?${params.toString()}`);
    setTimeout(() => setIsLoading(false), 500);
  };

  const handleCompare = (option1: string, option2: string) => {
    setComparisonMode({
      active: true,
      indicator1: option1 as IndicatorKey,
      indicator2: option2 as IndicatorKey,
    });
  };

  const handleDisableComparison = () => {
    setComparisonMode({ active: false });
  };

  const currentIndicator = predictionIndicators[selectedIndicator];
  const currentShapValues = shapValuesByIndicator[selectedIndicator] || [];

  // Data regional dinámica según indicador
  const regionalData = useMemo(() => {
    if (selectedIndicator === 'desempleo') {
      return desempleoPorRegion.map(item => ({
        region: item.region,
        valor: item.tasa,
        unidad: '%'
      }));
    }

    // Para otros indicadores, usar datos de provinciasEcuador
    const topProvincias = provinciasEcuador
      .sort((a, b) => {
        if (selectedIndicator === 'pib') return b.pib - a.pib;
        if (selectedIndicator === 'pobreza') return b.pobreza - a.pobreza;
        if (selectedIndicator === 'poblacion') return b.poblacion - a.poblacion;
        if (selectedIndicator === 'inseguridad') return (1 - a.seguridad) - (1 - b.seguridad);
        return 0;
      })
      .slice(0, 8);

    return topProvincias.map(prov => {
      let valor = 0;
      let unidad = '';

      switch (selectedIndicator) {
        case 'pib':
          valor = prov.pib;
          unidad = 'B USD';
          break;
        case 'pobreza':
          valor = prov.pobreza * 100;
          unidad = '%';
          break;
        case 'poblacion':
          valor = prov.poblacion / 1000000;
          unidad = 'M';
          break;
        case 'inseguridad':
          valor = (1 - prov.seguridad) * 100;
          unidad = '%';
          break;
      }

      return {
        region: prov.nombre,
        valor,
        unidad
      };
    });
  }, [selectedIndicator]);

  // Título dinámico para el gráfico regional
  const regionalChartTitle = useMemo(() => {
    const titles: Record<IndicatorKey, string> = {
      pib: 'PIB por Provincia',
      pobreza: 'Tasa de Pobreza por Provincia',
      poblacion: 'Población por Provincia',
      inseguridad: 'Tasa de Inseguridad por Provincia',
      desempleo: 'Desempleo por Región'
    };
    return titles[selectedIndicator];
  }, [selectedIndicator]);

  const chartData = useMemo(() => {
    const datos = currentIndicator.datos;
    if (selectedIndicator === 'pib') {
      return datos.map(item => ({
        ...item,
        real: item.real ? item.real / 1000 : null,
        predicho: item.predicho ? item.predicho / 1000 : null,
        lower: item.lower ? item.lower / 1000 : null,
        upper: item.upper ? item.upper / 1000 : null,
      }));
    }
    return datos;
  }, [currentIndicator, selectedIndicator]);

  const getStatusBadge = (tendencia: string, indicadorId: string) => {
    // Para pobreza, desempleo e inseguridad, "up" es malo
    const isNegativeIndicator = ['pobreza', 'inseguridad', 'desempleo'].includes(indicadorId);
    const isPositive = isNegativeIndicator ? tendencia === 'down' : tendencia === 'up';

    return isPositive ? (
      <Badge variant="success" className="gap-1">
        <TrendingUp className="h-3 w-3" />
        Mejora
      </Badge>
    ) : (
      <Badge variant="destructive" className="gap-1">
        <TrendingDown className="h-3 w-3" />
        Alerta
      </Badge>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Section Header with Selector */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-heading font-bold">Centro de Predicción</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Proyecciones ML con explicabilidad integrada
          </p>
          <p className="mt-2 text-xs font-medium text-foreground/80">
            🔮 Visualiza proyecciones futuras basadas en modelos de Machine Learning con alta precisión
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap relative">
          <ComparisonSelector
            options={indicatorOptions.map(opt => ({ value: opt.id, label: opt.label }))}
            onCompare={handleCompare}
            onDisable={handleDisableComparison}
            isActive={comparisonMode.active}
          />
          <Select
            value={selectedIndicator}
            onValueChange={(v) => {
              setSelectedIndicator(v as IndicatorKey);
              updateURL({ indicator: v });
            }}
            data-maze="prediction-indicator-select"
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
          <Button
            variant={showXAI ? 'default' : 'secondary'}
            onClick={() => {
              const newValue = !showXAI;
              setShowXAI(newValue);
              updateURL({ xai: newValue });
            }}
            className="gap-2"
            data-maze="toggle-xai"
            data-maze-state={showXAI ? 'enabled' : 'disabled'}
          >
            <Sparkles className="h-4 w-4" />
            XAI
          </Button>
          <Badge variant="secondary">
            <Brain className="mr-1 h-3 w-3" />
            ML Activo
          </Badge>
        </div>
      </div>

      {/* Current Indicator Summary + Quick Prediction Cards */}
      {isLoading ? (
        <div className="grid gap-3 lg:grid-cols-7">
          <KPICardSkeleton />
          {Array.from({ length: 5 }).map((_, i) => (
            <KPICardSkeleton key={i} />
          ))}
        </div>
      ) : (
        <div className="grid gap-3 lg:grid-cols-7">
          {/* Current Indicator Summary - Larger card on the left */}
          <Card className="lg:col-span-2 border-primary/30 bg-primary/5 border-t-2 border-t-primary">
            <CardContent className="p-3">
              <div className="flex flex-col gap-2">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-lg font-heading font-bold">{currentIndicator.nombre}</h3>
                    {getStatusBadge(currentIndicator.tendencia, selectedIndicator)}
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-2">{currentIndicator.descripcion}</p>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div>
                    <p className="text-[10px] text-muted-foreground uppercase">Actual</p>
                    <p className="text-lg font-bold">
                      {selectedIndicator === 'pib' ? `$${currentIndicator.actual}B` :
                        ['pobreza', 'desempleo'].includes(selectedIndicator) ? `${currentIndicator.actual}%` :
                          selectedIndicator === 'poblacion' ? `${currentIndicator.actual}M` :
                            currentIndicator.actual}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] text-muted-foreground uppercase">Predicción 2025</p>
                    <p className="text-lg font-bold text-primary">
                      {selectedIndicator === 'pib' ? `$${currentIndicator.prediccion}B` :
                        ['pobreza', 'desempleo'].includes(selectedIndicator) ? `${currentIndicator.prediccion}%` :
                          selectedIndicator === 'poblacion' ? `${currentIndicator.prediccion}M` :
                            currentIndicator.prediccion}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] text-muted-foreground uppercase">Confianza</p>
                    <div className="flex flex-col items-center gap-0.5">
                      <p className={cn(
                        "text-lg font-bold",
                        currentIndicator.confianza >= 80 ? "text-success" :
                          currentIndicator.confianza >= 70 ? "text-warning" : "text-destructive"
                      )}>
                        {currentIndicator.confianza}%
                      </p>
                      <Progress
                        value={currentIndicator.confianza}
                        className={cn(
                          "h-1 w-10",
                          currentIndicator.confianza >= 80 ? "[&>div]:bg-success" :
                            currentIndicator.confianza >= 70 ? "[&>div]:bg-warning" : "[&>div]:bg-destructive"
                        )}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Prediction Cards - Smaller cards on the right */}
          {indicatorOptions.map((option, index) => {
            const indicator = predictionIndicators[option.id as IndicatorKey];
            const isSelected = selectedIndicator === option.id;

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
                    isSelected && "border-primary ring-2 ring-primary/20"
                  )}
                  onClick={() => {
                    setSelectedIndicator(option.id as IndicatorKey);
                    updateURL({ indicator: option.id });
                  }}
                  data-maze="prediction-kpi-card"
                  data-maze-indicator={option.id}
                >
                  <CardContent className="p-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xl">{option.icon}</span>
                      {indicator.confianza >= 80 ? (
                        <CheckCircle className="h-3.5 w-3.5 text-success" />
                      ) : (
                        <AlertTriangle className="h-3.5 w-3.5 text-warning" />
                      )}
                    </div>
                    <p className="text-xs font-medium text-muted-foreground truncate mb-1">
                      {option.label}
                    </p>
                    <p className="text-xl font-bold text-primary">
                      {option.id === 'pib' ? `$${indicator.prediccion}B` :
                        ['pobreza', 'desempleo'].includes(option.id) ? `${indicator.prediccion}%` :
                          option.id === 'poblacion' ? `${indicator.prediccion}M` :
                            indicator.prediccion}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Main Chart with Uncertainty */}
      {isLoading ? (
        <ChartSkeleton showHeader showLegend height="h-56 sm:h-72" />
      ) : comparisonMode.active && comparisonMode.indicator1 && comparisonMode.indicator2 ? (
        // Comparison: Two charts side by side
        <div className="grid gap-6 lg:grid-cols-2">
          {[comparisonMode.indicator1, comparisonMode.indicator2].map((indicatorKey) => {
            const indicator = predictionIndicators[indicatorKey];
            const data = indicator.datos;

            return (
              <Card key={indicatorKey} className="border-t-2 border-t-primary">
                <CardHeader>
                  <div>
                    <CardTitle className="font-heading text-base">{indicator.nombre} - Forecasting</CardTitle>
                    <CardDescription>
                      Proyección ({indicator.unidad})
                    </CardDescription>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="h-56 sm:h-72">
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart data={data}>
                        <defs>
                          <linearGradient id={`gradient-${indicatorKey}`} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0.05} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="year" stroke="hsl(var(--muted-foreground))" fontSize={11} />
                        <YAxis
                          stroke="hsl(var(--muted-foreground))"
                          fontSize={11}
                          tickFormatter={(value) =>
                            indicatorKey === 'pib' ? `$${value}B` :
                              ['pobreza', 'desempleo'].includes(indicatorKey) ? `${value}%` :
                                indicatorKey === 'poblacion' ? `${value}M` :
                                  value.toString()
                          }
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: 'hsl(var(--card))',
                            border: '1px solid hsl(var(--border))',
                            borderRadius: '8px',
                          }}
                        />
                        <Legend />
                        <Area
                          type="monotone"
                          dataKey="upper"
                          stroke="none"
                          fill={`url(#gradient-${indicatorKey})`}
                          name="Banda Superior"
                        />
                        <Area
                          type="monotone"
                          dataKey="lower"
                          stroke="none"
                          fill="hsl(var(--background))"
                          name="Banda Inferior"
                        />
                        <Line
                          type="monotone"
                          dataKey="real"
                          stroke="hsl(var(--foreground))"
                          strokeWidth={2}
                          dot={{ fill: 'hsl(var(--foreground))', r: 3 }}
                          name="Real"
                          connectNulls={false}
                        />
                        <Line
                          type="monotone"
                          dataKey="predicho"
                          stroke="hsl(var(--primary))"
                          strokeWidth={2}
                          strokeDasharray="5 5"
                          dot={{ fill: 'hsl(var(--primary))', r: 3 }}
                          name="Predicción"
                        />
                        <ReferenceLine x="2023" stroke="hsl(var(--muted-foreground))" strokeDasharray="3 3" />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="mt-2 flex justify-between items-center text-xs">
                    <Badge variant="outline" className="text-xs">Confianza: {indicator.confianza}%</Badge>
                    <p className="text-[10px] text-muted-foreground/70">Fuente: BCE/INEC</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2 border-t-2 border-t-primary">
            <CardHeader>
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <CardTitle className="font-heading">{currentIndicator.nombre} - Forecasting</CardTitle>
                  <CardDescription>
                    Proyección con bandas de incertidumbre ({currentIndicator.unidad})
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">2018-2026</Badge>
                  <ExportButton
                    elementId="prediction-main-chart"
                    data={chartData}
                    filename={`${selectedIndicator}-prediction`}
                    size="sm"
                    showDataExport={false}
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div id="prediction-main-chart" className="h-56 sm:h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={chartData}>
                    <defs>
                      <linearGradient id="uncertaintyGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0.05} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis
                      dataKey="year"
                      stroke="hsl(var(--muted-foreground))"
                      fontSize={12}
                      style={{ cursor: 'pointer' }}
                    />
                    <YAxis
                      stroke="hsl(var(--muted-foreground))"
                      fontSize={12}
                      tickFormatter={(value) =>
                        selectedIndicator === 'pib' ? `$${value}B` :
                          ['pobreza', 'desempleo'].includes(selectedIndicator) ? `${value}%` :
                            selectedIndicator === 'poblacion' ? `${value}M` :
                              value.toString()
                      }
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px',
                      }}
                    />
                    <Legend />
                    <Area
                      type="monotone"
                      dataKey="upper"
                      stroke="none"
                      fill="url(#uncertaintyGradient)"
                      name="Banda Superior"
                    />
                    <Area
                      type="monotone"
                      dataKey="lower"
                      stroke="none"
                      fill="hsl(var(--background))"
                      name="Banda Inferior"
                    />
                    <Line
                      type="monotone"
                      dataKey="real"
                      stroke="hsl(var(--foreground))"
                      strokeWidth={2}
                      dot={{ fill: 'hsl(var(--foreground))', r: 4, cursor: 'pointer' }}
                      name="Real"
                      connectNulls={false}
                      onClick={(data) => {
                        if (data && data.payload && data.payload.year) {
                          toggleFilter('year', data.payload.year);
                        }
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="predicho"
                      stroke="hsl(var(--primary))"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      dot={{ fill: 'hsl(var(--primary))', r: 4, cursor: 'pointer' }}
                      name="Predicción"
                      onClick={(data) => {
                        if (data && data.payload && data.payload.year) {
                          toggleFilter('year', data.payload.year);
                        }
                      }}
                    />
                    <ReferenceLine x="2023" stroke="hsl(var(--muted-foreground))" strokeDasharray="3 3" />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 text-right">
                <p className="text-[10px] text-muted-foreground/70">Fuente: BCE/INEC - Modelo ML</p>
              </div>
            </CardContent>
          </Card>

          {/* Model Stats */}
          <div className="space-y-4">
            <Card>
              <CardContent className="p-5">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-primary/10 p-2">
                    <Target className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Precisión del Modelo</p>
                    <p className="text-2xl font-bold">{currentIndicator.confianza > 85 ? '94.2%' : currentIndicator.confianza > 75 ? '88.5%' : '82.1%'}</p>
                  </div>
                </div>
                <div className="mt-4 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">RMSE</span>
                    <span className="font-medium">{selectedIndicator === 'pib' ? '2.34B' : '0.42'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">MAE</span>
                    <span className="font-medium">{selectedIndicator === 'pib' ? '1.89B' : '0.31'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">R²</span>
                    <span className="font-medium">{currentIndicator.confianza > 85 ? '0.942' : currentIndicator.confianza > 75 ? '0.885' : '0.821'}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Info className="h-4 w-4 text-muted-foreground" />
                  Modelo Utilizado
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">XGBoost</Badge>
                    <Badge variant="outline">ARIMA</Badge>
                    <Badge variant="outline">Ensemble</Badge>
                  </div>
                  <p className="text-muted-foreground mt-3">
                    Combinación de modelos con validación cruzada temporal para {currentIndicator.nombre.toLowerCase()}.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* XAI Section - SHAP Values */}
      {showXAI && currentShapValues.length > 0 && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
        >
          <Card className="border-accent/30 bg-accent/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-accent" />
                Explicabilidad (XAI) - Valores SHAP
              </CardTitle>
              <CardDescription>
                Contribución de cada variable a la predicción de {currentIndicator.nombre} 2025
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={currentShapValues}
                    layout="vertical"
                    margin={{ left: 120, right: 20 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis
                      type="number"
                      stroke="hsl(var(--muted-foreground))"
                      fontSize={12}
                      tickFormatter={(v) => v.toFixed(2)}
                    />
                    <YAxis
                      type="category"
                      dataKey="variable"
                      stroke="hsl(var(--muted-foreground))"
                      fontSize={12}
                      width={110}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px',
                      }}
                      formatter={(value: number) => [value.toFixed(3), 'Impacto SHAP']}
                    />
                    <ReferenceLine x={0} stroke="hsl(var(--muted-foreground))" />
                    <Bar dataKey="impacto" radius={[0, 4, 4, 0]}>
                      {currentShapValues.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={entry.direccion === 'positive'
                            ? 'hsl(var(--success))'
                            : 'hsl(var(--destructive))'
                          }
                          style={{ cursor: 'pointer' }}
                          onClick={() => toggleFilter('variable', entry.variable)}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="mt-4 flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-success" />
                  <span className="text-muted-foreground">
                    {['pobreza', 'inseguridad', 'desempleo'].includes(selectedIndicator)
                      ? 'Aumenta el indicador (negativo)'
                      : 'Aumenta predicción (positivo)'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingDown className="h-4 w-4 text-destructive" />
                  <span className="text-muted-foreground">
                    {['pobreza', 'inseguridad', 'desempleo'].includes(selectedIndicator)
                      ? 'Disminuye el indicador (positivo)'
                      : 'Disminuye predicción (negativo)'}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Regional Forecast */}
      <Card>
        <CardHeader>
          <CardTitle className="font-heading">{regionalChartTitle}</CardTitle>
          <CardDescription>
            Distribución regional - Top provincias
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={regionalData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis
                  dataKey="region"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  angle={-45}
                  textAnchor="end"
                  height={60}
                  style={{ cursor: 'pointer' }}
                />
                <YAxis
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickFormatter={(v) =>
                    selectedIndicator === 'poblacion'
                      ? `${v.toFixed(1)}M`
                      : selectedIndicator === 'pib'
                        ? `$${v.toFixed(1)}B`
                        : `${v.toFixed(1)}%`
                  }
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                  formatter={(value: number, name: string) => {
                    const formattedValue =
                      selectedIndicator === 'poblacion'
                        ? `${value.toFixed(2)}M`
                        : selectedIndicator === 'pib'
                          ? `$${value.toFixed(1)}B`
                          : `${value.toFixed(1)}%`;
                    return [formattedValue, currentIndicator.nombre];
                  }}
                />
                <Bar
                  dataKey="valor"
                  radius={[4, 4, 0, 0]}
                  onClick={(data) => {
                    if (data && data.region) {
                      toggleFilter('region', data.region);
                    }
                  }}
                >
                  {regionalData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={filters.region === entry.region ? 'hsl(var(--primary))' : 'hsl(var(--primary) / 0.6)'}
                      style={{ cursor: 'pointer' }}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
