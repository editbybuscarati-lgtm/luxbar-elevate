@echo off
setlocal
cd /d "%~dp0"
echo =============================================
echo LuxBar - Deploy para Cloudflare Workers
echo =============================================
echo.
call npm install
if errorlevel 1 goto :error
call npm run build
if errorlevel 1 goto :error
call npx wrangler deploy
if errorlevel 1 goto :error
echo.
echo Deploy concluido com sucesso.
pause
exit /b 0
:error
echo.
echo O deploy encontrou um erro. Copie a mensagem acima e envie ao ChatGPT.
pause
exit /b 1
