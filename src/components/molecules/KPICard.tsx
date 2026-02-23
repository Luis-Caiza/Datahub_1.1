import { LucideIcon, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface KPICardProps {
  title: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  icon: LucideIcon;
  trend?: 'up' | 'down' | 'neutral';
  className?: string;
  accentColor?: 'primary' | 'accent' | 'success' | 'warning';
}

export function KPICard({
  title,
  value,
  change,
  changeLabel,
  icon: Icon,
  trend = 'neutral',
  className,
  accentColor = 'primary',
}: KPICardProps) {
  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus;

  const accentStyles = {
    primary: 'border-primary/20 bg-gradient-to-br from-primary/10 to-primary/5',
    accent: 'border-accent/20 bg-gradient-to-br from-accent/10 to-accent/5',
    success: 'border-success/20 bg-gradient-to-br from-success/10 to-success/5',
    warning: 'border-warning/20 bg-gradient-to-br from-warning/10 to-warning/5',
  };

  const iconStyles = {
    primary: 'bg-primary/10 text-primary',
    accent: 'bg-accent/10 text-accent',
    success: 'bg-success/10 text-success',
    warning: 'bg-warning/10 text-warning',
  };

  const getBadgeVariant = () => {
    if (trend === 'up') return 'success';
    if (trend === 'down') return 'destructive';
    return 'secondary';
  };

  return (
    <Card
      className={cn(
        'group relative overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5',
        accentStyles[accentColor],
        className
      )}
      data-maze="kpi-card"
      data-maze-label={title}
      data-maze-value={value}
    >
      {/* Background decoration */}
      <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-gradient-to-br from-primary/10 to-transparent opacity-50 blur-2xl transition-opacity group-hover:opacity-100" />

      <CardContent className="relative p-5">
        <div className="flex items-start justify-between">
          <div className="space-y-3">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="text-3xl font-bold tracking-tight font-heading">{value}</p>

            {change !== undefined && (
              <div className="flex items-center gap-2">
                <Badge variant={getBadgeVariant()} className="gap-1">
                  <TrendIcon className="h-3 w-3" />
                  {Math.abs(change)}%
                </Badge>
                {changeLabel && (
                  <span className="text-xs text-muted-foreground">{changeLabel}</span>
                )}
              </div>
            )}
          </div>

          <div className={cn('rounded-xl p-3', iconStyles[accentColor])}>
            <Icon className="h-5 w-5" />
          </div>
        </div>
      </CardContent>
      <CardFooter className="pt-0 pb-3 px-5">
        <p className="text-[10px] text-muted-foreground/70">Fuente: INEC/BCE</p>
      </CardFooter>
    </Card>
  );
}
