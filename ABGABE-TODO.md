# Bragirium – Abgabe-TODO

Grundlage: *Anforderungen.pdf* (ZHAW). Fristen und Abgabeweg: **Moodle**. Abhaken mit `[x]`.

## Überblick

| # | Bereich | Pflicht? | Punkte | Stand |
|---|---|---|---|---|
| 1 | Deployment | ⚠️ Pflicht | – | ❌ offen |
| 2 | Evaluation | ⚠️ Pflicht | 10 | ❌ offen |
| 3 | Methodik & Artefakte | ⚠️ Pflicht | 15 | 🟡 Figma da, Rest offen |
| 4 | Dokumentation (README) | ⚠️ Pflicht | 5 | 🟡 Entwurf in PR #20 |
| 5 | Funktionen & Aufräumen | ⚠️ Pflicht | 15 | 🟡 fast fertig |
| 6 | Video | ⚠️ Pflicht | (5) | ❌ offen |
| 7 | Abgabe auf Moodle | ⚠️ Pflicht | – | ❌ offen |

> ⚠️ **Mindestanforderungen:** Fehlt eine davon, kann das Projekt ungenügend sein, egal wie viele Punkte.
> Mindestumfang erfüllt & dokumentiert · App online · Repo mit Code + Doku zugänglich · Evaluation durchgeführt & ausgewertet · Urheberrecht eingehalten · KI-Einsatz transparent dokumentiert

---

## 1. Deployment

