import { useState } from 'react';
import { Play, RotateCcw, Download, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

interface SimulationVariable {
  id: string;
  name: string;
  unit: string;
  min: number;
  max: number;
  default: number;
  step: number;
}

const variables: SimulationVariable[] = [
  { id: 'investment', name: 'Inversión en Educación', unit: '%', min: 0, max: 30, default: 12, step: 0.5 },
  { id: 'health', name: 'Gasto en Salud', unit: '%', min: 0, max: 20, default: 8, step: 0.5 },
  { id: 'employment', name: 'Tasa de Empleo', unit: '%', min: 60, max: 100, default: 85, step: 1 },
  { id: 'gdp', name: 'Crecimiento PIB', unit: '%', min: -5, max: 10, default: 3, step: 0.1 },
];

export function SimulationPanel() {
  const [values, setValues] = useState<Record<string, number>>(
    Object.fromEntries(variables.map((v) => [v.id, v.default]))
  );
  const [isSimulating, setIsSimulating] = useState(false);

  const handleSliderChange = (id: string, newValue: number[]) => {
    setValues((prev) => ({ ...prev, [id]: newValue[0] }));
  };

  const handleReset = () => {
    setValues(Object.fromEntries(variables.map((v) => [v.id, v.default])));
  };

  const handleSimulate = () => {
    setIsSimulating(true);
    setTimeout(() => setIsSimulating(false), 2000);
  };

  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="font-heading font-semibold">Simulador de Escenarios</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Ajusta los parámetros para proyectar resultados
          </p>
        </div>
        <Badge variant="accent" className="bg-accent text-accent-foreground">What-if</Badge>
      </div>

      <div className="space-y-6">
        {variables.map((variable) => (
          <div key={variable.id} className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">{variable.name}</span>
                <Tooltip>
                  <TooltipTrigger>
                    <Info className="h-3.5 w-3.5 text-muted-foreground" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Rango: {variable.min} - {variable.max}{variable.unit}</p>
                  </TooltipContent>
                </Tooltip>
              </div>
              <span className="text-sm font-semibold text-primary">
                {values[variable.id]}{variable.unit}
              </span>
            </div>
            <Slider
              value={[values[variable.id]]}
              onValueChange={(value) => handleSliderChange(variable.id, value)}
              min={variable.min}
              max={variable.max}
              step={variable.step}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>{variable.min}{variable.unit}</span>
              <span>{variable.max}{variable.unit}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Results Preview */}
      <div className="mt-6 rounded-lg bg-secondary/30 p-4">
        <h4 className="mb-3 text-sm font-medium">Resultado Proyectado</h4>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-muted-foreground">Índice Desarrollo</p>
            <p className="text-xl font-bold text-success">+12.4%</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Impacto Social</p>
            <p className="text-xl font-bold text-accent">Alto</p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-6 flex gap-3">
        <Button
          onClick={handleSimulate}
          disabled={isSimulating}
          className="flex-1 gap-2"
        >
          {isSimulating ? (
            <>
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
              Simulando...
            </>
          ) : (
            <>
              <Play className="h-4 w-4" />
              Simular
            </>
          )}
        </Button>
        <Button variant="outline" size="icon" onClick={handleReset}>
          <RotateCcw className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="icon">
          <Download className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
