# Tagewerk

Persönlicher Tracker für Aufgaben, Ziele, Supplemente, Wasser, Sport, Lesen, Essen, Schlaf, Stimmung und Energie. Die Einträge liegen nur auf dem Handy, nie in diesem Ordner.

## Online stellen (GitHub Pages)
1. Auf github.com ein neues öffentliches Repository anlegen, zum Beispiel `tagewerk`.
2. „Add file“, „Upload files“: alle Dateien aus diesem Ordner hochladen und mit „Commit changes“ bestätigen.
3. Settings, Pages: bei „Branch“ `main` und `/ (root)` wählen, speichern.
4. Nach kurzer Zeit zeigt dieselbe Seite die Adresse der App an.

## Aufs Handy
- iPhone: Adresse in Safari öffnen, Teilen, „Zum Home-Bildschirm“.
- Android: Adresse in Chrome öffnen, Menü, „App installieren“ oder „Zum Startbildschirm hinzufügen“.

Erst danach Daten eintragen, und zwar immer über das Symbol auf dem Startbildschirm.

## Foto-Auswertung
Unter Mehr, Foto-Auswertung gibt es zwei Wege:
- Mit eigenem API-Schlüssel von platform.claude.com. Die API wird getrennt vom Claude-Abo abgerechnet. Den Schlüssel nur in der App eintragen, nie in eine Datei dieses Ordners schreiben. Er kommt nicht ins Backup.
- Ohne Schlüssel: Anweisung kopieren, mit dem Foto in der Claude-App senden, Antwort einfügen.

## Wecker
Unter Mehr, Wecker die gestellten Wecker in den Handykalender übernehmen. Der Kalender erinnert auch, wenn die App geschlossen ist. Geänderte oder gelöschte Wecker im Kalender von Hand entfernen.

## Widget
Das Widget „Tagewerk Tagesstand“ läuft über die Claude-App für Android. Es kann die App nicht selbst auslesen. Unter Heute auf „An Widget senden“ tippen und im Teilen-Menü das Widget wählen.

## Aktualisieren
Vorher ein Backup exportieren. Dann die geänderten Dateien im selben Repository ersetzen. Beim nächsten Öffnen mit Internet lädt die App die neue Version. Die Einträge bleiben erhalten, solange die Adresse gleich bleibt.

## Handy wechseln
Auf dem alten Handy „Excel exportieren“, auf dem neuen „Excel auswählen“ und „Wiederherstellen“.

## Aufbau
- `index.html`: die ganze App (Gestaltung, Excel-Modul, Logik)
- `sw.js`: Offline-Betrieb
- `manifest.webmanifest`, `icon-*.png`: Name und Symbol
