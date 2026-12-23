
# Arbeitsregeln für Agents

## Allgemeine Grundlagen
- Lies vor Änderungen die betroffenen Dateien und orientiere dich an vorhandenen Mustern und der bestehenden Projektstruktur.
- Halte Änderungen auf die Aufgabe beschränkt. Ändere keine sachfremden Dateien oder bereits vorhandene Änderungen anderer Personen.
- Bewahre bestehendes Verhalten, außer die Aufgabe verlangt ausdrücklich eine Änderung.
- Ergänze oder aktualisiere direkt betroffene Dokumentation.
- Aktualisiere nach Änderungen am Code die Projektdokumentation in `README.md`. Frage aber zuerst noch ob die Dokumentation nachgebessert werden muss und was du hinzufügen willst. Prüfe dafür `VORLAGE_README (1).md` und `Anforderungen.pdf`, welche Inhalte und Nachweise zur Änderung gehören und wie sie dokumentiert werden müssen. Ergänze die passenden README-Kapitel, beachte dabei die vorgegebene Struktur und Pflichtangaben und beschreibe nur tatsächlich umgesetztes Verhalten.
- Führe passende Prüfungen aus und behebe durch deine Änderungen verursachte Fehler. Für dieses Projekt sind `npm run lint`, `npm run check` und `npm run build` verfügbar.
- Erfinde keine Anforderungen oder Issue-Nummern. Melde Einschränkungen und fehlgeschlagene Prüfungen klar.
- Lege keine Zugangsdaten, Tokens oder sonstige Geheimnisse in Dateien, Commits oder Logs ab.

## CSS
- Prüfe zuerst, ob es in `src/app.css` schon eine passende Klasse gibt (z.B. `.btn`, `.pill`, `.glass`, `.input`, `.alert`), und verwende sie, statt Styles neu zu schreiben.
- **Global in `src/app.css`:** Farben, Abstände, Radien und Schatten als CSS-Variablen in `:root` sowie wiederverwendbare Bausteine. Faustregel: Was an zwei oder mehr Stellen vorkommt oder ein allgemeiner Baustein ist (Button, Badge, Karte, Formularfeld), gehört global.
- **In der Komponente (`<style>` der `.svelte`-Datei):** Layout, Positionierung und alles, was nur dort vorkommt. Svelte begrenzt diese Styles automatisch auf die Komponente.
- Keine festen Farbwerte in Komponenten, wenn es dafür eine Variable gibt oder geben sollte. Fehlt eine, lege sie in `:root` an.
- Mobile-Regeln stehen in der Komponente am Ende des `<style>` in einem Block `/* ===== Mobile ===== */`, seitenübergreifende Mobile-Regeln in `src/mobile.css`. Breakpoints: 900px (Tablet) und 720px (Handy).
- Keine Inline-Styles (`style="…"`), ausser für Werte, die zur Laufzeit berechnet werden.

## Planung vor der Umsetzung
- Erstelle vor jeder Änderung an Dateien, an der Datenbank oder an Einstellungen zuerst einen Plan und warte auf die ausdrückliche Zustimmung. Ohne Zustimmung wird nichts umgesetzt.
- Der Plan nennt kurz: Ziel und zugehöriges Issue, betroffene Dateien bzw. Tabellen, das Vorgehen in Schritten, offene Entscheidungen mit einer Empfehlung sowie wie das Ergebnis geprüft wird.
- Lesen, Suchen und Recherchieren sind vor der Zustimmung erlaubt, um einen fundierten Plan zu machen.
- Wird der Plan abgelehnt oder geändert, passe ihn an und lege ihn erneut vor. Zeigt sich während der Umsetzung, dass deutlich vom Plan abgewichen werden muss, halte an und hole erneut Zustimmung ein.
- Kleine, ausdrücklich so beauftragte Änderungen (z.B. „ändere diesen Text“) brauchen keinen eigenen Plan.

## Branch, Commit, Push und Pull Request
Ablauf: Issue → Branch → Plan → Umsetzung → Commit & Push → Pull Request → Review und Merge durch den Projektinhaber.

- Frag ob diese Aufgabe über github und branches gelöst werden sollte. Wenn ja mache mit den nächsten schritten weiter:

- falls schon ein pull request offen ist oder der auftrag kam von einem pull request dinge zu verbessern, kannst du das folgende überspringen und auf den pull request branch pushen. Das folgende überspringen:

- Jede Aufgabe gehört zu einem GitHub-Issue. Prüfe vor Änderungen mit `git fetch` und `git branch -a`, ob es zum Issue schon einen Branch gibt, und arbeite dort. Bist du bereits auf dem passenden Branch, bleibe dort.
- Gibt es noch keinen Branch, erstelle ihn erst nach Zustimmung zum Plan, im Schema `<issue-nummer>-<kurze-beschreibung>` (zum Beispiel `15-agentsmd-anpassen`), so wie GitHub Branches aus Issues benennt. Kleinbuchstaben und Bindestriche. Ohne passendes Issue: nachfragen statt eine Nummer zu erfinden.
- Arbeite nie direkt auf `master` oder `main`.
- Prüfe vor dem Commit den aktuellen Branch und den Arbeitsbaum. Nimm nur die Änderungen dieser Aufgabe in den Commit auf; committe keine fremden oder nicht zugehörigen Änderungen (z.B. Dateien, die der Projektinhaber gerade selbst bearbeitet).
- Commit-Nachrichten im Stil `typ(bereich): kurze Beschreibung (#issue-nummer)`, zum Beispiel `feat(auth): Rollen für User, Friend und Admin (#6)`. Typen: `feat`, `fix`, `refactor`, `style`, `docs`, `chore`.
- Wenn die Änderungen fertig und geprüft sind (`npm run lint`, `npm run check`, `npm run build`), committe selbst und pushe den Aufgaben-Branch. Pushe niemals `master` oder `main`, verwende kein Force-Push.
- Öffne danach einen Pull Request gegen `master` (mit `gh pr create`, falls die GitHub-CLI installiert und angemeldet ist; sonst den Link zum Erstellen des PRs nennen). Die PR-Beschreibung enthält: Zusammenfassung, wichtigste Änderungen, wie getestet wurde, `Closes #<issue-nummer>` und einen Hinweis, dass der Code mit KI-Unterstützung entstanden ist.
- nimm co-authored raus
- **Mergen macht nur der Projektinhaber** nach seinem Review. Merge niemals selbst und aktiviere kein Auto-Merge.
- Falls Issue-Suche, Commit, Push oder PR nicht möglich ist, fahre nicht mit einer erfundenen Lösung fort: Berichte den konkreten Grund und den verbleibenden Zustand.

## Abschluss
- Fasse kurz zusammen, was geändert wurde, welche Prüfungen erfolgreich waren und auf welchem Branch der Commit liegt.
- Nenne Commit-, Push- und PR-Ergebnis ausdrücklich (mit Link zum PR); behaupte keinen erfolgreichen Push, wenn er nicht bestätigt wurde.
