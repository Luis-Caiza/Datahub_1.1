import { useState } from 'react';
import { ArrowLeftRight, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface ComparisonOption {
    value: string;
    label: string;
}

interface ComparisonSelectorProps {
    options: ComparisonOption[];
    onCompare: (option1: string, option2: string) => void;
    onDisable: () => void;
    isActive?: boolean;
    className?: string;
}

export function ComparisonSelector({
    options,
    onCompare,
    onDisable,
    isActive = false,
    className,
}: ComparisonSelectorProps) {
    const [showSelector, setShowSelector] = useState(false);
    const [option1, setOption1] = useState<string>('');
    const [option2, setOption2] = useState<string>('');

    const handleCompare = () => {
        if (option1 && option2 && option1 !== option2) {
            onCompare(option1, option2);
            setShowSelector(false);
        }
    };

    const handleDisable = () => {
        setOption1('');
        setOption2('');
        onDisable();
        setShowSelector(false);
    };

    return (
        <div className={cn('flex items-center gap-2', className)}>
            {!isActive && !showSelector && (
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowSelector(true)}
                    className="gap-2"
                >
                    <ArrowLeftRight className="h-4 w-4" />
                    Comparar
                </Button>
            )}

            {isActive && (
                <Badge variant="secondary" className="gap-2 pr-2">
                    <ArrowLeftRight className="h-3 w-3" />
                    Modo Comparación
                    <X
                        className="h-3 w-3 cursor-pointer hover:text-destructive"
                        onClick={handleDisable}
                    />
                </Badge>
            )}

            {showSelector && !isActive && (
                <Card className="absolute top-12 right-0 z-50 w-80 shadow-lg border-2 border-primary/20">
                    <CardContent className="p-4 space-y-3">
                        <div className="flex items-center justify-between">
                            <h4 className="text-sm font-semibold">Comparar Indicadores</h4>
                            <X
                                className="h-4 w-4 cursor-pointer hover:text-destructive"
                                onClick={() => setShowSelector(false)}
                            />
                        </div>

                        <div className="space-y-2">
                            <div>
                                <label className="text-xs text-muted-foreground mb-1 block">
                                    Primer Indicador
                                </label>
                                <Select value={option1} onValueChange={setOption1}>
                                    <SelectTrigger className="h-9 text-xs">
                                        <SelectValue placeholder="Seleccionar..." />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {options
                                            .filter(opt => opt.value !== option2)
                                            .map(opt => (
                                                <SelectItem key={opt.value} value={opt.value}>
                                                    {opt.label}
                                                </SelectItem>
                                            ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="flex items-center justify-center">
                                <ArrowLeftRight className="h-4 w-4 text-muted-foreground" />
                            </div>

                            <div>
                                <label className="text-xs text-muted-foreground mb-1 block">
                                    Segundo Indicador
                                </label>
                                <Select value={option2} onValueChange={setOption2}>
                                    <SelectTrigger className="h-9 text-xs">
                                        <SelectValue placeholder="Seleccionar..." />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {options
                                            .filter(opt => opt.value !== option1)
                                            .map(opt => (
                                                <SelectItem key={opt.value} value={opt.value}>
                                                    {opt.label}
                                                </SelectItem>
                                            ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <div className="flex gap-2 pt-2">
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setShowSelector(false)}
                                className="flex-1"
                            >
                                Cancelar
                            </Button>
                            <Button
                                size="sm"
                                onClick={handleCompare}
                                disabled={!option1 || !option2 || option1 === option2}
                                className="flex-1"
                            >
                                Aplicar
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
