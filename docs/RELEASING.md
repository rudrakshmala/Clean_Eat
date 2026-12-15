# Releasing Clean Eat (Android + OTA)

## 1. Create & Back Up Your Signing Keystore (One-Time)

> **WARNING:** Never lose your keystore file or passwords. If you lose them, existing users **cannot** install APK updates over their current app—they would have to uninstall and lose local data. Back up `clean-eat-release.keystore` and its passwords in a password manager / encrypted drive.

```powershell
keytool -genkeypair -v -keystore clean-eat-release.keystore -alias gymapp -keyalg RSA -keysize 2048 -validity 10000
```

Encode it to Base64 for GitHub Secrets:
```powershell
[Convert]::ToBase64String([IO.File]::ReadAllBytes("clean-eat-release.keystore")) | Set-Clipboard
```

## 2. Add GitHub Secrets (One-Time)

In GitHub: **Settings → Secrets and variables → Actions → New repository secret**:
- `KEYSTORE_BASE64`: Paste from clipboard
- `KEYSTORE_PASSWORD`: Your keystore password
- `KEY_ALIAS`: `gymapp`
- `KEY_PASSWORD`: Your key password

Also enable **GitHub Pages** (**Settings → Pages → Source: Deploy from a branch → `gh-pages` / `(root)`**).

## 3. Push an OTA Web Update (React / CSS / Assets)

- Pushing to `main` automatically builds `dist/` and deploys to the `beta` OTA channel on GitHub Pages.
- To deploy to `production`, push a version tag (`git tag v1.0.X && git push origin v1.0.X`) or run **Actions → OTA Web Bundle Update (Self-Hosted) → Run workflow** and choose **`production`**.

### Rolling Back a Bad OTA Update
1. Revert the bad commit on `main` (`git revert HEAD && git push`) — CI will publish the previous working bundle.
2. If a broken bundle ever fails to call `CapacitorUpdater.notifyAppReady()`, the app automatically rolls back to the previous working bundle on next launch.

## 4. Make a Full APK Release (Native / Permission / Icon Changes)

```powershell
git tag v1.0.X && git push origin v1.0.X
```

> **NOTE:** Phones with an APK built **before** the updater (`@capgo/capacitor-updater` + `ApkUpdater`) was added will not receive OTA or in-app APK updates automatically — they need **one manual reinstall** of a new signed APK.

GitHub Actions will:
1. Build and sign `app-release.apk` with an incremented `versionCode`.
2. Attach `app-release.apk` to the GitHub Release (on tag pushes).
3. Publish `apk/version.json` (with SHA-256) to GitHub Pages (on tag pushes and manual `workflow_dispatch` runs) so existing phones prompt to update.

## 5. Manual Test Checklist

- [ ] **(a) Install v1 signed APK**: Download `app-release.apk` from Actions/Releases, install on Android, verify with `apksigner verify --verbose --print-certs app-release.apk`.
- [ ] **(b) OTA web update**: Push a visible UI text change to `main`, open the app, close and relaunch it, and confirm the new text appears.
- [ ] **(c) Broken OTA rollback**: Temporarily throw an error before `CapacitorUpdater.notifyAppReady()`, push to `beta`, relaunch twice, and confirm the app rolls back to the working bundle.
- [ ] **(d) In-app APK update**: Push a higher-`versionCode` tag (e.g. `v1.0.2`), open the v1 app, tap **Update Now**, allow "Install unknown apps" if prompted, and confirm v2 installs **over** v1 without uninstalling.
