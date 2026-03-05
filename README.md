# Slot Machine Game

Eine detaillierte Slotmaschine mit Admin-Panel, gehostet auf GitHub Pages.

## Features
- Vollständige Slotmaschine mit Animationen
- Admin-Panel mit Login (Passwort: admin123)
- Konfigurierbare Symbole und Auszahlungen
- Responsive Design mit Tailwind CSS

## Deployment auf GitHub Pages
1. Repository auf GitHub pushen
2. Gehe zu Settings > Pages
3. Source: GitHub Actions
4. Erstelle eine Workflow-Datei: `.github/workflows/static.yml`

```yaml
name: Deploy static content to Pages

on:
  push:
    branches: ["main"]

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4
      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: "20"
          cache: "npm"
      - name: Install dependencies
        run: npm ci
      - name: Build
        run: npm run build
      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: ./out

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-github-pages@v4
```

5. Push die Änderungen, und die Seite wird deployed.

## Lokale Entwicklung
```bash
npm install
npm run dev
```