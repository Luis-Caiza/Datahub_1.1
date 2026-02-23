import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  LineChart,
  Brain,
  Beaker,
  Settings,
  ChevronLeft,
  ChevronRight,
  BarChart3,
  HelpCircle,
  MapPin,
  Database,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

const mainNavItems = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard, group: 'Análisis' },
  { id: 'geographic', label: 'Análisis Geográfico', icon: MapPin, group: 'Análisis' },
  { id: 'analysis', label: 'Análisis & Drivers', icon: LineChart, group: 'Análisis' },
  { id: 'prediction', label: 'Centro de Predicción', icon: Brain, group: 'Inteligencia' },
  { id: 'scenarios', label: 'Lab. Prescriptivo', icon: Beaker, group: 'Inteligencia' },
  { id: 'data', label: 'Repositorio de Datos', icon: Database, group: 'Datos' },
];

const secondaryNavItems = [
  { id: 'reports', label: 'Reportes', icon: BarChart3 },
  { id: 'settings', label: 'Configuración', icon: Settings },
  { id: 'help', label: 'Ayuda', icon: HelpCircle },
];

export function Sidebar({ activeSection, onSectionChange }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Group items
  const groupedItems = mainNavItems.reduce((acc, item) => {
    if (!acc[item.group]) acc[item.group] = [];
    acc[item.group].push(item);
    return acc;
  }, {} as Record<string, typeof mainNavItems>);

  const NavButton = ({ item, isActive }: { item: typeof mainNavItems[0]; isActive: boolean }) => {
    const Icon = item.icon;

    const button = (
      <Button
        variant={isActive ? 'secondary' : 'ghost'}
        className={cn(
          'w-full justify-start gap-3 relative',
          isCollapsed && 'justify-center px-2',
          isActive && 'bg-primary/10 text-primary border-l-2 border-l-primary hover:bg-primary/15'
        )}
        onClick={() => onSectionChange(item.id)}
        data-maze="navigation-button"
        data-maze-label={item.label}
        data-maze-section={item.id}
      >
        <Icon className={cn('h-5 w-5 shrink-0', isActive && 'text-primary')} />
        {!isCollapsed && <span className="truncate">{item.label}</span>}
      </Button>
    );

    if (isCollapsed) {
      return (
        <Tooltip delayDuration={0}>
          <TooltipTrigger asChild>{button}</TooltipTrigger>
          <TooltipContent side="right">
            <p>{item.label}</p>
          </TooltipContent>
        </Tooltip>
      );
    }

    return button;
  };

  return (
    <motion.aside
      initial={false}
      animate={{ width: isCollapsed ? 64 : 256 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="relative flex h-screen flex-col border-r border-sidebar-border bg-sidebar"
    >
      {/* Logo */}
      <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-4">
        {!isCollapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <BarChart3 className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-heading font-semibold text-sidebar-foreground">
              Analytics EC
            </span>
          </motion.div>
        )}
        {isCollapsed && (
          <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <BarChart3 className="h-4 w-4 text-primary-foreground" />
          </div>
        )}
      </div>

      {/* Collapse Button */}
      <Button
        variant="outline"
        size="icon"
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-20 z-10 h-6 w-6 rounded-full"
        data-maze="toggle-sidebar"
        data-maze-label="Toggle Sidebar"
        aria-label={isCollapsed ? 'Expandir sidebar' : 'Contraer sidebar'}
      >
        {isCollapsed ? (
          <ChevronRight className="h-3 w-3" />
        ) : (
          <ChevronLeft className="h-3 w-3" />
        )}
      </Button>

      {/* Main Navigation */}
      <ScrollArea className="flex-1 p-3">
        <nav className="space-y-4">
          {Object.entries(groupedItems).map(([groupName, items]) => (
            <div key={groupName}>
              {!isCollapsed && (
                <span className="px-3 text-xs font-medium uppercase tracking-wider text-muted-foreground mb-2 block">
                  {groupName}
                </span>
              )}
              <div className="space-y-1">
                {items.map((item) => (
                  <NavButton
                    key={item.id}
                    item={item}
                    isActive={activeSection === item.id}
                  />
                ))}
              </div>
            </div>
          ))}
        </nav>
      </ScrollArea>

      {/* Secondary Navigation */}
      <div className="border-t border-sidebar-border p-3">
        {!isCollapsed && (
          <span className="mb-2 block px-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Sistema
          </span>
        )}
        <div className="space-y-1">
          {secondaryNavItems.map((item) => {
            const Icon = item.icon;

            const button = (
              <Button
                key={item.id}
                variant="ghost"
                className={cn(
                  'w-full justify-start gap-3 text-sidebar-foreground/70 hover:text-sidebar-foreground',
                  isCollapsed && 'justify-center px-2'
                )}
                data-maze="secondary-button"
                data-maze-label={item.label}
              >
                <Icon className="h-5 w-5 shrink-0" />
                {!isCollapsed && <span>{item.label}</span>}
              </Button>
            );

            if (isCollapsed) {
              return (
                <Tooltip key={item.id} delayDuration={0}>
                  <TooltipTrigger asChild>{button}</TooltipTrigger>
                  <TooltipContent side="right">
                    <p>{item.label}</p>
                  </TooltipContent>
                </Tooltip>
              );
            }

            return <div key={item.id}>{button}</div>;
          })}
        </div>
      </div>
    </motion.aside>
  );
}
