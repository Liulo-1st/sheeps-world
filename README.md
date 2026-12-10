# Sheep’s World

Vollbild-Dashboard-Karte für Home Assistant: Zuhause, Räume, Raumklima, Heizung, Rollläden, Medien, Wetter, Kalender, Energie, Sicherheit, Personen und Müllabfuhr. Alles steckt in einer Karte, die sich selbst aus den Bereichen, Geräten und Entitäten in Home Assistant aufbaut.

Sheep’s World ist eine eigene Version von [Aura domu](https://github.com/krystianokris/aura-domu) von krystianokris (MIT-Lizenz). Optik, Aufteilung und Animationen stammen aus dem Original. Siehe [Herkunft und Lizenz](#herkunft-und-lizenz).

![Startseite](docs/screenshots/home.webp)

## Unterschiede zum Original

| | Aura domu 0.19.3 | Sheep’s World 1.1 |
|---|---|---|
| Kartentyp | `custom:aura-domu` | `custom:sheeps-world` |
| Datei | `aura-domu.js` | `sheeps-world.js` |
| Sport (Formel 1, Fußball) | ja | entfernt |
| Sprachen | 11 | Polnisch (Original), Deutsch, Englisch |
| Auswahlmenüs als Schnellaktion | nein | ja (`input_select`, `select`) |
| Einstellungen für alle Geräte | nein | ja, „Als Standard für alle Geräte speichern“ |
| Kalender-Tab | Liste der nächsten Tage | Monatsansicht mit Tagesliste (Aufbau nach HausPanel) statt der Liste |
| Kalender auf Zuhause | nächster Termin im oberen Bereich | eigene Karte „Kalender“: die nächsten 3 Tage mit Terminen, Kalender wählbar |

Beide Karten können gleichzeitig installiert sein. Sheep’s World speichert seine Einstellungen unter eigenen Schlüsseln (`sheeps-world:…` im Browser, `sheeps-world.<pulpit>` im HA-Benutzerkonto) und übernimmt nichts von Aura.

## Installation

### Über Marketplace / HACS (benutzerdefiniertes Repository)
1. HACS → ⋮ → **Benutzerdefinierte Repositories** → `https://github.com/Liulo-1st/sheeps-world` eintragen, Kategorie **Dashboard**.
2. **Sheep’s World** installieren und den Browser neu laden.

### Manuell
1. `dist/sheeps-world.js` nach `/config/www/sheeps-world.js` kopieren.
2. **Einstellungen → Dashboards → ⋮ → Ressourcen → Ressource hinzufügen**: `/local/sheeps-world.js?v=1.3.1`, Typ **JavaScript-Modul**.

### Dashboard anlegen
1. **Einstellungen → Dashboards → Dashboard hinzufügen → Neues Dashboard von Grund auf**, Namen vergeben.
2. Dashboard öffnen → **✎ Bearbeiten** (bzw. **⋮ → Dashboard bearbeiten**) → **⋮ → Raw-Konfigurationseditor**.
3. Den gesamten Inhalt durch Folgendes ersetzen und speichern:

```yaml
views:
  - title: Zuhause
    path: zuhause
    type: panel
    cards:
      - type: custom:sheeps-world
```

Wichtig ist `type: panel`: Die Karte füllt dann die ganze Ansicht. `type: custom:sheeps-world` allein ist nur die Karte, kein Dashboard.

Ohne weitere Angaben baut sich die Karte aus den Bereichen und Etagen von Home Assistant auf. Weitere Optionen stehen unter `cards:` direkt bei der Karte, siehe [`examples/sheeps-world.yaml`](examples/sheeps-world.yaml).

Für eine Vollbild-Ansicht ohne HA-Kopfzeile und Seitenleiste eignet sich [kiosk-mode](https://github.com/NemesisRE/kiosk-mode).

## Schnellaktionen auf der Startseite

Unter der Begrüßung stehen bis zu 12 Schnellaktionen. Erlaubt sind Szenen, Skripte, Lichter, Schalter, `input_boolean`, Lüfter, Buttons und **Auswahlmenüs** (`input_select` und `select`).

Ein Auswahlmenü zeigt seinen Namen und die aktuelle Option. Ein Tipp öffnet die Liste aller Optionen, ein Tipp auf eine Option stellt sie ein (`select_option`).

Festlegen lassen sich die Schnellaktionen in **Einstellungen → Schnellaktionen** auf dem Dashboard selbst, oder in YAML:

```yaml
# Ausschnitt: die Karte unter views → cards
- type: custom:sheeps-world
  scenes:
    - scene.licht_essen
    - entity: input_select.musik_modus
      name: Musik
    - entity: input_select.radio_quelle
      name: Sender
      icon: radio
```

## Einstellungen für alle Geräte

Normalerweise gelten Einstellungen nur dort, wo sie gemacht wurden: Startseiten-Karten, Tabs, Menü usw. pro Gerät, Schnellaktionen und Geräte-Anpassungen pro HA-Benutzer. Als Administrator kannst du sie für alle festlegen:

1. Auf einem Gerät alles so einstellen, wie es überall sein soll.
2. **Einstellungen → Standard für alle Geräte → Als Standard für alle Geräte speichern** (zweimal tippen).

Danach gilt:

- **Neue Geräte und Benutzer** starten mit genau diesen Einstellungen.
- **Bestehende Geräte** übernehmen den Standard sofort für alles, was dort nie selbst geändert wurde.
- **Eigene Änderungen** auf einem Gerät bleiben möglich und haben dort Vorrang. **Auf Standard zurücksetzen** verwirft sie wieder.
- Mit **Abweichungen auf allen Geräten zurücksetzen** (vor dem Speichern einschalten) verwirft jedes Gerät beim nächsten Laden einmalig seine eigenen Einstellungen und übernimmt komplett den Standard.
- **Design (hell/dunkel) und Sprache** bleiben immer pro Gerät.

Der Standard liegt in Home Assistant (Systemdaten des Frontends, je Dashboard) und wird bei einer Änderung sofort an alle offenen Geräte verteilt. Die Reihenfolge ist: eigene Einstellung des Geräts → Standard → YAML des Dashboards → eingebauter Wert.

## Konfiguration

Die Optionen sind dieselben wie im Original, ohne `f1` und `football`. Die vollständige Liste steht in [docs/AURA-DOMU-README.md](docs/AURA-DOMU-README.md#all-options); `aura-domu` wird dort einfach als `sheeps-world` gelesen.

Die wichtigsten Optionen:

| Option | Bedeutung |
|---|---|
| `title` | Name oben links (Standard „Sheep’s World“). |
| `scenes` | Schnellaktionen, siehe oben. |
| `rooms` | Eigene Raumliste; ohne sie kommen die Räume aus den HA-Bereichen. |
| `hidden_tabs` | Versteckte Tabs: `rooms`, `climate`, `heating`, `covers`, `media`, `weather`, `calendar`, `energy`, `security`, `persons`, `bins`. |
| `tab_order` | Reihenfolge der Tabs. |
| `language` | `de`, `en` oder `pl`. Standard: Sprache des HA-Profils. |

## Entwicklung

```bash
node scripts/build.mjs                 # src/sheeps-world.js + i18n/de.json → dist/sheeps-world.js
node --test "tests/**/*.test.mjs"      # Logiktests
node scripts/i18n.mjs check de         # fehlende deutsche Texte finden
```

Die Quelltexte im Code sind polnisch (wie im Original). Die englischen Texte stehen in `src/sheeps-world.js` (`const EN`), die deutschen in `i18n/de.json`. Neue Texte brauchen einen Eintrag in beiden.

Die Demo (`demo/index.html`) läuft ohne Home Assistant mit Beispieldaten.

## Herkunft und Lizenz

Die Monatsansicht im Kalender-Tab folgt dem Aufbau des Kalenders aus [HausPanel](https://github.com/alpacalabs-de/hauspanel) von Alpaca Labs (MIT-Lizenz): Monatsraster mit farbigen Punkten, Termine des gewählten Tages daneben, Kalenderfarben aus Home Assistant. Umgesetzt ist sie neu im Stil von Sheep’s World.

Sheep’s World basiert auf **Aura domu** v0.19.3 von **krystianokris**, <https://github.com/krystianokris/aura-domu>, veröffentlicht unter der MIT-Lizenz. Der Lizenztext mit dem ursprünglichen Copyright-Vermerk steht unverändert in [LICENSE](LICENSE). Die Versionsgeschichte des Originals ist in [docs/AURA-DOMU-CHANGELOG.md](docs/AURA-DOMU-CHANGELOG.md) erhalten.
