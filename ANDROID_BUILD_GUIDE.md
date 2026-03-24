# 🚀 NeuroBridge Android APK Build Guide

## ✅ **COMPLETED STEPS**
- [x] Vite project prepared and built with mobile-compatible routing
- [x] Capacitor installed and configured
- [x] Android platform added
- [x] Mobile optimizations implemented (status bar, splash screen)
- [x] Project synced successfully

## 🛠️ **REQUIREMENTS TO COMPLETE**

### **Option 1: Install Java Development Kit (JDK)**
```bash
# Install JDK 17 or higher
winget install Microsoft.OpenJDK.17
# OR download from: https://adoptium.net/

# Set JAVA_HOME environment variable
set JAVA_HOME="C:\Program Files\Eclipse Adoptium\jdk-17.0.x.x-hotspot"
set PATH=%JAVA_HOME%\bin;%PATH%
```

### **Option 2: Use Android Studio**
1. Install Android Studio from: https://developer.android.com/studio
2. Open the project: `npx cap open android`
3. Let Android Studio sync Gradle
4. Build → Build APK(s) → Build APK(s)

## 📱 **BUILD COMMANDS**

### **Using Command Line (after Java installation)**
```bash
cd android
./gradlew assembleDebug
```

### **Using Android Studio**
1. Open Android Studio
2. File → Open → Select `android` folder
3. Wait for Gradle sync
4. Build → Build Bundle(s) / APK(s) → Build APK(s)

## 📂 **APK LOCATION**
After successful build, APK will be located at:
```
android/app/build/outputs/apk/debug/app-debug.apk
```

## 🔧 **TROUBLESHOOTING**

### **Common Issues & Solutions**

1. **JAVA_HOME not set**
   ```bash
   # Find Java installation
   where java
   # Set environment variable
   set JAVA_HOME="path/to/java"
   ```

2. **Gradle sync failed**
   - Check internet connection
   - Update Android Studio
   - Clear Gradle cache: `./gradlew clean`

3. **Build errors**
   ```bash
   # Clean and rebuild
   ./gradlew clean
   ./gradlew assembleDebug
   ```

4. **Permission issues**
   - Run as Administrator
   - Check antivirus software

## 🎯 **RELEASE BUILD (Optional)**

For production release:
```bash
# Generate keystore
keytool -genkey -v -keystore neurobridge-release.keystore -alias neurobridge -keyalg RSA -keysize 2048 -validity 10000

# Build release APK
./gradlew assembleRelease
```

## 📋 **PROJECT CONFIGURATION**

- **App ID**: `com.neurobridge.app`
- **App Name**: `NeuroBridge`
- **Package**: `com.neurobridge.app`
- **Target SDK**: Latest Android version
- **Min SDK**: API 21 (Android 5.0)

## 🎨 **FEATURES INCLUDED**

- ✅ Direct access (no authentication required)
- ✅ HashRouter for mobile compatibility
- ✅ Status bar customization (dark theme)
- ✅ Splash screen configuration
- ✅ Responsive mobile UI
- ✅ Touch-optimized interactions
- ✅ Full-screen immersive mode

## 🚀 **NEXT STEPS**

1. Install Java JDK 17+
2. Run build commands above
3. Test APK on Android device/emulator
4. (Optional) Create signed release build
5. Distribute APK to users

## 📞 **SUPPORT**

If you encounter issues:
- Check Android SDK installation
- Verify Java environment setup
- Ensure Gradle wrapper permissions
- Review Android Studio logs
