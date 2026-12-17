# Ash Forge Website (`ash-forge.com`)

Official multi-page web portal, studio directory, and first-time model builder guide for **Ash Forge** — **Forge Your AI. Your Way.**

## Site Architecture

- **`/`** — Lean homepage with interactive 10-studio category filter grid, pipeline preview & Quick Install tabs.
- **`/guides/`** — Interactive First-Time Model Builder Playbook (live-hydrated from GitHub `guides.json`) + **Models & Weights 101**.
- **`/ecosystem/`** — Connected **Haven AI Runtime Stack** (`Haven Server CS`, `Haven C++`, `Haven Diffusion`, `Haven AI Studio Android`, `Ava 26B / G4 Turbo`, `64-Bit HMB`) & production architecture deep-dives.
- **Dedicated Studio Pages (10 Live)**:
  - `/data-forge/` · `/mind-forge/` · `/diffusion-forge/` · `/lora-forge/` · `/vocal-forge/`
  - `/musical-forge/` *(plus `/musical-forge/privacy/` & `/musical-forge/terms/`)*
  - `/video-forge/` · `/mesh-forge/` · `/avatar-forge/` · `/arena-forge/`
- **Shared Zero-Framework Assets**:
  - `assets/site.css` — Shared design system & responsive layouts.
  - `assets/site.js` — Mobile nav, category filters, install tabs, copy buttons, and Barrer Network switcher.
  - `assets/release-sync.js` — Live GitHub Releases auto-hydrator (versions, file sizes & direct download links).

## Licensing

Copyright (C) 2026 Daniel Elliott / Barrer Software. Open-source under **AGPL-3.0-only** / **MIT** with Barrer Software Commercial & OEM licensing.
