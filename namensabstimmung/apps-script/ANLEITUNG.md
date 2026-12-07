# Namensabstimmung einrichten (ca. 5 Minuten)

Deine Familie braucht **kein Konto**: jede Person bekommt einen eigenen Link.
Du brauchst einmalig ein (kostenloses) Google-Konto. Hosting und Datenspeicherung übernimmt Google, kostenlos.

## 1. Projekt anlegen
1. Öffne **https://script.google.com** und melde dich mit deinem Google-Konto an.
2. Klicke auf **„Neues Projekt“**. Gib oben einen Namen ein, z. B. *Namensabstimmung*.
3. In der Datei **Code.gs**: alles löschen und den Inhalt von [`Code.gs`](Code.gs) einfügen.
4. Links bei „Dateien“ auf **+ → HTML** klicken und die Datei genau **`Index`** nennen (ohne „.html“).
   Alles darin löschen und den Inhalt von [`Index.html`](Index.html) einfügen.
5. Speichern (Disketten-Symbol oder Strg+S).

## 2. Als Website veröffentlichen
1. Oben rechts **„Bereitstellen“ → „Neue Bereitstellung“**.
2. Beim Zahnrad „Typ auswählen“ **„Web-App“** wählen.
3. Einstellen:
   - **Ausführen als:** *Ich*
   - **Zugriff:** *Jeder* (wichtig, damit niemand ein Konto braucht)
4. **„Bereitstellen“** klicken und den Zugriff autorisieren.
   Erscheint „Google hat diese App nicht überprüft“: auf **„Erweitert“** und dann **„Zu Namensabstimmung wechseln“** klicken. Das ist normal, weil es dein eigenes Skript ist.

## 3. Deinen Admin-Link holen
1. Zurück im Editor: oben in der Auswahlliste die Funktion **`adminLinkAnzeigen`** wählen und auf **„Ausführen“** klicken.
2. Unten im **Ausführungsprotokoll** steht dein Admin-Link. Speichere ihn als Lesezeichen und **gib ihn nicht weiter**.

## 4. Loslegen
1. Öffne deinen Admin-Link.
2. Trag unter **„Namen zur Auswahl“** eure Namen ein.
3. Trag unter **„Wer darf abstimmen?“** jedes Familienmitglied ein. Zu jeder Person erscheint ein persönlicher Link mit den Knöpfen **Kopieren** und **WhatsApp**.
4. Schick jeder Person ihren Link.

## Was wer sieht
| | Familienmitglied (eigener Link) | Du (Admin-Link) |
|---|---|---|
| Namen zur Auswahl | ja | ja |
| Eigene Stimme abgeben / ändern | ja | – |
| Ergebnisse, Prozente, wer wofür gestimmt hat | **nein** | ja |
| Namen und Personen verwalten | nein | ja |

Die Seite aktualisiert sich alle 5 Sekunden von selbst.

## Gut zu wissen
- Oben auf der Seite zeigt Google einen grauen Hinweis („Diese Anwendung wurde von einem Google-Nutzer erstellt“). Den kann man nicht entfernen.
- **Link in falsche Hände geraten?** Bei der Person auf **„Neuen Link erzeugen“** klicken. Der alte Link ist dann ungültig, die Stimme bleibt erhalten.
- **Admin-Link verloren?** Im Editor `adminLinkAnzeigen` erneut ausführen. Möchtest du ihn ungültig machen, führe `adminLinkErneuern` aus.
- **Code später ändern:** „Bereitstellen → Bereitstellungen verwalten → Bearbeiten (Stift) → Version: Neue Version → Bereitstellen“. So bleiben alle Links gleich.
