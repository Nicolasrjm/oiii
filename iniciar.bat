@echo off
title Servidor de San Valentín
echo ========================================================
echo        INICIANDO SITIO DE SAN VALENTIN...
echo ========================================================
echo.

:: Verificar si Node.js está instalado
where node >nul 2>nul
if %ERRORLEVEL% equ 0 (
    echo Node.js detectado. Iniciando el servidor local...
    echo.
    start "" cmd /c "node server.js"
    exit
) else (
    echo [ADVERTENCIA] Node.js no fue encontrado.
    echo Abriendo el archivo index.html directamente en el navegador...
    echo (Nota: El carrusel de imagenes locales funciona mejor en un servidor local)
    echo.
    start index.html
    pause
    exit
)
