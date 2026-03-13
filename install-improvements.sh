#!/bin/bash

# Script de instalación de dependencias para las mejoras rápidas
# Data Hub Ecuador - 26 de febrero de 2026

echo "🚀 Instalando dependencias para las 4 mejoras rápidas..."
echo ""

# 1. Zustand para State Management
echo "📦 1/4: Instalando Zustand..."
bun add zustand

# 2. Exportación Excel
echo "📦 2/4: Instalando XLSX..."
bun add xlsx

# 3. Exportación PDF
echo "📦 3/4: Instalando jsPDF y html2canvas..."
bun add jspdf html2canvas

# 4. PWA
echo "📦 4/4: Instalando Vite PWA Plugin..."
bun add -D vite-plugin-pwa workbox-window

# 5. Limpiar dependencias innecesarias
echo "🧹 Limpiando dependencias innecesarias..."
bun remove lovable-tagger

# 6. Eliminar archivos MAZE
echo "🗑️  Eliminando archivos MAZE..."
rm -f MAZE_SETUP.md MAZE_URLS.md

echo ""
echo "✅ ¡Instalación y limpieza completadas!"
echo ""
echo "📋 Próximos pasos:"
echo "   1. Ejecutar: bun run dev"
echo "   2. Verificar errores de compilación"
echo "   3. Probar las nuevas funcionalidades"
echo ""
echo "📚 Ver NUEVAS_FUNCIONALIDADES.md para documentación completa"
