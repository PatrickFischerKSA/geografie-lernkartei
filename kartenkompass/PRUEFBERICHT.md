# Prüfung vom 12.12.2026

## Bestandene Prüfungen

- `npm test`: 13 Tests bestanden, einschliesslich bestehender Lernkartei, Inhaltsgleichheit JSON/Browserfassung und unabhängig nachgerechneter Geografieaufgaben.
- `npm run build`: statischer Build mit `dist/kartenkompass` erfolgreich.
- `tests/kartenkompass-browser.cjs`: alle 84 Aufgaben durchlaufen und alle 28 Missionen abgeschlossen; Auswahl, Zahleneingaben, Hinweise, Selbstcheck-Kriterien und Ergebnisansichten geprüft.
- Probeprüfung mit absichtlich einem Fehler: 19/20 Punkte, Antworten vor Abgabe veränderbar, keine sofortige Lösung, falsche Antwort zur Wiederholung vorgemerkt.
- Kartenpunkt über SVG-Klick sowie alternative Auswahllisten gesetzt und geprüft.
- Komma, Dezimalpunkt, Leerzeichen und Tausenderapostroph; ungültige Einheiten-Eingabe abgewiesen.
- Lernstand nach Neuladen; Export und Import in ein frisches Browserprofil; fremdes Backup abgewiesen; Speicherfehler sichtbar.
- Sämtliche Aufgaben bei 375 px Bildschirmbreite ohne horizontalen Seitenüberlauf geprüft.
- Desktop-, Mobil- und Ergebnis-Screenshots visuell kontrolliert. Keine JavaScript-Laufzeitfehler im vollständigen Durchlauf.

## Fachlicher Abgleich

Massstabsrechnung, Einheiten, Äquidistanz, Höhendifferenz, Pythagoras und Winkelumrechnung unabhängig kontrolliert. Beispiel: 6,25 cm auf 1 : 50 000 = 3,125 km; 1 093 − 667 = 426 m; die ausdrücklich vorgegebene 1 000-m-Grundlinie mit 426 m Höhe ergibt gerundet 1 087 m.

Höhenlinienskizze: drei Linien 250/275/300 m, Zentrum 317 m, Äquidistanz 25 m. Tal-V bergauf gerichtet. Koordinatenquadrat P bei E 2 713 500 / N 1 186 750; zweiter Punkt bei E 2 713 250 / N 1 186 500. Gradnetz-P bei 20° N / 30° E.

LV95-Angaben gegen swisstopo geprüft. Ziffernversatz von LV03 nur als Näherung bezeichnet. Praktische Zeichen- und Atlasfähigkeiten werden ausdrücklich über Selbstchecks und externe Materialien geübt und nicht als automatisch bewiesen ausgegeben.

## Grenzen

Geprüft in Google Chrome auf macOS, per Playwright mit Desktop- und Mobilfenster. Andere Browser und reale Mobilgeräte wurden nicht separat geprüft. Lernstände sind lokal; Datei-Backup für Gerätewechsel oder gelöschte Browserdaten nötig. Die 20-Fragen-Probeprüfung ersetzt keine Prüfung der selbst konstruierten Profile, Atlasarbeit oder freien Erklärungen.
