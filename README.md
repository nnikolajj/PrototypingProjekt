# Projektdokumentation - Bragirium

## Projektübersicht & Zugänge

| Angabe | Inhalt |
|---|---|
| Projekttitel | Bragirium |
| Verfasser/in | Nikolaj Greger, VZb |
| GitHub-Repository | https://github.com/nnikolajj/PrototypingProjekt |
| Aktuelle App | https://bragirium.com |
| Getestete Version | https://9edc2145.bragirium.com; Commit [`1b39334`](https://github.com/nnikolajj/PrototypingProjekt/commit/1b39334) |
| Testzugänge | Konto selbst erstellen unter [Registrieren](https://bragirium.com/login) (Name, Username und Passwort, keine E-Mail nötig). Neue Konten haben die Rolle «User». Die Rollen «Friend» und «Admin» werden nicht vergeben, weil sie das Streaming freischalten, das nur für Familie und Freunde gedacht ist ([4.1.6](#416-streamen-von-filmen)). Ihre Funktionen sind im Video zu sehen. |
| Figma / Referenz-Mockup | [Bragirium – Prototyping Übung 10 (Figma)](https://www.figma.com/design/QMIvTqtJGRuWUspiOcMLIZ/Bragirium-%E2%80%93-Prototyping-%C3%9Cbung-10?node-id=0-1&p=f&t=0ZeS2D5PBkrTStSU-0) |
| Weitere Artefakte [Optional] | [Issues](https://github.com/nnikolajj/PrototypingProjekt/issues?q=is%3Aissue) · [Pull Requests](https://github.com/nnikolajj/PrototypingProjekt/pulls?q=is%3Apr) |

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

## 1. Ausgangslage
- **Problem:** Wer abends einen Film schauen möchte, verliert oft viel Zeit mit Suchen. Die Auswahl ist meistens zu gross und hilft nicht beim Entscheiden, weil es vielleicht noch einen passenderen Film gibt. Ausserdem fehlt am Schluss oft genau der Film, den man schauen will.
- **Ziele:**
  - Schnell zu einem passenden Film kommen (Vorschläge statt endloses Scrollen).
  - Verwandte Filme visuell entdecken («was ist ähnlich zu …?»).
  - Sofern man zur Freundesgruppe oder Familie von mir gehört, soll man alle Filme streamen können.
- **Primäre Zielgruppe:** Junge Erwachsene (z. B. Studierende), die regelmässig Filme schauen, wechselnde Streaming-Abos haben und Inspiration für den nächsten Filmabend suchen. Dazu Familien, in denen jedes Familienmitglied einen anderen Geschmack hat, und Freunde von mir.

## 2. Lösungsidee
Bragirium ist eine Web-App zum Entdecken von Filmen. Die Filmdaten stammen live aus der TMDB-API, Konten und eigene Listen liegen in Supabase.

- **Kernfunktionalität:**
  - **Entdecken:** «Heutige Auswahl» mit einer kleinen Auswahl an Filmen pro Tag, interaktive **Film-Map**, Genres mit Filter, Top 100, Neuste, Gratis, Suche nach Filmen und Personen.
  - **Film-Infos:** Eckdaten, Trailer, Besetzung, Streaming-Anbieter in der Schweiz, Film-Map und ähnliche Filme.
  - **Konto:** Registrieren und Anmelden, Profil bearbeiten, Filme als gesehen markieren, merken und bewerten, eigene Top 10, Top 10 anderer User ansehen.
  - **Anschauen:** Nutzende mit der passenden Rolle können Filme direkt in der App anschauen.
  - **Melden und verwalten:** Probleme aus der App melden; Admins vergeben Rollen, pflegen die Filmliste und lesen Meldungen.
- **Annahmen:** Mit einer visuellen Map findet man schneller einen passenden Film als mit einer Liste. Eine kleine, täglich wechselnde Auswahl überfordert weniger als lange Listen.
- **Abgrenzung:** Bragirium ist kein öffentlicher Streaming-Dienst und zeigt keine Serien.

## 3. Vorgehen & Artefakte

### 3.1 Understand & Define
- **Zielgruppenverständnis:** Die Proto-Persona beruht auf Annahmen aus der [Ausgangslage](#1-ausgangslage), nicht auf Interviews.

  | Proto-Persona | Frank, 23, Student (fiktiv) |
  |---|---|
  | Situation | Schaut mehrmals pro Woche abends einen Film, allein, mit Freunden oder der Familie. |
  | Bedürfnis | Ohne langes Suchen einen Film finden, der zu ihm passt. |
  | Probleme | Zu grosse Auswahl, Angst, einen besseren Film zu verpassen, und der gewünschte Film fehlt oft im eigenen Abo. |
  | Erwartung an die App | Wenige gute Vorschläge, Ähnliches zu Lieblingsfilmen, alle Infos auf einer Seite. |
- **Wesentliche Erkenntnisse:**
  - Das Problem ist das Entscheiden, nicht ein Mangel an Filmen. Daraus entstand die kleine «Heutige Auswahl».
  - Oft ist ein bekannter Film der Ausgangspunkt («so etwas wie …»). Daraus entstand die Film-Map.
  - Wer sich entscheidet, will Trailer, Eckdaten und den Weg zum Film am selben Ort. Daraus entstand die Film-Infoseite.

### 3.2 Sketch
- **Variantenüberblick:** Skizziert wurden je drei Varianten der Film-Infoseite und der Startseite. Zwei Felder des Blatts blieben leer oder unfertig. «Heatmap» heisst in der App Film-Map.
- **Skizzen:**

  <img src="docs/sketches/filmseite.jpeg" width="380" alt="Skizzen zu Film-Infoseite und Startseite">

  | Seite | Variante | Unterschied |
  |---|---|---|
  | Film-Infoseite | F1 (oben links) | Nur ein grosser Player mit Pfeil zum Infos aufklappen |
  | | F2 (oben rechts) | Poster, Infos und Trailer, der Player direkt darunter auf derselben Seite |
  | | F3 (zweite Reihe links) | Poster, Infos und Trailer, der Knopf «Anschauen» führt auf eine eigene Seite |
  | Startseite | S1 (dritte Reihe links) | Suche in der Mitte, Kacheln (Genre, Top 100, Neuste) links, Auswahl und Map untereinander |
  | | S2 (unten links) | Suche in der Mitte, lange Genre-Liste links, keine Map |
  | | S3 (unten rechts) | Suche klein oben rechts, Kacheln (auch für die Map) über der Auswahl |

### 3.3 Decide
- **Gewählte Variante & Begründung:** S1 und F3, beide sind im Ablauf unten ausgearbeitet. Kriterien waren schnelles Entscheiden, sichtbare Film-Map und Übersicht.
  - **S1:** Auswahl und Map sind ohne Umweg sichtbar. In S2 fehlt die Map und die Genre-Liste gibt zu viel Auswahl. In S3 liegt die Map hinter einer Kachel.
  - **F3:** Zuerst informieren, dann anschauen. F1 zeigt die Infos erst nach dem Aufklappen, F2 überlädt die Seite. Eine eigene Seite lässt sich zudem einfach auf bestimmte Rollen beschränken.
- **End-to-End-Ablauf:**

  <img src="docs/sketches/ablauf.jpeg" width="380" alt="Skizze des Ablaufs von der Startseite bis zum Film">

  1. Zuerst kommt der User auf die Startseite.
  2. Dann kann er auf einen Film klicken und öffnet damit die Film-Infoseite.
  3. Wenn er einen Film anschauen möchte, muss er sich anmelden.
  4. Wenn er die richtige Rolle hat, kann er den Film anschauen.

  **User Journey Map** (Frank sucht einen Film für den Abend, Gedanken als Annahmen):

  | Phase | Handlung | Gedanke | Mögliche Hürde | Lösung in der App |
  |---|---|---|---|---|
  | Ankommen | Öffnet die Startseite | «Was schaue ich heute?» | Zu viel Auswahl | Kleine «Heutige Auswahl» |
  | Entdecken | Schaut Auswahl und Map an | «Gibt es etwas Ähnliches wie mein Lieblingsfilm?» | Map nicht verständlich | Film in der Mitte, ähnliche rundherum |
  | Entscheiden | Öffnet die Film-Infoseite | «Passt der Film zu mir?» | Infos sind verstreut | Eckdaten, Trailer und Bewertung auf einer Seite |
  | Anmelden | Erstellt ein Konto | «Muss das sein?» | Aufwand | Nur Username und Passwort |
  | Schauen | Startet den Film | «Endlich.» | Rolle fehlt | Anbieter in der Schweiz auf der Infoseite |
- **Mockup:** Link siehe «Figma / Referenz-Mockup» in der [Projektübersicht](#projektübersicht--zugänge).

  <img src="docs/mockup/mockup.jpg" width="760" alt="Vier Screens des Mockups">

  Oben die Startseite (S1) und die Film-Infoseite für Gäste (F3), unten die Anmeldung und die Seite «Anschauen». Die Map fehlt im Mockup. Gegenüber der Skizze fiel das Feld E-Mail weg und die Kacheln stehen rechts.

### 3.4 Prototype

#### 3.4.1. Entwurf (Design)
- **Informationsarchitektur:**
  ```
  Startseite (/)
  ├── Suche (/suche)
  ├── Genres (/genres) → Genre (/genres/[id])
  ├── Top 100 (/top-100) · Neuste (/neuste) · Gratis (/gratis)
  ├── Person (/person/[id])
  └── Film-Infos (/film/[id])
      └── Anschauen (/film/[id]/anschauen)      nur Friend/Admin
  Anmelden / Registrieren (/login)
  Profil (/profil)                              nur angemeldet
  └── User suchen (/u) → User (/u/[username])   nur angemeldet
  Admin (/admin)                                nur Admin
  └── Meldungen (/admin/meldungen) · Filme (/admin/film)
  ```
  Die Kopfzeile führt immer zur Startseite und zum Profil bzw. zur Anmeldung. Unterseiten zeigen einen Breadcrumb-Pfad.

- **User Interface Design:**

  | Screen | Beschreibung |
  |---|---|
  | <img src="docs/screenshots/01-startseite.jpg" width="380" alt="Startseite"> | **Startseite:** Suche, «Heutige Auswahl» mit Genre je Film, Kacheln zum Stöbern und die Film-Map mit eigener Suche. |
  | <img src="docs/screenshots/03-film-infos.jpg" width="380" alt="Film-Infos"> | **Film-Infos:** Eckdaten, Trailer, «Anschauen» und die Streaming-Anbieter in der Schweiz. Darunter folgen Besetzung, Film-Map und ähnliche Filme. |
  | <img src="docs/screenshots/19-film-map.jpg" width="380" alt="Film-Map mit Karte"> | **Film-Map:** Je näher ein Film an der Mitte, desto ähnlicher. Ein Klick öffnet eine Karte mit Infos und dem Grund der Verbindung. Goldene Linien bedeuten gleiche Regie. |
  | <img src="docs/screenshots/18-genre-filter.jpg" width="380" alt="Genre mit Filter"> | **Genre:** Filter für Subgenre, Sterne, Reviews und Gratis-Filme sowie Sortierung. Weitere Filme laden beim Scrollen nach. «Gratis» ist gleich aufgebaut. |
  | <img src="docs/screenshots/06-top-100.png" width="380" alt="Top 100"> | **Top 100:** Poster-Raster mit Rang. «Neuste» sieht gleich aus, ohne Rang. |
  | <img src="docs/screenshots/07-suche.png" width="380" alt="Suche"> | **Suche:** Personen und Filme zur Eingabe (hier «nolan»). |
  | <img src="docs/screenshots/14-person.png" width="380" alt="Person"> | **Person:** Biografie und Filme, umschaltbar nach Schauspiel, Regie und Drehbuch. |
  | <img src="docs/screenshots/04-login.png" width="380" alt="Login"> | **Anmelden / Registrieren:** Username und Passwort mit Bot-Schutz. |
  | <img src="docs/screenshots/21-profil.jpg" width="380" alt="Profil"> | **Profil:** Name und Profilbild ändern, Top 10, Merkliste und Gesehen-Liste. |
  | <img src="docs/screenshots/17-user-top10.png" width="380" alt="Profil eines anderen Users"> | **Profil eines anderen Users:** Top 10 mit Rang, nur zum Ansehen (Beispieldaten). |
  | <img src="docs/screenshots/24-admin-rollen.jpg" width="380" alt="Admin-Seite"> | **Admin:** Rolle über den Username vergeben, Liste aller Nutzenden. |
  | <img src="docs/screenshots/10-mobile-startseite.png" width="180" alt="Startseite mobil"> <img src="docs/screenshots/12-mobile-film-infos.png" width="180" alt="Film-Infos mobil"> | **Handy:** Die «Heutige Auswahl» wird zum Carousel, die Kacheln liegen in einer Schublade. Auf der Film-Infoseite steht alles untereinander, das Poster zuerst. |

- **Designentscheidungen:**
  - **Dunkles «Glass»-Design mit blauem Akzent:** lässt die Poster wirken und ist abends angenehm.
  - **Wenig Auswahl auf der Startseite:** nur 5 Filme, damit man sich schnell entscheidet; Kacheln für alle, die stöbern wollen.
  - **Film-Map wie eine Landkarte:** ziehen und zoomen wie gewohnt. Ein Klick öffnet zuerst eine Karte, damit man die Map nicht verlassen muss, um mehr über einen Film zu erfahren.
  - **Eigene Listen direkt am Film:** «Gesehen», «Merkliste» und Sterne liegen unter dem Poster. Der Merk-Stern auf den Filmkarten erscheint am Desktop erst beim Überfahren, auf Touch-Geräten immer.
  - **Klares Feedback:** gesperrte Knöpfe, Fehlermeldungen direkt beim Feld, Bestätigung nach dem Speichern.
  - **Name:** Bragirium kommt von Bragi, dem nordischen Gott der Dichtkunst.

#### 3.4.2. Umsetzung (Technik)
- **Technologie-Stack:** SvelteKit 3 mit Svelte 5 (Runes), JavaScript mit JSDoc-Typen. Bibliotheken: `@supabase/ssr`, `@supabase/supabase-js`, für das Anschauen `hls.js`. Dienste: TMDB (Filmdaten), Supabase (Datenbank, Auth, Storage), Cloudflare (Hosting, Turnstile), YouTube (Trailer).
- **Tooling:** Visual Studio Code, Git & GitHub, Vite, `svelte-check`, ESLint, GitHub Actions. KI-Einsatz siehe [Kap. 6](#6-ki-deklaration).
- **Vorgehen bei der Implementierung:** Jede Funktion ist ein GitHub-Issue mit eigenem Branch und Pull Request. Ablauf: planen, umsetzen, im Browser ausprobieren, Feedback geben, überarbeiten. Grosse Teile des Codes schrieb Claude Code als Agent. Anforderungen, Design-Feedback und Merge-Entscheide lagen bei mir (Details in [Kap. 6](#6-ki-deklaration)). Vor jedem Commit laufen Lint, Typprüfung und Build.
- **Struktur & Komponenten:**
  - `src/routes/`: Seiten gemäss Informationsarchitektur. Daten laden in `+page.server.js`, Formulare laufen über Form Actions. Unter `api/` liegen JSON-Endpunkte, z. B. für Map, Suche, Merkliste und Meldungen.
  - `src/lib/server/`: Serverlogik, v. a. [`tmdb.js`](src/lib/server/tmdb.js) (Filmdaten, Tagesprogramm, Film-Map), [`session.js`](src/lib/server/session.js) (Profil, Rollen) und [`lists.js`](src/lib/server/lists.js) (eigene Listen).
  - `src/lib/components/`: wiederverwendbare Komponenten, z. B. `MovieMap`, `MovieCard`, `MovieFilters`, `MovieFeed`, `TopTen`, `StarRating`.
  - **CSS:** Farben, Masse und gemeinsame Klassen global in [`app.css`](src/app.css), Layout in der Komponente, Mobile-Regeln in einem eigenen Block (Breakpoints 900 und 720 px).
  - **State:** lokal mit Runes, keine globalen Stores. Der eingeloggte User kommt über `+layout.server.js`.
- **Daten & Schnittstellen:**
  - **Filmdaten:** serverseitig live von TMDB (Sprache `de-DE`, Region `CH`). Der API-Schlüssel bleibt auf dem Server.
  - **Datenbank:** Supabase-Postgres, Schema in [`schema.sql`](supabase/schema.sql). Tabellen `profiles` (Profil und Rolle), `user_movies` (gesehen, gemerkt, Bewertung, Top-10-Rang), `feedback` (Meldungen) und `Filme` (Filmliste für «Anschauen»). Profilbilder liegen in Supabase Storage.
  - **Zugriff:** Row Level Security erlaubt jeder Person nur das Ändern der eigenen Daten. Rollen kann nur ein Admin setzen.
  - **Erfassen und Bearbeiten:** Konto und Profil, Filmlisten, Bewertungen, Top 10, Meldungen, Rollen und Filmliste (Admin).
- **Deployment:** Cloudflare Workers über `@sveltejs/adapter-cloudflare`, Link siehe «Aktuelle App» in der [Projektübersicht](#projektübersicht--zugänge). Jeder Pull Request erhält automatisch eine Vorschau-Version. Schlüssel sind als Umgebungsvariablen hinterlegt, nicht im Repository.
- **Besondere Entscheidungen:**
  - **Login ohne E-Mail:** Aus dem Username wird intern eine technische Adresse gebildet, weil Supabase eine verlangt. Das macht die Registrierung einfach, dafür gibt es kein «Passwort vergessen».
  - **Caching statt eigener Filmdatenbank:** Das Tagesprogramm bleibt einen Tag, eine Map eine Stunde im Server-Speicher.
  - **Limits von Cloudflare:** Der Gratis-Plan erlaubt 50 externe Anfragen pro Aufruf. Die Startseite lädt die Map deshalb separat.

### 3.5 Validate
- **Getestete Version:** Separat deployt; Link und Commit/Tag siehe «Getestete Version» in der [Projektübersicht](#projektübersicht--zugänge).
- **Ziele der Prüfung:** Finden Testpersonen schnell einen passenden Film? Verstehen sie die Film-Map ohne Erklärung? Finden sie heraus, wo ein Film legal läuft? Sind Merkliste, Bewertung und Top 10 ohne Hilfe bedienbar?
- **Vorgehen:** Moderiert, vor Ort, mit Aufgabenblatt und lautem Denken, am 16.12.2026.
- **Stichprobe:** Zwei Studenten aus der Zielgruppe, einer am Mac, einer am iPhone. Beide kannten Bragirium noch nicht. Bei zwei Personen sind die Resultate Hinweise, keine Statistik.
- **Aufgaben/Szenarien:**
  1. **A1:** Such dir einen Film aus, den du heute schauen würdest, und öffne seine Infoseite.
  2. **A2:** Finde zwei Filme, die ähnlich wie «Inception» sind und die du noch nicht kennst.
  3. **A3:** Finde einen Thriller, den du in der Schweiz gratis und legal schauen kannst.
  4. **A4:** Erstelle ein Konto und gib deinem Profil ein Profilbild.
  5. **A5:** Merk dir zwei Filme aus der Top 100, ohne ihre Infoseite zu öffnen.
  6. **A6:** Halte fest, dass du «Interstellar» gesehen hast, und gib ihm 4 Sterne.
  7. **A7:** Stell im Profil eine Top 3 zusammen und setz deinen Lieblingsfilm auf Platz 1.
- **Kennzahlen & Beobachtungen:** 4 von 7 Aufgaben gelöst, 1 teilweise, 2 nicht. Die Notizen gelten für beide Testpersonen zusammen, Zeiten wurden nicht notiert.

  | Aufgabe | Gelöst | Beobachtung |
  |---|---|---|
  | A1, A4, A5, A6 | Ja | – |
  | A2 | Teilweise | Die Map ist schlecht zu sehen. |
  | A3 | Nein | Der Filter für Gratis-Filme und weitere Filter werden bei den Genres erwartet. |
  | A7 | Nein | Der Knopf zum Hinzufügen ist schlecht zu sehen, die Knöpfe zum Verschieben liegen auf unterschiedlicher Höhe. |
- **Nachweise:** [Testprotokoll](docs/evaluation/testprotokoll.md) mit Erfolgskriterien und Notizen pro Aufgabe.
- **Zusammenfassung der Resultate:** Filme auswählen, registrieren, merken und bewerten klappte ohne Probleme. Schwierig waren die Film-Map, die Suche nach einem Gratis-Film eines Genres und die Top 10. Bei A3 und A7 war die Funktion vorhanden, wurde aber nicht gefunden oder nicht erkannt.
- **Abgeleitete Verbesserungen:**

  | Priorität | Verbesserung | Stand |
  |---|---|---|
  | 1 | Top 10: Knopf grösser, gleiche Höhe, echtes Drag & Drop ([#44](https://github.com/nnikolajj/PrototypingProjekt/issues/44)) | umgesetzt, [4.1.7](#417-eigene-filmlisten-gesehen-merkliste-bewertung-und-top-10) |
  | 2 | Genres: gleiche Filter wie bei Gratis ([#54](https://github.com/nnikolajj/PrototypingProjekt/issues/54)) | umgesetzt, [4.1.11](#4111-genre-filter-und-nachladen-beim-scrollen) |
  | 3 | Film-Map: mehr Abstand, Bewertungen, Karte mit Infos ([#33](https://github.com/nnikolajj/PrototypingProjekt/issues/33)) | umgesetzt, [4.1.3](#413-interaktive-film-map-mit-map-suche) |
  | 4 | Genres: zusätzlich nach «gratis» filtern | umgesetzt, [4.1.11](#4111-genre-filter-und-nachladen-beim-scrollen) |

## 4. Erweiterungen [Optional]

### 4.1 Software-Erweiterungen

#### 4.1.1 Login und Registrierung mit Supabase und Bot-Schutz
- **Beschreibung & Nutzen:** Registrieren und Anmelden mit Username und Passwort. Cloudflare Turnstile schützt die Formulare vor Bots. Konten sind die Grundlage für Profile, Listen und Rollen.
- **Abgrenzung zum Mindestumfang:** Echte Authentifizierung mit externem Dienst, Sessions über Cookies und Bot-Prüfung statt einer Demo-Anmeldung.
- **Umsetzung:** Zwei Form Actions prüfen die Eingaben und rufen Supabase Auth mit dem Turnstile-Token auf. Ein Datenbank-Trigger legt das Profil an. Fehlermeldungen erscheinen pro Feld.
- **Nachweise:** Screenshot [Login](docs/screenshots/04-login.png) (Formular mit Bot-Schutz). Code: [`login/+page.server.js`](src/routes/login/+page.server.js) (`login`, `register`), [`Turnstile.svelte`](src/lib/components/Turnstile.svelte), [`schema.sql`](supabase/schema.sql) (`handle_new_user`).
- **Bezug zur Evaluation:** Nein.

#### 4.1.2 Profil mit Profilbild-Upload
- **Beschreibung & Nutzen:** Anzeigename und Profilbild lassen sich ändern. So erkennen sich Freunde in der App.
- **Abgrenzung zum Mindestumfang:** Datei-Upload in einen Cloud-Speicher mit Prüfung von Typ und Grösse und Zugriffsregeln pro Person.
- **Umsetzung:** Die Action `update` speichert den Namen und lädt das Bild (PNG, JPEG, WebP, GIF, max. 2 MB) in den eigenen Ordner in Supabase Storage. Fremde Ordner sperrt eine Storage-Policy.
- **Nachweise:** Screenshot [Profil bearbeiten](docs/screenshots/22-profil-bearbeiten.jpg) (neues Bild und neuer Name vor dem Speichern). Code: [`profil/+page.server.js`](src/routes/profil/+page.server.js) (`update`), [`session.js`](src/lib/server/session.js) (`avatarError`, `uploadAvatar`), [`AvatarPicker.svelte`](src/lib/components/AvatarPicker.svelte).
- **Bezug zur Evaluation:** Nein.

#### 4.1.3 Interaktive Film-Map mit Map-Suche
- **Beschreibung & Nutzen:** Eine Landkarte verwandter Filme: in der Mitte ein Film, darum drei Ringe mit ähnlichen. Ein Klick öffnet eine Karte mit Bewertung, Beschreibung und dem Grund der Verbindung. Von dort geht es zum Film, oder man zentriert die Map neu. So entdeckt man Ähnliches visuell statt in Listen.
- **Abgrenzung zum Mindestumfang:** Eigene Visualisierung ohne Grafikbibliothek (Layout, Zoom, Gesten, Beschriftungen ohne Überlappung) und eigene Berechnung der Ähnlichkeit statt der fertigen TMDB-Empfehlungen.
- **Umsetzung:** Kandidaten für den innersten Ring (12 Filme) sind Empfehlungen, Filme derselben Regie, bekannte Filme des Genres und Filme mit gleichen Stichworten. Jeder erhält Punkte für Empfehlung, Regie, gemeinsame Genres, Stichworte und Bewertung. Seltene Genres wie Western zählen mehr als Drama. Zuvor fehlte z. B. «Django Unchained» bei «The Hateful 8». Die äusseren Ringe enthalten Empfehlungen zu den inneren Filmen.
- **Nachweise:** Screenshot [Film-Map](docs/screenshots/19-film-map.jpg) (offene Karte zu «Django Unchained», goldene Linie für gleiche Regie). Code: [`tmdb.js`](src/lib/server/tmdb.js) (`similarity`, `buildMap`, `linkDirectors`), [`MovieMap.svelte`](src/lib/components/MovieMap.svelte) (`computeLayout`, `zoomAt`, `select`), [`MapSearch.svelte`](src/lib/components/MapSearch.svelte). PRs: [#12](https://github.com/nnikolajj/PrototypingProjekt/pull/12), [#60](https://github.com/nnikolajj/PrototypingProjekt/pull/60).
- **Bezug zur Evaluation:** Teilweise. Die Map selbst nicht, aber die bessere Lesbarkeit geht auf Aufgabe A2 zurück ([Kap. 3.5](#35-validate), [#33](https://github.com/nnikolajj/PrototypingProjekt/issues/33)).

#### 4.1.4 Rollen (User, Friend, Admin) mit Admin-Seite
- **Beschreibung & Nutzen:** Neue Konten haben die Rolle «User» und können stöbern. Nur «Friend» und «Admin» dürfen Filme in der App anschauen. Admins vergeben Rollen über den Username.
- **Abgrenzung zum Mindestumfang:** Rechtekonzept auf drei Ebenen: Oberfläche, Server und Datenbank.
- **Umsetzung:** Nutzende dürfen in ihrem Profil nur Name und Bild ändern. Die Rolle setzt nur die Datenbankfunktion `set_user_role`. Sie prüft das Admin-Recht und verbietet, die eigene Rolle zu ändern.
- **Nachweise:** Screenshot [Admin-Seite](docs/screenshots/24-admin-rollen.jpg) (Rolle vergeben, darunter alle User mit ihrer Rolle, Namen unkenntlich gemacht). Code: [`schema.sql`](supabase/schema.sql) (`is_admin`, `set_user_role`), [`session.js`](src/lib/server/session.js) (`requireAdmin`, `canWatch`), [`admin/+page.server.js`](src/routes/admin/+page.server.js). Issue: [#6](https://github.com/nnikolajj/PrototypingProjekt/issues/6).
- **Bezug zur Evaluation:** Nein.

#### 4.1.5 «Heutige Auswahl» als tägliches Programm
- **Beschreibung & Nutzen:** Jeden Tag zeigt die Startseite 5 bekannte, gut bewertete Filme aus 5 Genres, wie ein TV-Programm. Das erleichtert die Entscheidung.
- **Abgrenzung zum Mindestumfang:** Eigener Auswahl-Algorithmus statt einer festen oder rein zufälligen Liste.
- **Umsetzung:** Das Datum dient als Startwert für einen Zufallsgenerator, damit alle am selben Tag dieselbe Auswahl sehen. Gewählt wird je ein Film mit mindestens 1500 Stimmen und Bewertung ab 6.8, ohne Doppelte.
- **Nachweise:** Screenshot [Startseite](docs/screenshots/01-startseite.jpg) (Bereich «Heutige Auswahl»). Code: [`tmdb.js`](src/lib/server/tmdb.js) (`seededRandom`, `todaysPicks`, `buildProgram`). Issue/PR: [#4](https://github.com/nnikolajj/PrototypingProjekt/issues/4), [PR #11](https://github.com/nnikolajj/PrototypingProjekt/pull/11).
- **Bezug zur Evaluation:** Nein.

#### 4.1.6 Streamen von Filmen
- **Beschreibung & Nutzen:** Personen mit der Rolle «Friend» oder «Admin» schauen Filme direkt in der App. So liegen Entscheiden und Schauen am selben Ort.
- **Abgrenzung zum Mindestumfang:** Eigene Filmliste mit über 5'000 Einträgen, Video-Player und Weitergabe des Streams durch die App, geschützt durch das Rollenkonzept.
- **Umsetzung:** Die Links zu den Filmen habe ich mit einem eigenen Script gesammelt (Scraping), das nicht im Repository liegt. Sie führen zum Video-Hoster VOE und sind in der Datenbank gespeichert. Die Filme liegen bei VOE und wurden nicht von mir hochgeladen. Ich betreibe keinen eigenen Videoserver und speichere keine Filme. Beim Abspielen ruft die App den Stream bei VOE ab und reicht ihn direkt an den Player weiter. Zugriff haben nur ich und Personen aus Familie und engem Freundeskreis, denen ich die Rolle «Friend» gebe. Gedacht ist das Streaming nur für den Privatgebrauch, der nach meinem Verständnis in der Schweiz erlaubt ist. Server und Datenbank prüfen die Rolle. Die englische Version läuft auf einer externen Seite. Ihre Adresse liegt in der Datenbank, und der Server gibt den Link erst nach der Rollenprüfung heraus. Externe Player brauchen einen persönlichen Schlüssel. Läuft ein Film legal gratis, sehen alle angemeldeten User stattdessen den Link zu den Anbietern.
- **Nachweise:** Kein Screenshot, da die Funktion für Dozierende gesperrt ist; sie ist im Video zu sehen. Code zum Zugriffsschutz: [`session.js`](src/lib/server/session.js) (`canWatch`), [`schema.sql`](supabase/schema.sql) (Tabellen `Filme`, `stream_sources`).
- **Bezug zur Evaluation:** Nein.

#### 4.1.7 Eigene Filmlisten: Gesehen, Merkliste, Bewertung und Top 10
- **Beschreibung & Nutzen:** Filme als gesehen markieren, merken und mit 1–5 Sternen bewerten. Im Profil stehen beide Listen und eine selbst sortierte Top 10. So wird die App zum persönlichen Filmtagebuch.
- **Abgrenzung zum Mindestumfang:** Dauerhaft gespeicherte Daten pro Person mit Zugriffs- und Prüfregeln in der Datenbank. Drag & Drop mit Maus und Touch ohne Bibliothek, mit Pfeilknöpfen als Alternative.
- **Umsetzung:** Tabelle `user_movies` mit einem Eintrag pro User und Film. Bewerten und Top 10 gehen nur bei gesehenen Filmen, das prüft auch die Datenbank. `set_top10` speichert alle Ränge in einer Transaktion. Der Merk-Stern auf den Filmkarten reagiert sofort und speichert im Hintergrund.
- **Nachweise:** Screenshots [Profil mit Top 10](docs/screenshots/21-profil.jpg) und [Gesehen-Liste](docs/screenshots/23-gesehen.jpg) (mit eigenen Bewertungen, darüber die Merkliste). Code: [`schema.sql`](supabase/schema.sql) (`user_movies`, `set_top10`), [`lists.js`](src/lib/server/lists.js) (`saveMovie`, `myLists`, `setTop10`), [`film/[id]/+page.server.js`](src/routes/film/[id]/+page.server.js) (`gesehen`, `merken`, `bewerten`), [`TopTen.svelte`](src/lib/components/TopTen.svelte) (`startDrag`, `drop`). PRs: [#35](https://github.com/nnikolajj/PrototypingProjekt/pull/35), [#39](https://github.com/nnikolajj/PrototypingProjekt/pull/39), [#50](https://github.com/nnikolajj/PrototypingProjekt/pull/50).
- **Bezug zur Evaluation:** Teilweise. Drag & Drop, der grössere Knopf und die gleiche Höhe der Pfeile gehen auf Aufgabe A7 zurück ([Kap. 3.5](#35-validate), [#44](https://github.com/nnikolajj/PrototypingProjekt/issues/44)).

#### 4.1.8 Personen: eigene Seite, Drehbuch und Personensuche
- **Beschreibung & Nutzen:** Regie, Drehbuch und Besetzung führen zu einer Seite mit den Filmen der Person. Auch die Suche findet Personen. So entdeckt man Filme über Menschen, die man mag.
- **Abgrenzung zum Mindestumfang:** Zusätzlicher Weg zum Entdecken mit aufbereiteten Daten: nach Aufgabe getrennt, nach Bekanntheit sortiert, ohne Doppelte.
- **Umsetzung:** `person` teilt die Filme in Schauspiel, Regie und Drehbuch auf. Auftritte als sich selbst sind ausgeblendet, weil sonst z. B. bei Christopher Nolan fast nur Dokus unter Schauspiel stünden.
- **Nachweise:** Screenshots [Person](docs/screenshots/14-person.png) (Christopher Nolan, Bereich Regie) und [Suche](docs/screenshots/07-suche.png) (Personen über den Filmen). Code: [`tmdb.js`](src/lib/server/tmdb.js) (`person`, `searchPeople`), [`person/[id]/+page.svelte`](src/routes/person/[id]/+page.svelte), [`PeopleList.svelte`](src/lib/components/PeopleList.svelte). Issue/PR: [#17](https://github.com/nnikolajj/PrototypingProjekt/issues/17), [PR #47](https://github.com/nnikolajj/PrototypingProjekt/pull/47).
- **Bezug zur Evaluation:** Nein.

#### 4.1.9 Profile anderer User mit ihrer Top 10
- **Beschreibung & Nutzen:** Angemeldete User suchen andere User und sehen deren Top 10. So entdeckt man Filme über den Geschmack von Freunden.
- **Abgrenzung zum Mindestumfang:** Daten werden zwischen Personen geteilt, mit einer Freigabe, die in der Datenbank auf das Nötige begrenzt ist.
- **Umsetzung:** Zwei Postgres-Funktionen liefern nur die nötigen Felder. Eine normale Zugriffsregel hätte auch Bewertung, Merkliste und Datum freigegeben. Im Profil steht ein Hinweis, dass andere die eigene Top 10 sehen.
- **Nachweise:** Screenshots [User suchen](docs/screenshots/16-user-suche.png) und [Profil eines anderen Users](docs/screenshots/17-user-top10.png), beide mit erfundenen Beispieldaten. Code: [`schema.sql`](supabase/schema.sql) (`top10_of`, `find_users`), [`lists.js`](src/lib/server/lists.js) (`findUsers`, `publicProfile`), [`u/+page.svelte`](src/routes/u/+page.svelte). Issue/PR: [#34](https://github.com/nnikolajj/PrototypingProjekt/issues/34), [PR #49](https://github.com/nnikolajj/PrototypingProjekt/pull/49).
- **Bezug zur Evaluation:** Nein.

#### 4.1.10 Probleme melden mit Admin-Übersicht
- **Beschreibung & Nutzen:** Angemeldete User melden Probleme direkt in der App, über einen schwebenden Knopf oder im Profil. Admins lesen und löschen die Meldungen auf einer eigenen Seite.
- **Abgrenzung zum Mindestumfang:** Vollständiger Ablauf vom Formular bis zur Verwaltung, mit Zugriffsregeln pro Rolle und Mengenbegrenzung.
- **Umsetzung:** Das Formular schickt Titel, Beschreibung und aktuelle Seite an `/api/feedback`. Schreiben geht nur im eigenen Namen, lesen und löschen dürfen nur Admins. Ein Trigger erlaubt höchstens 10 Meldungen pro User in 24 Stunden.
- **Nachweise:** Screenshot [Meldungen](docs/screenshots/25-admin-meldungen.jpg) (Admin-Seite mit zwei Meldungen, eine geöffnet). Code: [`schema.sql`](supabase/schema.sql) (`feedback`, `limit_feedback`), [`api/feedback/+server.js`](src/routes/api/feedback/+server.js), [`FeedbackForm.svelte`](src/lib/components/FeedbackForm.svelte), [`admin/meldungen/+page.svelte`](src/routes/admin/meldungen/+page.svelte). Issue/PR: [#21](https://github.com/nnikolajj/PrototypingProjekt/issues/21), [PR #53](https://github.com/nnikolajj/PrototypingProjekt/pull/53).
- **Bezug zur Evaluation:** Nein.

#### 4.1.11 Genre-Filter und Nachladen beim Scrollen
- **Beschreibung & Nutzen:** Genre-Seiten lassen sich nach Subgenre, Sternen, Anzahl Reviews und Gratis-Filmen in der Schweiz filtern und sortieren. Weitere Filme laden beim Scrollen nach, auch bei Gratis.
- **Abgrenzung zum Mindestumfang:** Kombinierbare Filter, die in der URL stehen und sich teilen lassen. Beim Zurückgehen bleiben Liste und Position erhalten.
- **Umsetzung:** Genres und Gratis benutzen dieselben Bausteine. `readFilter` nimmt nur erlaubte Werte aus der URL an, `MovieFeed` lädt die nächsten 20 Filme. Nach rund 100 Filmen erscheint der Knopf «Mehr anzeigen», damit die Fusszeile erreichbar bleibt.
- **Nachweise:** Screenshot [Genre mit Filter](docs/screenshots/18-genre-filter.jpg) (Thriller, nur Gratis-Filme). Code: [`filter.js`](src/lib/server/filter.js) (`readFilter`), [`tmdb.js`](src/lib/server/tmdb.js) (`discover`), [`MovieFilters.svelte`](src/lib/components/MovieFilters.svelte), [`MovieFeed.svelte`](src/lib/components/MovieFeed.svelte) (`load`, `autoLoad`). Issue/PR: [#54](https://github.com/nnikolajj/PrototypingProjekt/issues/54), [PR #56](https://github.com/nnikolajj/PrototypingProjekt/pull/56).
- **Bezug zur Evaluation:** Ja, der Filter geht auf Aufgabe A3 zurück ([Kap. 3.5](#35-validate), [#54](https://github.com/nnikolajj/PrototypingProjekt/issues/54)). Das Nachladen nicht.

#### 4.1.12 Top 100 mit Mindestanzahl Bewertungen
- **Beschreibung & Nutzen:** Die Top 100 zeigt nur Filme mit mindestens 5'000 Bewertungen. Vorher stand auf Platz 1 ein Film mit nur 571.
- **Abgrenzung zum Mindestumfang:** Eigene Rangliste statt der fertigen TMDB-Liste, mit einer Grenze aus einem Vergleich mit echten Daten.
- **Umsetzung:** Verglichen wurden Grenzen von 3'000, 5'000 und 10'000 sowie eine gewichtete Note. 5'000 filtert Unbekanntes heraus und behält Klassiker wie «Casablanca». Einzelne Klassiker wie «Die sieben Samurai» liegen knapp darunter.
- **Nachweise:** Screenshot [Top 100](docs/screenshots/06-top-100.png) (Plätze 1 bis 12). Code: [`tmdb.js`](src/lib/server/tmdb.js) (`topRated`, `top100`). Issue/PR: [#18](https://github.com/nnikolajj/PrototypingProjekt/issues/18), [PR #55](https://github.com/nnikolajj/PrototypingProjekt/pull/55).
- **Bezug zur Evaluation:** Nein.

#### 4.1.13 Streaming-Anbieter und Gratis-Filme in der Schweiz
- **Beschreibung & Nutzen:** Jede Film-Infoseite zeigt, wo der Film in der Schweiz gratis, im Abo, zum Leihen oder zum Kaufen verfügbar ist. Die Seite «Gratis» sammelt alle Filme, die legal kostenlos laufen.
- **Abgrenzung zum Mindestumfang:** Zusätzliche Datenquelle (JustWatch über TMDB), aufbereitet für die Schweiz.
- **Umsetzung:** Die Anbieter kommen zusammen mit den Filmdaten, also ohne zusätzliche Anfrage. Die Logos führen auf die TMDB-Übersicht des Films, von dort geht es zum Anbieter. Direkte Links liefert die API nicht, und die Such-Links der Anbieter funktionierten im Test kaum.
- **Nachweise:** Screenshot [Film-Infos](docs/screenshots/03-film-infos.jpg) (Anbieter zu «Django Unchained» rechts unten). Code: [`tmdb.js`](src/lib/server/tmdb.js) (`movie`, `discover`), [`film/[id]/+page.svelte`](src/routes/film/[id]/+page.svelte) (Bereich `where`), [`gratis/+page.server.js`](src/routes/gratis/+page.server.js). Issue/PR: [#13](https://github.com/nnikolajj/PrototypingProjekt/issues/13), [PR #59](https://github.com/nnikolajj/PrototypingProjekt/pull/59).
- **Bezug zur Evaluation:** Nein.

### 4.2 Weitere Erweiterungen

#### 4.2.1 KI-Agenten-Workflow mit Projektregeln und MCP-Anbindung
- **Beschreibung & Nutzen:** Der KI-Agent arbeitet nach versionierten Projektregeln: Plan, Zustimmung, Umsetzung, Prüfung, Pull Request. Das macht die KI-Arbeit nachvollziehbar und kontrollierbar.
- **Abgrenzung zum Mindestumfang:** Eigene Agent-Konfiguration im Repository und Tool-Anbindungen statt freiem Chat mit der KI.
- **Umsetzung:** [`CLAUDE.md`](CLAUDE.md) bindet [`Agents.md`](Agents.md) ein, die der Agent bei jeder Sitzung liest. Darin stehen Planungspflicht, CSS-Regeln und der Ablauf für Branch, Commit und PR. Angebunden sind Supabase (MCP), ein Browser zum Testen und die GitHub CLI.
- **Nachweise:** Screenshot nicht sinnvoll, da es sich um Konfiguration handelt. Belege: [`Agents.md`](Agents.md), [`CLAUDE.md`](CLAUDE.md), [Issue #15](https://github.com/nnikolajj/PrototypingProjekt/issues/15), [PR #16](https://github.com/nnikolajj/PrototypingProjekt/pull/16).
- **Bezug zur Evaluation:** Nein.

#### 4.2.2 Issue-Management mit Branch und Pull Request pro Issue
- **Beschreibung & Nutzen:** Jede Funktion ist ein Issue mit eigenem Branch und Pull Request. So lässt sich jede Änderung einer Anforderung zuordnen.
- **Abgrenzung zum Mindestumfang:** Strukturierter Ablauf mit Review statt direkter Commits auf `master`.
- **Umsetzung:** Branches heissen `<issue-nummer>-<beschreibung>`, Commits `typ(bereich): Beschreibung (#issue)`. Der Pull Request schliesst das Issue automatisch. Grössere Themen haben Unter-Issues, z. B. [#33](https://github.com/nnikolajj/PrototypingProjekt/issues/33).
- **Nachweise:** Screenshot [Issue-Liste](docs/screenshots/20-issues.jpg) (geschlossene Issues, rechts der verknüpfte Pull Request, falls vorhanden). Links: [Issues](https://github.com/nnikolajj/PrototypingProjekt/issues?q=is%3Aissue), [Pull Requests](https://github.com/nnikolajj/PrototypingProjekt/pulls?q=is%3Apr).
- **Bezug zur Evaluation:** Nein.

#### 4.2.3 Automatische Code-Prüfung mit ESLint und GitHub Action
- **Beschreibung & Nutzen:** ESLint sucht nach typischen Fehlern, lokal und automatisch bei jedem Pull Request. Probleme fallen so vor dem Merge auf.
- **Abgrenzung zum Mindestumfang:** Zusätzlicher Qualitätsschritt mit eigener Konfiguration und eigenem GitHub-Workflow.
- **Umsetzung:** SonarQube wurde geprüft, unterstützt `.svelte`-Dateien aber nicht offiziell. Deshalb fiel die Wahl auf ESLint mit Svelte-Plugin. Einschränkung: Die Dateien für das Streaming sind ausgenommen.
- **Nachweise:** Screenshot [Lint-Lauf](docs/screenshots/13-lint-action.png) (erster erfolgreicher Lauf im Pull Request). Code: [`eslint.config.js`](eslint.config.js), [`lint.yml`](.github/workflows/lint.yml). Issue/PR: [#45](https://github.com/nnikolajj/PrototypingProjekt/issues/45), [PR #46](https://github.com/nnikolajj/PrototypingProjekt/pull/46).
- **Bezug zur Evaluation:** Nein.

#### 4.2.4 Datenmodell als ER-Diagramm
- **Beschreibung & Nutzen:** Das Diagramm zeigt alle Tabellen und ihre Beziehungen auf einen Blick. So sieht man schnell, welche Daten zu einer Person gehören.
- **Abgrenzung zum Mindestumfang:** Zusätzliches Analyseartefakt aus der Datenmodellierung.
- **Umsetzung:**  Wird ein Konto gelöscht, verschwinden auch Profil, Filmlisten und Meldungen. `Filme`, `stream_keys` und `stream_sources` haben keine Beziehung zu Personen. `movie_id` und `tmdb_id` sind Nummern von TMDB, keine Fremdschlüssel.
- **Nachweise:**  [`schema.sql`](supabase/schema.sql).

  ```mermaid
  erDiagram
      AUTH_USERS ||--|| PROFILES : "hat"
      PROFILES ||--o{ USER_MOVIES : "führt Liste"
      PROFILES ||--o{ FEEDBACK : "meldet"
      AUTH_USERS {
          uuid id PK
      }
      PROFILES {
          uuid id PK, FK
          text username UK
          text name
          text avatar_url
          text role "user, friend, admin"
          timestamptz created_at
      }
      USER_MOVIES {
          uuid user_id PK, FK
          int movie_id PK "TMDB"
          text title
          text poster
          text year
          timestamptz watched_at
          boolean on_watchlist
          smallint rating "1 bis 5"
          smallint top_rank "1 bis 10"
          timestamptz created_at
      }
      FEEDBACK {
          bigint id PK
          uuid user_id FK
          text title
          text body
          text page
          timestamptz created_at
      }
      FILME {
          bigint id PK
          text titel
          text link
          text detail
          boolean gratis
          text gratis_link
          bigint tmdb_id "TMDB"
      }
      STREAM_SOURCES {
          text name PK
          text url_template
      }
      STREAM_KEYS {
          uuid id PK
          text key UK
          text name
          boolean active
          timestamptz created_at
      }
  ```
- **Bezug zur Evaluation:** Nein.

#### 4.2.5 Rollen-Matrix
- **Beschreibung & Nutzen:** Die Matrix zeigt, was jede Rolle darf und wo das geprüft wird. So lässt sich kontrollieren, ob Oberfläche, Server und Datenbank zusammenpassen.
- **Abgrenzung zum Mindestumfang:** Zusätzliches Analyseartefakt aus dem Requirements Engineering, ergänzt die Umsetzung in [4.1.4](#414-rollen-user-friend-admin-mit-admin-seite).
- **Umsetzung:** Aus Code und Datenbankregeln erstellt.

  | Funktion | Gast | User | Friend | Admin | Geprüft in |
  |---|:-:|:-:|:-:|:-:|---|
  | Stöbern, Suche, Film-Map, Film-Infos | ✓ | ✓ | ✓ | ✓ | – |
  | Profil bearbeiten, eigene Listen, Top 10 | – | ✓ | ✓ | ✓ | Server und Datenbank |
  | User suchen, Top 10 anderer ansehen | – | ✓ | ✓ | ✓ | Server und Datenbank |
  | Problem melden | – | ✓ | ✓ | ✓ | Server und Datenbank |
  | Filme anschauen | – | – | ✓ | ✓ | Server und Datenbank |
  | Rollen vergeben (nicht die eigene) | – | – | – | ✓ | Server und Datenbank |
  | Filmliste pflegen | – | – | – | ✓ | Server und Datenbank |
  | Meldungen lesen und löschen | – | – | – | ✓ | Server und Datenbank |
- **Nachweise:**  Code: [`session.js`](src/lib/server/session.js) (`requireAdmin`, `canWatch`), [`schema.sql`](supabase/schema.sql) (Policies, `set_user_role`).
- **Bezug zur Evaluation:** Nein.

#### 4.2.6 Risikoanalyse
- **Beschreibung & Nutzen:** Die Analyse zeigt, was die App ausfallen lassen oder rechtlich heikel machen könnte, und was dagegen getan wurde.
- **Abgrenzung zum Mindestumfang:** Zusätzliche Methode aus dem Projektmanagement.
- **Umsetzung:** Am Projektende erstellt. Eintritt (E) und Auswirkung (A) sind von 1 (tief) bis 3 (hoch) geschätzt, das Risiko ist E × A.

  | Risiko | E | A | E × A | Massnahme | Restrisiko |
  |---|:-:|:-:|:-:|---|---|
  | Rechtslage beim Streaming ist nicht eindeutig | 2 | 3 | 6 | Zugriff nur für Familie und enge Freunde, Prüfung auf Server und Datenbank | Bleibt, rechtlich nicht geprüft |
  | Externe Streams fallen aus oder ändern sich | 3 | 2 | 6 | Streaming ist vom Rest der App getrennt | Einzelne Filme laufen nicht |
  | Tageslimit von Cloudflare wird durch Bots erreicht | 2 | 3 | 6 | `robots.txt` sperrt endlose Links, Turnstile bei der Anmeldung | Bots, die sich nicht daran halten |
  | Von KI geschriebener Code enthält unbemerkte Fehler | 2 | 2 | 4 | Review jedes Pull Requests, Lint, Typprüfung und Build | Keine automatischen Tests |
  | TMDB fällt aus oder ändert die API | 1 | 3 | 3 | Zwischenspeicher für Tagesprogramm und Map | Ohne TMDB zeigt die App keine neuen Daten |
  | Fremde sehen oder ändern persönliche Daten | 1 | 3 | 3 | Keine E-Mail nötig, Row Level Security, nur die Top 10 ist für andere sichtbar | Name und Username sind öffentlich |
- **Nachweise:** Tabelle oben. Belege: [`schema.sql`](supabase/schema.sql) (Zugriffsregeln), [`robots.txt`](static/robots.txt), [`lint.yml`](.github/workflows/lint.yml), [PR #52](https://github.com/nnikolajj/PrototypingProjekt/pull/52).
- **Bezug zur Evaluation:** Nein.

## 5. Projektorganisation [Optional]
- **Repository & Struktur:** `src/routes/` (Seiten und API), `src/lib/` (Komponenten und Serverlogik), `supabase/` (Datenbankschema), `docs/` (Artefakte), `Agents.md` (Regeln für KI-Agenten).
- **Issue-Management:** siehe [4.2.2](#422-issue-management-mit-branch-und-pull-request-pro-issue).
- **Commit-Praxis:** Ab Issue #15 einheitlich, z. B. `feat(map): Bewertung am Poster und Karte mit Film-Infos (#43)`. Frühere Commits sind kürzer formuliert.

## 6. KI-Deklaration

### 6.1 KI-Tools
- **Eingesetzte Tools**: Claude Code (Anthropic, Claude-Opus-Modelle) als Coding-Agent, GitHub Copilot für Code-Reviews.
- **Zweck & Umfang**: Claude Code schrieb den Grossteil des Codes nach meinen Vorgaben und den Entwurf dieser Dokumentation. Text der Dokumentation wurde zum Grossteil auch durch KI geschrieben oder überarbeit und verbessert.
- **Eigene Leistung (Abgrenzung):** Idee, Funktionsumfang und Issues; Design-Vorgaben und Feedback zu jedem Zwischenstand; Einrichtung der Dienste; eigene kleinere Anpassungen am Code; Testen; Review und Merge aller Pull Requests. Recherchieren woher man die streaming-links bekommen kann; Skizzen von Hand; Mockup in Figma; Durchführung der Evaluation.

### 6.2 Vorgehen mit KI
- **Arbeitsablauf & Aufgabenverteilung:** Ich gebe dem Agenten eine Aufgabe, meist ein Issue. Er liest den Code, legt einen Plan vor und setzt ihn erst nach meiner Zustimmung um. Danach prüft er, committet und öffnet einen Pull Request. Mergen darf nur ich. Eingegriffen habe ich z. B. bei einem falschen Branch und bei Design-Details wie den Abständen in der Map.
- **Prompt-Vorgehen & Kontext:** Kurze Aufgaben in eigenen Worten, oft mit Screenshot und konkretem Feedback (Beispiel: «die Namen der Filme sind übereinander und die Gravitation ist zu stark»). Der übrige Kontext kommt aus Repository, Issues und `Agents.md`.
- **Konfiguration & Werkzeuge:** [`CLAUDE.md`](CLAUDE.md) und [`Agents.md`](Agents.md), Anbindung an Supabase (MCP), Browser und GitHub CLI. Details siehe [4.2.1](#421-ki-agenten-workflow-mit-projektregeln-und-mcp-anbindung).
- **Prüfung & Überarbeitung:** Lint, Typprüfung und Build vor jedem Commit, Ausprobieren im Browser, Review der Pull Requests, Sicherheits-Hinweise von Supabase. Beispiel für einen gefundenen Fehler: TMDB lieferte einzelne Filme doppelt, wodurch die Seite «Neuste» abstürzte ([PR #48](https://github.com/nnikolajj/PrototypingProjekt/pull/48)). Quellen und Lizenzen stehen im [Anhang](#7-anhang-optional).

### 6.3 Reflexion
Bei diesem Projekt habe ich vorgenommen primär KI zu benutzen und lernen richtig mit der zu arbeiten. Es ist krass dass man in kurzer Zeit jetzt so viel schaffen kann, was ich früher sicher ein halbes Jahr gebraucht hätte. Doch ich muss mich komplett auf die KI verlassen, denn auch wenn ich den Code reviewed habe, ist es schwer genau zu verstehen wie der funktioniert, wenn ich ihn nicht selber geschrieben habe. Würde die KI ausfallen bräuchte ich um einiges länger etwas zu fixen als wenn ich es selber schreiben würde. Auch wie effizient er ist oder ob es irgendwelche backdoors oder sonst Fehler hat die ausgenutzt werden können, kann ich nicht beurteilen. Das macht mir bisschen Angst, denn auf der einen Seite will man schnell sein, sonst ist es jemand anders, aber auf der anderen will ich auch vertrauen in meinen Code haben und komplettes verständnis was er macht.

## 7. Anhang [Optional]
- **Quellen:**
  - **Filmdaten, Poster, Bilder:** [The Movie Database (TMDB)](https://www.themoviedb.org) gemäss [Nutzungsbedingungen](https://www.themoviedb.org/api-terms-of-use), mit Hinweis im Footer jeder Seite.
  - **Streaming-Anbieter:** [JustWatch](https://www.justwatch.com) über TMDB, mit Quellenhinweis auf der Film-Infoseite und der Seite «Gratis».
  - **Trailer:** Einbettung über `youtube-nocookie.com`, es wird nichts kopiert.
  - **Bibliotheken:** Svelte, SvelteKit, `@supabase/ssr`, `@supabase/supabase-js` (alle MIT), `hls.js` (Apache 2.0).
- **Testskript & Materialien:** Aufgaben in [Kap. 3.5](#35-validate), Erfolgskriterien im [Testprotokoll](docs/evaluation/testprotokoll.md).
- **Rohdaten/Auswertung:** [Testprotokoll](docs/evaluation/testprotokoll.md), Auswertung in [Kap. 3.5](#35-validate).
