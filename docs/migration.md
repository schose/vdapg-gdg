# Migration: TYPO3 zu Hugo

## Übersicht

Die Webseite der VDAPG Gilde Drei Gleichen (www.vdapg-gdg.de) wurde von TYPO3 CMS zu Hugo (Static Site Generator) migriert.

### Warum Hugo?

- Keine Datenbank erforderlich
- Schnelle Ladezeiten durch statische HTML-Dateien
- Einfaches Hosting (z.B. GitHub Pages, Netlify, einfacher Webserver)
- Keine Cookies - kein Cookie-Banner notwendig
- Einfache Inhaltspflege über Markdown-Dateien
- Versionskontrolle mit Git

## Was wurde migriert

### Seiten

| Seite | Status | Anmerkungen |
|-------|--------|-------------|
| Aktuelles | Migriert | 5 Nachrichtenartikel |
| Termine | Migriert | Platzhalterseite (keine aktuellen Termine) |
| Vorgestellt | Migriert | Vollständig |
| Chronik | Migriert | **31 Jahresseiten** (1911-2017) mit allen Texten und 179 Bildern |
| Fotos | Übersprungen | Separates Projekt |
| Töne | Migriert | Radiobeiträge (Texte) |
| Videos | Migriert | Videobeschreibungen (Texte) |
| Satzung | Migriert | Vollständig |
| Mitmachen | Migriert | Inkl. Aufnahmeantrag PDF |
| Kontakt | Migriert | Inkl. Impressum |

### Assets

- Logo (vdapg.png)
- Sidebar-Bilder (Pfadizentrum, VCP Stamm)
- Baden-Powell Zitatbild
- 5 Nachrichtenbilder
- **179 Chronik-Bilder** (alle Jahrgänge)
- Aufnahmeantrag PDF

### Layout

Das Layout wurde originalgetreu nachgebaut:

- Header mit Logo und Titel
- Oberes Menü (VDAPG, ISGF-SZE, ISGF)
- Hauptnavigation
- Chronik-Submenu (Jahresnavigation)
- Rechte Sidebar mit Pfadizentrum, VCP Stamm, Zitate
- Footer

### Datenschutz

- Keine Cookies
- Kein Google Analytics
- Kein Piwik/Matomo Tracking
- Keine externen Skripte
- Keine Social-Media-Einbindungen

## Migrationsprozess

1. HTML-Inhalte von www.vdapg-gdg.de heruntergeladen
2. Inhalte aus TYPO3-HTML extrahiert und in Markdown konvertiert
3. Alle Bilder heruntergeladen und lokal gespeichert
4. Hugo-Theme erstellt, das das originale CSS-Layout nachbildet
5. TYPO3-spezifische Links und Elemente bereinigt
6. Build getestet und verifiziert
