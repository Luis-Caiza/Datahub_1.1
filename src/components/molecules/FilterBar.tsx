import { Filter, MapPin, Calendar, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface FilterBarProps {
  className?: string;
}

export function FilterBar({ className }: FilterBarProps) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`} role="search" aria-label="Filtros de datos">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Filter className="h-4 w-4" aria-hidden="true" />
        <span className="hidden sm:inline">Filtros:</span>
      </div>

      <Select defaultValue="2024">
        <SelectTrigger className="w-[130px] h-9 bg-secondary/50 border-0" aria-label="Seleccionar año">
          <Calendar className="mr-2 h-4 w-4 text-muted-foreground" aria-hidden="true" />
          <SelectValue placeholder="Año" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="2024">2024</SelectItem>
          <SelectItem value="2023">2023</SelectItem>
          <SelectItem value="2022">2022</SelectItem>
          <SelectItem value="2021">2021</SelectItem>
        </SelectContent>
      </Select>

      <Select defaultValue="all">
        <SelectTrigger className="w-[150px] h-9 bg-secondary/50 border-0" aria-label="Seleccionar región">
          <MapPin className="mr-2 h-4 w-4 text-muted-foreground" aria-hidden="true" />
          <SelectValue placeholder="Región" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Todas las regiones</SelectItem>
          <SelectItem value="north">Norte</SelectItem>
          <SelectItem value="center">Centro</SelectItem>
          <SelectItem value="south">Sur</SelectItem>
        </SelectContent>
      </Select>

      <Select defaultValue="all">
        <SelectTrigger className="w-[150px] h-9 bg-secondary/50 border-0" aria-label="Seleccionar segmento">
          <Users className="mr-2 h-4 w-4 text-muted-foreground" aria-hidden="true" />
          <SelectValue placeholder="Segmento" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Todos</SelectItem>
          <SelectItem value="urban">Urbano</SelectItem>
          <SelectItem value="rural">Rural</SelectItem>
        </SelectContent>
      </Select>

      <Button variant="ghost" size="sm" className="text-muted-foreground" aria-label="Limpiar filtros">
        Limpiar
      </Button>
    </div>
  );
}
