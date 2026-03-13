@echo off
REM Script de instalación de dependencias para las mejoras rápidas
REM Data Hub Ecuador - 26 de febrero de 2026

echo 🚀 Instalando dependencias para las 4 mejoras rápidas...
echo.

REM 1. Zustand para State Management
echo 📦 1/4: Instalando Zustand...
call bun add zustand

REM 2. Exportación Excel
echo 📦 2/4: Instalando XLSX...
call bun add xlsx

REM 3. Exportación PDF
echo 📦 3/4: Instalando jsPDF y html2canvas...
call bun add jspdf html2canvas

REM 4. PWA
echo 📦 4/4: Instalando Vite PWA Plugin...
call bun add -D vite-plugin-pwa workbox-window

REM 5. Limpiar dependencias innecesarias
echo 🧹 Limpiando dependencias innecesarias...
call bun remove lovable-tagger

REM 6. Eliminar archivos MAZE
echo 🗑️  Eliminando archivos MAZE...
if exist MAZE_SETUP.md del /F /Q MAZE_SETUP.md
if exist MAZE_URLS.md del /F /Q MAZE_URLS.md

echo.
echo ✅ ¡Instalación y limpieza completadas!
echo.
echo 📋 Próximos pasos:
echo    1. Ejecutar: bun run dev
echo    2. Verificar errores de compilación
echo    3. Probar las nuevas funcionalidades
echo.
echo 📚 Ver NUEVAS_FUNCIONALIDADES.md para documentación completa

pause
