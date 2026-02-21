# Build & Deployment

## Voraussetzungen

- [Hugo](https://gohugo.io/installation/) (Extended Version empfohlen, mindestens v0.110.0)
- Git

## Lokale Entwicklung

```bash
# Repository klonen
git clone <repo-url>
cd vdapg-gdg

# Entwicklungsserver starten
hugo server

# Seite im Browser öffnen: http://localhost:1313
```

## Seite bauen

```bash
# Produktions-Build erstellen
hugo

# Output-Verzeichnis: public/
```

Die generierten statischen Dateien befinden sich im `public/` Verzeichnis.

## Deployment-Optionen

### Option 1: Einfacher Webserver (Apache/Nginx)

```bash
# Seite bauen
hugo

# Inhalt von public/ auf den Webserver kopieren
rsync -avz public/ user@server:/var/www/vdapg-gdg.de/
```

### Option 2: GitHub Pages

1. Repository auf GitHub erstellen
2. GitHub Actions Workflow einrichten:

```yaml
# .github/workflows/hugo.yml
name: Deploy Hugo site

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Setup Hugo
        uses: peaceiris/actions-hugo@v3
        with:
          hugo-version: 'latest'
          extended: true
      - name: Build
        run: hugo --minify
      - name: Deploy
        uses: peaceiris/actions-gh-pages@v4
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./public
```

### Option 3: Netlify

1. Repository mit Netlify verbinden
2. Build-Befehl: `hugo`
3. Publish-Verzeichnis: `public`

## BaseURL anpassen

In `hugo.toml` die `baseURL` an die tatsächliche Domain anpassen:

```toml
baseURL = 'https://www.vdapg-gdg.de/'
```
