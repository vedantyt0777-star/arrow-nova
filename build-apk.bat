@echo off
echo 🚀 NeuroBridge APK Build Script
echo.

REM Check if Java is available
java -version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Java not found. Please install JDK 17 or higher.
    echo 📥 Download from: https://adoptium.net/
    pause
    exit /b 1
)

echo ✅ Java found
echo.

REM Build the project
echo 🔨 Building APK...
cd android
call gradlew assembleDebug

if %errorlevel% neq 0 (
    echo ❌ Build failed
    pause
    exit /b 1
)

echo.
echo ✅ Build successful!
echo 📱 APK location: android/app/build/outputs/apk/debug/app-debug.apk
echo.

REM Check if APK exists
if exist "app\build\outputs\apk\debug\app-debug.apk" (
    echo 🎉 APK ready for installation!
    echo 📦 File size: 
    dir "app\build\outputs\apk\debug\app-debug.apk" | findstr app-debug.apk
    
    REM Ask to open folder
    echo.
    set /p open="Open containing folder? (y/n): "
    if /i "%open%"=="y" explorer "app\build\outputs\apk\debug"
) else (
    echo ❌ APK file not found
)

pause
