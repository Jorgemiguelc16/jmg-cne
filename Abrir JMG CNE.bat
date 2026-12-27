@echo off
title JMG CNE
cd /d "%~dp0"
start "JMG CNE (servidor - no cerrar mientras estudias)" /min node herramientas/servidor-local.js
timeout /t 1 /nobreak >nul
start "" "http://localhost:5190"
exit
