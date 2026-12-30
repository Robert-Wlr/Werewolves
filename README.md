# Werwölfe

Web-App für die Spielleitung von Werwölfe mit einer Schulklasse, auf Deutsch oder Englisch. Die Karten werden wie gewohnt ausgeteilt, die App führt durch Nächte und Tage und behält den Überblick.

## Funktionen

- 5 bis 40 Mitspielende, mit Empfehlung für die Zahl der Werwölfe
- Sonderrollen: Seher:in, Hexe:r, Heiler:in, Bürgermeister:in, dazu wahlweise Jäger:in und Amor
- Klassen anlegen und im Browser speichern, fehlende Schüler:innen vor dem Start abwählen
- Ohne Klasse: Namen werden beim Aufwecken in der ersten Nacht eingetragen, Dorfbewohner:innen können ohne Namen bleiben
- Vorlesetexte, Timer, Stimmenzählung, Verlauf und Siegprüfung
- Zurück-Knopf und Korrektur von Hand
- Funktioniert nach dem ersten Laden auch offline

## Datenschutz

Namen und Spielstand bleiben im Browser des Geräts (`localStorage`). Das gilt auch für gespeicherte Klassen. Die App sendet sie nirgendwohin und lädt nichts von fremden Servern, auch die Schriften liegen im Repo.

## Veröffentlichen mit GitHub Pages

1. Im Repo **Settings > Pages** öffnen.
2. Unter **Source** „Deploy from a branch“ wählen, dann `main` und `/ (root)`.
3. Speichern. Nach kurzer Zeit zeigt die Seite dort die Adresse an.

Auf dem Handy lässt sich die App über „Zum Home-Bildschirm“ ablegen. Auf iPhone und iPad ist das für gespeicherte Klassen wichtig: Safari kann Daten normaler Webseiten löschen, wenn sie sieben Tage lang nicht benutzt wurden.

## Lokal starten

```
python3 -m http.server
```

Danach `http://localhost:8000` öffnen. Es gibt keinen Build-Schritt: Die ganze App steckt in `index.html`.

## Schriften

Alegreya Sans und Grenze Gotisch, beide unter der SIL Open Font License. Die Lizenztexte liegen in `fonts/`.
