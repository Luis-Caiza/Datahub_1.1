import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, TrendingUp, TrendingDown, Activity } from 'lucide-react';
import { saludIndicadores, educacionPorNivel } from '@/data/ecuadorMockData';
import { useDashboardFilters } from '@/hooks/useDashboardFilters';
import { FilterIndicator } from '@/components/molecules/FilterIndicator';
import { ExportButton } from '@/components/molecules/ExportButton';
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  Legend,
} from 'recharts';

const correlations = [
  { from: 'Inversión Educación', to: 'PIB per cápita', correlation: 0.85, direction: 'positive' },
  { from: 'Gasto Salud', to: 'Esperanza Vida', correlation: 0.78, direction: 'positive' },
  { from: 'Desempleo', to: 'Índice Pobreza', correlation: 0.72, direction: 'positive' },
  { from: 'Urbanización', to: 'Contaminación', correlation: 0.65, direction: 'negative' },
];

const scatterData = [
  { x: 15, y: 72, name: 'Esmeraldas' },
  { x: 22, y: 75, name: 'Manabí' },
  { x: 35, y: 77, name: 'Guayas' },
  { x: 42, y: 78, name: 'Pichincha' },
  { x: 28, y: 76, name: 'Azuay' },
  { x: 18, y: 73, name: 'Los Ríos' },
  { x: 30, y: 76, name: 'El Oro' },
  { x: 25, y: 75, name: 'Tungurahua' },
];

const variableImportance = [
  { name: 'Inversión Educación', importance: 92 },
  { name: 'Acceso a Salud', importance: 85 },
  { name: 'Infraestructura', importance: 78 },
  { name: 'Estabilidad Política', importance: 71 },
  { name: 'Comercio Exterior', importance: 64 },
];

