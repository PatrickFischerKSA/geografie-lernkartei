# Geografie zum Wenden

**Neu: [Kartenkompass – Prüfungsvorbereitung Kartenkunde & Weltkoordinaten](https://patrickfischerksa.github.io/geografie-lernkartei/kartenkompass/)**

28 kurze Missionen, 84 Aufgaben und eine Probeprüfung mit 20 Fragen auf Grundlage des Lernzielblatts vom 07.12.2026 und der Dossierfotos. [Inhalt, Lernmechanik und Prüfhinweise](kartenkompass/README.md).

[**Lernumgebung öffnen**](https://patrickfischerksa.github.io/geografie-lernkartei/)

Das Projekt ist öffentlich auf GitHub verfügbar und wird über GitHub Pages veröffentlicht. Lokal lässt sich `index.html` direkt öffnen.

158 drehbare Frage-Antwort-Karten auf Grundlage von **Geografie Einführung 2026.pdf** und **Einführung GG.pdf** (A. Blatter & C. Göldi, August 2026). Aufbau und Lernmechanik entsprechen der [Geschichte-Lernkartei](https://github.com/PatrickFischerKSA/geschichte-lernkartei).

- Drei aufeinander aufbauende Niveaus: Basis, Vertieft und Profi.
- Freies Lernen mit Suche, Themen- und Lernzielfiltern.
- Spielrunden mit bis zu zehn Karten, XP und Erfolgsserien; unsichere Karten kommen erneut.
- Repetition nach 1, 3, 7, 14 und 30 Tagen; Bewertung per Selbsteinschätzung nach dem Aufdecken.
- Lokaler Lernstand im Browser, unabhängig von der Geschichte-Kartei. Kein Login und kein Tracking. Der optionale Mikrofonmodus nutzt die Spracherkennung des Browsers; diese kann Audio an einen Sprachdienst übermitteln. Für gelöschte Browserdaten und Gerätewechsel gibt es exportierbare Backup-Dateien; keine automatische Synchronisierung.
- Tastaturbedienung und mobile Darstellung. Die Lernkarten funktionieren auch durch direktes Öffnen von `index.html` (Browserspeicherung bei file-URLs kann eingeschränkt sein). Sprachfunktionen hängen von Browser, Freigaben und gegebenenfalls Internet ab.

## Inhalt und Abdeckung

Elf Lernbereiche: Geografie als Fach, Erdgestalt, Sonnensystem, Erdgrössen-Rechnungen, Hemisphären, Koordinaten, Atlas-Posten, Jahreszeiten, Zeitzonen, Flugrechnungen und Datumsgrenze. Die vollständige Zuordnung steht in [docs/ABDECKUNG.md](docs/ABDECKUNG.md), Grenzen und Korrekturen in [docs/PRUEFBERICHT.md](docs/PRUEFBERICHT.md).

Die Lernziele sind didaktisch abgeleitet; ein separates Prüfungslernzielblatt fehlt. Magnetfeld und Kartografie sind in den vorliegenden PDF-Ausschnitten nicht enthalten. Die Original-PDFs und fremden Dossier-Abbildungen werden nicht erneut öffentlich verteilt; der eigenständig formulierte Kartensatz nennt ihre Seiten.

## Bearbeiten und prüfen

`cards.json` ist die unmittelbar nutzbare Inhaltsdatei. `scripts/create-content.py` enthält die redaktionelle Ausgangsfassung und erzeugt Karten und Aufgaben-Zuordnung. Bei späteren Inhaltsänderungen entweder den Generator ändern oder bewusst direkt die JSON-Datei pflegen; der Generator überschreibt die JSON-Datei.

```sh
python3 scripts/create-content.py
npm run sync
npm test
npm run build
python3 -m http.server 8766
```

`data.js` ist die lokale Browserfassung von `cards.json` und muss nach Datenänderungen synchronisiert werden. Die Browserprüfung benötigt Playwright und Chromium; eine vorhandene Installation kann über `NODE_PATH` bzw. `CHROME_EXECUTABLE` genutzt werden. Der Test startet seinen eigenen lokalen HTTP-Server.

```sh
npm run test:browser
```

## Veröffentlichung

Quellcode und Inhalte liegen vollständig auf GitHub. `.github/workflows/pages.yml` prüft bei einem Push auf `main` die Inhalte und Lernlogik, baut den statischen Ordner `dist` und veröffentlicht ihn über **GitHub Pages**. Kein Sites-Dienst und keine externen Laufzeitbibliotheken.



## Hörvariante

Mit `?vorlesen=1` lässt sich die Hörvariante direkt verlinken. «Vorlesemodus starten» aktiviert nach einem bewussten Klick das automatische Vorlesen jeder neuen Frage. «Frage vorlesen» spielt die aktuelle Frage ab. Danach heisst die Schaltfläche «Noch einmal hören» und wiederholt dieselbe Frage beliebig oft von vorne, auch während einer laufenden Ausgabe. «Stoppen» beendet die laufende Ausgabe. Das Tempo ist einstellbar. Beim Aufdecken der Antwort, Wechsel zu einer Übersicht oder Verlassen des Tabs stoppt die Ausgabe. Nach Neuladen muss der Modus erneut gestartet werden. Antworten werden nie gesprochen und der Lernstand bleibt derselbe.

Die Sprachausgabe nutzt die [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesis) mit einer verfügbaren deutschen Stimme (bevorzugt de-CH). Stimme, Audioausgabe und gegebenenfalls Netzwerkbedarf hängen von Browser und Betriebssystem ab. Ohne Unterstützung bleiben die Karten lesbar und bedienbar. `tests/speech-browser.cjs` prüft die Steuerung mit simulierten Stimmen; die tatsächliche Aussprache ist geräteabhängig.

## Mündlich antworten

«Mündlich antworten» startet die optionale Browser-Spracherkennung nach Mikrofonfreigabe. «Aufnahme beenden» beendet die Erkennung; der Text lässt sich anschliessend bearbeiten und nach dem Wenden selbst mit der Modellantwort vergleichen. Erneutes Starten ergänzt den vorhandenen Text. Kartenwechsel löschen den Text. Wenden, Vorlesen und Verlassen der Lernansicht oder des Tabs stoppen das Mikrofon. Späte Ergebnisse einer beendeten Sitzung werden verworfen.

Die App speichert weder Tonaufnahmen noch Antworttexte. Die [Browser-Spracherkennung](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition) kann Audio an einen externen Sprachdienst senden und Internet benötigen; dieser Hinweis steht vor der Startschaltfläche. Verfügbarkeit und Erkennungsqualität sind browserabhängig. Ohne Erkennung oder Mikrofonfreigabe ist Texteingabe möglich. Die Bewertung bleibt eine Selbsteinschätzung. `tests/oral-browser.cjs` prüft die Steuerung mit simulierter Erkennung; reale Mikrofonqualität und Transkription sind dadurch nicht geprüft.

### Verbesserte Erkennung und Synonyme

Die Erkennungssprache ist zwischen Deutsch und Deutsch (Schweiz) wählbar; das garantiert keine Dialekterkennung. Die App fordert bis zu drei Erkennungsalternativen an. Liefert der Browser Varianten, kann nach Aufnahmeende eine Alternative für den zuletzt angebotenen Abschnitt ausgewählt werden. Die Modellantwort beeinflusst die Transkription nicht. Vorläufige Wörter stehen getrennt vom bestätigten Text; bei einem Abbruch bleiben sie als unbestätigter Hinweis sichtbar. Weitersprechen ergänzt bestätigten Text. Ein Stopptimeout beendet eine hängen gebliebene Sitzung.

«Begriffe abgleichen» vergleicht den Text lokal mit den redaktionell hinterlegten Begriffen und Synonymen in `concepts.js`. Der Vergleich normalisiert Grossschreibung, Umlaute und ß und nutzt nur ausdrücklich hinterlegte Wortformen. Er zeigt erkannte und nicht erkannte Begriffe, ohne Punkte oder Lernbewertungen zu verändern. Verneinungen und Einschränkungen lösen einen Prüfhinweis aus. Das ist keine semantische Richtig/Falsch-Prüfung: Vertauschte Rollen, falsche Zahlen oder vollständige Zusammenhänge werden nicht zuverlässig beurteilt, und nicht hinterlegte Umschreibungen können fehlen. Karten mit fehlender Quelle erhalten keinen Abgleich.

Für Geografie sind 109 Kartensätze mit Fachbegriffen und Synonymen hinterlegt. Bei 49 Rechen- und Koordinatenkarten gibt es einen ausdrücklichen Hinweis zum manuellen Vergleich von Ergebnis, Einheiten und Rechenweg. Richtungen, Reihenfolgen und Zahlen werden nicht automatisch als richtig bewertet.


## Lernstand langfristig sichern

Bewertungen, XP, abgeschlossene Runden, Wiederholungstermine und das Niveau werden nach jeder Änderung automatisch als gemeinsamer Datensatz gespeichert. Zusätzlich werden bis zu 20 verschiedene Sicherungsstände in einem zweiten lokalen Browserspeicher (IndexedDB) aufbewahrt. Beim Start wird die neueste gültige Sicherung geladen; die bisherigen Lernstände werden ohne erneute Eingabe übernommen. Geschichte und Geografie haben getrennte Kennungen und lassen sich nicht versehentlich ineinander importieren.

Unter **Auswahl & Lernstand → Lernstand sichern & wiederherstellen**:
- **Backup herunterladen:** JSON-Datei ausserhalb des Browsers aufbewahren, etwa im eigenen Cloud-Ordner; am besten nach jeder längeren Lerneinheit.
- **Backup-Datei laden:** auf einem anderen Gerät oder nach gelöschten Browserdaten importieren. Die Datei wird geprüft; vor dem Ersetzen erscheint eine Bestätigung.
- **Sicherungsstand wiederherstellen:** einen der letzten 20 lokalen Stände auswählen, etwa nach einem versehentlichen Reset.
- **Dauerhaften Speicher anfragen:** der Browser kann Schutz vor automatischem Aufräumen gewähren. Das schützt nicht vor manuellem Löschen, Geräteverlust oder einem privaten Browserfenster.

Es gibt keine automatische Synchronisierung und keinen Server für Lernstände. Alle lokalen Kopien können beim Löschen sämtlicher Website-Daten verloren gehen; für diesen Fall ist die externe Backup-Datei erforderlich. Aktive Spielrunden, gesprochene Antworten und Tonaufnahmen werden nicht gesichert. Nach einem Reset bleibt der vorige Lernstand in den letzten Sicherungen wiederherstellbar, bis ältere Stände verdrängt werden.

Die App zeigt Speicherfehler an und erlaubt auch dann einen Export des aktuellen Lernstands. Die Browserprüfung in `tests/backup-browser.cjs` testet die automatische Sicherung, IndexedDB-Wiederherstellung, Reset-Rücknahme, Dateiimport in einem frischen Profil, Dateiprüfung und gesperrte Browserspeicher.
