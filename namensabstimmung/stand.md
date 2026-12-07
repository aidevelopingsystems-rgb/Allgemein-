# Namensabstimmung für unser Baby – Vision & Konzept

## Ausgangslage
Wir erwarten einen Jungen. Wir haben mehrere Namen in der engeren Auswahl und möchten unsere Familien mitentscheiden lassen. Dafür wünschen wir uns eine kleine, liebevoll gestaltete Abstimmungs-Website.

## Ziel
Eine Website, auf der ausgewählte Familienmitglieder per persönlichem Link für ihren Lieblingsnamen abstimmen. Nur ich (der Vater, Admin) sehe die Ergebnisse.

## Rollen

### Admin (nur ich)
- Komme über einen geheimen Admin-Link in den Admin-Bereich. Niemand sonst hat Zugang.
- Trage die **Namen zur Auswahl** ein und kann sie wieder entfernen.
- Trage die **Familienmitglieder** ein, die abstimmen dürfen (z. B. „Oma Rita“, „Onkel Paul“).
- Zu jeder eingetragenen Person wird automatisch ein **persönlicher Link** erzeugt, den ich direkt teilen kann (Kopieren-Knopf und WhatsApp-Knopf).
- Sehe als Einziger die **Ergebnisse**: Stimmen pro Name, Prozent, welcher Name vorne liegt und wer wofür gestimmt hat.
- Sehe, wer schon abgestimmt hat und wer noch nicht („3 von 5 haben abgestimmt“).
- Kann für eine Person einen neuen Link erzeugen, falls der alte in falsche Hände geraten ist (der alte wird ungültig).
- Kann alle Stimmen zurücksetzen.

### Familienmitglied
- Öffnet nur seinen persönlichen Link. **Kein Konto, kein Passwort, keine App.**
- Wird persönlich begrüßt („Hallo Oma Rita!“).
- Sieht die Namen zur Auswahl und hat **genau eine Stimme**.
- Kann seine Stimme jederzeit ändern oder zurücknehmen.
- Sieht **keine Ergebnisse** und nicht, wie andere abgestimmt haben, nur seine eigene Stimme.

## Muss-Anforderungen
1. **Zugang ohne Konto:** Viele in der Familie haben kein Konto bei irgendeinem Dienst. Ein Klick auf den Link muss reichen.
2. **Persönliche Links:** Ein Link pro Person. Eine Stimme pro Link. Ungültige Links zeigen eine freundliche Meldung.
3. **Ergebnisse geheim:** Nur der Admin sieht Ergebnisse. Das muss auf dem Server abgesichert sein, nicht nur auf der Seite versteckt.
4. **Aktualisiert sich von selbst:** Neue Namen, Stimmen und Ergebnisse erscheinen ohne Neuladen (ein paar Sekunden Verzögerung sind okay).
5. **Handy zuerst:** Die meisten öffnen den Link am Handy, oft per WhatsApp. Alles muss am Smartphone gut bedienbar sein.
6. **Einrichtung am Handy möglich:** Ich habe keinen Computer zur Hand. Das Online-Stellen muss sich komplett am Handy erledigen lassen oder von Codex selbst übernommen werden. Ein Versuch mit Google Apps Script ist genau daran gescheitert: Der Editor ist am Handy kaum bedienbar.
7. **Kostenlos** und dauerhaft erreichbar, mindestens bis zur Geburt.
8. **Deutsch** als Sprache der gesamten Oberfläche.

## Wunsch-Gestaltung
- Stimmung: zart, warm, familiär, nicht verspielt-kitschig.
- Bild-Idee: ein Baby-Mobile (Mond, Sterne, Wolke), das sanft schwingt, über den Namenskarten.
- Farben: Himmelblau als Grundfläche, weiße Karten, ein warmes Korall als Akzent für „Deine Stimme“.
- Schrift: rund und freundlich (z. B. Nunito).
- Große, gut lesbare Namen, große Knöpfe (auch für Großeltern).
- Dunkelmodus soll gut aussehen.

## Nicht gewünscht
- Anmeldung, Registrierung oder Passwörter für die Familie.
- Öffentliche Ergebnisse oder Ranglisten für die Familie.
- Werbung oder Tracking.
- Ein Namensvorschlag-Feld für die Familie (nur ich lege die Namen fest).

## Abnahmekriterien
- [ ] Ich bekomme einen funktionierenden Admin-Link.
- [ ] Ich kann am Handy Namen und Familienmitglieder eintragen.
- [ ] Für jede Person entsteht ein Link, den ich per WhatsApp verschicken kann.
- [ ] Eine Person ohne jedes Konto kann über ihren Link abstimmen und ihre Stimme ändern.
- [ ] Die Person sieht keine Ergebnisse, auch nicht über Umwege (z. B. direkte Server-Abfrage).
- [ ] Ich sehe die Stimme nach wenigen Sekunden im Admin-Bereich, ohne neu zu laden.
- [ ] Ein ausgedachter oder ersetzter Link zeigt „Link ungültig“.

## Offene Fragen an die Umsetzung
- Welcher Anbieter (Hosting + Datenspeicher) lässt sich vollständig am Handy einrichten oder von Codex selbst bereitstellen?
- Muss ich dafür ein Konto anlegen? Wenn ja: welches, und mit möglichst wenigen Schritten am Handy.

## Bisheriger Stand (nur als Referenz)
Im Repository unter `namensabstimmung/` gibt es bereits einen funktionierenden Entwurf:
- `apps-script/Code.gs` + `apps-script/Index.html`: komplette Umsetzung für Google Apps Script (Server-Logik, Rollen, persönliche Links, geheime Ergebnisse). Getestet nur mit nachgebautem Server, nie live. Gescheitert an der Einrichtung am Handy.
- `demo/index.html`: bedienbare Vorschau ohne Server (Daten nur im Browser), zeigt Admin- und Familienansicht.

Design und Ablauf der Vorschau entsprechen dem Wunsch. Code und Logik dürfen wiederverwendet werden, der Anbieter darf gewechselt werden.
