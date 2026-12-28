# Projektdokumentation - Bragirium

<!-- Stand: Entwurf aus Issue #10. [OFFEN] = fehlt noch; Markierung "prüfen" = Textentwurf, noch in eigenen Worten überarbeiten. -->

## Projektübersicht & Zugänge

| Angabe | Inhalt |
|---|---|
| Projekttitel | Bragirium |
| Verfasser/in | Nikolaj Greger, VZb |
| GitHub-Repository | https://github.com/nnikolajj/PrototypingProjekt |
| Aktuelle App | bragirium.com |
| Getestete Version | _[OFFEN: Link; Commit/Tag der evaluierten Version]_ |
| Testzugänge | _[OFFEN: Testkonten je Rolle (User, Friend, Admin) bzw. Bereitstellungsweg – Repository ist öffentlich, Passwörter daher nicht hier]_ |
| Figma / Referenz-Mockup | [Bragirium – Prototyping Übung 10 (Figma)](https://www.figma.com/design/QMIvTqtJGRuWUspiOcMLIZ/Bragirium-%E2%80%93-Prototyping-%C3%9Cbung-10?node-id=0-1&p=f&t=0ZeS2D5PBkrTStSU-0) |
| Weitere Artefakte [Optional] | [Issues](https://github.com/nnikolajj/PrototypingProjekt/issues) · [Pull Requests](https://github.com/nnikolajj/PrototypingProjekt/pulls?q=is%3Apr) |

<!-- Zentrale Projektlinks ausschliesslich in der Projektübersicht pflegen. Spezifische Nachweise wie Codestellen oder Testprotokolle direkt im jeweiligen Fachkapitel verlinken. -->

## Inhaltsverzeichnis

[Projektübersicht & Zugänge](#projektübersicht--zugänge)

1. [Ausgangslage](#1-ausgangslage)
2. [Lösungsidee](#2-lösungsidee)
3. [Vorgehen & Artefakte](#3-vorgehen--artefakte)
    1. [Understand & Define](#31-understand--define)
    2. [Sketch](#32-sketch)
    3. [Decide](#33-decide)
    4. [Prototype](#34-prototype)
    5. [Validate](#35-validate)
4. [Erweiterungen [Optional]](#4-erweiterungen-optional)
5. [Projektorganisation [Optional]](#5-projektorganisation-optional)
6. [KI-Deklaration](#6-ki-deklaration)
7. [Anhang [Optional]](#7-anhang-optional)

> **Hinweis:** Massgeblich sind die im **Unterricht** und auf **Moodle** kommunizierten Anforderungen.

## 1. Ausgangslage
- **Problem:** Wer abends einen Film schauen möchte, verliert oft viel Zeit mit Suchen. Es gibt meistens eine zu grosse Auswahl was einem im Grunde nicht hilft einen richtigen Film zu suchen, weil vlt gibt es einen anderen der besser passt, und bei jedem Film gibt es ein kleines Problem. Ausserdem ist es schade dass es dann meistens doch nicht den Film hat den man schauen will.
- **Ziele:**
  - Schnell zu einem passenden Film kommen (Vorschläge statt endloses Scrollen).
  - Verwandte Filme visuell entdecken («was ist ähnlich zu …?»).
  - Sofern man zur Freundesgruppe oder Familie von mir gehört, soll man alle Filme streamen können
  - Auf einen Blick sehen, wo ein Film in der Schweiz legal gestreamt, gemietet oder gekauft werden kann.
  - Eine übersichtliche, ruhige Oberfläche, die auch abends auf dem Sofa angenehm zu bedienen ist.
- **Primäre Zielgruppe:** Junge Erwachsene (z. B. Studierende), die regelmässig Filme schauen, mehrere oder wechselnde Streaming-Abos haben und sich Inspiration für den nächsten Filmabend wünschen. Familien da dort meistens jeder einen anderen Geschmack hat, und Freunde von mir

## 2. Lösungsidee
Bragirium ist eine Web-App zum Entdecken von Filmen. Die Filmdaten stammen live aus der TMDB-API, Benutzerkonten und Rollen werden in Supabase verwaltet.

- **Kernfunktionalität:**
  - **Startseite:** Suchfeld, «Heutige Auswahl» (täglich 5 bekannte Filme aus verschiedenen Genres, wie ein TV-Programm) und eine interaktive **Film-Map** rund um einen der Filme.
  - **Stöbern:** Genres (mit Filter), Top 100 (bestbewertet, ab 5'000 Bewertungen), Neuste (aktuell im Kino), Suche nach Filmen und Personen.
  - **Film-Infos:** Eckdaten, Beschreibung, Trailer, Besetzung, aufklappbare Film-Map und ähnliche Filme.
  - **Personen:** eigene Seite pro Person mit ihren Filmen, getrennt nach Schauspiel, Regie und Drehbuch.
  - **Anschauen:** Für Nutzer mit den richtigen Rollen soll man auch den Film anschauen können
  - **Konto:** Registrieren und Anmelden mit Username + Passwort (mit Bot-Schutz), Profil bearbeiten (Name, Profilbild), Abmelden.
  - **Andere User:** User suchen und ihre Top 10 ansehen (nur angemeldet).
  - **Admin:** Rollen anderer Nutzender über den Username vergeben, gemeldete Probleme lesen und löschen.
  - **Probleme melden:** Angemeldete Nutzende schicken Titel und Beschreibung direkt aus der App.
- **Annahmen:** Nutzende finden mit einer visuellen Map schneller einen passenden Film als mit einer reinen Liste; eine kleine, täglich wechselnde Auswahl wirkt weniger überfordernd als lange Listen.
- **Abgrenzung:** Bragirium ist kein richtiger streaming Service der Filme allen anbieted. Bragirium zeigt auch keine Serien an.

## 3. Vorgehen & Artefakte
Die Durchführung erfolgt phasenbasiert; dokumentiert die wichtigsten Ergebnisse je Phase.

### 3.1 Understand & Define
- **Zielgruppenverständnis:** _[OFFEN: Problemraumanalyse, Recherche, (Proto-)Personas aus den Übungen einfügen bzw. verlinken]_
- **Wesentliche Erkenntnisse:** _[OFFEN]_

### 3.2 Sketch
- **Variantenüberblick:** _[OFFEN]_
- **Skizzen:** _[OFFEN: mehrere Varianten (u. a. eigene Handskizze) einfügen, z. B. unter `docs/sketches/`, und Unterschiede kurz beschreiben]_

### 3.3 Decide
- **Gewählte Variante & Begründung:** _[OFFEN: Entscheidkriterien nennen]_
- **End-to-End-Ablauf:** _[OFFEN: Beschreibung inkl. User Journey Map]_
- **Mockup:** Link siehe «Figma / Referenz-Mockup» in der [Projektübersicht](#projektübersicht--zugänge). _[OFFEN: Screenshots mit kurzen Beschreibungen]_

### 3.4 Prototype

#### 3.4.1. Entwurf (Design)
> **Hinweis:** Hier wird der **Prototyp** beschrieben, nicht das **Mockup**.

- **Informationsarchitektur:**
  ```
  Startseite (/)
  ├── Suche (/suche?q=…)
  ├── Person (/person/[id])                   über Suche oder Film-Infos
  ├── Genres (/genres) → Genre (/genres/[id]?subgenre=…&sterne=…&reviews=…&sort=…)
  ├── Top 100 (/top-100)
  ├── Neuste (/neuste)
  ├── Gratis (/gratis?genre=…&sterne=…&reviews=…&sort=…)
  └── Film-Infos (/film/[id])
      └── Anschauen (/film/[id]/anschauen)   nur Rolle Friend/Admin
  Anmelden / Registrieren (/login)
  Profil (/profil)                            nur angemeldet
  └── User suchen (/u) → User (/u/[username])  nur angemeldet
  Admin – Rollen verwalten (/admin)           nur Rolle Admin
  Admin – Meldungen (/admin/meldungen)        nur Rolle Admin
  ```
  Die Kopfzeile führt immer zur Startseite (Logo) und zu Anmelden bzw. Profil. Unterseiten zeigen einen Breadcrumb-Pfad. Im Footer steht der TMDB-Hinweis.

- **User Interface Design:**

  | Screen | Beschreibung |
  |---|---|
  | ![Startseite](docs/screenshots/01-startseite.png) | **Startseite:** Grosses Suchfeld, «Heutige Auswahl» mit Datum und Genre je Film, rechts Kacheln zu Genres / Top 100 / Neuste / Gratis, darunter die Film-Map mit schwebender Suche (oben links) und Zoom-Steuerung (oben rechts). |
  | ![Film-Infos](docs/screenshots/03-film-infos.png) | **Film-Infos:** Poster, Infos (Datum, Dauer, Regie, Drehbuch, Bewertung, Genres), Trailer und «Anschauen»-Button, Besetzung, aufklappbare Film-Map und «Das könnte dir auch gefallen». |
  | ![Login](docs/screenshots/04-login.png) | **Anmelden / Registrieren:** Username und Passwort, Turnstile-Bot-Schutz, Wechsel zwischen Anmelden und Registrieren. |
  | ![Genres](docs/screenshots/05-genres.png) | **Genres:** Übersicht aller Genres als Einstieg zum Stöbern. |
  | ![Genre mit Filter](docs/screenshots/18-genre-filter.png) | **Genre:** Filme eines Genres mit Filtern für Subgenre, Sterne, Mindestanzahl Reviews und Sortierung (hier Western + Historie). Weitere Filme laden beim Scrollen nach. |
  | ![Top 100](docs/screenshots/06-top-100.png) | **Top 100:** Die bestbewerteten Filme mit mindestens 5'000 Bewertungen als Poster-Raster mit Rang. |
  | ![Suche](docs/screenshots/07-suche.png) | **Suche:** passende Personen und Filme zur Eingabe (hier «nolan»). |
  | ![Person](docs/screenshots/14-person.png) | **Person:** Foto, Lebensdaten, Biografie zum Ausklappen und die Filme, umschaltbar nach Schauspiel, Regie und Drehbuch. |
  | ![Neuste](docs/screenshots/08-neuste.png) | **Neuste:** Filme, die aktuell im Kino laufen. |
  | ![Gratis](docs/screenshots/09-gratis.png) | **Gratis:** Filme, die in der Schweiz legal gratis laufen, mit Filtern für Genre, Sterne, Mindestanzahl Reviews und Sortierung. Weitere Filme laden beim Scrollen nach. |
  | _[OFFEN: Screenshot Profil]_ | **Profil:** Name und Profilbild ändern, Rolle als Badge, Abmelden; Admins sehen einen Link «Rollen verwalten». |
  | ![User suchen](docs/screenshots/16-user-suche.png) | **User suchen:** Suche nach Name oder Username, ohne Eingabe alle mit einer Top 10 (Beispieldaten). |
  | ![User](docs/screenshots/17-user-top10.png) | **Profil eines anderen Users:** Name, Profilbild und Top 10 mit Rang, nur zum Ansehen (Beispieldaten). |
  | _[OFFEN: Screenshot Admin]_ | **Admin:** Username eingeben, Rolle per Segmented Control wählen, Liste aller Nutzenden mit Rollen-Badge und «Ändern». |
  | _[OFFEN: Screenshot Anschauen]_ | **Anschauen:** Trailer-Player und Anbieter (Abo / Leihen / Kaufen) in der Schweiz. |
  | ![Startseite mobil](docs/screenshots/10-mobile-startseite.png) | **Startseite auf dem Handy:** «Heutige Auswahl» als Carousel – ein Poster in der Mitte, die Nachbarn schauen hervor, Punkte darunter zeigen die Position. Die Film-Map folgt direkt darunter. |
  | ![Kategorien mobil](docs/screenshots/11-mobile-kategorien.png) | **Kategorien auf dem Handy:** Die Kacheln Gratis / Top 100 / Neuste / Genres fahren über den Button «Kategorien» als Schublade von links herein. |
  | ![Film-Infos mobil](docs/screenshots/12-mobile-film-infos.png) | **Film-Infos auf dem Handy:** Alles untereinander in der Reihenfolge Poster, Titel, Infos, Trailer, «Anschauen», Besetzung (seitlich wischbar), aufklappbare Map, ähnliche Filme. |

- **Designentscheidungen:**
  - **Dunkles «Glass»-Design mit blauem Akzent:** dunkler Hintergrund lässt die Poster wirken und ist abends angenehm; halbtransparente, unscharfe Flächen für Karten, Suche und Steuerelemente.
  - **Wenig Auswahl auf der Startseite:** nur 5 Filme in der «Heutigen Auswahl», damit man sich schnell entscheiden kann; Kacheln für alle, die gezielt stöbern wollen.
  - **Film-Map wie eine Landkarte:** Ziehen zum Verschieben, Zoomen mit +/−, Pinch oder Ctrl/⌘ + Mausrad; Abstand zur Mitte = Ähnlichkeit; Beschriftungen überlappen nicht. Auf der Film-Infoseite ist die Map aufklappbar, damit die Seite übersichtlich bleibt.
  - **Mobile Ansicht:** Auf dem Handy steht der Inhalt im Vordergrund. Die Auswahl wird zum Carousel, damit ein Poster gross sichtbar ist statt fünf kleiner; die Kategorien-Kacheln liegen in einer Schublade, damit die Auswahl direkt unter der Suche beginnt. Auf der Film-Infoseite kommt das Poster zuerst, danach Titel, Infos, Trailer und «Anschauen». Am Desktop bleibt das Layout unverändert.
  - **Eigene Listen direkt am Film:** «Gesehen» und «Merkliste» liegen als Button-Gruppe unter dem Poster, darunter die Sterne-Bewertung (nur für gesehene Filme). Der Merk-Stern auf den Filmkarten erscheint am Desktop erst beim Überfahren, damit die Karten ruhig bleiben; auf Touch-Geräten ist er immer sichtbar, weil man dort nicht hovern kann. Die Top 10 im Profil sortiert man per Ziehen (am Handy nach langem Drücken), ←/→-Knöpfe sind die Alternative ohne Ziehen.
  - **Klares Feedback:** gesperrter «Anschauen»-Button mit Erklärung für die Rolle «User», Fehlermeldungen direkt bei den Formularfeldern, Bestätigungen nach dem Speichern.

#### 3.4.2. Umsetzung (Technik)
- **Technologie-Stack:** SvelteKit 3 (verbindliche Vorgabe) mit Svelte 5 (Runes) und JavaScript mit JSDoc-Typen. Weitere Bibliotheken: `@supabase/ssr` und `@supabase/supabase-js` (Auth, Datenbank, Storage). Externe Dienste: TMDB-API (Filmdaten), Supabase (Postgres, Auth, Storage), Cloudflare Turnstile (Bot-Schutz), YouTube-nocookie (Trailer).
- **Tooling:** Visual Studio Code, Git & GitHub (inkl. GitHub CLI `gh`), Node.js/npm, Vite, `svelte-check`, ESLint mit `eslint-plugin-svelte`, GitHub Actions, Supabase-Dashboard. Den Einsatz von KI beschreibt Kapitel [6](#6-ki-deklaration).
- **Vorgehen bei der Implementierung:** Jede Funktion wurde als GitHub-Issue geplant und auf einem eigenen Branch umgesetzt (siehe [Kap. 5](#5-projektorganisation-optional)). Die Umsetzung erfolgte iterativ: Funktion bauen, im Browser ausprobieren, Feedback formulieren (z. B. Map «zu eng, Namen überlappen») und überarbeiten. Grosse Teile des Codes entstanden mit Claude Code als Agent; Anforderungen, Design-Feedback, Tests und Merge-Entscheide lagen bei mir (Details in [Kap. 6](#6-ki-deklaration)). Vor jedem Commit laufen `npm run check` und `npm run build`, seit Issue #45 auch `npm run lint` (siehe [Kap. 4.2.3](#423-automatische-code-prüfung-mit-eslint-und-github-action)).
- **Struktur & Komponenten:**
  - `src/routes/` – Seiten nach der Informationsarchitektur oben; Daten werden serverseitig in `+page.server.js` geladen, Formulare über SvelteKit Form Actions verarbeitet.
  - `src/routes/api/map/[id]` und `src/routes/api/suche` – JSON-Endpunkte für die Film-Map und die Map-Suche.
  - `src/lib/server/tmdb.js` – alle TMDB-Aufrufe, Tagesprogramm, Film-Map, Caching.
  - `src/lib/server/session.js` – Profil des eingeloggten Users, Rollen, Username-Login, Profilbild-Upload.
  - `src/lib/server/lists.js` – eigene Filmlisten: Status eines Films, Speichern (gesehen, Merkliste, Bewertung), Listen fürs Profil und Top 10, User-Suche und Profile anderer.
  - `src/routes/api/merkliste` – JSON-Endpunkt für den Merk-Stern auf den Filmkarten.
  - `src/hooks.server.js` – erstellt pro Anfrage den Supabase-Client mit Session-Cookies.
  - Komponenten in `src/lib/components/`: `MovieMap`, `MapSearch`, `MovieCard`, `MovieGrid`, `SearchBar`, `Turnstile`, `Avatar`, `AvatarPicker`, `PageHeader`, `Breadcrumb`, `Logo`, `SegmentedControl` (Auswahl wie Free/DE/EN oder Rollen), `MovieFilters` (Filter für Genres und Gratis), `MovieFeed` (Filmliste, die beim Scrollen nachlädt), `RoleBadge` (Rollen-Badge), `PeopleList` (Personen mit Foto, für Besetzung und Suche), `FeedbackForm` und `FeedbackButton` (Problem melden, im Profil bzw. als schwebender Knopf), `Drawer` (Schublade von links für schmale Bildschirme), `StarRating` (1–5 Sterne, bewertbar oder nur anzeigend), `TopTen` (sortierbare Top 10 im Profil). `MovieGrid` kann unter jeder Karte zusätzlichen Inhalt anzeigen (Snippet `below`, z. B. die eigenen Sterne).
  - `src/app.css` – Farben und Masse als CSS-Variablen sowie globale Klassen: `.glass`, `.btn` (`.btn-primary`, `.btn-ghost`, `.btn-sm`), `.field`, `.input`, `.select`, `.hint`, `.error-text`, `.alert` (`.alert-success`, `.alert-error`), `.badge` (dunkle Plakette über Postern), `.btn-group` (zusammenhängende Knöpfe), `.movie-grid` (Poster-Raster); Farbe `--gold` für Sterne. Regel: Wiederkehrendes Markup mit Verhalten wird eine Komponente; Farben, Abstände und alles, was an zwei oder mehr Stellen vorkommt, ist global; Layout und Positionierung stehen in der Komponente (festgehalten in [`Agents.md`](Agents.md)).
  - Mobile-CSS getrennt vom Desktop-CSS: Mobile-Regeln für die globalen Klassen stehen in `src/mobile.css`, in Seiten und Komponenten in einem eigenen Block `/* ===== Mobile ===== */` am Ende des `<style>`. Breakpoints: 900px (Tablet) und 720px (Handy), notiert in `app.css`. Umgesetzt in [`+page.svelte`](src/routes/+page.svelte#L229-L298) (Carousel mit Punkten, Schublade), [`film/[id]/+page.svelte`](src/routes/film/[id]/+page.svelte#L520-L554) (Reihenfolge per `grid-template-areas`) und [`Drawer.svelte`](src/lib/components/Drawer.svelte). Issue: [#27](https://github.com/nnikolajj/PrototypingProjekt/issues/27).
  - State: lokal mit Svelte-5-Runes (`$state`, `$derived`, `$effect`); keine globalen Stores nötig, der eingeloggte User kommt über `+layout.server.js`.
- **Daten & Schnittstellen:**
  - **Filmdaten:** werden nicht gespeichert, sondern serverseitig live von der TMDB-API geholt (Sprache `de-DE`, Region `CH`). Der API-Schlüssel liegt nur in `.env` auf dem Server.
  - **Benutzerdaten:** Supabase-Postgres, Schema in [`supabase/schema.sql`](supabase/schema.sql): Tabelle `profiles` (Username, Name, Profilbild-URL, Rolle), Trigger `handle_new_user` legt beim Registrieren das Profil an. Row Level Security: Profile sind lesbar, bearbeiten darf jede Person nur das eigene, und nur die Spalten Name und Profilbild – die Rolle kann nur ein Admin über die Funktion `set_user_role` ändern.
  - **Profilbilder:** Supabase Storage, Bucket `avatars`, jede Person nur im eigenen Ordner.
  - **Eigene Filmlisten:** Tabelle `user_movies` (pro User und Film: Titel, Poster, Jahr, gesehen am, auf der Merkliste, Bewertung 1–5, Top-10-Rang). Row Level Security: jede Person sieht und ändert nur die eigenen Zeilen. Prüfregeln in der Datenbank: Bewertung und Top-10-Rang nur für gesehene Filme, jeder Rang pro Person nur einmal. Die Funktion `set_top10` setzt alle Ränge in einer Transaktion neu. Die Top 10 anderer User liefert nur die Funktion `top10_of`, ohne Bewertung, Merkliste und Datum.
  - **Meldungen:** Tabelle `feedback` (Titel, Beschreibung, Seite, Absender, Zeit). Schreiben nur im eigenen Namen, lesen und löschen nur Admins, höchstens 10 Meldungen pro User in 24 Stunden.
  - **Erfassen und Bearbeiten von Daten:** Registrieren (Profil anlegen), Profil bearbeiten (Name, Bild), Rollen vergeben (Admin), Filme als gesehen markieren, merken und bewerten, Top 10 zusammenstellen und sortieren, Probleme melden und als Admin löschen.
- **Deployment:** Link siehe «Aktuelle App» in der [Projektübersicht](#projektübersicht--zugänge). _[OFFEN: Plattform, Umgebungsvariablen, Turnstile- und Supabase-Domain]_
- **Besondere Entscheidungen:**
  - **Login nur mit Username, ohne E-Mail:** Supabase braucht intern eine E-Mail, deshalb wird aus dem Username eine technische Adresse gebildet (`<username>@users.bragirium.app`, [`session.js`](src/lib/server/session.js#L16)). Vorteil: einfache Registrierung ohne E-Mail-Bestätigung. Nachteil: kein «Passwort vergessen» per Mail.
  - **Caching statt eigener Datenbank für Filme:** Tagesprogramm wird pro Tag, Film-Maps eine Stunde im Server-Speicher gehalten (max. 100 Maps) – weniger TMDB-Aufrufe, schnellere Seiten.
  - **Reproduzierbares Tagesprogramm:** Zufall mit festem Startwert (Datum in der Schweiz), damit alle am selben Tag dieselbe Auswahl sehen.
  - **Rollen in der Datenbank abgesichert:** Die Prüfung passiert nicht nur in der Oberfläche, sondern auch serverseitig und in Postgres (RLS, Spaltenrechte, Security-Definer-Funktion).

### 3.5 Validate

> **Hinweis:** Die Evaluation muss nachvollziehbar dokumentiert sein. Belegt die beschriebenen Beobachtungen und Resultate durch geeignete Nachweise und verlinkt diese im Feld «Nachweise». Die Materialien können im Repository abgelegt oder im Anhang aufgeführt werden. Personenbezogene Angaben sind zu anonymisieren.

- **Getestete Version:** Separat deployt; Link und Commit/Tag siehe «Getestete Version» in der [Projektübersicht](#projektübersicht--zugänge).
- **Ziele der Prüfung:** _[OFFEN]_
- **Vorgehen:** _[OFFEN]_
- **Stichprobe:** _[OFFEN]_
- **Aufgaben/Szenarien:** _[OFFEN]_
- **Kennzahlen & Beobachtungen:** _[OFFEN]_
- **Nachweise:** _[OFFEN]_
- **Zusammenfassung der Resultate:** _[OFFEN]_
- **Abgeleitete Verbesserungen:** _[OFFEN]_

## 4. Erweiterungen [Optional]
Dokumentiert hier Erweiterungen über den Mindestumfang hinaus. Ordnet jede Erweiterung einem der beiden Unterkapitel zu und beschreibt sie einzeln.

<!-- prüfen: Abgrenzung zum Mindestumfang mit den Übungen ab SW 8 abgleichen – was dort verlangt war, ist keine Erweiterung. -->

### 4.1 Software-Erweiterungen

#### 4.1.1 Login und Registrierung mit Supabase und Bot-Schutz
- **Beschreibung & Nutzen:** Nutzende können sich mit Username und Passwort registrieren und anmelden. Ein unsichtbarer Cloudflare-Turnstile-Check schützt die Formulare vor Bots. Konten sind die Grundlage für Profile und Rollen.
- **Abgrenzung zum Mindestumfang:** Echte Authentifizierung mit externem Dienst (Supabase Auth), serverseitige Sessions über Cookies und Captcha-Prüfung statt einer reinen Demo-Anmeldung.
- **Umsetzung:** Form Actions `login` und `register` prüfen die Eingaben und rufen Supabase Auth mit dem Turnstile-Token auf; das Turnstile-Secret ist nur in Supabase hinterlegt. Ein Datenbank-Trigger legt das Profil an. Verständliche Fehlermeldungen pro Feld.
- **Nachweise:** Screenshot [Login](docs/screenshots/04-login.png) (Formular mit Turnstile). Code: [`login/+page.server.js`](src/routes/login/+page.server.js#L24-L100) (Actions `login`, `register`), [`Turnstile.svelte`](src/lib/components/Turnstile.svelte), [`hooks.server.js`](src/hooks.server.js#L5), Trigger `handle_new_user` in [`schema.sql`](supabase/schema.sql#L27-L52).
- **Bezug zur Evaluation:** Nein.

#### 4.1.2 Profil mit Profilbild-Upload
- **Beschreibung & Nutzen:** Im Profil lassen sich Anzeigename und Profilbild ändern; das Bild erscheint im Profil und in der Admin-Liste.
- **Abgrenzung zum Mindestumfang:** Datei-Upload in einen Cloud-Speicher mit Prüfung von Dateityp und Grösse und Zugriffsregeln pro Person.
- **Umsetzung:** Action `update` speichert den Namen in `profiles` und lädt das Bild (PNG, JPEG, WebP, GIF, max. 2 MB) in den Supabase-Storage-Bucket `avatars/<user-id>/`. Storage-Policies erlauben nur den eigenen Ordner.
- **Nachweise:** _[OFFEN: Screenshot Profil]_. Code: [`profil/+page.server.js`](src/routes/profil/+page.server.js#L13-L37), [`session.js` – `avatarError`, `uploadAvatar`](src/lib/server/session.js#L53-L93), [`AvatarPicker.svelte`](src/lib/components/AvatarPicker.svelte), Storage-Policies in [`schema.sql`](supabase/schema.sql#L53-L81).
- **Bezug zur Evaluation:** Nein.

#### 4.1.3 Interaktive Film-Map mit Map-Suche
- **Beschreibung & Nutzen:** Eine Landkarte verwandter Filme: in der Mitte ein Film, aussen in drei Ringen Empfehlungen und deren Empfehlungen. Man kann ziehen, zoomen, auf einen Film klicken (Map zentriert neu) und über eine schwebende Suche einen Film auf der Map anfliegen oder eine neue Map starten. So entdeckt man Ähnliches visuell statt in Listen.
- **Abgrenzung zum Mindestumfang:** Eigene, von Grund auf gebaute Visualisierung (Layout-Algorithmus, Kamera mit Zoom/Pan/Pinch, Kollisionsvermeidung für Beschriftungen) ohne Grafikbibliothek, inklusive eigener API-Endpunkte und Caching.
- **Umsetzung:** Server: `movieMap` baut das Netz aus TMDB-Empfehlungen (Ring 1: 10 Filme, Ring 2: je 4, Ring 3: je 3 von den 8 bekanntesten), mit Querverbindungen, 1 Stunde gecacht. Client: `MovieMap.svelte` berechnet ein radiales Layout mit Äste-Bildung, steuert die Kamera und blendet überlappende Beschriftungen aus. `MapSearch.svelte` sucht zuerst auf der Map, dann über `/api/suche` bei TMDB. Auf der Film-Infoseite wird die Map erst beim Aufklappen geladen.
- **Nachweise:** Screenshot [Startseite](docs/screenshots/01-startseite.png) (Map mit Suche und Zoom-Steuerung) und [Film-Infos](docs/screenshots/03-film-infos.png) (aufklappbare Map). Code: [`tmdb.js` – `movieMap`, `buildMap`](src/lib/server/tmdb.js#L400-L461), [`MovieMap.svelte` – `computeLayout`](src/lib/components/MovieMap.svelte#L48), [Kamera und Gesten](src/lib/components/MovieMap.svelte#L152-L300), [`MapSearch.svelte`](src/lib/components/MapSearch.svelte), [`api/map/[id]/+server.js`](src/routes/api/map/[id]/+server.js), [`api/suche/+server.js`](src/routes/api/suche/+server.js). Issue/PR: [#3](https://github.com/nnikolajj/PrototypingProjekt/issues/3), [PR #12](https://github.com/nnikolajj/PrototypingProjekt/pull/12).
- **Bezug zur Evaluation:** Nein.

#### 4.1.4 Rollen (User, Friend, Admin) mit Admin-Seite
- **Beschreibung & Nutzen:** Neue Konten haben die Rolle «User» und können stöbern; bei Gratis-Filmen führt «Anschauen» direkt zu den legalen Gratis-Anbietern, bei allen anderen Filmen ist der Button gesperrt (deaktiviert mit Erklärung). «Friend» darf Filme schauen und wählt unter dem Button per Button-Gruppe die Version: «Free» (Gratis-Anbieter, ausgegraut wenn der Film nicht gratis ist), «DE» (Anschauen-Seite, vorausgewählt) oder «EN» (noch ausgegraut, folgt später). «Admin» darf zusätzlich auf `/admin` die Rolle anderer Nutzender über den Username setzen.
- **Abgrenzung zum Mindestumfang:** Rollen- und Rechtekonzept, das auf drei Ebenen durchgesetzt wird: Oberfläche, SvelteKit-Server (Redirects / 403) und Datenbank (Spaltenrechte, Security-Definer-Funktion, keine Selbständerung).
- **Umsetzung:** Spalte `role` mit Check-Constraint; Nutzende dürfen nur `name` und `avatar_url` ändern. `set_user_role` prüft Admin-Recht, gültige Rolle, existierenden Username und verbietet die eigene Rolle zu ändern. Die Seite `/admin` ruft die Funktion per RPC auf. Ob ein Film gratis ist, entscheidet [`film/[id]/+page.server.js`](src/routes/film/[id]/+page.server.js) anhand der Streaming-Daten von TMDB (Anbieter «free» oder «ads» in der Schweiz); der Link öffnet die TMDB-Übersicht der Gratis-Anbieter in einem neuen Tab (Einbetten ist dort nicht möglich).
- **Nachweise:** _[OFFEN: Screenshots Admin-Seite und gesperrter «Anschauen»-Button]_. Code: [`schema.sql` – Rollen](supabase/schema.sql#L83-L145), [`session.js` – `ROLES`, `canWatch`](src/lib/server/session.js#L47-L50), [`admin/+page.server.js`](src/routes/admin/+page.server.js), [`admin/+page.svelte`](src/routes/admin/+page.svelte), [`anschauen/+page.server.js`](src/routes/film/[id]/anschauen/+page.server.js), gesperrter Button in [`film/[id]/+page.svelte`](src/routes/film/[id]/+page.svelte#L183-L186). Issue: [#6](https://github.com/nnikolajj/PrototypingProjekt/issues/6).
- **Bezug zur Evaluation:** Nein.

#### 4.1.5 «Heutige Auswahl» als tägliches Programm
- **Beschreibung & Nutzen:** Wie ein TV-Programm zeigt die Startseite jeden Tag 5 bekannte, gut bewertete Filme aus 5 verschiedenen Genres. Das erleichtert die Entscheidung und gibt einen Grund, täglich vorbeizuschauen.
- **Abgrenzung zum Mindestumfang:** Eigener, reproduzierbarer Auswahl-Algorithmus statt einer festen oder rein zufälligen Liste.
- **Umsetzung:** Aus dem Datum in der Schweiz wird ein Startwert für einen eigenen Zufallsgenerator berechnet; damit werden Genres gemischt (Fisher-Yates) und je ein Film aus den meistbewerteten Filmen (mind. 1500 Stimmen, Bewertung ≥ 6.8) gewählt, ohne Doppelte. Das Ergebnis wird pro Tag gecacht.
- **Nachweise:** Screenshot [Startseite](docs/screenshots/01-startseite.png) (Bereich «Heutige Auswahl» mit Datum und Genres). Code: [`tmdb.js` – `todaysPicks`, `buildProgram`](src/lib/server/tmdb.js#L57-L161). Issue/PR: [#4](https://github.com/nnikolajj/PrototypingProjekt/issues/4), [PR #11](https://github.com/nnikolajj/PrototypingProjekt/pull/11).
- **Bezug zur Evaluation:** Nein.

#### 4.1.6 Streamen von Filmen
- **Beschreibung & Nutzen:** Man kann, falls man die richtige Rolle besitzt, jegliche Filme anschauen.
- **Abgrenzung zum Mindestumfang:** Film Datenbank mit gescrapten Links.
- **Umsetzung:** Von einer Seite wurden die Links zu streams von Filmen gescraped. Das hat ein File ergeben von >5'000 Filmen mit ihrem Link zu Voe (Auf dieser Seite können Videos hochgeladen werden). Diese wurden dann auf die Datenbank geladen. Man kann diese jedoch nur anschauen wenn man die richtige Rolle hat, um illegales streaming zu vermeiden. So kann nicht jeder auf diese zugreifen. Bei "Legalen" Streams, wie beim Film Metropolis, kann jeder Benutzer den Film streamen
- **Nachweise:** Im Video wird es gezeigt

#### 4.1.7 Eigene Filmlisten: Gesehen, Merkliste, Bewertung und Top 10
- **Beschreibung & Nutzen:** Auf der Film-Infoseite markiert man einen Film als gesehen, setzt ihn auf die Merkliste und bewertet gesehene Filme mit 1–5 Sternen. Friends und Admins bekommen einen Film automatisch als gesehen markiert, wenn sie «Anschauen» öffnen. Über den Stern oben rechts auf jeder Filmkarte merkt man Filme direkt aus Listen und Suche. Im Profil stehen die Merkliste und die Gesehen-Liste (einklappbar) sowie eine selbst sortierte Top 10 der Lieblingsfilme zum Vorzeigen. So wird die App vom Stöbern zum persönlichen Filmtagebuch.
- **Abgrenzung zum Mindestumfang:** Eigene, dauerhaft gespeicherte Daten pro Person mit Zugriffsregeln und Prüfregeln direkt in der Datenbank (RLS, Check-Constraints, verzögert geprüfter Unique-Constraint für die Ränge); Umsortieren der Top 10 als eine Transaktion über eine eigene Postgres-Funktion; Merk-Stern mit sofortiger (optimistischer) Anzeige; Drag & Drop mit Maus und Touch (langes Drücken), ohne Bibliothek, mit ←/→ als Alternative.
- **Umsetzung:** Tabelle `user_movies` mit Primärschlüssel (User, Film); ein Eintrag wird gelöscht, sobald ein Film weder gesehen noch gemerkt ist. Auf der Film-Infoseite speichern die Form Actions `gesehen`, `merken` und `bewerten` (Fehlermeldung direkt unter den Knöpfen). Der Merk-Stern ruft `/api/merkliste` auf und aktualisiert danach die Merkliste im Layout (`depends('app:merkliste')`). Beim Öffnen von «Anschauen» wird der Film als gesehen markiert; der Link wird dafür nicht vorgeladen, damit schon das Überfahren mit der Maus nichts speichert. Im Profil lädt `myLists` alle drei Listen mit einer Abfrage; die Komponente `TopTen` sortiert lokal und speichert jede Änderung über die Action `top10`, die `set_top10` aufruft (höchstens 10 Filme, keine Doppelten, nur gesehene).
- **Nachweise:** _[OFFEN: Screenshot Film-Infoseite mit Gesehen/Merkliste/Sternen und Screenshot Profil mit Top 10, Merkliste und Gesehen-Liste]_. Code: [`schema.sql` – Tabelle `user_movies` und Funktion `set_top10`](supabase/schema.sql#L170-L252), [`lists.js` – `saveMovie`, `myLists`, `setTop10`](src/lib/server/lists.js#L33-L130), [`film/[id]/+page.server.js` – Actions `gesehen`, `merken`, `bewerten`](src/routes/film/[id]/+page.server.js#L32-L56), Knöpfe und Sterne in [`film/[id]/+page.svelte`](src/routes/film/[id]/+page.svelte#L108-L130), [`StarRating.svelte`](src/lib/components/StarRating.svelte), Merk-Stern in [`MovieCard.svelte`](src/lib/components/MovieCard.svelte#L14-L29), [`api/merkliste/+server.js`](src/routes/api/merkliste/+server.js), automatisches Markieren in [`anschauen/+page.server.js`](src/routes/film/[id]/anschauen/+page.server.js#L87), [`profil/+page.server.js` – Action `top10`](src/routes/profil/+page.server.js#L42-L55), Listen in [`profil/+page.svelte`](src/routes/profil/+page.svelte#L84-L99), Ziehen und Sortieren in [`TopTen.svelte`](src/lib/components/TopTen.svelte#L60-L225). Issue/PRs: [#22](https://github.com/nnikolajj/PrototypingProjekt/issues/22), [PR #35](https://github.com/nnikolajj/PrototypingProjekt/pull/35), [PR #39](https://github.com/nnikolajj/PrototypingProjekt/pull/39).
- **Bezug zur Evaluation:** Nein.

#### 4.1.8 Personen: eigene Seite, Drehbuch und Personensuche
- **Beschreibung & Nutzen:** Auf der Film-Infoseite führen Regie, Drehbuch und Besetzung zu einer Seite mit den Filmen der Person. Die Besetzung lässt sich von 8 auf bis zu 30 Personen ausklappen. Die Suche findet neben Filmen auch Personen. So entdeckt man Filme über Menschen, die man mag, nicht nur über Titel oder Genres.
- **Abgrenzung zum Mindestumfang:** Zusätzlicher Weg zum Entdecken mit eigener Seite und aufbereiteten Daten: Filme nach Aufgabe getrennt, nach Bekanntheit sortiert und ohne Doppelte.
- **Umsetzung:** `person` lädt die Person mit allen Filmen in einer TMDB-Anfrage und teilt sie in Schauspiel, Regie und Drehbuch auf. Der Bereich, für den die Person bekannt ist, steht zuerst. Auftritte als sich selbst (Dokus, Making-ofs) sind ausgeblendet, weil sonst z. B. bei Christopher Nolan fast nur solche Einträge unter Schauspiel stünden. Romanvorlagen und erfundene Figuren zählen nicht als Drehbuch. `searchPeople` liefert bis zu 8 Personen und läuft gleichzeitig mit der Filmsuche. Die Komponente `PeopleList` zeigt Personen in Besetzung und Suche; ohne Foto erscheinen die Initialen.
- **Nachweise:** Screenshots [Person](docs/screenshots/14-person.png) (Filme von Christopher Nolan, Bereich Regie), [Suche](docs/screenshots/07-suche.png) (Personen über den Filmen) und [Besetzung](docs/screenshots/15-besetzung.png) (ausgeklappte Liste). Code: [`tmdb.js` – `crewWith`, `person`](src/lib/server/tmdb.js#L293-L342), [`searchPeople`](src/lib/server/tmdb.js#L168-L183), [`person/[id]/+page.svelte`](src/routes/person/[id]/+page.svelte), [`PeopleList.svelte`](src/lib/components/PeopleList.svelte), Besetzung in [`film/[id]/+page.svelte`](src/routes/film/[id]/+page.svelte#L204-L214). Issue/PR: [#17](https://github.com/nnikolajj/PrototypingProjekt/issues/17), [PR #47](https://github.com/nnikolajj/PrototypingProjekt/pull/47).
- **Bezug zur Evaluation:** Nein.

#### 4.1.9 Profile anderer User mit ihrer Top 10
- **Beschreibung & Nutzen:** Angemeldete User suchen andere User nach Name oder Username und sehen deren Top 10 an. So entdeckt man Filme über den Geschmack von Freunden und kann die eigene Top 10 zeigen. Der Weg dorthin führt über einen Link im Profil im Abschnitt Top 10.
- **Abgrenzung zum Mindestumfang:** Daten werden zwischen Personen geteilt, mit einer Freigabe, die in der Datenbank auf das Nötige begrenzt ist.
- **Umsetzung:** Die Seite `/u` zeigt ohne Eingabe alle User mit einer Top 10, sonst die Treffer der Suche. `/u/[username]` zeigt Profilbild, Name und die Top 10. Eine zusätzliche RLS-Policy hätte die ganze Zeile freigegeben, also auch Bewertung, Merkliste und «gesehen am». Deshalb liefern zwei Postgres-Funktionen nur die nötigen Felder: `top10_of` (Rang, Film, Poster, Jahr) und `find_users` (Username, Name, Profilbild, Anzahl Filme). Beide sind nur für angemeldete User ausführbar. Im Profil steht ein Hinweis, dass andere die eigene Top 10 sehen.
- **Nachweise:** Screenshots [User suchen](docs/screenshots/16-user-suche.png) und [Profil eines anderen Users](docs/screenshots/17-user-top10.png), beide mit erfundenen Beispieldaten, um keine echten Personen zu zeigen. Code: [`schema.sql` – `top10_of`, `find_users`](supabase/schema.sql#L254-L292), [`lists.js` – `findUsers`, `publicProfile`](src/lib/server/lists.js#L132-L167), [`u/+page.svelte`](src/routes/u/+page.svelte), [`u/[username]/+page.svelte`](src/routes/u/[username]/+page.svelte), Link in [`TopTen.svelte`](src/lib/components/TopTen.svelte#L324). Issue/PR: [#34](https://github.com/nnikolajj/PrototypingProjekt/issues/34), [PR #49](https://github.com/nnikolajj/PrototypingProjekt/pull/49).
- **Bezug zur Evaluation:** Nein.

#### 4.1.10 Probleme melden mit Admin-Übersicht
- **Beschreibung & Nutzen:** Angemeldete User melden Probleme über einen schwebenden Knopf unten rechts oder über das Formular ganz unten im Profil, mit Titel und Beschreibung. Admins sehen alle Meldungen gesammelt auf einer eigenen Seite. So kommen Rückmeldungen direkt dort zusammen, wo das Problem auftritt, ohne E-Mail oder GitHub-Konto.
- **Abgrenzung zum Mindestumfang:** Vollständiger Ablauf vom Formular bis zur Verwaltung, mit Zugriffsregeln pro Rolle und einer Mengenbegrenzung direkt in der Datenbank.
- **Umsetzung:** `FeedbackForm` schickt Titel, Beschreibung und die aktuelle Seite an `/api/feedback`, der die Eingaben prüft. Der schwebende Knopf ist auf der Anschauen-Seite ausgeblendet, damit er nicht stört, und im Profil, weil das Formular dort schon steht. Ein angefangener Text bleibt beim Schliessen erhalten. Unter `/admin/meldungen` sind zuerst nur die Titel sichtbar; aufgeklappt stehen Text, Absender, Zeit und Seite, Löschen fragt nach. Row Level Security erlaubt Schreiben nur im eigenen Namen sowie Lesen und Löschen nur für Admins. Ein Trigger lässt höchstens 10 Meldungen pro User in 24 Stunden zu.
- **Nachweise:** _[OFFEN: Screenshots Formular und Admin-Seite]_. Code: [`schema.sql` – Tabelle `feedback`, Policies und Trigger](supabase/schema.sql#L317-L371), [`api/feedback/+server.js`](src/routes/api/feedback/+server.js), [`FeedbackForm.svelte`](src/lib/components/FeedbackForm.svelte), [`FeedbackButton.svelte`](src/lib/components/FeedbackButton.svelte), Ausblenden in [`+layout.svelte`](src/routes/+layout.svelte#L14), [`admin/meldungen/+page.server.js`](src/routes/admin/meldungen/+page.server.js), [`admin/meldungen/+page.svelte`](src/routes/admin/meldungen/+page.svelte). Issue/PR: [#21](https://github.com/nnikolajj/PrototypingProjekt/issues/21), [PR #53](https://github.com/nnikolajj/PrototypingProjekt/pull/53).
- **Bezug zur Evaluation:** Nein.

#### 4.1.11 Genre-Filter und Nachladen beim Scrollen
- **Beschreibung & Nutzen:** Auf den Genre-Seiten lassen sich die Filme nach Subgenre, Sternen und Mindestanzahl Reviews filtern und nach Beliebtheit, Bewertung oder Datum sortieren. Western mit dem Subgenre Historie zeigt nur Filme, die beide Genres haben. Bei Genres und Gratis laden weitere Filme beim Scrollen nach, statt dass man Seite für Seite weiterklicken muss.
- **Abgrenzung zum Mindestumfang:** Kombinierbare Filter, die in der URL stehen und sich deshalb teilen lassen, und eine Liste, die beim Zurückgehen ihren Stand behält.
- **Umsetzung:** Genres und Gratis benutzen dieselben Bausteine: `readFilter` nimmt aus der URL nur erlaubte Werte an, `discover` fragt TMDB ab, `MovieFilters` zeigt die Auswahlfelder. Auf den Genre-Seiten ist «ab 50 Reviews» vorausgewählt, weil unter «Neuste» sonst fast nur Filme ohne Bewertung stehen. `MovieFeed` lädt die nächsten 20 Filme, kurz bevor man das Ende erreicht, und lässt doppelte Filme weg. Nach rund 100 Filmen erscheint der Knopf «Mehr anzeigen», damit die Fusszeile erreichbar bleibt und weniger Anfragen entstehen (Tageslimit von Cloudflare Workers). Zurück von einem Film stehen Liste und Position wieder wie vorher. Schlägt das Laden fehl, erscheint «Nochmals versuchen».
- **Nachweise:** Screenshot [Genre mit Filter](docs/screenshots/18-genre-filter.png) (Western mit Subgenre Historie, 18 Filme). Code: [`filter.js` – `readFilter`](src/lib/server/filter.js#L21-L30), [`tmdb.js` – `discover`](src/lib/server/tmdb.js#L190-L222), [`MovieFilters.svelte`](src/lib/components/MovieFilters.svelte), [`MovieFeed.svelte`](src/lib/components/MovieFeed.svelte#L29-L67), [`genres/[id]/+page.server.js`](src/routes/genres/[id]/+page.server.js). Issue/PR: [#54](https://github.com/nnikolajj/PrototypingProjekt/issues/54), [PR #56](https://github.com/nnikolajj/PrototypingProjekt/pull/56).
- **Bezug zur Evaluation:** Nein.

#### 4.1.12 Top 100 mit Mindestanzahl Bewertungen
- **Beschreibung & Nutzen:** Die Top 100 zeigt nur noch Filme mit mindestens 5'000 Bewertungen. Vorher standen viele unbekannte Filme oben, auf Platz 1 einer mit nur 571 Bewertungen.
- **Abgrenzung zum Mindestumfang:** Eigene Rangliste statt der fertigen TMDB-Liste, mit einer Grenze, die aus einem Vergleich mit echten Daten stammt.
- **Umsetzung:** In der TMDB-Liste «top_rated» hatten 38 der 100 Filme weniger als 3'000 Bewertungen. Verglichen wurden Grenzen von 3'000, 5'000 und 10'000 sowie eine gewichtete Note. 5'000 filtert die unbekannten Filme heraus und behält Klassiker wie «Casablanca», die bei 10'000 wegfallen. Die gewichtete Note hätte deutlich mehr Anfragen gebraucht. Einschränkung: Einzelne Klassiker wie «Die sieben Samurai» liegen knapp unter der Grenze. `top100` lädt eine Seite mehr als nötig, damit nach dem Entfernen doppelter Filme 100 übrig bleiben.
- **Nachweise:** Screenshot [Top 100](docs/screenshots/06-top-100.png) (Plätze 1 bis 12). Code: [`tmdb.js` – `topRated`, `top100`](src/lib/server/tmdb.js#L224-L237). Issue/PR: [#18](https://github.com/nnikolajj/PrototypingProjekt/issues/18), [PR #55](https://github.com/nnikolajj/PrototypingProjekt/pull/55).
- **Bezug zur Evaluation:** Nein.

### 4.2 Weitere Erweiterungen

#### 4.2.1 KI-Agenten-Workflow mit Projektregeln und MCP-Anbindung
- **Beschreibung & Nutzen:** Der KI-Agent (Claude Code) arbeitet nach versionierten Projektregeln: zuerst Plan, dann Zustimmung, dann Umsetzung auf einem Issue-Branch, Prüfungen, Commit, Pull Request – Mergen nur durch mich. Über MCP-Anbindungen kann der Agent die Datenbank prüfen und die App im Browser testen. Das macht die KI-Arbeit nachvollziehbar und kontrollierbar.
- **Abgrenzung zum Mindestumfang:** Eigene Agent-Konfiguration als Kontextdatei im Repository, festgelegter Planungsmodus und Tool-Anbindungen statt freiem Chat mit der KI.
- **Umsetzung:** [`CLAUDE.md`](CLAUDE.md) bindet [`Agents.md`](Agents.md) ein, die Claude Code bei jeder Sitzung automatisch liest. `Agents.md` enthält Grundregeln (Änderungen begrenzen, Doku nachführen, keine Geheimnisse), den Planungsmodus und den Branch-/Commit-/PR-Ablauf. Angebunden: Supabase-MCP (Schema, SQL, Sicherheits-Hinweise), Browser-Tools (App testen, Screenshots), GitHub CLI (Issues, PRs).
- **Nachweise:** Screenshot nicht sinnvoll, da es sich um Konfiguration handelt; Belege: [`Agents.md`](Agents.md), [`CLAUDE.md`](CLAUDE.md), [Issue #15](https://github.com/nnikolajj/PrototypingProjekt/issues/15) mit [PR #16](https://github.com/nnikolajj/PrototypingProjekt/pull/16) (vom Agenten erstellt und von mir gemergt).
- **Bezug zur Evaluation:** Nein.

#### 4.2.2 Issue-Management mit Branch und Pull Request pro Issue
- **Beschreibung & Nutzen:** Jede Funktion ist ein GitHub-Issue, wird auf einem eigenen Branch umgesetzt und per Pull Request nach Review in `master` gemergt. So ist jede Änderung einer Anforderung zuordenbar.
- **Abgrenzung zum Mindestumfang:** Strukturierter Ablauf Issue → Branch → PR → Review statt direkter Commits auf `master`; seit Issue #15 einheitliche Commit-Nachrichten (`typ(bereich): Beschreibung (#issue)`).
- **Umsetzung:** Branches nach GitHub-Schema `<issue-nummer>-<beschreibung>` (z. B. `3-design-changes-bei-der-map`), PR-Beschreibung mit `Closes #…`. Regeln festgehalten in [`Agents.md`](Agents.md).
- **Nachweise:** _[OFFEN: Screenshot der Issue- und PR-Liste]_. Links: [Issues](https://github.com/nnikolajj/PrototypingProjekt/issues?q=is%3Aissue), [Pull Requests](https://github.com/nnikolajj/PrototypingProjekt/pulls?q=is%3Apr).
- **Bezug zur Evaluation:** Nein.

#### 4.2.3 Automatische Code-Prüfung mit ESLint und GitHub Action
- **Beschreibung & Nutzen:** ESLint sucht im Code nach typischen Fehlern, z. B. unbenutzten Variablen oder Listen ohne Schlüssel. Die Prüfung läuft lokal (`npm run lint`, mit der ESLint-Erweiterung direkt in VS Code) und automatisch bei jedem Pull Request. Probleme fallen so vor dem Merge auf.
- **Abgrenzung zum Mindestumfang:** Zusätzlicher Qualitätsschritt im Entwicklungsprozess mit eigener Konfiguration und eigenem GitHub-Workflow, neben Typprüfung und Build.
- **Umsetzung:** Zuerst wurde SonarQube geprüft. Es wäre für öffentliche Repositories gratis, unterstützt `.svelte`-Dateien aber nicht offiziell, und diese machen den grössten Teil des Codes aus. Deshalb fiel die Wahl auf ESLint mit `eslint-plugin-svelte` und `typescript-eslint` und den empfohlenen Regeln. Zwei Regeln sind mit Begründung ausgeschaltet. Die gefundenen Stellen wurden behoben: Schlüssel in `{#each}`-Schleifen und ein einfacherer State in `TopTen.svelte`. Den Build prüft bei jedem Pull Request Cloudflare. Einschränkung: Die Dateien für das Streaming sind von der Prüfung ausgenommen.
- **Nachweise:** Screenshot [Lint-Lauf](docs/screenshots/13-lint-action.png) (erster erfolgreicher Lauf der GitHub Action im Pull Request). Code: [`eslint.config.js`](eslint.config.js), [`lint.yml`](.github/workflows/lint.yml), Skript `lint` in [`package.json`](package.json), Regel in [`Agents.md`](Agents.md). Issue/PR: [#45](https://github.com/nnikolajj/PrototypingProjekt/issues/45), [PR #46](https://github.com/nnikolajj/PrototypingProjekt/pull/46).
- **Bezug zur Evaluation:** Nein.

## 5. Projektorganisation [Optional]

- **Repository & Struktur:** Repository-Link siehe [Projektübersicht](#projektübersicht--zugänge).
  ```
  src/routes/        Seiten und API-Endpunkte (SvelteKit-Routing)
  src/lib/components Wiederverwendbare UI-Komponenten
  src/lib/server/    Serverlogik (TMDB, Session/Rollen)
  supabase/          Datenbankschema (SQL)
  docs/screenshots/  Screenshots für diese Dokumentation
  Agents.md, CLAUDE.md  Regeln für KI-Agenten
  ```
- **Issue-Management:** Funktionen und Fehler als GitHub-Issues (z. B. #1 Login, #3 Map, #4 Heutige Auswahl, #6 Rollen, #10 Dokumentation); ein Branch pro Issue, Abschluss per Pull Request. Details siehe [4.2.2](#422-issue-management-mit-branch-und-pull-request-pro-issue).
- **Commit-Praxis:** Ab Issue #15 Commit-Nachrichten im Stil `typ(bereich): Beschreibung (#issue)`, z. B. `docs(agents): Planungsmodus und PR-Ablauf für Agents (#15)`. Frühere Commits sind kürzer formuliert (z. B. «adds searchbar to the map»).

## 6. KI-Deklaration
Die folgende Deklaration ist verpflichtend und beschreibt den Einsatz von KI im Projekt.

### 6.1 KI-Tools
- **Eingesetzte Tools**: Claude Code (Anthropic, Claude-Opus-Modelle) in der Claude-Desktop-App als Coding-Agent, mit Supabase-MCP, integriertem Browser und GitHub CLI. GitHub Copilot (Schullizenz) für Code-Reviews. _[OFFEN/prüfen: weitere Tools, z. B. ChatGPT]_
- **Zweck & Umfang**: Der Grossteil des Codes wurde von Claude Code nach meinen Vorgaben geschrieben bzw. überarbeitet: Login/Registrierung, Datenbankschema und Rollen, Film-Map und Map-Suche, Tagesprogramm, Admin-Seite. Zudem: Fehlersuche, Prüfung der Supabase-Sicherheitseinstellungen, Screenshots und ein erster Entwurf dieser Dokumentation (Kap. 2–6).
- **Eigene Leistung (Abgrenzung):** Idee, Funktionsumfang und Issues; Design-Vorgaben und Feedback zu jedem Zwischenstand; Einrichtung von Supabase, Turnstile und GitHub; eigene Anpassungen am Code (z. B. Heutige Auswahl, Map-Abstände); Testen im Browser; Review und Merge aller Pull Requests; Überarbeitung dieser Dokumentation. _[OFFEN: Artefakte aus Understand/Sketch/Decide, Mockup und Evaluation – eigenständig erarbeitet]_

### 6.2 Vorgehen mit KI
- **Arbeitsablauf & Aufgabenverteilung:** Ich formuliere die Aufgabe (meist ein GitHub-Issue) im Chat. Der Agent liest die betroffenen Dateien, legt einen Plan vor und setzt ihn erst nach meiner Zustimmung um. Er arbeitet auf dem Issue-Branch, führt `npm run check` und `npm run build` aus, committet, pusht und öffnet einen Pull Request. Mergen mache nur ich. Eingegriffen habe ich z. B., als der Agent einen falschen Branch erstellt hatte (Wechsel auf den bestehenden Issue-Branch) und bei Design-Details (Map-Abstände, Position der Suche).
- **Prompt-Vorgehen & Kontext:** Kurze Aufgaben in eigenen Worten, oft mit Screenshot des aktuellen Stands und konkretem Feedback (Beispiel: «die Namen der Filme sind übereinander und die Gravitation ist zu stark»). Kontext kommt aus dem Repository, den Issues und den Projektregeln in `Agents.md`.
- **Konfiguration & Werkzeuge:** [`CLAUDE.md`](CLAUDE.md) → [`Agents.md`](Agents.md) (Arbeitsregeln, Planungsmodus, Git-Ablauf, Dokumentationspflicht). Tool-Anbindungen: Supabase-MCP, Browser-Tools, GitHub CLI. Geheimnisse liegen nur in der lokalen `.env` (nicht im Repository). Details siehe [4.2.1](#421-ki-agenten-workflow-mit-projektregeln-und-mcp-anbindung).
- **Prüfung & Überarbeitung:** Typprüfung (`npm run check`) und Build vor jedem Commit; Ausprobieren im Browser; Sicherheits-Hinweise von Supabase geprüft (z. B. dass niemand die eigene Rolle ändern kann); Review der Pull Requests auf GitHub. Fehler, die dabei auffielen (z. B. Registrierung schlug wegen einer Supabase-Einstellung fehl), wurden gemeldet und korrigiert. Urheberrecht: nur Daten und Bilder von TMDB mit Quellenhinweis, Trailer über YouTube-Einbettung, keine kopierten Inhalte (siehe [Anhang](#7-anhang-optional)).

### 6.3 Reflexion
_[OFFEN: eigene Reflexion – Nutzen, Grenzen, Risiken/Qualitätssicherung. Diese Einschätzung sollte von dir selbst stammen.]_

## 7. Anhang [Optional]

> **Hinweis zu Quellen und Urheberrecht:** Bei Verwendung fremder Inhalte (z. B. Code, Texte, Bilder, Icons, Vorlagen oder Modelle) sind die Quellen und die geltenden Lizenzen bzw. Nutzungsbedingungen anzugeben und einzuhalten.

- **Quellen:**
  - **Filmdaten, Poster, Bilder:** [The Movie Database (TMDB)](https://www.themoviedb.org) über die TMDB-API; [Nutzungsbedingungen](https://www.themoviedb.org/api-terms-of-use). Im Footer jeder Seite steht «Filmdaten von TMDB · Dieses Produkt nutzt die TMDB-API, ist aber nicht von TMDB unterstützt oder zertifiziert.»
  - **Streaming-Anbieter:** Daten von [JustWatch](https://www.justwatch.com) über TMDB; Quellenhinweis auf der Anschauen-Seite.
  - **Trailer:** YouTube-Einbettung über `youtube-nocookie.com` (Videos bleiben bei YouTube, es wird nichts kopiert).
  - **Dienste:** [Supabase](https://supabase.com) (Auth, Datenbank, Storage), [Cloudflare Turnstile](https://www.cloudflare.com/products/turnstile/).
  - **Bibliotheken:** SvelteKit / Svelte (MIT), `@supabase/supabase-js` und `@supabase/ssr` (MIT).
- **Testskript & Materialien:** _[OFFEN]_
- **Rohdaten/Auswertung:** _[OFFEN]_
