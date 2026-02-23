import { Clock, History, Sparkles } from 'lucide-react';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { cn } from '@/lib/utils';

type TimePeriod = 'past' | 'present' | 'future';

interface TimeSelectorProps {
  value: TimePeriod;
  onChange: (value: TimePeriod) => void;
  className?: string;
}

const periods = [
  { id: 'past' as const, label: 'Histórico', icon: History },
  { id: 'present' as const, label: 'Actual', icon: Clock },
  { id: 'future' as const, label: 'Predicción', icon: Sparkles },
];

export function TimeSelector({ value, onChange, className }: TimeSelectorProps) {
  return (
    <ToggleGroup 
      type="single" 
      value={value} 
      onValueChange={(v) => v && onChange(v as TimePeriod)}
      className={cn('bg-secondary/50 p-1 rounded-lg', className)}
    >
      {periods.map((period) => {
        const Icon = period.icon;
        return (
          <ToggleGroupItem
            key={period.id}
            value={period.id}
            aria-label={period.label}
            className="gap-2 data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
          >
            <Icon className="h-4 w-4" />
            <span className="hidden sm:inline">{period.label}</span>
          </ToggleGroupItem>
        );
      })}
    </ToggleGroup>
  );
}
