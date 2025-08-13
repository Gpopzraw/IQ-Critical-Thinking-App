# Desktop App (Tauri) Scaffold

This folder contains instructions to wrap the existing React app into a cross‑platform desktop app (Windows/macOS/Linux) using Tauri.

## Prerequisites
- Rust toolchain (stable)
- Node.js 18+
- Tauri CLI (`npm i -g @tauri-apps/cli`) or use npx

## Project Layout
- Web assets are built from `client/` into `client/dist/`.
- Tauri shell loads files from `client/dist/` in production and Vite dev server in development.

## Initialize
1. Build web assets once:
   ```bash
   cd client && npm run build
   ```
2. Create Tauri app inside `desktop/`:
   ```bash
   npx @tauri-apps/cli init \
     --app-name "IQ Critical Thinking" \
     --window-title "IQ & Critical Thinking" \
     --dist-dir "../client/dist" \
     --dev-path "http://localhost:5173"
   ```
3. Update `tauri.conf.json` if needed to point `distDir` to `../client/dist` and `devPath` to Vite dev URL.

## Development
```bash
# Terminal 1: run Vite
cd client && npm run dev

# Terminal 2: run Tauri
cd desktop && npx tauri dev
```

## Build Installers
```bash
cd desktop && npx tauri build
```
Artifacts will be under `desktop/src-tauri/target/release/`.

## Notes
- Code signing is optional for demos; OS may warn on unsigned binaries.
- When API base differs in production, set `VITE_API_BASE` in the web build.
