# Ash Forge Website (`ash-forge.com`)

Official web portal and first-time model builder guide for **Ash Forge** — **Forge Your AI. Your Way.**

## Live Site & Open Manifests

- **Production**: [https://ash-forge.com](https://ash-forge.com)
- **GitHub Organization**: [https://github.com/ash-forge](https://github.com/ash-forge)
- **Studio Catalog Manifest**: [`ash-forge/ash-forge/catalog.json`](https://github.com/ash-forge/ash-forge/blob/main/catalog.json)
- **First-Time Builder Playbook**: [`ash-forge/ash-forge/guides.json`](https://github.com/ash-forge/ash-forge/blob/main/guides.json)

## Highlights

- **Interactive First-Time Model Builder Guide (`#first-model`)**: Live-hydrated from GitHub `guides.json` with goal picker (Voice Model, Image/Video LoRA, From-Scratch Image Model, Custom LLM Weights), exact dataset recipes, 5 clear steps, common beginner traps, and a plain-English **Models & Weights 101** primer.
- **Auto-Synced GitHub Releases (`assets/release-sync.js`)**: Automatically hydrates version badges, installer/zip sizes, and direct download links across all **10 live Ash Forge studios** (`data-forge`, `mind-forge`, `diffusion-forge`, `lora-forge`, `vocal-forge`, `musical-forge`, `video-forge`, `mesh-forge`, `avatar-forge`, `arena-forge`), the `ash-forge` Hub, and the connected **Haven AI Suite**.
- **Zero-Framework Static Stack**: Pure HTML/CSS/JavaScript with responsive desktop & mobile layouts (`390px`+).

## Local Preview

```bash
python -m http.server 8000
# Open http://localhost:8000
```

## Licensing

Copyright (C) 2026 Daniel Elliott / Barrer Software. Open-source under **AGPL-3.0-only** / **MIT** with Barrer Software Commercial & OEM licensing.
