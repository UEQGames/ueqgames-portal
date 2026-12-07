@echo off
cd /d "%~dp0"
if not exist node_modules call npm ci
echo Abra o endereco exibido no terminal. Deixe esta janela aberta durante a previa.
call npm run dev
