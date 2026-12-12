# Kartenkompass

**[Lernumgebung öffnen](https://patrickfischerksa.github.io/geografie-lernkartei/kartenkompass/)**

Prüfungsvorbereitung zu **Kartenkunde und Weltkoordinaten**, abgestimmt auf das Lernzielblatt vom 07.12.2026 für die Geografieprüfung in Woche 51 und die bereitgestellten fotografierten Dossierseiten 2–18.

## Sehr kleine Lernportionen

28 frei wählbare Missionen mit jeweils einem kurzen Lernimpuls, einem Beispiel und drei Aufgaben. Richtwert: 3–5 Minuten je Mission; praktische Papier- und Atlasaufträge können länger dauern. Kein Countdown, keine Sperren und keine verlorenen Lernserien. Nach jeder Etappe steht ausdrücklich eine Pause zur Wahl.

- 84 Aufgaben: Auswahlfragen, Zahleneingaben, ein bedienbares Kilometerquadrat und ehrliche Selbstchecks mit drei Kriterien.
- Rechenwege, Hinweise vor der Lösung, motivierende Rückmeldung nach jeder Aufgabe.
- Wiederholungen in Runden von höchstens drei Aufgaben; sichere Antworten nach 1, 3 und 7 Tagen, unsichere und durch Hinweise gestützte Antworten sofort wieder fällig.
- 20-Fragen-Probeprüfung über alle fünf Themenbereiche mit veränderbaren Antworten, Ergebnis pro Thema und gezielten Rückwegen zu passenden Missionen. Lösungen erst nach Abgabe. Eine falsche oder offene Prüfungsantwort wird zur Wiederholung vorgemerkt.
- Werkzeugkiste mit Formeln, Umrechnungen, Prüfungsroutine und durchsuchbarem Glossar.
- Lokaler Lernstand, getrennt von der bestehenden Geografie-Lernkartei; exportierbare und vor dem Ersetzen prüfbare Backups. Kein Konto, kein Tracking und keine Serverübertragung von Antworten.

## Lernzielabdeckung

| Bereich | Missionen | Praktisches Üben |
| --- | --- | --- |
| Kartendefinition, Projektion, Massstabsbegriff | 01–04 | Erklärung in eigenen Worten |
| Natur-/Kartenstrecke, Massstabszahl, Längenmassstab | 05–08 | Rechnen mit Einheiten, Skalenverhältnis |
| Horizontale und schräge Distanz | 09 | Pythagoras; Moutier-Höhendifferenz 426 m |
| Isohypse, Äquidistanz, Kote, Geländeformen | 10–13 | Eigene beschriftete Skizzen und Interpretationen |
| Profil und Höhenlinien zeichnen | 14–15 | Zwei konkrete Papieraufträge mit Modellkriterien |
| Schweizer Koordinaten, LV03/LV95, Einmessen | 16–19 | Ablesen und Punktsetzen im Kilometerquadrat |
| Gradnetz, besondere Breiten, Koordinatenumrechnung | 20–23 | Beschriftetes Gradnetz; Winkelrechnungen |
| Atlas lokalisieren und Weltkoordinaten bestimmen | 24 | Zürich mit dem Atlas finden und zurücklokalisieren |
| Signaturen und Karteninterpretation | 25 | Eigene Atlaskarte mit Legende auswerten |
| Wanderzeit und Flächen | 26 | Als Bonus gekennzeichnet |
| Koordinatensysteme verbinden | 27 | Öffentlichen Ort mit Kartenviewer lokalisieren |
| Transfer | 28 | Kombinierte Aufgaben, Selbstcheck und Probelauf |

## Redaktionelle Grenzen und Präzisierungen

Die kleinen Sammelbilder `Geografie1.pdf` und `Geografie1.jpeg` sind keine verlässlichen Textquellen. Grundlage sind das lesbare Lernzielblatt und `Geo2.jpeg` bis `geo18.jpeg`. Originalfotos werden nicht ins öffentliche Repository kopiert. Alle Texte und SVG-Skizzen sind eigenständig erstellt. Die im Lernzielblatt erwähnten Buchseiten 62/63 sowie 469–474 waren nicht beigefügt. Das globale Gradnetz wird deshalb ausdrücklich als fachliche Ergänzung behandelt.

Die ursprünglichen Zuordnungsbilder für Profile/Bachnetze und das ausführliche Reliefbild werden nicht als gelöste Originalaufgaben ausgegeben. Eigene Skizzen und Aufträge bereiten die geforderten Fähigkeiten vor. Originalkarten und Atlas bleiben für echtes Abmessen, komplexe Geländeinterpretation und Signaturenarbeit nötig. Die Probeprüfung deckt nicht die gesamte praktische Leistung ab; sie nennt die zusätzlich notwendigen Papier- und Atlasmissionen ausdrücklich.

- Kartenbild nach Grössenänderung: nicht mit einem möglicherweise ungültigen Zahlenmassstab am Bildschirm messen; mitabgebildete Massstabsleiste verwenden.
- Seilbahnaufgabe: 667 und 1 093 m liefern 426 m Höhendifferenz. Die Übungsgrundlinie von 1 000 m ist vorgegeben, nicht aus dem Moutier-Foto gemessen. Gerade Verbindung ohne Durchhang.
- LV03 → LV95: Ziffernversatz nur als schulische Näherung. Zentimetergenaue Umrechnung braucht eine offizielle Transformation. Der Bezugspunkt der Projektion ist Bern; der virtuelle Ursprung nahe Bordeaux gehört zum vereinfachten Schulraster.
- Interpolierte Höhen sind Schätzungen; eine Gipfelhöhe wird nicht ohne Kote exakt behauptet.
- Selbstchecks bewerten keine freien Texte automatisch. Die Lernenden vergleichen ihre eigene Lösung mit sichtbaren Kriterien.

Fachliche Gegenprüfung: [swisstopo LV95](https://www.swisstopo.admin.ch/de/schweizer-koordinatensystem), [swisstopo Höhenlinien](https://www.swisstopo.admin.ch/de/hoehenlinien). Praktische Kartenarbeit: [map.geo.admin.ch](https://map.geo.admin.ch/).

[Prüfbericht vom 12.12.2026](PRUEFBERICHT.md)

## Technisch

Statische Anwendung ohne zusätzliche Laufzeitabhängigkeiten. Funktioniert unter GitHub Pages und durch Öffnen von `index.html`; Browserspeicherung bei lokalen Dateien kann browserabhängig sein. Lernstandschlüssel: `kartenkompass:2026:v1`. Laufende Prüfungsantworten und temporäre Selbstcheck-Notizen bleiben nur im geöffneten Fenster. Bei einer laufenden Probeprüfung warnt der Browser vor dem Neuladen, soweit er diesen Schutz unterstützt.

`content.json` ist die redaktionelle Inhaltsdatei; `content.js` ist die identische Browserfassung für die Nutzung ohne Webserver. Nach Inhaltsänderungen `node scripts/sync-kartenkompass.cjs` im Repository ausführen.

```sh
npm test
npm run build
NODE_PATH=/pfad/zu/node_modules node tests/kartenkompass-browser.cjs
```

Der Browsertest nutzt Playwright und Google Chrome. Die Screenshots und Prüfartefakte liegen lokal unter `test-results/kartenkompass/` und werden nicht veröffentlicht. Der statische Build kopiert den Ordner `kartenkompass` nach `dist/kartenkompass`; die bestehende Lernkartei bleibt erhalten.
