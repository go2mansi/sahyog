/**
 * Capacitor configuration for wrapping the offline-first Sahyog Vite PWA into an
 * installable Android APK (minSdkVersion 24 / Android 7.0+, target < 25 MB, hard cap < 40 MB).
 *
 * NOTE: This workspace sandbox does not contain Android SDK / JDK / Gradle.
 * Run the Android packaging steps documented in PROJECT_REPORT.md on a local machine
 * with Node.js, JDK 17+, and Android Studio / Android SDK installed.
 */
const config = {
  appId: 'in.ac.uktech.sahyog',
  appName: 'Sahyog',
  webDir: 'dist',
  bundledWebRuntime: false,
  server: {
    androidScheme: 'https',
    cleartext: false,
  },
  android: {
    allowMixedContent: false,
    backgroundColor: '#FAF9F4',
    captureInput: true,
    webContentsDebuggingEnabled: false,
  },
};

export default config;
