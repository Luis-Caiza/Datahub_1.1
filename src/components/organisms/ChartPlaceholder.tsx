import { LucideIcon, BarChart3, LineChart, PieChart, Activity } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ChartPlaceholderProps {
  title: string;
  description?: string;
  icon?: LucideIcon;
  type?: 'bar' | 'line' | 'pie' | 'area';
  className?: string;
  height?: string;
}

const chartIcons = {
  bar: BarChart3,
  line: LineChart,
  pie: PieChart,
  area: Activity,
};

export function ChartPlaceholder({
  title,
  description,
  icon,
  type = 'bar',
  className,
  height = 'h-64',
}: ChartPlaceholderProps) {
  const Icon = icon || chartIcons[type];

  return (
    <div
      className={cn(
        'group relative overflow-hidden rounded-xl border border-border bg-card p-5 transition-all duration-300 hover:shadow-lg',
        className
      )}
    >
      <div className="mb-4 flex items-start justify-between">
        <div>
          <h3 className="font-heading font-semibold">{title}</h3>
          {description && (
            <p className="mt-1 text-sm text-muted-foreground">{description}</p>
          )}
        </div>
        <div className="rounded-lg bg-secondary/50 p-2">
          <Icon className="h-4 w-4 text-muted-foreground" />
        </div>
      </div>

      {/* Chart Placeholder Area */}
      <div
        className={cn(
          'relative flex items-center justify-center rounded-lg bg-gradient-to-br from-secondary/30 to-secondary/10',
          height
        )}
      >
        {/* Animated Grid Pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="grid h-full grid-cols-12 gap-px">
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className="bg-border/50"
                style={{
                  height: `${Math.random() * 60 + 20}%`,
                  alignSelf: 'end',
                  animation: `pulse ${2 + Math.random()}s ease-in-out infinite`,
                  animationDelay: `${i * 0.1}s`,
                }}
              />
            ))}
          </div>
        </div>

        {/* Center Icon */}
        <div className="relative z-10 flex flex-col items-center gap-2 text-muted-foreground">
          <div className="rounded-full bg-secondary/80 p-4">
            <Icon className="h-8 w-8" />
          </div>
          <span className="text-sm font-medium">Gráfico interactivo</span>
        </div>

        {/* Glow Effect */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
      </div>

      {/* Data Source */}
      <div className="mt-4 text-right">
        <p className="text-[10px] text-muted-foreground/70">Fuente: INEC/BCE</p>
      </div>
    </div>
  );
}
