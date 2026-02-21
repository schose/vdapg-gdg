# Inhalte bearbeiten

## Verzeichnisstruktur

```
content/
├── aktuelles/           # Nachrichtenartikel
│   ├── _index.md        # Aktuelles-Übersichtsseite
│   └── *.md             # Einzelne Artikel
├── chronik/             # Chronik (Geschichte)
│   ├── _index.md        # Chronik-Hauptseite
│   └── YEAR.md          # Jahresseiten (z.B. 2017.md)
├── kontakt.md           # Kontaktseite
├── mitmachen.md         # Mitmachen-Seite
├── satzung.md           # Satzung
├── termine.md           # Termine
├── toene/               # Töne (Audio)
│   └── _index.md
├── videos/              # Videos
│   └── _index.md
└── vorgestellt.md       # Vorstellung der Gilde
```

## Neuen Nachrichtenartikel erstellen

1. Neue Datei in `content/aktuelles/` erstellen (z.B. `2024-neuer-artikel.md`)
2. Frontmatter hinzufügen:

```markdown
---
title: "Titel des Artikels"
date: 2024-01-15
image: "/images/mein-bild.jpg"
image_caption: "Bildbeschreibung"
---

Hier kommt der Artikeltext in **Markdown** Format.
```

3. Bilder in `static/images/` ablegen

## Neues Chronik-Jahr hinzufügen

1. Neue Datei in `content/chronik/` erstellen (z.B. `2018.md`)
2. Frontmatter mit passendem Weight:

```markdown
---
title: "2018"
weight: 982
---

## Chronik 2018

Inhalt hier...
```

Das `weight` bestimmt die Sortierung im Submenu. Formel: `3000 - Jahr`.
Beispiel: 2018 → weight: 982, 2019 → weight: 981

## Bilder hinzufügen

1. Bilddatei in `static/images/` (oder `static/images/chronik/` für Chronik-Bilder) ablegen
2. Im Markdown referenzieren:

```markdown
![Bildbeschreibung](/images/mein-bild.jpg)
```

## Menü ändern

Die Navigation wird in `hugo.toml` konfiguriert:

```toml
[[menus.main]]
  name = 'Seitenname'
  pageRef = '/pfad'
  weight = 50   # Reihenfolge (kleiner = weiter links)
```

## Sidebar bearbeiten

Die rechte Sidebar befindet sich in:
`themes/vdapg-gdg/layouts/partials/sidebar.html`

## Wichtige Hinweise

- Alle Inhalte sind in deutscher Sprache
- Es werden keine Cookies oder Tracking-Skripte verwendet
- Bilder sollten vor dem Upload auf eine angemessene Größe komprimiert werden
- Markdown-Dateien verwenden UTF-8 Encoding