export function AnalysisSection() {
  const { filters, toggleFilter } = useDashboardFilters();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Filter Indicator */}
      <FilterIndicator />

      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-heading font-bold">Correlación y Factores Clave</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Correlaciones y variables explicativas del Ecuador
          </p>
          <p className="mt-2 text-xs font-medium text-foreground/80">
            💡 Explora las variables que más impactan en el desarrollo socioeconómico del país
          </p>
        </div>
        <Badge variant="secondary">Explicativo</Badge>
      </div>

      {/* Correlation Cards */}
      <div className="grid gap-4 sm:grid-cols-2">
        {correlations.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group flex items-center gap-4 rounded-xl border border-border border-t-2 border-t-primary bg-card p-4 transition-all duration-300 hover:shadow-md hover:border-primary/30 cursor-pointer"
          >
            <div className="flex-1">
              <div className="flex items-center gap-2 text-sm font-medium">
                <span>{item.from}</span>
                <ArrowRight className="h-4 w-4 text-muted-foreground" />
                <span>{item.to}</span>
              </div>
              <div className="mt-2 flex items-center gap-2">
                {item.direction === 'positive' ? (
                  <TrendingUp className="h-4 w-4 text-success" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-destructive" />
                )}
                <span className="text-xs text-muted-foreground">
                  Correlación {item.direction === 'positive' ? 'positiva' : 'negativa'}
                </span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-primary">{item.correlation}</p>
              <p className="text-xs text-muted-foreground">R²</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-border border-t-2 border-t-pink-500 bg-card p-5 cursor-pointer hover:shadow-lg transition-all">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-heading font-semibold">Educación vs Cobertura/Deserción</h3>
            <ExportButton
              elementId="analysis-education-chart"
              data={educacionPorNivel}
              filename="educacion-cobertura-desercion"
              size="sm"
              variant="ghost"
              showDataExport={false}
            />
          </div>
          <div id="analysis-education-chart" className="h-64 sm:h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={educacionPorNivel}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis
                  dataKey="nivel"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  style={{ cursor: 'pointer' }}
                />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Bar
                  dataKey="cobertura"
                  name="Cobertura %"
                  radius={[4, 4, 0, 0]}
                  onClick={(data) => {
                    if (data && data.nivel) {
                      toggleFilter('nivel', data.nivel);
                    }
                  }}
                >
                  {educacionPorNivel.map((entry, index) => (
                    <Cell
                      key={`cell-cobertura-${index}`}
                      fill={filters.nivel === entry.nivel ? 'hsl(var(--primary))' : 'hsl(var(--primary) / 0.6)'}
                      style={{ cursor: 'pointer' }}
                    />
                  ))}
                </Bar>
                <Bar
                  dataKey="desercion"
                  name="Deserción %"
                  radius={[4, 4, 0, 0]}
                  onClick={(data) => {
                    if (data && data.nivel) {
                      toggleFilter('nivel', data.nivel);
                    }
                  }}
                >
                  {educacionPorNivel.map((entry, index) => (
                    <Cell
                      key={`cell-desercion-${index}`}
                      fill={filters.nivel === entry.nivel ? 'hsl(var(--destructive))' : 'hsl(var(--destructive) / 0.6)'}
                      style={{ cursor: 'pointer' }}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-3 text-right">
            <p className="text-[10px] text-muted-foreground/70">Fuente: Ministerio de Educación</p>
          </div>
        </div>

        <div className="rounded-xl border border-border border-t-2 border-t-green-500 bg-card p-5 cursor-pointer hover:shadow-lg transition-all">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-heading font-semibold">PIB per cápita vs Esperanza de Vida</h3>
            <ExportButton
              elementId="analysis-scatter-chart"
              data={scatterData}
              filename="pib-esperanza-vida"
              size="sm"
              variant="ghost"
              showDataExport={false}
            />
          </div>
          <p className="text-sm text-muted-foreground mb-4">Por provincia (correlación: 0.78)</p>
          <div id="analysis-scatter-chart" className="h-56 sm:h-72">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis
                  type="number"
                  dataKey="x"
                  name="PIB (miles USD)"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  label={{ value: 'PIB per cápita (miles USD)', position: 'bottom', fontSize: 11 }}
                />
                <YAxis
                  type="number"
                  dataKey="y"
                  name="Esperanza vida"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  domain={[70, 80]}
                  label={{ value: 'Esperanza de vida', angle: -90, position: 'left', fontSize: 11 }}
                />
                <Tooltip
                  cursor={{ strokeDasharray: '3 3' }}
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                  formatter={(value, name) => [value, name === 'x' ? 'PIB (miles USD)' : 'Esperanza vida']}
                  labelFormatter={(_, payload) => payload[0]?.payload?.name || ''}
                />
                <Scatter data={scatterData} fill="hsl(var(--primary))">
                  {scatterData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={
                        filters.province === entry.name
                          ? 'hsl(var(--success))'
                          : entry.x > 30
                            ? 'hsl(var(--success) / 0.6)'
                            : 'hsl(var(--primary) / 0.6)'
                      }
                      style={{ cursor: 'pointer' }}
                      onClick={() => toggleFilter('province', entry.name)}
                    />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-3 text-right">
            <p className="text-[10px] text-muted-foreground/70">Fuente: BCE/INEC</p>
          </div>
        </div>
      </div>

      {/* Variable Importance */}
      <div className="rounded-xl border border-border border-t-2 border-t-primary bg-card p-5">
        <h3 className="mb-4 font-heading font-semibold flex items-center gap-2">
          <Activity className="h-4 w-4 text-primary" />
          Importancia de Variables (Feature Importance)
        </h3>
        <div className="space-y-4">
          {variableImportance.map((variable, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="space-y-2"
            >
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">{variable.name}</span>
                <span className="text-muted-foreground">{variable.importance}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-secondary">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${variable.importance}%` }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Health Indicators */}
      <div className="rounded-xl border border-border bg-card p-5">
        <h3 className="mb-4 font-heading font-semibold">Indicadores de Salud Ecuador</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {saludIndicadores.map((ind, idx) => (
            <div key={idx} className="rounded-lg bg-secondary/30 p-4">
              <p className="text-sm text-muted-foreground">{ind.indicador}</p>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-2xl font-bold">{ind.valor}</span>
                <span className="text-xs text-muted-foreground">{ind.unidad}</span>
              </div>
              <div className="flex items-center gap-1 mt-2">
                {ind.trend > 0 ? (
                  <TrendingUp className="h-3 w-3 text-success" />
                ) : (
                  <TrendingDown className="h-3 w-3 text-destructive" />
                )}
                <span className={`text-xs ${ind.trend > 0 ? 'text-success' : 'text-destructive'}`}>
                  {ind.trend > 0 ? '+' : ''}{ind.trend}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
