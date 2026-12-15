# Clean Eat — Android Release & Signing Guide

## 1. Keystore Generation & Backup
Generate a dedicated release keystore (never commit `.jks` or passwords to Git):
```bash
keytool -genkey -v -keystore cleaneat-release.jks -keyalg RSA -keysize 2048 -validity 10000 -alias cleaneat
```
Back up `cleaneat-release.jks` and its passwords in at least two encrypted offline locations (e.g., password manager + encrypted USB).

## 2. Production Gradle Hardening (`android/app/build.gradle`)
- Set `debuggable false` and `allowBackup false` in `AndroidManifest.xml`.
- Enable R8/ProGuard minification (`minifyEnabled true`, `shrinkResources true`).
- Use `versionCode` (monotonically increasing integer) and `versionName` (`MAJOR.MINOR.PATCH`).

## 3. Building & Signing the APK
```bash
npm run build
npx cap sync android
cd android && ./gradlew assembleRelease
```
Distribute the signed APK via your private HTTPS server and check `/api/app-version` on launch for in-app update prompts.
