@echo off
REM Script para actualizar el inventario de videos automaticamente
REM Haz doble click en este archivo despues de agregar videos nuevos

cd /d "%~dp0"

echo.
echo ==================================================
echo Escaneando carpetas de videos...
echo ==================================================
echo.

python3 generate-videos.py

echo.
echo ==================================================
echo Presiona cualquier tecla para cerrar...
echo ==================================================

pause
