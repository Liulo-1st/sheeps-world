# Changelog

## 1.2.0

- **Kalender: Monatsansicht** (Aufbau nach [HausPanel](https://github.com/alpacalabs-de/hauspanel), MIT): links der Monat mit farbigen Punkten je Termin, rechts die Termine des gewählten Tages. „Heute“, ‹ und › zum Blättern; ein Tag aus dem Nachbarmonat blättert dorthin. Mehrtägige Termine stehen an jedem ihrer Tage. Darunter wie bisher die nächsten Tage als Liste.
- Kalenderfarben kommen jetzt aus Home Assistant (Kalender-Entität → Einstellungen → Farbe), sonst aus `color` in der YAML oder der Reihenfolge.
- Erster Wochentag aus dem HA-Profil (Montag, Sonntag oder Samstag).

## 1.1.1

- Schnellaktionen: Wer alle abwählt, hat jetzt keine mehr. Vorher kamen der Standard bzw. die YAML-Szenen automatisch zurück.
- Schnellaktionen aus dem Standard lassen sich auf einem Gerät verschieben und entfernen (▲ ▼ ×). Vorher passierte dabei nichts.
- Domownicy, Kalender, Räume auf der Startseite: Alles abwählen heißt „alle“, auch wenn der Standard eine Auswahl vorgibt.

## 1.1.0

- **Standard für alle Geräte:** Administratoren speichern alle Einstellungen eines Geräts (Startseiten-Karten, Schnellaktionen, Tabs, Menü, Geräte-Anpassungen …, ohne Design und Sprache) als Standard für jedes Gerät und jeden Benutzer. Eigene Änderungen auf einem Gerät haben Vorrang, „Auf Standard zurücksetzen“ verwirft sie. Optional setzen alle Geräte ihre Abweichungen einmalig zurück.
- `#reset` setzt jetzt alle Einstellungen des Geräts zurück (auch Uhr, Sicherheit, Kameras, Energiekosten, Kalender).
- Personen-Test hängt nicht mehr vom Datum ab.

## 1.0.0

Erste Version von **Sheep’s World**, abgeleitet von [Aura domu](https://github.com/krystianokris/aura-domu) v0.19.3 (MIT).

- Neuer Name und eigenes Element: `type: custom:sheeps-world`, Datei `sheeps-world.js`. Läuft parallel zu einer installierten Aura domu, ohne Einstellungen zu teilen.
- Sport entfernt (Formel 1 und Fußball: Tabs, Kacheln, Einstellungen, Texte, Grafiken).
- Sprachen: Polnisch (Original), Deutsch und Englisch.
- Auswahlmenüs (`input_select` / `select`) als Schnellaktion auf der Startseite.

Die Versionsgeschichte des Originals steht in [docs/AURA-DOMU-CHANGELOG.md](docs/AURA-DOMU-CHANGELOG.md).
