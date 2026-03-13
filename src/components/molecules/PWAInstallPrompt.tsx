import { usePWA } from '@/hooks/usePWA';
import { Button } from '@/components/ui/button';
import { Download, X } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function PWAInstallPrompt() {
    const { isInstallable, installPWA } = usePWA();
    const [isDismissed, setIsDismissed] = useState(false);

    if (!isInstallable || isDismissed) {
        return null;
    }

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 50 }}
                className="fixed bottom-4 right-4 z-50 max-w-sm"
            >
                <div className="rounded-lg border border-border bg-card p-4 shadow-lg">
                    <div className="flex items-start gap-3">
                        <div className="flex-shrink-0 rounded-full bg-primary/10 p-2">
                            <Download className="h-5 w-5 text-primary" />
                        </div>
                        <div className="flex-1">
                            <h3 className="font-semibold text-sm">Instalar Aplicación</h3>
                            <p className="mt-1 text-xs text-muted-foreground">
                                Instala esta app para acceso rápido y uso offline
                            </p>
                            <div className="mt-3 flex gap-2">
                                <Button size="sm" onClick={installPWA}>
                                    Instalar
                                </Button>
                                <Button size="sm" variant="ghost" onClick={() => setIsDismissed(true)}>
                                    Ahora no
                                </Button>
                            </div>
                        </div>
                        <button
                            onClick={() => setIsDismissed(true)}
                            className="flex-shrink-0 text-muted-foreground hover:text-foreground"
                        >
                            <X className="h-4 w-4" />
                        </button>
                    </div>
                </div>
            </motion.div>
        </AnimatePresence>
    );
}
