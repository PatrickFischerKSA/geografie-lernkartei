window.KOMPASS = {
  "title": "Kartenkompass",
  "regions": [
    {
      "name": "Karten verstehen",
      "subtitle": "Erst orientieren. Dann loslegen.",
      "icon": "◈"
    },
    {
      "name": "Strecken meistern",
      "subtitle": "Einheiten klar. Rechnung klar.",
      "icon": "↔"
    },
    {
      "name": "Gelände entdecken",
      "subtitle": "Aus Linien wird Landschaft.",
      "icon": "△"
    },
    {
      "name": "Die Schweiz verorten",
      "subtitle": "Erst nach rechts. Dann nach oben.",
      "icon": "⊞"
    },
    {
      "name": "Die Welt im Blick",
      "subtitle": "Mit dem Gradnetz überall hin.",
      "icon": "◎"
    }
  ],
  "missions": [
    {
      "id": "m01",
      "title": "Eine Karte entschlüsseln",
      "region": 0,
      "goal": "Ich kann erklären, was eine Karte ist.",
      "learn": [
        "Eine Karte zeigt einen Teil der Erdoberfläche (oder eines anderen Himmelskörpers) als ebenes Bild.",
        "Sie ist verkleinert, vereinfacht bzw. generalisiert und durch Zeichen erklärt. Im Unterricht: verkleinert, vereinfacht, verebnet und erläutert.",
        "Die Legende erklärt die Signaturen. Karten sind für einen Zweck gestaltet und zeigen eine Auswahl."
      ],
      "example": "Eine Wanderkarte zeigt Wege und Höhenlinien. Einzelne Gartenstühle fehlen: Für die Orientierung sind sie unwichtig.",
      "source": "Dossier S. 2–3; Lernziele Karten lesen",
      "questions": [
        {
          "type": "choice",
          "prompt": "Welche Beschreibung passt zu einer Karte?",
          "options": [
            "Ein verkleinertes, vereinfachtes, verebnetes und erläutertes Abbild",
            "Ein unverändertes Foto",
            "Ein dreidimensionales Modell"
          ],
          "correct": 0,
          "solution": "Die vier Merkmale beschreiben die Karte. Ein Foto enthält normalerweise keine kartografische Legende.",
          "hint": "Denke an die vier Eigenschaften.",
          "id": "m01q1"
        },
        {
          "type": "choice",
          "prompt": "Wo erfährst du, was eine Signatur bedeutet?",
          "options": [
            "Im Massstab",
            "In der Legende",
            "Am Nullmeridian"
          ],
          "correct": 1,
          "solution": "Die Legende ist der Schlüssel zu den Kartenzeichen.",
          "hint": "Gesucht ist die Zeichenerklärung.",
          "id": "m01q2"
        },
        {
          "type": "self",
          "prompt": "Erkläre einer anderen Person in zwei Sätzen, warum auf einer Wanderkarte nicht jedes Detail vorkommt.",
          "solution": "Eine Karte verkleinert und vereinfacht die Wirklichkeit. Sie lässt Details weg und hebt für ihren Zweck wichtige Dinge hervor.",
          "criteria": [
            "Verkleinerung genannt",
            "Auswahl / Vereinfachung erklärt",
            "Ein passendes Beispiel genannt"
          ],
          "hint": "Erst selbst versuchen. Dann mit den drei Kriterien vergleichen.",
          "id": "m01q3"
        }
      ]
    },
    {
      "id": "m02",
      "title": "Die Erde wird flach",
      "region": 0,
      "goal": "Ich unterscheide flächen- und winkeltreue Projektionen.",
      "learn": [
        "Die gekrümmte Erdoberfläche lässt sich nicht ohne Verzerrungen auf eine Ebene übertragen.",
        "Flächentreu: Grössenverhältnisse von Flächen stimmen. Winkel und Formen können verzerrt sein.",
        "Winkeltreu: lokale Winkel stimmen. Flächengrössen können stark verzerrt sein. Beides lässt sich nicht weltweit gleichzeitig exakt erhalten."
      ],
      "example": "Auf einer winkeltreuen Mercatorkarte wirkt Grönland riesig. Aus seiner gezeichneten Fläche darfst du nicht direkt die tatsächliche Fläche ableiten.",
      "source": "Dossier S. 3; Lernziel Fachbegriffe",
      "questions": [
        {
          "type": "choice",
          "prompt": "Du willst Länderflächen vergleichen. Welche Eigenschaft ist entscheidend?",
          "options": [
            "Winkeltreue",
            "Flächentreue",
            "Möglichst viele Ortsnamen"
          ],
          "correct": 1,
          "solution": "Für Flächenvergleiche müssen die Flächenverhältnisse stimmen.",
          "hint": "Welche Grösse soll unverzerrt sein?",
          "id": "m02q1"
        },
        {
          "type": "choice",
          "prompt": "Was bleibt bei einer winkeltreuen Projektion erhalten?",
          "options": [
            "Alle Entfernungen",
            "Alle Flächen",
            "Lokale Winkel"
          ],
          "correct": 2,
          "solution": "Winkeltreue erhält lokale Winkel, aber nicht überall Flächen oder Strecken.",
          "hint": "Der Name verrät es.",
          "id": "m02q2"
        },
        {
          "type": "choice",
          "prompt": "Warum entsprechen Karten der Realität nie vollständig?",
          "options": [
            "Kugeloberfläche, Verkleinerung und Auswahl erfordern Vereinfachungen und Verzerrungen",
            "Weil alle Karten falsch gezeichnet sind",
            "Nur weil die Erde sich dreht"
          ],
          "correct": 0,
          "solution": "Verebnung verzerrt; Verkleinerung erfordert Generalisierung.",
          "hint": "Denk an eine Orangenschale, die du flach ausbreitest.",
          "id": "m02q3"
        }
      ]
    },
    {
      "id": "m03",
      "title": "1 : 25 000 verstehen",
      "region": 0,
      "goal": "Ich unterscheide Massstab und Massstabszahl.",
      "learn": [
        "1 : n bedeutet: 1 Längeneinheit auf der Karte entspricht n gleichen Einheiten in der Natur.",
        "Der Massstab M ist das Verhältnis K / N = 1 / n. Die Massstabszahl n ist N / K.",
        "Vor dem Rechnen Kartenstrecke K und Naturstrecke N in dieselbe Einheit umwandeln."
      ],
      "example": "1 : 25 000 → 1 cm auf der Karte = 25 000 cm in der Natur = 250 m.",
      "source": "Dossier S. 4–5",
      "questions": [
        {
          "type": "number",
          "prompt": "Wie vielen Metern entspricht 1 cm bei 1 : 25 000?",
          "answer": 250,
          "unit": "m",
          "solution": "25 000 cm ÷ 100 = 250 m.",
          "hint": "1 m = 100 cm.",
          "tolerance": 0.001,
          "id": "m03q1"
        },
        {
          "type": "choice",
          "prompt": "Was ist bei 1 : 50 000 die Massstabszahl?",
          "options": [
            "1 / 50 000",
            "50 000",
            "50"
          ],
          "correct": 1,
          "solution": "Der Nenner n = 50 000 ist die Massstabszahl. Das Verhältnis 1 / 50 000 ist der Massstab.",
          "hint": "Unterscheide Bruch und Nenner.",
          "id": "m03q2"
        },
        {
          "type": "choice",
          "prompt": "Welche Gleichung stimmt?",
          "options": [
            "n = K / N",
            "M = N / K",
            "M = K / N"
          ],
          "correct": 2,
          "solution": "M = K / N. Alle Strecken müssen dieselbe Einheit haben.",
          "hint": "Die Karte ist kleiner als die Natur: Das Verhältnis ist kleiner als 1.",
          "id": "m03q3"
        }
      ]
    },
    {
      "id": "m04",
      "title": "Gross oder klein?",
      "region": 0,
      "goal": "Ich vergleiche Kartenmassstäbe sicher.",
      "learn": [
        "Ein grosser Massstab hat eine kleine Massstabszahl: 1 : 25 000 ist grösser als 1 : 100 000.",
        "Grosser Massstab: gleiches Gebiet grösser dargestellt, mehr Details.",
        "Kleiner Massstab: auf gleicher Blattgrösse mehr Gebiet, weniger Details."
      ],
      "example": "Für einen Wanderweg ist 1 : 25 000 geeignet. Für eine Landesübersicht wählst du einen kleineren Massstab.",
      "source": "Dossier S. 5",
      "questions": [
        {
          "type": "choice",
          "prompt": "Welcher Massstab ist am grössten?",
          "options": [
            "1 : 100 000",
            "1 : 25 000",
            "1 : 50 000"
          ],
          "correct": 1,
          "solution": "1 / 25 000 ist der grösste dieser Brüche.",
          "hint": "Kleinerer Nenner → grösserer Bruch.",
          "id": "m04q1"
        },
        {
          "type": "choice",
          "prompt": "Auf zwei gleich grossen Blättern: Welche Karte zeigt mehr Gebiet?",
          "options": [
            "1 : 25 000",
            "Beide gleich viel",
            "1 : 100 000"
          ],
          "correct": 2,
          "solution": "Bei kleinerem Massstab passt mehr Natur auf das Blatt.",
          "hint": "1 cm steht hier für mehr Naturstrecke.",
          "id": "m04q2"
        },
        {
          "type": "number",
          "prompt": "1 km ist auf einer Karte 1 : 25 000 wie viele cm lang?",
          "answer": 4,
          "unit": "cm",
          "solution": "1 km = 100 000 cm. 100 000 ÷ 25 000 = 4 cm.",
          "hint": "Naturstrecke durch Massstabszahl teilen.",
          "tolerance": 0.001,
          "id": "m04q3"
        }
      ]
    },
    {
      "id": "m05",
      "title": "Von der Karte in die Natur",
      "region": 1,
      "goal": "Ich berechne Naturstrecken.",
      "learn": [
        "Gesucht ist N: Naturstrecke = Kartenstrecke × Massstabszahl.",
        "Erst in derselben Einheit rechnen, dann das Ergebnis sinnvoll umwandeln.",
        "Schnellanker: 1 cm entspricht bei 1 : 25 000 → 250 m; bei 1 : 50 000 → 500 m; bei 1 : 100 000 → 1 km."
      ],
      "example": "3,2 cm bei 1 : 50 000 → 3,2 × 500 m = 1 600 m = 1,6 km.",
      "source": "Dossier S. 4–6",
      "questions": [
        {
          "type": "number",
          "prompt": "5,5 cm bei 1 : 200 000: Wie weit ist es in der Natur?",
          "answer": 11,
          "unit": "km",
          "solution": "1 cm = 2 km. 5,5 × 2 = 11 km.",
          "hint": "Nutze den 1-cm-Anker.",
          "tolerance": 0.001,
          "id": "m05q1"
        },
        {
          "type": "number",
          "prompt": "6,25 cm bei 1 : 50 000: Naturstrecke?",
          "answer": 3.125,
          "unit": "km",
          "solution": "6,25 × 500 m = 3 125 m = 3,125 km.",
          "hint": "Bei 1 : 50 000 steht 1 cm für 0,5 km.",
          "tolerance": 0.001,
          "id": "m05q2"
        },
        {
          "type": "number",
          "prompt": "45 mm bei 1 : 16 666,666…: Naturstrecke?",
          "answer": 750,
          "unit": "m",
          "solution": "45 mm × 16 666,666… = 750 000 mm = 750 m.",
          "hint": "1 000 mm = 1 m.",
          "tolerance": 0.001,
          "id": "m05q3"
        }
      ]
    },
    {
      "id": "m06",
      "title": "Von der Natur aufs Papier",
      "region": 1,
      "goal": "Ich berechne Kartenstrecken.",
      "learn": [
        "Gesucht ist K: Kartenstrecke = Naturstrecke ÷ Massstabszahl.",
        "Für ein Ergebnis in cm die Naturstrecke zuerst in cm umwandeln.",
        "Kontrolle: Ist die Strecke bei kleinerem Massstab auf dem Papier kürzer?"
      ],
      "example": "2,65 km bei 1 : 25 000 → 265 000 cm ÷ 25 000 = 10,6 cm.",
      "source": "Dossier S. 5–6",
      "questions": [
        {
          "type": "number",
          "prompt": "1 km bei 1 : 50 000: Kartenstrecke?",
          "answer": 2,
          "unit": "cm",
          "solution": "100 000 cm ÷ 50 000 = 2 cm.",
          "hint": "1 km = 100 000 cm.",
          "tolerance": 0.001,
          "id": "m06q1"
        },
        {
          "type": "number",
          "prompt": "1 km bei 1 : 100 000: Kartenstrecke?",
          "answer": 1,
          "unit": "cm",
          "solution": "100 000 cm ÷ 100 000 = 1 cm.",
          "hint": "Naturstrecke durch n teilen.",
          "tolerance": 0.001,
          "id": "m06q2"
        },
        {
          "type": "number",
          "prompt": "2,65 km bei 1 : 25 000: Kartenstrecke?",
          "answer": 10.6,
          "unit": "cm",
          "solution": "265 000 cm ÷ 25 000 = 10,6 cm.",
          "hint": "2,65 km = 265 000 cm.",
          "tolerance": 0.001,
          "id": "m06q3"
        }
      ]
    },
    {
      "id": "m07",
      "title": "Den Massstab finden",
      "region": 1,
      "goal": "Ich bestimme die Massstabszahl aus zwei Strecken.",
      "learn": [
        "Gesucht ist n: Massstabszahl = Naturstrecke ÷ Kartenstrecke.",
        "Beide Strecken müssen in derselben Einheit stehen.",
        "Schreibe am Schluss den Massstab als 1 : n. Bei der Eingabe unten genügt n."
      ],
      "example": "4 mm entsprechen 200 m → 200 000 mm ÷ 4 mm = 50 000 → Massstab 1 : 50 000.",
      "source": "Dossier S. 5–6",
      "questions": [
        {
          "type": "number",
          "prompt": "10 mm entsprechen 250 m. Wie gross ist n?",
          "answer": 25000,
          "unit": "",
          "solution": "250 000 mm ÷ 10 mm = 25 000 → 1 : 25 000.",
          "hint": "250 m zuerst in mm umrechnen.",
          "tolerance": 0.001,
          "id": "m07q1"
        },
        {
          "type": "number",
          "prompt": "1,5 cm entsprechen 4,5 km. Wie gross ist n?",
          "answer": 300000,
          "unit": "",
          "solution": "450 000 cm ÷ 1,5 cm = 300 000 → 1 : 300 000.",
          "hint": "4,5 km = 450 000 cm.",
          "tolerance": 0.001,
          "id": "m07q2"
        },
        {
          "type": "number",
          "prompt": "3 cm entsprechen 225 m. Wie gross ist n?",
          "answer": 7500,
          "unit": "",
          "solution": "22 500 cm ÷ 3 cm = 7 500 → 1 : 7 500.",
          "hint": "Bei einem Foto nicht am Bildschirm nachmessen: Die vorgegebene Strecke ist 3 cm.",
          "tolerance": 0.001,
          "id": "m07q3"
        }
      ]
    },
    {
      "id": "m08",
      "title": "Massstabsleiste & Messfallen",
      "region": 1,
      "goal": "Ich lese Längenmassstäbe und messe sinnvoll.",
      "learn": [
        "Eine Massstabsleiste zeigt eine Naturstrecke als gezeichneten Balken. Beim proportionalen Vergrössern bleibt ihr Verhältnis zur Karte erhalten.",
        "Ein aufgedruckter Zahlenmassstab stimmt nach einer Grössenänderung des Bilds nicht mehr.",
        "Miss gekrümmte Wege in Teilstrecken. Die direkte Luftlinie ist gewöhnlich kürzer als der Weg."
      ],
      "example": "Eine 1-km-Leiste ist im Bild 40 Einheiten lang, die Strecke 100 Einheiten: 100 ÷ 40 × 1 km = 2,5 km.",
      "source": "Dossier S. 5–7; Lernziel Längenmassstab",
      "questions": [
        {
          "type": "number",
          "prompt": "Eine Leiste für 1 km misst 4 cm. Eine Strecke misst 10 cm. Naturstrecke?",
          "answer": 2.5,
          "unit": "km",
          "solution": "10 / 4 × 1 km = 2,5 km.",
          "hint": "Vergleiche die Strecke mit der Leiste.",
          "tolerance": 0.001,
          "id": "m08q1"
        },
        {
          "type": "choice",
          "prompt": "Du vergrösserst einen Kartenausschnitt auf 150 %. Was bleibt direkt verwendbar?",
          "options": [
            "Der gedruckte Zahlenmassstab",
            "Die mitvergrösserte Massstabsleiste",
            "Die alte Zentimeterangabe"
          ],
          "correct": 1,
          "solution": "Die Leiste wird genauso vergrössert wie die Karte.",
          "hint": "Beide wachsen im selben Verhältnis.",
          "id": "m08q2"
        },
        {
          "type": "choice",
          "prompt": "Ein gewundener Weg verbindet A und B. Was gilt in der Regel?",
          "options": [
            "Weglänge = Luftlinie",
            "Weglänge < Luftlinie",
            "Weglänge > Luftlinie"
          ],
          "correct": 2,
          "solution": "Die direkte Verbindung ist am kürzesten.",
          "hint": "Eine Kurve ist ein Umweg gegenüber der direkten Verbindung.",
          "id": "m08q3"
        }
      ]
    },
    {
      "id": "m09",
      "title": "Die Seilbahn-Challenge",
      "region": 1,
      "goal": "Ich unterscheide horizontale Distanz und schräge Länge.",
      "learn": [
        "Die topografische Distanz im Dossier ist die horizontale Grundlinie ohne Berücksichtigung der Höhen.",
        "Höhendifferenz Δh = obere Höhe − untere Höhe.",
        "Für eine gerade schräge Verbindung gilt Pythagoras: Länge = √(Grundlinie² + Δh²). Das ist ein Modell ohne Seildurchhang."
      ],
      "example": "600 m horizontal und 800 m Höhenunterschied → √(600² + 800²) = 1 000 m.",
      "source": "Dossier S. 6–7 (Moutier)",
      "questions": [
        {
          "type": "number",
          "prompt": "Talpunkt 667 m, Bergpunkt 1 093 m: Höhendifferenz?",
          "answer": 426,
          "unit": "m",
          "solution": "1 093 − 667 = 426 m.",
          "hint": "Obere Höhe minus untere Höhe.",
          "tolerance": 0.001,
          "id": "m09q1"
        },
        {
          "type": "number",
          "prompt": "Grundlinie 600 m, Höhendifferenz 800 m: gerade Verbindung?",
          "answer": 1000,
          "unit": "m",
          "solution": "√(600² + 800²) = √1 000 000 = 1 000 m.",
          "hint": "Die schräge Länge ist die Hypotenuse.",
          "tolerance": 0.001,
          "id": "m09q2"
        },
        {
          "type": "number",
          "prompt": "Übungsmodell: Grundlinie 1 000 m, Höhendifferenz 426 m. Runde die schräge Länge auf ganze Meter.",
          "answer": 1087,
          "unit": "m",
          "solution": "√(1 000² + 426²) ≈ 1 087 m. Die 1 000 m sind hier vorgegeben, nicht aus dem Foto abgemessen.",
          "hint": "Quadriere beide Werte, addiere, ziehe die Wurzel.",
          "tolerance": 0.5,
          "id": "m09q3"
        }
      ]
    },
    {
      "id": "m10",
      "title": "Höhenlinien lesen",
      "region": 2,
      "goal": "Ich erkläre Isohypse, Äquidistanz und Kote.",
      "learn": [
        "Eine Isohypse (Höhenlinie) verbindet Punkte gleicher Höhe über Meer.",
        "Die Äquidistanz ist die senkrechte Höhendifferenz zwischen benachbarten regulären Höhenlinien. Sie ist keine Entfernung auf dem Papier.",
        "Eine Kote ist ein punktuell angegebener Höhenwert. Dicht benachbarte Höhenlinien zeigen einen steilen Hang."
      ],
      "example": "Zwischen 500 m und 600 m liegen fünf Höhenintervalle: Äquidistanz = 100 m ÷ 5 = 20 m.",
      "source": "Dossier S. 9; Lernziel Höhen lesen",
      "questions": [
        {
          "type": "choice",
          "prompt": "Was verbindet eine Isohypse?",
          "options": [
            "Orte gleicher Temperatur",
            "Punkte gleicher Höhe",
            "Punkte gleicher Entfernung"
          ],
          "correct": 1,
          "solution": "Isohypsen sind Höhenlinien.",
          "hint": "Hypsos bedeutet Höhe.",
          "id": "m10q1"
        },
        {
          "type": "number",
          "prompt": "Zwischen der 500-m- und der 600-m-Linie liegen fünf Intervalle. Äquidistanz?",
          "answer": 20,
          "unit": "m",
          "solution": "(600 − 500) ÷ 5 = 20 m. Zähle die Abstände, nicht die Linien.",
          "hint": "Höhendifferenz durch Anzahl Intervalle.",
          "tolerance": 0.001,
          "id": "m10q2"
        },
        {
          "type": "choice",
          "prompt": "Viele Höhenlinien liegen eng beieinander. Das Gelände ist …",
          "options": [
            "steil",
            "flach",
            "zwingend ein Gipfel"
          ],
          "correct": 0,
          "solution": "Viel Höhenänderung auf kurzer horizontaler Strecke bedeutet steil.",
          "hint": "Gleicher Höhenunterschied auf wenig Strecke.",
          "id": "m10q3"
        }
      ]
    },
    {
      "id": "m11",
      "title": "Hügel oder Senke?",
      "region": 2,
      "goal": "Ich erkenne geschlossene Geländeformen.",
      "learn": [
        "Geschlossene Linien allein entscheiden nicht: Lies die Höhenwerte.",
        "Nach innen höhere Werte → Hügel / Kuppe. Nach innen tiefere Werte → Senke.",
        "Eine Kote im Inneren hilft: 317 m innerhalb einer 300-m-Linie spricht für eine Kuppe."
      ],
      "example": "Aussen 750 m, innen 700 m und im Zentrum 683 m: Du gehst nach innen bergab → Senke.",
      "source": "Dossier S. 9",
      "questions": [
        {
          "type": "choice",
          "prompt": "Was zeigt die Skizze?",
          "options": [
            "Senke",
            "Kuppe",
            "Tal mit Fluss"
          ],
          "correct": 1,
          "solution": "Die Höhen steigen von aussen 250 m über 300 m nach innen bis zur Kote 317 m.",
          "hint": "Lies von aussen nach innen.",
          "diagram": "hill",
          "id": "m11q1"
        },
        {
          "type": "choice",
          "prompt": "Aussen 750 m, innen 700 m, Zentrum 683 m: Welche Form?",
          "options": [
            "Kuppe",
            "Grat",
            "Senke"
          ],
          "correct": 2,
          "solution": "Die Werte sinken nach innen. Das Zentrum liegt tiefer.",
          "hint": "Vergleiche die Zahlen.",
          "id": "m11q2"
        },
        {
          "type": "choice",
          "prompt": "Wie fliesst Wasser an einer einfachen Kuppe?",
          "options": [
            "Vom Zentrum nach aussen hangabwärts",
            "Zum Gipfel",
            "Immer nach Norden"
          ],
          "correct": 0,
          "solution": "Wasser folgt dem Gefälle, nicht pauschal der Himmelsrichtung.",
          "hint": "Wasser fliesst zu tieferen Höhen.",
          "id": "m11q3"
        }
      ]
    },
    {
      "id": "m12",
      "title": "Tal, Grat und Sattel",
      "region": 2,
      "goal": "Ich unterscheide wichtige Geländeformen.",
      "learn": [
        "Im Tal zeigen die V-förmigen Einbuchtungen der Höhenlinien bergauf, also zur Quelle. Ein Bach fliesst in Gegenrichtung.",
        "Ein Grat ist ein lang gezogener hoher Rücken; zu beiden Seiten geht es hinunter. Bei einem Sporn zeigen die Ausbuchtungen bergab.",
        "Ein Sattel ist eine Einsenkung zwischen zwei Erhebungen. In Längsrichtung geht es zu beiden Gipfeln hinauf, quer dazu hinunter."
      ],
      "example": "Die Höhenlinien im Tal zeigen mit ihrem V nach Norden zu höheren Werten. Der Bach fliesst nach Süden.",
      "source": "Dossier S. 10–11",
      "questions": [
        {
          "type": "choice",
          "prompt": "Im Tal zeigen die V-Spitzen der Höhenlinien …",
          "options": [
            "zur tieferen Talmündung",
            "immer nach Süden",
            "bergauf zur Quelle"
          ],
          "correct": 2,
          "solution": "Das Tal-V zeigt stromaufwärts. Der Bach fliesst entgegengesetzt.",
          "hint": "V-Spitze zur Quelle.",
          "id": "m12q1",
          "diagram": "valley"
        },
        {
          "type": "choice",
          "prompt": "Eine tiefe Stelle zwischen zwei benachbarten Gipfeln heisst …",
          "options": [
            "Sattel",
            "Kote",
            "Äquidistanz"
          ],
          "correct": 0,
          "solution": "Ein Pass nutzt oft einen solchen Sattel.",
          "hint": "Du gehst von Gipfel zu Gipfel durch diese Stelle.",
          "id": "m12q2"
        },
        {
          "type": "choice",
          "prompt": "An einem Grat fällt das Gelände …",
          "options": [
            "nur auf einer Seite",
            "zu beiden Seiten ab",
            "nirgends ab"
          ],
          "correct": 1,
          "solution": "Ein Grat bildet einen schmalen hohen Rücken.",
          "hint": "Stell dir die Firstlinie eines Dachs vor.",
          "id": "m12q3"
        }
      ]
    },
    {
      "id": "m13",
      "title": "Höhen schätzen & Gefälle",
      "region": 2,
      "goal": "Ich lese Höhen ab und erkenne die steilste Richtung.",
      "learn": [
        "Zwischen zwei Höhenlinien lässt sich die Höhe ungefähr schätzen. Zwischen 520 und 540 m liegt ein mittiger Punkt ungefähr bei 530 m.",
        "Ohne zusätzliche Messung ist das keine exakte Kote. Auch die Gipfelhöhe ist aus der innersten Linie allein nicht exakt bekannt.",
        "Die Richtung des stärksten Gefälles verläuft örtlich senkrecht zu den Höhenlinien, von hoch nach tief."
      ],
      "example": "Innerste reguläre Gipfellinie 640 m, Äquidistanz 20 m, keine weitere Linie und keine Kote: Bei vollständig dargestelltem Gelände liegt der Gipfel über 640 und unter 660 m.",
      "source": "Dossier S. 9–12",
      "questions": [
        {
          "type": "number",
          "prompt": "P liegt ungefähr mittig zwischen 520 m und 540 m. Schätzhöhe?",
          "answer": 530,
          "unit": "m",
          "solution": "Etwa 530 m. Das ist eine Interpolation.",
          "hint": "Nimm den Mittelwert.",
          "tolerance": 0.001,
          "id": "m13q1"
        },
        {
          "type": "choice",
          "prompt": "Welche Richtung hat das stärkste Gefälle?",
          "options": [
            "Parallel zu den Höhenlinien",
            "Senkrecht zu den Höhenlinien, abwärts",
            "Immer nach Osten"
          ],
          "correct": 1,
          "solution": "Senkrecht zu den Linien fällt die Höhe auf kürzester Strecke.",
          "hint": "Die Linien selbst verlaufen auf gleicher Höhe.",
          "id": "m13q2"
        },
        {
          "type": "choice",
          "prompt": "Ein Punkt liegt auf der beschrifteten 600-m-Höhenlinie. Seine Höhe?",
          "options": [
            "600 m",
            "Zwischen 600 und 620 m",
            "Ohne Kote unmöglich"
          ],
          "correct": 0,
          "solution": "Auf der Höhenlinie ist die Höhe festgelegt.",
          "hint": "Jeder Punkt dieser Linie hat dieselbe Höhe.",
          "id": "m13q3"
        }
      ]
    },
    {
      "id": "m14",
      "title": "Ein Profil entsteht",
      "region": 2,
      "goal": "Ich konstruiere ein Geländeprofil.",
      "learn": [
        "Ein Geländeprofil ist die Seitenansicht eines Schnitts durch das Gelände.",
        "Markiere entlang A–B alle Schnittpunkte mit Höhenlinien. Übertrage ihre horizontalen Abstände auf die Profilachse.",
        "Trage zu jedem Schnittpunkt die passende Höhe ein und verbinde die Punkte zu einer plausiblen Kurve. Eine Überhöhung verstärkt die Höhen gegenüber den Längen."
      ],
      "example": "A–B schneidet nacheinander 500, 520, 540, 520, 500 m: Das Profil steigt zu einer Kuppe und fällt wieder ab.",
      "source": "Dossier S. 10, 13, 18",
      "questions": [
        {
          "type": "choice",
          "prompt": "Welches Profil passt zu 500 → 520 → 540 → 520 → 500 m?",
          "options": [
            "Ein durchgehender Anstieg",
            "Eine Kuppe",
            "Eine Senke"
          ],
          "correct": 1,
          "solution": "Die Höhe steigt zuerst und fällt danach.",
          "hint": "Die Mitte liegt am höchsten.",
          "diagram": "profile",
          "id": "m14q1"
        },
        {
          "type": "choice",
          "prompt": "Was bedeutet 3,5-fache Überhöhung?",
          "options": [
            "Alle Höhenwerte werden um 3,5 m erhöht",
            "Die Strecke ist 3,5 km lang",
            "Höhenunterschiede sind gegenüber horizontalen Strecken 3,5-mal stärker dargestellt"
          ],
          "correct": 2,
          "solution": "Die Höhenskala ist im Verhältnis zur Längenskala vergrössert. Die realen Höhen ändern sich nicht.",
          "hint": "Es geht um das Verhältnis der beiden Massstäbe.",
          "id": "m14q2"
        },
        {
          "type": "self",
          "prompt": "Zeichne auf Papier ein Profil: Abstände ab A = 0, 1, 2, 3, 4 cm; Höhen = 500, 520, 540, 520, 500 m.",
          "solution": "Zeichne fünf Punkte mit gleichmässigen horizontalen Abständen. Das Profil hat in der Mitte bei 540 m eine Kuppe. Verbinde die Punkte sinnvoll.",
          "criteria": [
            "Abstände 0–4 cm korrekt übertragen",
            "Höhenachse beschriftet und alle fünf Höhen richtig",
            "Kuppe bei 2 cm / 540 m"
          ],
          "hint": "Erst selbst versuchen. Dann mit den drei Kriterien vergleichen.",
          "id": "m14q3"
        }
      ]
    },
    {
      "id": "m15",
      "title": "Höhenlinien selbst zeichnen",
      "region": 2,
      "goal": "Ich interpoliere zwischen Höhenpunkten.",
      "learn": [
        "Wähle eine passende Äquidistanz, zum Beispiel 10 m.",
        "Liegt ein 20-m-Wert zwischen den Koten 12 und 28 m, liegt er bei gleichmässiger Steigung in der Mitte der Verbindung.",
        "Verbinde gleich hohe Zwischenpunkte. Reguläre Höhenlinien verzweigen oder kreuzen sich nicht; sie schliessen sich oder laufen über den Kartenrand."
      ],
      "example": "Zwischen 10 und 40 m liegt die 20-m-Linie bei einem Drittel der Strecke ab dem tieferen Punkt.",
      "source": "Dossier S. 12",
      "questions": [
        {
          "type": "number",
          "prompt": "Koten 12 und 28 m liegen 4 cm auseinander. Wo liegt die 20-m-Linie ab der 12-m-Kote bei gleichmässiger Steigung?",
          "answer": 2,
          "unit": "cm",
          "solution": "20 − 12 = 8 m von insgesamt 16 m. 8 / 16 × 4 cm = 2 cm.",
          "hint": "20 liegt genau in der Mitte zwischen 12 und 28.",
          "tolerance": 0.001,
          "id": "m15q1"
        },
        {
          "type": "choice",
          "prompt": "Welche Aussage stimmt für die hier geübten regulären Höhenlinien?",
          "options": [
            "Sie kreuzen sich beliebig",
            "Sie verbinden Punkte gleicher Höhe und kreuzen sich nicht",
            "Sie enden an jeder Kote"
          ],
          "correct": 1,
          "solution": "Eine Position kann nicht gleichzeitig zwei verschiedene Geländehöhen haben.",
          "hint": "Jede Linie steht für eine feste Höhe.",
          "id": "m15q2"
        },
        {
          "type": "self",
          "prompt": "Setze vier Koten auf ein Blatt: links unten 10, rechts unten 30, links oben 30, rechts oben 50 m. Zeichne die 20-, 30- und 40-m-Linie für ein gleichmässig nach rechts oben ansteigendes Gelände.",
          "solution": "Die 20-m-Linie verbindet die Mittelpunkte der linken und unteren Kante. Die 30-m-Linie verbindet links oben mit rechts unten. Die 40-m-Linie verbindet die Mittelpunkte der oberen und rechten Kante.",
          "criteria": [
            "20-m-Linie an den beiden unteren / linken Mittelpunkten",
            "30-m-Linie von links oben nach rechts unten",
            "40-m-Linie an den oberen / rechten Mittelpunkten; keine Kreuzung"
          ],
          "hint": "Erst selbst versuchen. Dann mit den drei Kriterien vergleichen.",
          "id": "m15q3"
        }
      ]
    },
    {
      "id": "m16",
      "title": "Die Schweiz als Raster",
      "region": 3,
      "goal": "Ich kenne Ostwert und Nordwert.",
      "learn": [
        "Schweizer Landeskoordinaten beschreiben Positionen in Metern. Der Ostwert E wächst nach Osten, der Nordwert N nach Norden.",
        "Schreibe zuerst E, dann N: zuerst nach rechts, dann nach oben.",
        "Im Bezugssystem LV95 hat die alte Sternwarte Bern die Referenzwerte E = 2 600 000 m und N = 1 200 000 m."
      ],
      "example": "E = 2 678 800 / N = 1 253 100 bezeichnet einen Punkt. Die beiden Werte sind Längenangaben, keine Winkelgrade.",
      "source": "Dossier S. 14–17; swisstopo LV95",
      "questions": [
        {
          "type": "choice",
          "prompt": "Welche Reihenfolge verwendest du?",
          "options": [
            "Nordwert, Ostwert",
            "Ostwert, Nordwert",
            "Höhe, Ostwert"
          ],
          "correct": 1,
          "solution": "E vor N: zuerst nach rechts, dann nach oben.",
          "hint": "Erst Osten, dann Norden.",
          "id": "m16q1"
        },
        {
          "type": "number",
          "prompt": "Welchen Ostwert hat die alte Sternwarte Bern in LV95?",
          "answer": 2600000,
          "unit": "m",
          "solution": "E = 2 600 000 m. N = 1 200 000 m.",
          "hint": "Der Ostwert beginnt mit 2.",
          "tolerance": 0.001,
          "id": "m16q2"
        },
        {
          "type": "choice",
          "prompt": "Du gehst 500 m nach Norden. Was ändert sich?",
          "options": [
            "E steigt um 500",
            "N sinkt um 500",
            "N steigt um 500"
          ],
          "correct": 2,
          "solution": "Nach Norden wächst N. E bleibt bei einer Bewegung entlang der Nordrichtung gleich.",
          "hint": "Nordwert für Nordbewegung.",
          "id": "m16q3"
        }
      ]
    },
    {
      "id": "m17",
      "title": "LV03 und LV95 sortieren",
      "region": 3,
      "goal": "Ich unterscheide alte und neue Landeskoordinaten.",
      "learn": [
        "Alte LV03-Koordinaten sind typischerweise sechsstellig: Bern 600 000 / 200 000. LV95-Koordinaten sind siebenstellig: 2 600 000 / 1 200 000.",
        "Für schulische Leseübungen kennst du den Versatz: E + 2 000 000 und N + 1 000 000.",
        "Für exakte Umrechnungen genügt dieser Versatz nicht überall: LV95 korrigiert auch lokale Verzerrungen. Nutze dafür die offizielle Transformation."
      ],
      "example": "Schulische Näherung: LV03 713 500 / 186 750 → LV95 ungefähr 2 713 500 / 1 186 750.",
      "source": "Dossier S. 14–15; swisstopo LV95",
      "questions": [
        {
          "type": "choice",
          "prompt": "Welche Werte gehören zu LV95?",
          "options": [
            "600 000 / 200 000",
            "47° N / 8° E",
            "2 600 000 / 1 200 000"
          ],
          "correct": 2,
          "solution": "LV95 ist siebenstellig und wird mit E und N bezeichnet.",
          "hint": "Ostwert 2…, Nordwert 1…",
          "id": "m17q1"
        },
        {
          "type": "number",
          "prompt": "LV03-Ostwert 713 500: Näherungswert in LV95?",
          "answer": 2713500,
          "unit": "m",
          "solution": "713 500 + 2 000 000 = 2 713 500 m.",
          "hint": "Schulische Näherung: zwei Millionen addieren.",
          "tolerance": 0.001,
          "id": "m17q2"
        },
        {
          "type": "choice",
          "prompt": "Reicht das Voranstellen der Ziffern für eine zentimetergenaue Umrechnung?",
          "options": [
            "Ja, immer",
            "Nein; für genaue Werte braucht es eine Transformation",
            "Nur wenn es regnet"
          ],
          "correct": 1,
          "solution": "Die Neuvermessung korrigierte auch Verzerrungen. Der Ziffernversatz ist nur eine schulische Näherung.",
          "hint": "Erinnere dich an die Unterschiede von bis zu wenigen Metern.",
          "id": "m17q3"
        }
      ]
    },
    {
      "id": "m18",
      "title": "Koordinaten ablesen",
      "region": 3,
      "goal": "Ich messe einen Punkt im Kilometerquadrat ein.",
      "learn": [
        "Suche die Gitterlinie unmittelbar westlich des Punkts und lies ihren Ostwert. Miss den Abstand von dort nach rechts.",
        "Suche die Gitterlinie unmittelbar südlich des Punkts und lies ihren Nordwert. Miss den Abstand nach oben.",
        "Ein Kilometerquadrat ist 1 000 m breit und hoch. Bei 1 : 25 000 entsprechen 4 cm genau 1 km."
      ],
      "example": "Westliche Linie E 2 713 000, südliche N 1 186 000. Punkt 500 m rechts und 750 m oben → 2 713 500 / 1 186 750.",
      "source": "Dossier S. 15–16",
      "questions": [
        {
          "type": "number",
          "prompt": "Lies den Ostwert von Punkt P aus der Skizze.",
          "answer": 2713500,
          "unit": "m",
          "solution": "Westlinie 2 713 000 + 500 m = 2 713 500 m.",
          "hint": "P liegt auf halber Breite.",
          "tolerance": 0.001,
          "diagram": "grid",
          "id": "m18q1"
        },
        {
          "type": "number",
          "prompt": "Lies den Nordwert von Punkt P aus derselben Skizze.",
          "answer": 1186750,
          "unit": "m",
          "solution": "Südlinie 1 186 000 + 750 m = 1 186 750 m.",
          "hint": "P liegt drei Viertel des Quadrats über dem unteren Rand.",
          "tolerance": 0.001,
          "diagram": "grid",
          "id": "m18q2"
        },
        {
          "type": "number",
          "prompt": "Bei 1 : 25 000 liegt ein Punkt 1,2 cm rechts der westlichen Gitterlinie. Zusatz zum Ostwert?",
          "answer": 300,
          "unit": "m",
          "solution": "1,2 cm × 250 m/cm = 300 m.",
          "hint": "1 cm entspricht 250 m.",
          "tolerance": 0.001,
          "id": "m18q3"
        }
      ]
    },
    {
      "id": "m19",
      "title": "Den Punkt wiederfinden",
      "region": 3,
      "goal": "Ich lokalisiere Landeskoordinaten auf einer Karte.",
      "learn": [
        "Zerlege die Koordinaten in volle Kilometer und Restmeter.",
        "2 713 250 / 1 186 500 liegt 250 m östlich von E 2 713 000 und 500 m nördlich von N 1 186 000.",
        "In der interaktiven Skizze kannst du den Punkt anklicken oder die Rasterposition per Auswahl setzen."
      ],
      "example": "250 m nach rechts = ein Viertel eines Kilometerquadrats. 500 m nach oben = die Hälfte.",
      "source": "Dossier S. 16, 18",
      "questions": [
        {
          "type": "locate",
          "prompt": "Setze den Punkt E = 2 713 250 / N = 1 186 500 ins Kilometerquadrat.",
          "x": 250,
          "y": 500,
          "solution": "Vom linken Rand 250 m nach rechts und vom unteren Rand 500 m nach oben: ein Viertel der Breite und die Hälfte der Höhe.",
          "hint": "Erst rechts, dann oben.",
          "id": "m19q1"
        },
        {
          "type": "number",
          "prompt": "Wie viele Meter rechts von E = 2 713 000 liegt E = 2 713 800?",
          "answer": 800,
          "unit": "m",
          "solution": "2 713 800 − 2 713 000 = 800 m.",
          "hint": "Ziehe die westliche Gitterlinie ab.",
          "tolerance": 0.001,
          "id": "m19q2"
        },
        {
          "type": "choice",
          "prompt": "P liegt nordwestlich von Q. Verglichen mit Q hat P …",
          "options": [
            "grösseres E und kleineres N",
            "kleineres E und grösseres N",
            "kleineres E und kleineres N"
          ],
          "correct": 1,
          "solution": "Westlich = kleineres E; nördlich = grösseres N.",
          "hint": "Jede Richtung einzeln prüfen.",
          "id": "m19q3"
        }
      ]
    },
    {
      "id": "m20",
      "title": "Das Netz um die Erde",
      "region": 4,
      "goal": "Ich erkläre geografische Breite und Länge.",
      "learn": [
        "Breite misst den Winkelabstand zum Äquator: 0° bis 90° N oder S. Breitenkreise verlaufen parallel zum Äquator.",
        "Länge misst den Winkelabstand zum Nullmeridian durch Greenwich: 0° bis 180° E oder W. Meridiane verbinden Nord- und Südpol.",
        "Geografische Koordinaten sind Winkelangaben. Übliche Reihenfolge: Breite, Länge. Bei Schweizer Landeskoordinaten gilt dagegen E, N."
      ],
      "example": "47° N / 8° E liegt nördlich des Äquators und östlich von Greenwich.",
      "source": "Lernzielblatt: Globales Koordinatensystem; fachliche Ergänzung",
      "questions": [
        {
          "type": "choice",
          "prompt": "Von welcher Linie aus misst man die geografische Breite?",
          "options": [
            "Nullmeridian",
            "Äquator",
            "Polarkreis"
          ],
          "correct": 1,
          "solution": "Der Äquator hat Breite 0°.",
          "hint": "Breite: nördlich oder südlich wovon?",
          "id": "m20q1"
        },
        {
          "type": "choice",
          "prompt": "Was ist ein Meridian?",
          "options": [
            "Ein Breitenkreis",
            "Eine Höhenlinie",
            "Ein halber Längenkreis von Pol zu Pol"
          ],
          "correct": 2,
          "solution": "Alle Meridiane treffen sich an den Polen.",
          "hint": "Er verbindet die beiden Pole.",
          "id": "m20q2"
        },
        {
          "type": "choice",
          "prompt": "Was bedeutet 20° S / 30° W?",
          "options": [
            "Südlich des Äquators, westlich von Greenwich",
            "Nördlich des Äquators, östlich von Greenwich",
            "20 m südlich von Bern"
          ],
          "correct": 0,
          "solution": "S steht für Süd, W für West.",
          "hint": "Lies zuerst die Breite, dann die Länge.",
          "id": "m20q3"
        }
      ]
    },
    {
      "id": "m21",
      "title": "Äquator, Pole & besondere Kreise",
      "region": 4,
      "goal": "Ich ordne die wichtigsten Breitenkreise ein.",
      "learn": [
        "Äquator: 0°. Nordpol: 90° N. Südpol: 90° S. Der Äquator teilt die Erde in Nord- und Südhalbkugel.",
        "Wendekreise: ungefähr 23,4° N und S. Sie begrenzen das Gebiet, in dem die Sonne im Jahreslauf im Zenit stehen kann.",
        "Polarkreise: ungefähr 66,6° N und S. Jenseits davon gibt es mindestens einen Tag mit Polartag und einen mit Polarnacht im Jahr (idealisiert, ohne atmosphärische Effekte)."
      ],
      "example": "23,4° + 66,6° = 90°. Die besonderen Breiten hängen mit der Neigung der Erdachse zusammen.",
      "source": "Lernzielblatt: Fachbegriffe; fachliche Ergänzung",
      "questions": [
        {
          "type": "number",
          "prompt": "Welche geografische Breite hat der Äquator?",
          "answer": 0,
          "unit": "°",
          "solution": "Der Äquator ist der Ausgangskreis für die Breite: 0°.",
          "hint": "Er trennt Nord und Süd.",
          "tolerance": 0.001,
          "id": "m21q1"
        },
        {
          "type": "choice",
          "prompt": "Welche Angabe passt zu einem Wendekreis?",
          "options": [
            "Ungefähr 66,6° N",
            "Ungefähr 23,4° N",
            "90° N"
          ],
          "correct": 1,
          "solution": "Der nördliche Wendekreis liegt bei etwa 23,4° N.",
          "hint": "Polarkreise sind die weiter polwärts liegenden Kreise.",
          "id": "m21q2"
        },
        {
          "type": "choice",
          "prompt": "Welche Besonderheit gibt es jenseits der Polarkreise?",
          "options": [
            "Jeden Tag exakt zwölf Stunden Sonne",
            "Sonne steht täglich im Zenit",
            "Polartag und Polarnacht im Jahreslauf"
          ],
          "correct": 2,
          "solution": "Die geneigte Erdachse führt dort zu mindestens einem ganzen Tag ohne Sonnenuntergang bzw. ohne Sonnenaufgang.",
          "hint": "Denke an die Mitternachtssonne.",
          "id": "m21q3"
        }
      ]
    },
    {
      "id": "m22",
      "title": "Im Gradnetz navigieren",
      "region": 4,
      "goal": "Ich lese und lokalisiere geografische Koordinaten.",
      "learn": [
        "Lies zuerst die Breite am passenden Breitenkreis, dann die Länge am Meridian.",
        "Achte auf N/S und E/W: Richtung und Zahlenwert gehören zusammen.",
        "Bei negativ/positiv geschriebenen Dezimalgraden gilt üblicherweise: Nord und Ost positiv, Süd und West negativ."
      ],
      "example": "−20° / +30° bedeutet 20° S / 30° E. Im Atlas müssen Vorzeichen und Reihenfolge sorgfältig geprüft werden.",
      "source": "Lernzielblatt Globales Koordinatensystem; Dossier S. 17",
      "questions": [
        {
          "type": "choice",
          "prompt": "Wo liegt Punkt P in der schematischen Karte?",
          "options": [
            "20° N / 30° E",
            "30° N / 20° E",
            "20° S / 30° E"
          ],
          "correct": 0,
          "solution": "P liegt auf dem 20°-N-Breitenkreis und dem 30°-E-Meridian.",
          "hint": "Erst Breite, dann Länge.",
          "diagram": "worldgrid",
          "id": "m22q1"
        },
        {
          "type": "choice",
          "prompt": "Welche Koordinate kann als geografische Breite nicht stimmen?",
          "options": [
            "47° N",
            "95° N",
            "0°"
          ],
          "correct": 1,
          "solution": "Breiten reichen nur von 0° bis 90° N oder S.",
          "hint": "Am Pol endet die Breite bei 90°.",
          "id": "m22q2"
        },
        {
          "type": "choice",
          "prompt": "Welche Schreibweise entspricht −20° / +30° (Breite / Länge)?",
          "options": [
            "20° N / 30° W",
            "20° S / 30° W",
            "20° S / 30° E"
          ],
          "correct": 2,
          "solution": "Negative Breite = Süd; positive Länge = Ost.",
          "hint": "Prüfe die zwei Vorzeichen getrennt.",
          "id": "m22q3"
        }
      ]
    },
    {
      "id": "m23",
      "title": "Grad, Minuten, Sekunden",
      "region": 4,
      "goal": "Ich wandle Winkelangaben um.",
      "learn": [
        "1° = 60 Winkelminuten (′), 1′ = 60 Winkelsekunden (″). Das sind keine Zeitangaben.",
        "Dezimalgrad = Grad + Minuten / 60 + Sekunden / 3 600.",
        "Rückwärts: Nachkommastellen der Gradzahl × 60 → Minuten; Rest der Minuten × 60 → Sekunden."
      ],
      "example": "47° 30′ 00″ N = 47 + 30/60 = 47,5° N.",
      "source": "Dossier S. 17; Lernziel globale Koordinaten",
      "questions": [
        {
          "type": "number",
          "prompt": "47° 30′ N als Dezimalgrad?",
          "answer": 47.5,
          "unit": "° N",
          "solution": "47 + 30 / 60 = 47,5°.",
          "hint": "Eine halbe Stunde entspricht 30 Minuten; beim Winkel ist es analog.",
          "tolerance": 0.001,
          "id": "m23q1"
        },
        {
          "type": "number",
          "prompt": "Wie viele Winkelminuten sind 0,25°?",
          "answer": 15,
          "unit": "′",
          "solution": "0,25 × 60 = 15′.",
          "hint": "Ein Viertel von 60.",
          "tolerance": 0.001,
          "id": "m23q2"
        },
        {
          "type": "number",
          "prompt": "8° 32′ 08″ E als Dezimalgrad, auf vier Nachkommastellen gerundet?",
          "answer": 8.5356,
          "unit": "° E",
          "solution": "8 + 32/60 + 8/3600 = 8,535555… → 8,5356°.",
          "hint": "Sekunden durch 3 600 teilen.",
          "tolerance": 0.00005,
          "id": "m23q3"
        }
      ]
    },
    {
      "id": "m24",
      "title": "Mit dem Atlas arbeiten",
      "region": 4,
      "goal": "Ich finde einen Ort und seine Weltkoordinaten.",
      "learn": [
        "Suche den Ort im Atlasregister und öffne die angegebene Karte bzw. das Suchfeld.",
        "Lies Breite und Länge an den Kartenrändern. Unterteile den Abstand zwischen den Gradlinien passend.",
        "Nenne die Koordinate mit Himmelsrichtungen und einer zur Karte passenden Genauigkeit. Ein Atlas liefert keine metergenaue GPS-Position."
      ],
      "example": "Beispiel Zürich: ungefähr 47,4° N / 8,5° E. Kleine Unterschiede sind je nach gewähltem Punkt und Kartenmassstab normal.",
      "source": "Lernzielblatt: Atlasarbeit; Dossier S. 17",
      "questions": [
        {
          "type": "choice",
          "prompt": "Was ist meist der schnellste erste Schritt, wenn du eine Stadt im Atlas suchst?",
          "options": [
            "Alle Karten durchblättern",
            "Im Register nachschlagen",
            "Nur den Äquator suchen"
          ],
          "correct": 1,
          "solution": "Das Register führt zur Karte und oft zum Suchfeld.",
          "hint": "Nutze die alphabetische Suche.",
          "id": "m24q1"
        },
        {
          "type": "choice",
          "prompt": "Welche Reihenfolge ist für geografische Koordinaten üblich?",
          "options": [
            "Ostwert in Metern, Nordwert in Metern",
            "Länge, Höhe",
            "Breite, Länge"
          ],
          "correct": 2,
          "solution": "Breite (N/S) zuerst, Länge (E/W) danach.",
          "hint": "Nicht mit E/N des Schweizer Rasters verwechseln.",
          "id": "m24q2"
        },
        {
          "type": "self",
          "prompt": "Atlas-Mini-Mission: Finde Zürich, bestimme ungefähr Breite und Länge und zeige den Ort anhand deiner Werte noch einmal auf der Karte.",
          "solution": "Für Zürich etwa 47,4° N / 8,5° E. Der genaue Wert hängt davon ab, welchen Punkt in Zürich du abliest. Nutze das Register, lies beide Achsen und kontrolliere den Schnittpunkt.",
          "criteria": [
            "Ort mit Register gefunden",
            "Breite N und Länge E richtig zugeordnet",
            "Schnittpunkt zurück auf der Karte lokalisiert"
          ],
          "hint": "Erst selbst versuchen. Dann mit den drei Kriterien vergleichen.",
          "id": "m24q3"
        }
      ]
    },
    {
      "id": "m25",
      "title": "Kartenzeichen & Bildaussagen",
      "region": 0,
      "goal": "Ich interpretiere Signaturen und Darstellungen.",
      "learn": [
        "Lies Titel, Ausschnitt, Legende und Massstab, bevor du eine Karte deutest.",
        "Eine Signatur steht für ein Objekt oder Merkmal. Ihre Bedeutung ergibt sich aus der jeweiligen Legende.",
        "Trenne Beobachtung und Schlussfolgerung: Viele enge Höhenlinien sind beobachtbar; ein steiler Hang ist die daraus abgeleitete Aussage."
      ],
      "example": "Eine farbige Fläche bedeutet nicht automatisch Wald: Auf einer Themenkarte kann dieselbe Farbe etwas anderes bedeuten.",
      "source": "Dossier S. 18; kompetenzorientierte Lernziele",
      "questions": [
        {
          "type": "choice",
          "prompt": "Eine grüne Fläche ist auf jeder Karte Wald. Stimmt das?",
          "options": [
            "Nein, die jeweilige Legende entscheidet",
            "Ja, weltweit immer",
            "Nur in Südamerika"
          ],
          "correct": 0,
          "solution": "Farben und Zeichen hängen vom Kartentyp ab.",
          "hint": "Zuerst die Legende lesen.",
          "id": "m25q1"
        },
        {
          "type": "choice",
          "prompt": "Welche Aussage ist eine Beobachtung?",
          "options": [
            "Der Weg ist bestimmt gefährlich",
            "Die Höhenlinien liegen eng beieinander",
            "Hier wird sicher niemand wohnen"
          ],
          "correct": 1,
          "solution": "Die Liniendichte ist sichtbar; Gefahr und Besiedlung sind zusätzliche Interpretationen.",
          "hint": "Was kannst du direkt sehen?",
          "id": "m25q2"
        },
        {
          "type": "self",
          "prompt": "Wähle eine Karte aus dem Atlas: Nenne Titel, Massstab, zwei Signaturen und eine begründete Aussage über das Gebiet.",
          "solution": "Beispiel: Eine physische Karte zeigt Relief und Gewässer. Erkläre zwei Zeichen mit der Legende und leite eine Aussage aus konkreten sichtbaren Merkmalen ab.",
          "criteria": [
            "Titel und Massstab genannt",
            "Zwei Zeichen mithilfe der Legende erklärt",
            "Aussage mit einem Kartenmerkmal begründet"
          ],
          "hint": "Erst selbst versuchen. Dann mit den drei Kriterien vergleichen.",
          "id": "m25q3"
        }
      ]
    },
    {
      "id": "m26",
      "title": "Wanderzeit & Flächen · Bonus",
      "region": 1,
      "goal": "Ich kann zwei Zusatzaufgaben aus dem Dossier lösen.",
      "learn": [
        "Faustregel im Dossier: 4–5 km pro Stunde horizontal. Für je 100 m Aufstieg zusätzlich etwa 15 Minuten. Das ist eine grobe Schätzung.",
        "Flächen: 1 km² = 100 ha; 1 ha = 100 a; 1 a = 100 m².",
        "Bei einem Längenfaktor n wächst die entsprechende Fläche mit n². Für reale Seeflächen das Flächenmesswerkzeug nutzen."
      ],
      "example": "4 km bei 4 km/h plus 200 m Aufstieg → 60 + 30 = 90 Minuten als schulische Faustregel.",
      "source": "Dossier S. 8; Zusatzstoff",
      "questions": [
        {
          "type": "number",
          "prompt": "Faustregel: 4 km bei 4 km/h plus 200 m Aufstieg. Zeit insgesamt?",
          "answer": 90,
          "unit": "min",
          "solution": "4 km ÷ 4 km/h = 60 min. Dazu 2 × 15 min = 30 min. Gesamt 90 min.",
          "hint": "Horizontale Zeit plus Aufstiegszuschlag.",
          "tolerance": 0.001,
          "id": "m26q1"
        },
        {
          "type": "number",
          "prompt": "Wie viele Hektaren sind 2,5 km²?",
          "answer": 250,
          "unit": "ha",
          "solution": "2,5 × 100 = 250 ha.",
          "hint": "1 km² = 100 ha.",
          "tolerance": 0.001,
          "id": "m26q2"
        },
        {
          "type": "number",
          "prompt": "Ein Fussballfeld misst 68 × 105 m. Fläche?",
          "answer": 7140,
          "unit": "m²",
          "solution": "68 × 105 = 7 140 m². Für die Anzahl Felder eine gemessene Seefläche in m² durch 7 140 teilen.",
          "hint": "Rechteckfläche = Länge × Breite.",
          "tolerance": 0.001,
          "id": "m26q3"
        }
      ],
      "bonus": true
    },
    {
      "id": "m27",
      "title": "Zwei Koordinatenwelten",
      "region": 3,
      "goal": "Ich verwechsle Landes- und Weltkoordinaten nicht.",
      "learn": [
        "Landeskoordinaten: ebenes Raster, Meter, zuerst E dann N. Weltkoordinaten: Gradnetz, Winkel, üblicherweise Breite dann Länge.",
        "Der virtuelle Nullpunkt des alten Schulrasters liegt nahe Bordeaux; Bern hat darin 600 000 / 200 000 m. Die offizielle Projektion ist auf Bern bezogen.",
        "Für eine Internetübung kannst du auf map.geo.admin.ch einen öffentlichen Ort wählen. Lies Bezugssystem und Einheit mit ab. Eine Privatadresse ist zum Üben nicht nötig."
      ],
      "example": "Gymnasium Unterstrass laut Dossier: E 2 682 819 / N 1 249 636 und 47° 23′ 32″ N / 8° 32′ 08″ E. Zwei Beschreibungen desselben Orts.",
      "source": "Dossier S. 14, 17; swisstopo LV95",
      "questions": [
        {
          "type": "choice",
          "prompt": "Welche Angabe ist eine Landeskoordinate?",
          "options": [
            "47° N / 8° E",
            "2 682 819 / 1 249 636 m",
            "23° 30′ N"
          ],
          "correct": 1,
          "solution": "Die siebenstelligen Meterwerte sind LV95-Landeskoordinaten.",
          "hint": "Einheit Meter statt Winkelgrad.",
          "id": "m27q1"
        },
        {
          "type": "choice",
          "prompt": "Warum wurde im Schulmodell ein Nullpunkt südwestlich der Schweiz gewählt?",
          "options": [
            "Damit alle Koordinaten negativ sind",
            "Damit Norden und Osten gleich sind",
            "Damit Schweizer Werte positiv und die beiden Achsenwerte gut unterscheidbar sind"
          ],
          "correct": 2,
          "solution": "Der Versatz sorgt für positive Werte; E ist in der Schweiz grösser als N.",
          "hint": "Denk an Bern: 600 000 / 200 000.",
          "id": "m27q2"
        },
        {
          "type": "self",
          "prompt": "Öffne map.geo.admin.ch und suche einen öffentlichen Ort, z. B. eine Schule oder einen Bahnhof. Notiere LV95 und geografische Koordinaten; finde den Ort mit den Werten wieder.",
          "solution": "Kontrolliere das angezeigte Bezugssystem. LV95: E vor N in Metern. Geografisch: Breite N/S und Länge E/W. Suche den notierten Ort erneut und vergleiche.",
          "criteria": [
            "Bezugssystem und Einheit korrekt notiert",
            "Reihenfolge für beide Systeme eingehalten",
            "Ort anhand der notierten Werte erneut lokalisiert"
          ],
          "hint": "Erst selbst versuchen. Dann mit den drei Kriterien vergleichen.",
          "link": "https://map.geo.admin.ch/",
          "id": "m27q3"
        }
      ]
    },
    {
      "id": "m28",
      "title": "Generalprobe im Kleinen",
      "region": 0,
      "goal": "Ich verbinde Rechnen, Relief und Koordinaten.",
      "learn": [
        "Mach drei kurze Aufgaben ohne vorher in die Werkzeugkiste zu schauen.",
        "Wenn etwas noch hakt, bekommst du eine Lösung und kannst die betreffende Mission gezielt wiederholen.",
        "Prüfungsbereit heisst: den Weg erklären können, nicht nur eine Antwort wiedererkennen."
      ],
      "example": "Prüfungsroutine: Gegeben → gesucht → Einheit → Rechnung / Ablesen → Plausibilität.",
      "source": "Alle Lernziele; selbst entwickelte Transferaufgaben",
      "questions": [
        {
          "type": "number",
          "prompt": "Transfer: 3,6 cm auf 1 : 25 000. Naturstrecke?",
          "answer": 900,
          "unit": "m",
          "solution": "3,6 × 250 = 900 m.",
          "hint": "Nutze den 1-cm-Anker.",
          "tolerance": 0.001,
          "id": "m28q1"
        },
        {
          "type": "choice",
          "prompt": "Auf dem Weg nach Osten steigt E, gleichzeitig werden die Höhenlinien enger. Was folgt?",
          "options": [
            "Du gehst nach Westen auf flaches Gelände",
            "Du gehst nach Osten; das Gelände wird örtlich steiler",
            "Die Höhe muss nach Osten sinken"
          ],
          "correct": 1,
          "solution": "E wächst ostwärts. Engere Höhenlinien bedeuten steiler; ob es hinauf oder hinab geht, zeigen erst die Höhenwerte.",
          "hint": "Richtung und Steilheit getrennt beurteilen.",
          "id": "m28q2"
        },
        {
          "type": "number",
          "prompt": "Ein Punkt liegt 250 m westlich und 400 m nördlich von E 2 713 500 / N 1 186 200. Neuer Nordwert?",
          "answer": 1186600,
          "unit": "m",
          "solution": "N = 1 186 200 + 400 = 1 186 600 m. E wäre 2 713 250 m.",
          "hint": "Nur die Nordbewegung ändert N.",
          "tolerance": 0.001,
          "id": "m28q3"
        }
      ]
    }
  ],
  "glossary": {
    "Karte": "Verkleinertes, vereinfachtes, verebnetes und erläutertes Abbild eines Teils eines Himmelskörpers.",
    "Generalisierung": "Auswählen, Vereinfachen und Hervorheben von Informationen passend zum Kartenzweck und Massstab.",
    "Flächentreu": "Flächenverhältnisse bleiben bei der Projektion erhalten.",
    "Winkeltreu": "Lokale Winkel bleiben bei der Projektion erhalten; Flächen können verzerrt sein.",
    "Massstab": "Verhältnis Kartenstrecke zu Naturstrecke: M = K / N = 1 / n.",
    "Massstabszahl": "Nenner n im Massstab 1 : n. Je kleiner n, desto grösser der Massstab.",
    "Topografische Distanz": "Im Dossier die horizontal gemessene Grundlinie ohne Berücksichtigung der Höhenunterschiede.",
    "Isohypse": "Höhenlinie: verbindet Punkte gleicher Höhe über Meer.",
    "Äquidistanz": "Senkrechte Höhendifferenz benachbarter regulärer Höhenlinien.",
    "Kote": "Punktuell angegebener Höhenwert über Meer.",
    "Grat": "Lang gezogener hoher Geländerücken mit abfallenden Seiten.",
    "Sattel": "Einsenkung zwischen zwei benachbarten Erhebungen, oft als Pass genutzt.",
    "Ostwert E": "Meterwert in West-Ost-Richtung im Schweizer Koordinatenraster; wird zuerst geschrieben.",
    "Nordwert N": "Meterwert in Süd-Nord-Richtung im Schweizer Koordinatenraster; wird als zweiter Wert geschrieben.",
    "LV03 / LV95": "Altes bzw. neues Schweizer Koordinatensystem. Bern: 600 000 / 200 000 bzw. 2 600 000 / 1 200 000 m.",
    "Nullpunkt im Schulmodell": "Virtueller Ursprung nahe Bordeaux. Die offizielle Schweizer Projektion ist auf Bern bezogen.",
    "Geografische Breite": "Winkelabstand vom Äquator, 0° bis 90° N oder S.",
    "Geografische Länge": "Winkelabstand vom Nullmeridian, 0° bis 180° E oder W.",
    "Äquator": "Breitenkreis bei 0°, trennt Nord- und Südhalbkugel.",
    "Meridian": "Halber Längenkreis von Nordpol zu Südpol.",
    "Nullmeridian": "Meridian bei 0° Länge durch Greenwich.",
    "Wendekreise": "Breitenkreise bei ungefähr 23,4° N und S; Grenzen der möglichen Zenitstände.",
    "Polarkreise": "Breitenkreise bei ungefähr 66,6° N und S; polwärts davon treten Polartag und Polarnacht auf.",
    "Alte Sternwarte Bern": "Referenzpunkt mit LV03 600 000 / 200 000 und LV95 E 2 600 000 / N 1 200 000 m."
  },
  "exam": [
    "m01q1",
    "m02q1",
    "m04q1",
    "m05q1",
    "m06q3",
    "m07q1",
    "m08q1",
    "m09q2",
    "m10q2",
    "m11q1",
    "m12q1",
    "m13q2",
    "m14q2",
    "m16q1",
    "m18q1",
    "m19q1",
    "m20q1",
    "m21q2",
    "m22q1",
    "m23q3"
  ]
};
