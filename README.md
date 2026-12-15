# dieschotten.com – Website der Kärntner Schotten

Website des First Carinthian Highland Club (ZVR 332268476).
Statische Website: kein Server, keine Datenbank, keine Updates nötig. Gehostet kostenlos auf GitHub Pages.

## Inhalte ändern (ohne Technikwissen)

1. <https://app.pagescms.org> öffnen und mit der Einladung bzw. dem GitHub-Konto anmelden.
2. Links den Bereich wählen: **Termine**, **Nachlese**, **Mitglieder**, **Videos**, **Highland Games (Eckdaten)**, **Vereinsdaten und Impressum** oder eine Textseite.
3. Ändern und **Speichern**. Nach etwa ein bis zwei Minuten ist die Änderung online.

Typische Aufgaben:

- **Menü:** Der Knopf „Highland Games 2026“ zeigt automatisch auf die neueste Nachlese.

- **Neuer Termin:** Termine → Eintrag hinzufügen. Datum leer lassen, solange es nicht fix ist, und stattdessen „Text statt Datum“ ausfüllen. Vergangene Termine verschwinden automatisch.
- **Nachlese nach den Games:** Nachlese → Neuer Eintrag. Titel, Jahr, Datum, Siegerteam, Ergebnistabelle (Punkte je Bewerb in der Reihenfolge Homma, Bier, Stan, Seil, Eier, Bam), Fotos und Bericht.
- **Vorstand nach einer Wahl:** Mitglieder → Vorstand anpassen; Vereinsdaten → Obmann und Zustelladresse anpassen (erscheint im Impressum).

Fotos vor dem Hochladen verkleinern (lange Seite höchstens 1600 Pixel), damit die Seite schnell bleibt.

## Wo was liegt

| Ordner/Datei | Inhalt |
|---|---|
| `src/_data/termine.yml` | Termine |
| `src/hg/` | Nachlesen, eine Datei pro Games (`2025-classic.md`, `2003-winter.md`) |
| `src/_data/mitglieder.yml` | Mitgliederseite |
| `src/_data/verein.yml` | Vereinsdaten, Impressum, Formular-Schlüssel, Partner |
| `src/_data/games.yml` | Eckdaten und Bewerbe der Highland Games |
| `src/_data/videos.yml` | Videoseite |
| `src/verein.md`, `src/outfit.md` | Textseiten |
| `src/images/` | Bilder (auch die übernommenen Bilder der alten Website) |
| `src/assets/` | Gestaltung, Schriften, Logos, Videos |
| `.pages.yml` | Einstellungen für Pages CMS |
| `.github/workflows/veroeffentlichen.yml` | baut und veröffentlicht die Seite automatisch |

Die alten Adressen (z. B. `/hg2025/`, `/FCSched.htm`) funktionieren weiter.

Alle Inhalte der alten Website (Nachlesen 2001–2025 inkl. Winter Games, Fotos, Mitgliederfotos, Videos) wurden im Dezember 2026 übernommen. Die unveränderte Sicherung der alten Seite liegt in der Vereins-Dropbox unter `Website/Backup alte Website 2026-12-15`.

## Einmalige Einrichtung

1. **GitHub-Organisation** für den Verein anlegen (mit der Vereins-Mailadresse), mindestens zwei Vorstandsmitglieder als Owner.
2. Darin ein **öffentliches Repository** anlegen und diesen Ordner hochladen.
3. Im Repository unter **Settings → Pages → Build and deployment** als Quelle **GitHub Actions** wählen. Danach ist die Seite unter `https://<organisation>.github.io/<repository>/` erreichbar.
4. **Pages CMS:** auf <https://app.pagescms.org> mit GitHub anmelden, das Repository öffnen, weitere Personen per E-Mail einladen.
5. **Formular:** auf <https://web3forms.com> mit der Vereins-Mailadresse einen Zugangsschlüssel erzeugen und in Vereinsdaten → „Web3Forms-Schlüssel“ eintragen. Ohne Schlüssel zeigt die Kontaktseite nur die E-Mail-Adresse.
6. **Domain umstellen** (erst wenn die Domain auf den Verein übertragen ist):
   - GitHub: Domain in den Organisations-Einstellungen verifizieren, dann unter Settings → Pages → Custom domain `dieschotten.com` eintragen und „Enforce HTTPS“ aktivieren.
   - Ledl.net (DNS): A-Records für `dieschotten.com` auf `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`; CNAME für `www` auf `<organisation>.github.io`.
   - **MX-, SPF- und DKIM-Einträge für Zoho Mail nicht verändern**, sonst kommen keine Mails mehr an.

## Für Technik-Interessierte

Gebaut mit [Eleventy](https://www.11ty.dev). Lokal ansehen: Node.js installieren, dann `npm install` und `npm start`.
Gestaltung nach Mothes alter Website: Hintergrund, Tartan-Knöpfe und Schottenmankalen liegen in `src/assets/klassisch/`, die Schriften Galindo und Jim Nightshade (SIL Open Font License) in `src/assets/fonts/`.
