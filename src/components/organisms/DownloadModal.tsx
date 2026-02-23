import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Download, Loader2, CheckCircle } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';

interface DownloadModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  datasetName: string;
  datasetId: string;
  format: string;
}

export function DownloadModal({ open, onOpenChange, datasetName, datasetId, format }: DownloadModalProps) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSuccess(true);

    // Reset after showing success
    setTimeout(() => {
      setIsSuccess(false);
      setEmail('');
      onOpenChange(false);
    }, 2000);
  };

  const handleClose = () => {
    if (!isSubmitting) {
      setEmail('');
      setIsSuccess(false);
      onOpenChange(false);
    }
  };

  // Reset state when modal closes
  const handleOpenChange = (open: boolean) => {
    if (!open && !isSubmitting) {
      setEmail('');
      setIsSuccess(false);
    }
    onOpenChange(open);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 font-heading">
            <Download className="h-5 w-5 text-primary" />
            Confirmar Descarga
          </DialogTitle>
          <DialogDescription>
            El documento será enviado al correo electrónico que indiques.
          </DialogDescription>
        </DialogHeader>

        {isSuccess ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-8 flex flex-col items-center gap-3"
          >
            <div className="h-16 w-16 rounded-full bg-success/20 flex items-center justify-center">
              <CheckCircle className="h-8 w-8 text-success" />
            </div>
            <p className="text-lg font-medium">¡Solicitud enviada!</p>
            <p className="text-sm text-muted-foreground text-center">
              Recibirás el archivo en tu correo en los próximos minutos.
            </p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label>Dataset</Label>
              <div className="flex items-start gap-2 p-3 rounded-lg bg-secondary/50">
                <span className="text-sm font-medium flex-1 break-words">{datasetName}</span>
                <Badge variant="outline" className="shrink-0">{format.toUpperCase()}</Badge>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Correo electrónico</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="tu@correo.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    // Actualizar URL cuando se escribe email
                    const params = new URLSearchParams(searchParams);
                    if (e.target.value.includes('@')) {
                      params.set('email-filled', 'true');
                      navigate(`/data?${params.toString()}`);
                    }
                  }}
                  className="pl-10"
                  required
                  disabled={isSubmitting}
                  data-maze="email-input"
                  data-maze-label="Email Input"
                />
              </div>
            </div>

            <DialogFooter className="gap-2 sm:gap-0 flex-col sm:flex-row">
              <Button
                type="button"
                variant="outline"
                onClick={handleClose}
                disabled={isSubmitting}
                data-maze="cancel-download"
                data-maze-label="Cancel Download"
                className="w-full sm:w-auto"
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting || !email.trim()}
                data-maze="submit-download"
                data-maze-label="Submit Document Download"
                className="w-full sm:w-auto"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Enviando...
                  </>
                ) : (
                  <>
                    <Download className="mr-2 h-4 w-4" />
                    Enviar documento
                  </>
                )}
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
