@echo off
title NeuroBridge XR - Dev Server
echo =======================================
echo Starting NeuroBridge XR Development...
echo =======================================

cd /d "%~dp0"

if not exist "node_modules\" (
    echo [INFO] node_modules not found. Installing dependencies...
    npm install
)

echo [INFO] Starting Vite server. Keep this window open.
npm run dev

pause
