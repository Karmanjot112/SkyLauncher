# SkyLauncher Beta 0.1

Windows desktop launcher foundation built with Electron, React, TypeScript and minecraft-launcher-core.

## Requirements
- Windows 10/11 x64
- Node.js 20 LTS or newer
- A valid Java runtime for the selected Minecraft version (the current beta does not yet install Java automatically)

## Run in development
```bash
npm install
```
In one terminal:
```bash
npx vite --host 127.0.0.1
```
In another terminal:
```bash
npx electron .
```
For the Electron preload/main entry to resolve during development, run Electron from the project root.

## Build web UI
```bash
npm run build:web
```

## Important beta limitations
- Offline launch support is provided as a development convenience and does not authenticate a Microsoft account or verify game ownership. Do not use it to bypass Minecraft authentication or server access controls.
- Microsoft OAuth is not yet implemented. Add a registered Microsoft application and implement the official Xbox/Minecraft entitlement flow before enabling Microsoft login.
- Profiles are persisted in a local JSON file in Electron userData in this first scaffold; migrate to SQLite before multi-user/account sync.
- Skin PNG selection is implemented; 3D model rendering, cape upload/entitlement sync and multiplayer cosmetic visibility are not yet implemented.
- Mods, Modrinth/CurseForge search, automatic Java management, download queue, cloud backup, crash diagnosis, admin portal and subscriptions are staged for subsequent milestones.
- Do not store Microsoft access/refresh tokens in renderer localStorage. Use OS-backed secure storage and a trusted backend for online accounts.


## Build the Windows installer without installing Node.js on your PC
1. Create a GitHub repository and upload this project folder.
2. Open the repository's **Actions** tab.
3. Select **Build SkyLauncher Windows Installer** and click **Run workflow** (or push to `main`).
4. When the workflow finishes, open its run and download the `SkyLauncher-Windows-Installer` artifact.
5. Extract the artifact and run `SkyLauncher-Setup-0.1.0.exe` on Windows.

This uses a hosted Windows build runner; it does not require Node.js on your personal computer. The result is still a beta scaffold and does not include unfinished integrations listed above.
