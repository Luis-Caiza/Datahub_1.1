import { SimulationPanel } from '@/components/organisms/SimulationPanel';
import { ChartPlaceholder } from '@/components/organisms/ChartPlaceholder';
import { Badge } from '@/components/ui/badge';
import { Layers, Lightbulb, AlertCircle, CheckCircle2 } from 'lucide-react';

const scenarios = [
  {
    name: 'Escenario Optimista',
    description: 'Crecimiento sostenido con reformas estructurales',
    icon: CheckCircle2,
    color: 'success',
    metrics: { gdp: '+4.5%', employment: '92%', development: 'Alto' },
  },
  {
    name: 'Escenario Base',
    description: 'Continuidad de tendencias actuales',
    icon: Layers,
    color: 'primary',
    metrics: { gdp: '+2.8%', employment: '87%', development: 'Medio-Alto' },
  },
  {
    name: 'Escenario Adverso',
    description: 'Shocks externos y desaceleración',
    icon: AlertCircle,
    color: 'warning',
    metrics: { gdp: '+0.5%', employment: '79%', development: 'Medio' },
  },
];

export function ScenariosSection() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-heading font-semibold">Escenarios What-If</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Simulación de escenarios alternativos
          </p>
        </div>
        <Badge variant="secondary">
          <Lightbulb className="mr-1 h-3 w-3" />
          Interactivo
        </Badge>
      </div>

      {/* Scenario Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        {scenarios.map((scenario, index) => {
          const Icon = scenario.icon;
          const colorClasses = {
            success: 'border-success/30 bg-success/5',
            primary: 'border-primary/30 bg-primary/5',
            warning: 'border-warning/30 bg-warning/5',
          };
          const iconClasses = {
            success: 'bg-success/10 text-success',
            primary: 'bg-primary/10 text-primary',
            warning: 'bg-warning/10 text-warning',
          };

          return (
            <div
              key={index}
              className={`rounded-xl border p-5 transition-all duration-300 hover:shadow-md cursor-pointer ${colorClasses[scenario.color as keyof typeof colorClasses]}`}
            >
              <div className="flex items-start gap-3">
                <div className={`rounded-lg p-2 ${iconClasses[scenario.color as keyof typeof iconClasses]}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <h3 className="font-heading font-semibold">{scenario.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {scenario.description}
                  </p>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                <div>
                  <p className="text-xs text-muted-foreground">PIB</p>
                  <p className="font-semibold">{scenario.metrics.gdp}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Empleo</p>
                  <p className="font-semibold">{scenario.metrics.employment}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">IDH</p>
                  <p className="font-semibold">{scenario.metrics.development}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ChartPlaceholder
            title="Comparación de Escenarios"
            description="Proyección comparativa de indicadores clave"
            type="line"
            height="h-80"
          />
        </div>
        <SimulationPanel />
      </div>

      {/* Impact Analysis */}
      <ChartPlaceholder
        title="Análisis de Impacto"
        description="Sensibilidad de variables ante cambios en parámetros"
        type="bar"
        height="h-56"
      />
    </div>
  );
}
