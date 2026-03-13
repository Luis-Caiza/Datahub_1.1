import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

interface Props {
    children: ReactNode;
    fallback?: ReactNode;
    onReset?: () => void;
}

interface State {
    hasError: boolean;
    error: Error | null;
    errorInfo: ErrorInfo | null;
}

export class ErrorBoundary extends Component<Props, State> {
    public state: State = {
        hasError: false,
        error: null,
        errorInfo: null,
    };

    public static getDerivedStateFromError(error: Error): State {
        return {
            hasError: true,
            error,
            errorInfo: null,
        };
    }

    public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error('Error capturado por ErrorBoundary:', error, errorInfo);
        this.setState({
            error,
            errorInfo,
        });

        // Aquí podrías enviar el error a un servicio de logging
        // logErrorToService(error, errorInfo);
    }

    private handleReset = () => {
        this.setState({
            hasError: false,
            error: null,
            errorInfo: null,
        });
        this.props.onReset?.();
    };

    private handleReload = () => {
        window.location.reload();
    };

    private handleGoHome = () => {
        window.location.href = '/';
    };

    public render() {
        if (this.state.hasError) {
            // Si hay un fallback personalizado, usarlo
            if (this.props.fallback) {
                return this.props.fallback;
            }

            // Fallback por defecto
            return (
                <div className="flex min-h-screen items-center justify-center bg-background p-4">
                    <Card className="w-full max-w-2xl">
                        <CardHeader>
                            <div className="flex items-center gap-3">
                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10">
                                    <AlertTriangle className="h-6 w-6 text-destructive" />
                                </div>
                                <div>
                                    <CardTitle className="text-xl">Algo salió mal</CardTitle>
                                    <CardDescription>
                                        Ha ocurrido un error inesperado en la aplicación
                                    </CardDescription>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {/* Error message */}
                            {this.state.error && (
                                <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-4">
                                    <p className="mb-2 text-sm font-medium text-destructive">
                                        Error: {this.state.error.message}
                                    </p>
                                    {process.env.NODE_ENV === 'development' && this.state.errorInfo && (
                                        <details className="mt-2">
                                            <summary className="cursor-pointer text-xs text-muted-foreground hover:text-foreground">
                                                Ver detalles técnicos
                                            </summary>
                                            <pre className="mt-2 max-h-60 overflow-auto rounded bg-muted p-2 text-xs">
                                                {this.state.errorInfo.componentStack}
                                            </pre>
                                        </details>
                                    )}
                                </div>
                            )}

                            {/* Sugerencias */}
                            <div className="rounded-lg bg-muted p-4">
                                <p className="mb-2 text-sm font-medium">Qué puedes hacer:</p>
                                <ul className="space-y-1 text-sm text-muted-foreground">
                                    <li>• Intenta recargar la página</li>
                                    <li>• Vuelve a la página de inicio</li>
                                    <li>• Si el problema persiste, contacta al soporte</li>
                                </ul>
                            </div>

                            {/* Acciones */}
                            <div className="flex flex-wrap gap-2">
                                <Button onClick={this.handleReset} variant="default" className="gap-2">
                                    <RefreshCw className="h-4 w-4" />
                                    Intentar de nuevo
                                </Button>
                                <Button onClick={this.handleReload} variant="outline" className="gap-2">
                                    <RefreshCw className="h-4 w-4" />
                                    Recargar página
                                </Button>
                                <Button onClick={this.handleGoHome} variant="ghost" className="gap-2">
                                    <Home className="h-4 w-4" />
                                    Ir al inicio
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            );
        }

        return this.props.children;
    }
}
