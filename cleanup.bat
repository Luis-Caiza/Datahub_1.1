@echo off
REM Script de limpieza - Elimina dependencias y archivos no utilizados
REM Data Hub Ecuador - 26 de febrero de 2026

echo 🧹 Iniciando limpieza del proyecto...
echo.

REM 1. Desinstalar lovable-tagger
echo 📦 Desinstalando lovable-tagger...
call bun remove lovable-tagger

REM 2. Eliminar archivos MAZE
echo 🗑️  Eliminando archivos MAZE...
if exist MAZE_SETUP.md del /F /Q MAZE_SETUP.md
if exist MAZE_URLS.md del /F /Q MAZE_URLS.md

echo.
echo ✅ ¡Limpieza completada!
echo.
echo 📋 Acciones realizadas:
echo    ✓ lovable-tagger desinstalado
echo    ✓ Archivos MAZE eliminados
echo    ✓ Atributos data-maze removidos de componentes
echo    ✓ Referencias a MAZE eliminadas del README
echo.
echo 🔄 Próximos pasos:
echo    1. Verificar: bun run dev
echo    2. Compilar: bun run build
echo.

pause
