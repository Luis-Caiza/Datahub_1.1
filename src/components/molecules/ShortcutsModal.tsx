import React from 'react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Keyboard } from 'lucide-react';

interface KeyboardShortcut {
    key: string;
    description: string;
    ctrlKey?: boolean;
    shiftKey?: boolean;
}

const shortcuts: KeyboardShortcut[] = [
    { key: 'Ctrl+K', description: 'Abrir búsqueda', ctrlKey: true },
    { key: '1', description: 'Vista General' },
    { key: '2', description: 'Análisis Geográfico' },
    { key: '3', description: 'Correlación' },
    { key: '4', description: 'Predicción' },
    { key: '5', description: 'Laboratorio' },
    { key: '6', description: 'Repositorio' },
    { key: 'Esc', description: 'Cerrar modales' },
    { key: '?', description: 'Mostrar atajos', shiftKey: true },
];

interface ShortcutsModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function ShortcutsModal({ isOpen, onClose }: ShortcutsModalProps) {
    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-lg">
                <DialogHeader>
                    <div className="flex items-center gap-2">
                        <Keyboard className="h-5 w-5" />
                        <DialogTitle>Atajos de teclado</DialogTitle>
                    </div>
                    <DialogDescription>
                        Usa estos atajos para navegar rápidamente por la aplicación
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-1">
                    {shortcuts.map((shortcut, index) => (
                        <div
                            key={index}
                            className="flex items-center justify-between rounded-lg border border-border bg-muted/30 px-4 py-3 hover:bg-muted/50"
                        >
                            <span className="text-sm text-muted-foreground">
                                {shortcut.description}
                            </span>
                            <kbd className="pointer-events-none inline-flex h-7 select-none items-center gap-1 rounded border bg-background px-2 font-mono text-sm font-medium text-foreground">
                                {shortcut.ctrlKey && (
                                    <span className="text-xs">Ctrl</span>
                                )}
                                {shortcut.shiftKey && (
                                    <span className="text-xs">Shift</span>
                                )}
                                <span>{shortcut.key}</span>
                            </kbd>
                        </div>
                    ))}
                </div>

                <div className="mt-4 rounded-lg bg-primary/5 p-3 text-xs text-muted-foreground">
                    <p>
                        💡 <strong>Tip:</strong> En Mac, usa <kbd>⌘</kbd> en lugar de <kbd>Ctrl</kbd>
                    </p>
                </div>
            </DialogContent>
        </Dialog>
    );
}