- [ ] Plattform gemäss Übungen wählen (z.B. Vercel / Netlify)
- [ ] Umgebungsvariablen eintragen: `TMDB_API_KEY`, `PUBLIC_SUPABASE_URL`, `PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `PUBLIC_TURNSTILE_SITE_KEY`
- [ ] Online-Domain im Cloudflare-Turnstile-Widget erlauben
- [ ] Online-Domain in Supabase → Authentication → URL Configuration eintragen
- [ ] Online alles einmal durchklicken (Login, Film, Anschauen, Profil, Admin)
- [ ] Für die Evaluation eine **feste Version** deployen (Commit/Tag merken)

## 2. Evaluation

- [ ] Testplan gemäss Übungen: Ziele, Aufgaben/Szenarien, Testpersonen, Kennzahlen (Erfolgsquote, Zeit, Fehler)
- [ ] Tests durchführen, Beobachtungen festhalten (Notizen, Screenshots – anonymisiert)
- [ ] Auswerten und Verbesserungen ableiten (idealerweise einige umsetzen → zeigt Iteration)
- [ ] Materialien ablegen, z.B. `docs/evaluation/` (Testskript, Protokolle, Auswertung)

## 3. Methodik & Artefakte

- [ ] **Understand & Define:** Zielgruppe, Recherche, (Proto-)Personas, Erkenntnisse
- [ ] **Sketch:** mehrere Skizzen-Varianten (z.B. `docs/sketches/`) + Unterschiede
- [ ] **Decide:** gewählte Variante + Kriterien, End-to-End-Ablauf mit **User Journey Map**
- [x] **Referenz-Mockup** in Figma erstellt
- [ ] Figma für alle Dozierenden freigeben

## 4. Dokumentation (`README.md`, Issue #10, PR #20)

Offene Stellen sind in der README mit **[OFFEN]** markiert, Textentwürfe mit dem Kommentar `prüfen`.

**Projektübersicht**
- [x] Titel, Verfasser/in, Figma-Link
- [ ] Aktuelle App (Link) und Getestete Version (Link + Commit/Tag)
- [ ] Testzugänge: Testkonten je Rolle (User, Friend, Admin) anlegen. Repo ist öffentlich → in der README nur den Bereitstellungsweg nennen, **keine Passwörter oder Schlüssel**
- [ ] Sicherstellen, dass alle Dozierenden auf Repo, App und Figma zugreifen können

**Kapitel**
- [ ] Kap. 1 + 2 in eigenen Worten überarbeiten (Annahme: zu viele Filme = Überforderung)
- [ ] Kap. 3.1–3.3 aus Abschnitt 3 dieses TODOs füllen, inkl. Screenshots aus Figma
- [x] Kap. 3.4 Prototype (Design, Technik)
- [ ] Kap. 3.4.2 Deployment beschreiben
- [ ] Kap. 3.5 Validate aus Abschnitt 2 dieses TODOs füllen
- [x] Kap. 4 Erweiterungen nach Schema (Login, Profilbild, Map, Rollen, Tagesprogramm, KI-Workflow, Issue-Workflow)
- [ ] Kap. 4: prüfen, was schon in den Übungen ab SW 8 verlangt war – das zählt nicht als Erweiterung
- [ ] Kap. 4: Streaming von Filmen / Anbieter (Issue #13) ergänzen, sobald gemergt
- [x] Kap. 5 Projektorganisation
- [x] Kap. 6.1 + 6.2 KI-Deklaration (Entwurf)
- [ ] Kap. 6.1 + 6.2 prüfen und anpassen (eigene Leistung, weitere KI-Tools?)
- [ ] Kap. 6.3 eigene Reflexion schreiben
- [x] Kap. 7 Quellen und Lizenzen (TMDB, JustWatch, YouTube, Supabase, Turnstile)
- [ ] Kap. 7 Testskript und Rohdaten der Evaluation verlinken

**Screenshots**
- [x] Startseite, Film-Infos, Login, Genres, Top 100, Suche, Neuste (`docs/screenshots/`)
- [ ] Profil
- [ ] Admin-Seite (Rollen verwalten)
- [ ] Gesperrter „Anschauen“-Button (Rolle User)
- [ ] Anschauen-Seite (Trailer + Anbieter)
- [ ] Issue- und PR-Liste auf GitHub (Nachweis Kap. 4.2.2)

## 5. Funktionen & Aufräumen

**Umgesetzt (auf `master`)**
- [x] Login/Registrierung mit Username + Passwort, Turnstile (#1)
- [x] Heutige Auswahl (#4)
- [x] Film-Map mit Suche (#3)
- [x] Rollen User / Friend / Admin + Admin-Seite (#6)
- [x] TMDB-Hinweis im Footer, nur Trailer + legale Anbieter (Urheberrecht)

**Noch offen**
- [ ] Selbst durchtesten: Registrieren, Login, falsches Passwort, Profil bearbeiten, Rolle ändern als Admin, „Anschauen“ als User (gesperrt) und als Friend
- [ ] Übungen ab SW 8 auf Moodle durchgehen: Ist jede geforderte Kernfunktion vorhanden?
- [ ] „Daten erfassen und bearbeiten“: reicht Profil + Rollen? Sonst z.B. Bewertungen / Watchlist als Issue
- [ ] Offene Issues: #5 Drei Kacheln, #7 Richtige Filmauswahl, #13 Streaming, #14 CSS auslagern, #17 Personensuche, #18 Top 100
- [ ] `src/routes/movies/*` und `src/lib/db.js` löschen (alte Scraping-Seite, Typfehler, urheberrechtlich heikel), danach `axios` und `cheerio` entfernen
- [ ] Ungenutztes CSS in `src/routes/+page.svelte` (`.slot-head`, `.prime`) entfernen
- [ ] Weiterhin: jedes Feature als Issue → Branch → PR, sprechende Commits

## 6. Video

- [ ] Ca. 5 Min. (max. 10), **selbst gesprochen**, Hochdeutsch / Schweizerdeutsch / Englisch
- [ ] Zeigt **alle Workflows:** Startseite, Suche, Genres, Top 100, Neuste, Film-Infos, Map, Registrieren/Login, Anschauen, Profil, Admin, Abmelden
- [ ] Nur Funktionalität – **kein** Code, **kein** Vorgehen

## 7. Abgabe auf Moodle

- [ ] Alles auf `master` gemergt
- [x] Repo öffentlich
- [ ] Keine Geheimnisse im Repo (`.env` ist ignoriert, trotzdem nochmals prüfen)
- [ ] GitHub-**URL** + **Zip** hochladen
- [ ] Video hochladen
