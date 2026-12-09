<h1 align="center">Aura domu</h1>

<p align="center"><b>Pulpit na cały ekran dla Home Assistanta</b><br>Dom, pokoje, klimat, ogrzewanie, pogoda, energia, ochrona, kosze, Formuła 1 i piłka nożna — w jednej karcie.</p>

<p align="center">
  <a href="https://github.com/krystianokris/aura-domu/releases"><img alt="Wydanie" src="https://img.shields.io/github/v/release/krystianokris/aura-domu?style=flat-square"></a>
  <a href="https://www.home-assistant.io/integrations/marketplace/"><img alt="Marketplace (dawniej HACS)" src="https://img.shields.io/badge/Marketplace%20(formerly%20HACS)-Default-41BDF5?style=flat-square"></a>
  <img alt="Licencja" src="https://img.shields.io/github/license/krystianokris/aura-domu?style=flat-square">
  <a href="https://buymeacoffee.com/krystianokris"><img alt="Postaw mi kawę" src="https://img.shields.io/badge/Postaw%20mi%20kaw%C4%99-wsparcie-FFDD00?style=flat-square&logo=buymeacoffee&logoColor=black"></a>
</p>

<p align="center"><a href="README.md">English</a> · <b>Polski</b> · <a href="https://krystianokris.github.io/aura-domu/demo/">Demo w przeglądarce</a></p>

![Aura domu — strona główna](docs/screenshots/home.webp)

Miękki, „wypukły” wygląd (neumorfizm), jasny i ciemny motyw, rysowane sceny zamiast zdjęć i kafelki, które przy wejściu na zakładkę wyłaniają się z wklęsłych dołków. Działa na komputerze, tablecie na ścianie i telefonie.

> **Wersja 0.10 (beta).** Czekam na opinie i pomysły — [zgłoś błąd albo zaproponuj zmianę](../../issues/new/choose). Interfejs jest **po polsku, angielsku, niemiecku, rumuńsku, holendersku, francusku, czesku, szwedzku, włosku, grecku i duńsku**. Karta bierze język z profilu użytkownika HA, a gdy nie jest dostępny, używa angielskiego. Możesz też ustawić `language: pl`, `en`, `de`, `ro`, `nl`, `fr`, `cs`, `sv`, `it`, `el` albo `da` lub wybrać język na danym urządzeniu w **Ustawieniach**. Chcesz dodać swój język? Zobacz [przewodnik dla tłumaczy](i18n/README.md) (po angielsku).

## Spis treści
[Co potrafi](#co-potrafi) · [Instalacja](#instalacja) · [Start bez konfiguracji](#start-bez-konfiguracji) · [Konfiguracja](#konfiguracja) · [Opcje](#wszystkie-opcje) · [Pełny ekran](#pulpit-na-cały-ekran) · [FAQ](#faq)

## Co potrafi

### Dom
Zegar, powitanie i **kula nastroju domu**: kolor zależy od temperatury w pokojach, tempo pulsowania od poboru prądu, czerwień oznacza alarm. Pod spodem sceny, kafelki *Teraz* (światła z „Zgaś wszystkie”, termostat, energia z wykresem, ochrona) i pokoje. Zdarzenia — dzwonek, wyciek, czad, koniec prania — pojawiają się na kuli. Gdy jutro jest odbiór śmieci albo trwa weekend F1, pokazuje się przypomnienie.

| Jasny | Ciemny | Telefon |
|---|---|---|
| ![](docs/screenshots/home.webp) | ![](docs/screenshots/home-dark.webp) | ![](docs/screenshots/mobile.webp) |

### Pokoje
Kafelki pokoi z temperaturą i liczbą świateł (żarówka zapala lub gasi cały pokój). W pokoju sekcje **Światła** (z suwakiem jasności), **Klimat**, **Multimedia**, **Czujniki** i **Urządzenia** — pralka, suszarka, drukarka 3D, kuweta, karmnik, oczyszczacz… Na dole pasek do przełączania pokoi. Pokoje są pogrupowane według **pięter** (Parter, Piętro…) z liczbą świateł i zakresem temperatur, a zakładka Pokoje pokazuje wszystkie **rolety** z przyciskami Otwórz / Zamknij wszystkie. W pokoju jest też sekcja **Rolety i bramy** z ▲ ■ ▼.

| Pokoje | Pokój | Pokój na telefonie |
|---|---|---|
| ![](docs/screenshots/rooms.webp) | ![](docs/screenshots/room.webp) | ![](docs/screenshots/mobile-room.webp) |

### Klimat i Ogrzewanie
Temperatura i wilgotność każdego pokoju i wszystkie termostaty. **Klimatyzacje** mają własny panel zbudowany z tego, co urządzenie podaje w HA: tryby (Grzej, Chłodź, Osusz, Wentylator, Auto…), nawiew, kierunek góra–dół i lewo–prawo, presety (Eco, Turbo, Sen…) i włącznik. **Ogrzewanie** pokazuje kocioł (płomień i przepływ w rurach, gdy grzeje), obiegi pokoi z zaworami i podłogówką, tryby **Auto / Komfort / Eco / Boost** (zmiana dopiero po drugim stuknięciu), gaz dziś i czas pracy kotła z historii.

| Klimat | Ogrzewanie |
|---|---|
| ![](docs/screenshots/climate.webp) | ![](docs/screenshots/heating.webp) |

### Rolety
Osobna zakładka (pojawia się, gdy dom ma rolety): każda roleta jako rysowane okno z roletą opuszczoną do prawdziwej pozycji, suwak pozycji i ▲ ■ ▼, pogrupowane po pokojach i piętrach, do tego **Otwórz wszystkie / 50% / Zamknij wszystkie**. Bramy i drzwi garażowe zostają na Ochronie, więc „Zamknij wszystkie” nigdy ich nie rusza. Na ekranie Dom pojawia się kafelek **Rolety** obok Świateł, Klimatu, Energii i Ochrony.

**Bramy nigdy nie są sterowane razem z roletami, a otwarcie bramy wymaga dwóch stuknięć.** Karta sprawdza klasę w Home Assistancie, listę `locks`, `type` i nazwę. Urządzenie, którego nie jest pewna, chroni tak samo jak bramę. Jeśli brakuje tu rolety, otwórz jej ustawienia w Home Assistancie i w „Pokaż jako” wybierz typ rolety. Przy własnej liście `rooms` możesz zamiast tego użyć `type: shade`. Nigdy nie rób tego dla bramy, garażu ani drzwi. Oknami, markizami i przepustnicami sterujesz w ich pokoju, a nie razem z roletami. Rozpoznawanie po nazwie nie daje pełnej pewności, więc ustaw każdej bramie właściwą klasę albo dodaj ją do `locks`.

### Pogoda
Rysowana, animowana scena: słońce, księżyc z gwiazdami, chmury, deszcz, śnieg, grad, mgła, wiatr i burza; wieczorem w oknie domu pali się światło, w zimne dni z komina leci dym. Do tego wiatr z kompasem, wilgotność, ciśnienie, wschód i zachód słońca, prognoza godzinowa z wykresem i prognoza na kolejne dni.

| Jasny | Ciemny |
|---|---|
| ![](docs/screenshots/weather.webp) | ![](docs/screenshots/weather-dark.webp) |

### Kalendarz
Najbliższe wydarzenia z kalendarzy Home Assistanta (Google, CalDAV, lokalny…) na 14 dni, pogrupowane po dniach: wydarzenia całodniowe i kilkudniowe, godzina i miejsce, kolor każdego kalendarza i znacznik *teraz*. Najbliższe dzisiejsze wydarzenie widać też na ekranie Dom. Karta sama bierze wszystkie encje `calendar.*` (oprócz harmonogramu koszy) — albo wybierz je w `calendar`.

### Energia, Ochrona, Kosze
**Energia** — moc teraz, prąd, gaz i woda, cena, zużycie urządzeń. **Ochrona** — tryb ochrony, okna, wycieki, czad, ruch, kamery i baterie czujników (słabe na czerwono). **Kosze** — odbiory z [Waste Collection Schedule](https://github.com/mampfes/hacs_waste_collection_schedule): rysowane kosze w kolorach, „co wystawić”, kiedy i podpowiedź „wystaw w poniedziałek wieczorem”.

| Energia | Ochrona | Kosze |
|---|---|---|
| ![](docs/screenshots/energy.webp) | ![](docs/screenshots/security.webp) | ![](docs/screenshots/bins.webp) |

### Formuła 1
Z integracji [F1 Sensor](https://github.com/Nicxe/f1_sensor): odliczanie do wyścigu, plan weekendu w Twoim czasie, podium ostatniego wyścigu, klasyfikacje kierowców i zespołów, fakty o torze z rysunkiem toru jedną linią i pogoda na wyścig. W trakcie sesji **tryb na żywo**: stan toru w kolorze flagi, okrążenia, pozycje i komunikaty dyrekcji wyścigu. Szanuje tryb bez spoilerów.

![Formuła 1](docs/screenshots/f1.webp)

### Piłka nożna
Dane z **[Team Tracker](https://github.com/vasqued2/ha-teamtracker)**, darmowej integracji z Marketplace (dawniej HACS), która czyta ESPN: najbliższy mecz z odliczaniem i rysunkiem stadionu, **wynik na żywo** z minutą, ostatni wynik i **forma** (W/R/P) z historii Home Assistanta. **Tabela ligi** wokół ulubionej drużyny i **terminarz** pochodzą z dowolnej integracji, która je podaje (np. Soccer Live), albo z encji wpisanych w `football`. Drużyny mają tarcze Aury z inicjałami i kolorami; logo z integracji jest opcją.

Jak zacząć: zainstaluj Team Tracker, dodaj w nim swoją drużynę (ligę, np. Ekstraklasa, Premier League, La Liga, Bundesliga, Serie A, Ligue 1 albo Liga Portugal, i drużynę), a zakładka **Piłka** pojawi się sama. Bez Team Trackera jej nie zobaczysz. W **Ustawieniach → Sport** wybierasz F1, piłkę, oba albo nic, ulubioną drużynę, **tryb bez spoilerów** i herby. Opcjonalny kafelek meczu może się pokazać w „Teraz” na Domu.

![Piłka nożna](docs/screenshots/football.webp)

### Osoby
Na górze *W domu 2/6* z chipem *W domu: …* (tylko gdy ktoś jest w domu) i przygaszonym *Poza domem: …*; długie listy są skracane (*Anna, Ben +4*). Karta dla każdej osoby: imię, zdjęcie, strefa, **bateria telefonu** (z informacją o ładowaniu, na czerwono, gdy jest słaba), a tuż pod nią **gdzie jest osoba**: nazwa strefy HA (Dom, Praca, Szkoła…) z adresem pod spodem, a poza strefami kod pocztowy i miejscowość z ulicą pod spodem. Stuknięcie otwiera osobę z mapą. Dane pochodzą z aplikacji Home Assistant (Companion). Opcjonalne **odczyty zdrowia** dla każdej osoby, np. tętno, SpO₂ albo kroki, pokazują się tylko po wskazaniu ich w konfiguracji. Wszystko jest wykrywane samo: Aura bierze `device_trackers` każdej encji `person.*`, znajduje telefon w rejestrze urządzeń i jego czujniki `battery_level`, `battery_state` i `geocoded_location` (bez rejestru szuka `sensor.<tracker>_battery_level` itd., a na końcu atrybutu `battery_level` trackera). Zakładka pojawia się tylko wtedy, gdy w HA są osoby. Ukryjesz ją przez `hidden_tabs: [persons]` albo `persons: false`.

**Adres jest domyślnie wyłączony**, bo pulpit na tablecie mogą widzieć goście. Włączysz go w Ustawienia → Dom i domownicy → *Adres na zakładce Osoby* albo przez `persons_address: true`. Osoba wpisana w YAML z własnym `location` zawsze go pokazuje.

W aplikacji Companion włącz czujniki **Poziom baterii**, **Stan baterii** i **Lokalizacja geokodowana** (Ustawienia → Aplikacja Companion → Zarządzaj czujnikami). Odczyty zdrowia na Androidzie dają czujniki Health Connect tej samej aplikacji (np. tętno, saturacja, kroki).

```yaml
persons:                       # opcjonalnie; domyślnie wszystkie person.* (albo lista `people`)
  - entity: person.anna
    name: Mama                 # opcjonalnie, domyślnie nazwa z HA
    battery: sensor.pixel_8_battery_level         # opcjonalnie; false ukrywa wiersz
    battery_state: sensor.pixel_8_battery_state   # opcjonalnie, do informacji o ładowaniu
    location: sensor.pixel_8_geocoded_location    # opcjonalnie; false ukrywa wiersz
    health:                    # opcjonalnie, widoczne tylko po wpisaniu
      - entity: sensor.pixel_8_heart_rate
        name: Tętno
      - entity: sensor.pixel_8_oxygen_saturation
        name: SpO₂
        icon: mdi:water-percent   # symbol Aury (heart, steps, water, moon, fire…) albo dowolna ikona mdi:
      - entity: sensor.pixel_8_daily_steps
        name: Kroki
        unit: kroków              # opcjonalnie, zastępuje jednostkę czujnika
  - person.ben                  # krótko: wszystko wykrywane samo
```

![Osoby](docs/screenshots/persons.webp)

### Ustawienia
Motyw (jasny, ciemny, jak w systemie), **język** (jedna lista: jak w Home Assistant, Polski, English, Deutsch, Română, Nederlands, Français, Čeština, Svenska, Italiano, Ελληνικά, Dansk), **animacje** (zawsze, stop po 2 min bez dotyku, wyłączone), **włączanie i wyłączanie zakładek** (zapamiętuje je każde urządzenie, jak motyw; `hidden_tabs` ustawia domyślne dla wszystkich), **gotowa konfiguracja** do skopiowania i wejście do ustawień Home Assistanta.

![Ustawienia](docs/screenshots/settings.webp)

## Instalacja

### Marketplace (dawniej HACS) — zalecane
Od Home Assistant 2026.11 HACS jest wbudowany w Home Assistant jako **Marketplace**. Aura domu jest na jego domyślnej liście.

**Home Assistant 2026.11 lub nowszy (Marketplace):**
1. Wejdź w **Ustawienia → Marketplace** i wyszukaj **Aura domu**.
2. Otwórz kartę → **Zainstaluj**. Odśwież przeglądarkę (Ctrl+Shift+R).

**Starszy Home Assistant (HACS):**
1. Otwórz **HACS** i wyszukaj **Aura domu**.
2. Otwórz kartę → **Pobierz**. Odśwież przeglądarkę (Ctrl+Shift+R).

Marketplace i HACS same dodają zasób pulpitu i informują o nowych wersjach. Jeśli zasoby pulpitu masz w YAML, dopisz linię zasobu, którą pokaże okno instalacji. Aura była już zainstalowana przez HACS? Po aktualizacji Home Assistant do 2026.11 Marketplace przejmuje ją razem z zasobem, więc nie trzeba nic instalować od nowa. Jeśli Aura była wcześniej dodana jako repozytorium niestandardowe, ten wpis można usunąć, bo Aura domu jest na domyślnej liście. Więcej: [Marketplace w dokumentacji Home Assistant](https://www.home-assistant.io/integrations/marketplace/) (po angielsku).

### Ręcznie
1. Pobierz `aura-domu.js` z [najnowszego wydania](../../releases/latest) i skopiuj do `/config/www/aura-domu.js`.
2. **Ustawienia → Pulpity → ⋮ → Zasoby → Dodaj zasób**: `/local/aura-domu.js?v=0.19.3`, typ **Moduł JavaScript**.
3. Przy każdej aktualizacji zmień `?v=` na nowy numer — przeglądarka trzyma pliki z `/local` nawet 31 dni.

### Dodanie pulpitu
1. **Ustawienia → Pulpity → Dodaj pulpit → Nowy pulpit od zera**, np. „Dom”.
2. Otwórz go, **⋮ → Edytuj pulpit → ⋮ → Edytor kodu (YAML)** i wklej:
```yaml
views:
  - title: Dom
    path: dom
    type: panel
    cards:
      - type: custom:aura-domu
```
3. Zapisz. Gotowe.

## Start bez konfiguracji

Samo `type: custom:aura-domu` wystarczy, żeby zobaczyć cały pulpit. Karta buduje go z **obszarów Home Assistanta**:

| Co | Skąd |
|---|---|
| **Pokoje** | Każdy obszar: światła (także przełączniki z „światło / lamp / LED” w nazwie, oprócz gniazdek i nazw wskazujących inne urządzenie, np. czajnik albo wentylator), wentylatory, termostaty, multimedia, **kamery** (z podglądem), okna i drzwi, czujniki zalania, ruchu i czadu, oczyszczacze. Temperatura i wilgotność z czujnika pokojowego. Encje diagnostyczne i ukryte są pomijane.; roboty sprzątające oraz pralki, suszarki i zmywarki z czujnikiem stanu. |
| **Ochrona** | Okna, wycieki, czad, ruch, kamery i alarm ze wszystkich obszarów oraz baterie tych czujników.; zamki, bramy i drzwi garażowe; domownicy (`person`). |
| **Ogrzewanie** | Termostaty grzewcze (bez klimatyzatorów), jeden obieg na pokój, podłogówka osobno. Główny termostat rozpoznany po integracji (np. Nest, Ecobee, Tado). |
| **Pogoda, Kalendarz, Kosze, F1** | Gdy masz encję pogody, kalendarz, Waste Collection Schedule (albo własne `bins.schedule`) albo F1 Sensor. |

> Przypisz urządzenia do obszarów (**Ustawienia → Obszary**), a pokoje ułożą się same.

### Gotowa konfiguracja
W zakładce **Ustawienia → Gotowa konfiguracja** zobaczysz wszystko, co karta dobrała, jako YAML:

- **Kopiuj** — wklej w edytorze YAML pulpitu (edycja pulpitu → ⋮) i dopasuj.

Potem zostaje tylko poprawić nazwy, dopisać urządzenia (pralka, drukarka, kuweta…) i usunąć to, czego nie chcesz.

## Zmiana urządzeń bez YAML

Jeśli Aura źle rozpozna urządzenie, użyj **Dostosuj** w jego pokoju albo znajdź je w **Ustawienia → Urządzenia w Aura**. Możesz zmienić nazwę, kategorię i pokój albo ukryć urządzenie. Nic nie zmienia się w Home Assistancie. Zmiany zapisują się na Twoim koncie użytkownika HA i działają na wszystkich Twoich urządzeniach.

**Przełącznik ścienny, który steruje światłem:** wybierz kategorię **Światło**. Gdy Aura nie wie, gdzie go pokazać, poprosi o wybór pokoju. Niedokończone urządzenia są na liście **Do sprawdzenia**. Sam wybór pokoju nie robi światła ze zwykłego przełącznika.

**Czym sterują przyciski świateł:** „Zgaś wszystkie” i przycisk świateł w pokoju sterują tylko światłami. Przycisk pokoju obejmuje tylko światła z tego pokoju.
1. Nigdy nie obejmują encji z `exclude_lights`, ukrytych urządzeń ani kategorii **Inne**. Kategoria **Wentylator** nie jest światłem.
2. Obejmują urządzenia ustawione jako **Światło**, gdy są już w pokoju.
3. Przy własnych `rooms` obejmują `lights` z pokoju, oprócz pozycji z `type: fan`. Opcja `light_switches` nie dodaje urządzeń do pokoju.
4. W trybie automatycznym obejmują encje `light.*` i przełączniki z `light_switches`, jeśli mają obszar, oraz przełączniki rozpoznane po nazwie. Gniazdka (`device_class: outlet`) i nazwy wskazujące inne urządzenie, np. czajnik, grzejnik lub wentylator, nie są rozpoznawane automatycznie. Filtr nazw nie jest doskonały, więc sprawdź światła w każdym pokoju. Jeśli coś nie jest światłem, wybierz kategorię **Inne**.

**Tablet na ścianie:** na niskim, szerokim ekranie górna część Domu zmniejsza się, żeby karty „Teraz” się zmieściły, jeśli jest na to miejsce. W **Ustawienia → Ten ekran** wybierz dla niej **Dopasuj do ekranu**, **Duża**, **Mała** albo **Ukryta**. Po ukryciu nadal pokazuje się przy zdarzeniu lub alarmie. Możesz też zmienić wielkość wszystkiego od 80% do 120%. W **Karty na Domu** wybierzesz karty „Teraz” i ich kolejność. Każde urządzenie ma własne ustawienia.

Najbliższy odbiór odpadów na Domu włączysz w **Ustawienia → Karty na Domu → Kosze** lub dodając `bins` do listy `overview` w YAML.

**Reset tego ekranu:** otwórz **Ustawienia → Ten ekran → Przywróć domyślne** i stuknij przycisk dwa razy. Reset obejmuje tylko ustawienia tego ekranu: motyw, język, menu, animacje, zakładki, górną część Domu, wielkość i karty na Domu. Jeśli nie możesz otworzyć Ustawień, dopisz `#reset` na końcu adresu pulpitu.

## Konfiguracja

Gdy wpiszesz własną listę `rooms`, karta pokazuje **tylko te encje** — dokładnie tak, jak chcesz.

```yaml
type: custom:aura-domu
weather_entity: weather.home
climate_entity: climate.salon
power_entity: sensor.dom_moc
scenes: [scene.wieczor, scene.film, scene.dobranoc]
rooms:
  - id: salon
    name: Salon
    subtitle: Ciepłe światło. Dobry odpoczynek.
    temperature: sensor.salon_temperatura
    humidity: sensor.salon_wilgotnosc
    lights:
      - {entity: light.salon_sufit, name: Sufit}
      - {entity: switch.salon_lampa, name: Lampa}
    climate:
      - {entity: climate.salon, name: Termostat}
    media:
      - {entity: media_player.salon_tv, name: Telewizor}
    sensors:
      - {entity: binary_sensor.salon_okno, name: Okno, type: window}
```

Więcej przykładów:

| Plik | Co zawiera |
|---|---|
| [`examples/minimal.yaml`](examples/minimal.yaml) | Start bez konfiguracji |
| [`examples/aura-domu.yaml`](examples/aura-domu.yaml) | Pełny pulpit ze wszystkimi zakładkami |
| [`examples/rooms-and-devices.yaml`](examples/rooms-and-devices.yaml) | Pokoje i urządzenia: pralka, suszarka, drukarka 3D, kuweta, karmnik, oczyszczacz |
| [`examples/tabs.yaml`](examples/tabs.yaml) | Ogrzewanie, Energia, Ochrona, Kosze, F1, ukrywanie zakładek |
| [`examples/bins.yaml`](examples/bins.yaml) | Kosze bez integracji (kolor, pierwszy odbiór, co ile dni) |
| [`examples/calendar.yaml`](examples/calendar.yaml) | Zakładka Kalendarz: które kalendarze, nazwy, kolory, ile dni |

## Wszystkie opcje

### Karta
| Opcja | Opis |
|---|---|
| `title` | Nazwa w lewym górnym rogu (domyślnie „Aura domu”). |
| `name` | Imię w powitaniu (domyślnie z konta HA). |
| `weather_entity` | Encja pogody (domyślnie pierwsza znaleziona). |
| `climate_entity` | Termostat na kafelku *Klimat* na stronie Dom. |
| `power_entity` | Chwilowy pobór mocy domu (W lub kW). |
| `price_entity`, `price_cheap`, `price_expensive` | Cena prądu i progi kolorów „tanio / średnio / drogo”. |
| `scenes` | Sceny pod kulą: `scene.x` albo `{entity, name, icon}`. |
| `rooms` | Lista pokoi (niżej). Bez niej — pokoje z obszarów HA. |
| `climate` | Dodatkowe termostaty na zakładce Klimat: `[{entity, name}]`. |
| `heating_page`, `energy_page`, `security_page` | Zakładki Ogrzewanie, Energia, Ochrona — [`examples/tabs.yaml`](examples/tabs.yaml). |
| `football` | Zakładka Piłka nożna (Team Tracker z Marketplace, dawniej HACS). `{team: sensor.x, standings: sensor.y, fixtures: sensor.z}`: ulubiona drużyna oraz encje z tabelą ligi (lista `standings`) i terminarzem (lista `fixtures`). Bez tego Aura znajdzie je sama. Sport, drużynę, spoilery i herby wybierzesz w **Ustawienia → Sport**. |
| `energy_page.devices` | Własna lista urządzeń w zakładce Energia. Bez niej karta pokazuje urządzenia z panelu Energia w Home Assistant. `[]` ukrywa je. Gaz z panelu jest używany, jeśli nie ustawisz `gas_today_kwh` ani `gas_today_m3`. |
| `energy_page.costs` | Opcjonalne `energy_page.costs` zawiera `price`, `currency`, `grid`, `home`, `cost` i `devices`. `costs: false` wyłącza sekcję. Grid i home to identyfikatory statystyk energii. Cost i mapowanie urządzeń wskazują narastające statystyki pieniężne, bez stawek chwilowych i mocy. |
| `energy_page.invert` | Czujniki mocy liczące odwrotnie (np. magazyn, który pokazuje plus przy ładowaniu). To samo co przycisk ⇅ w **Ustawienia → Czujniki energii**, gdzie wybierzesz też czujniki mocy bez YAML. |
| `heating_page.boiler_on_power` | Gdy `boiler:` to czujnik mocy (np. Shelly 1PM), kocioł liczy się jako grzejący dopiero powyżej tylu watów. Domyślnie 30. `pump_name` nadaje wierszowi `pump:` własną nazwę. |
| `bins` | `{calendar, sensor, types, schedule}` — Waste Collection Schedule jest wykrywany sam. **Bez integracji?** Użyj `schedule`: lista koszy z `color`, `type`, `start` (pierwszy odbiór) i `every` (co ile dni) albo `weeks`, albo pojedyncze `dates` — zobacz [`examples/bins.yaml`](examples/bins.yaml). |
| `f1` | Nadpisanie encji F1 Sensor, np. `{led: automation.flagi_f1}`. |
| `calendar` | `{entities, days}` — kalendarze zakładki Kalendarz (`entity`, `name`, `color`), domyślnie wszystkie `calendar.*` oprócz harmonogramu koszy; `days` 1–60 (domyślnie 14); `calendar: false` wyłącza zakładkę. |
| `light_switches` | Przełączniki, które sterują światłem, ale nie są rozpoznawane automatycznie (nie mają w nazwie „światło / lampa / LED” albo to lampa w inteligentnym gniazdku), np. `[switch.sonoff_1, switch.kuchnia_sciana]`. Pokazują się jako światła w swoim obszarze, obok tych rozpoznanych po nazwie. Każdy musi mieć przypisany obszar. Przy własnej liście `rooms` dopisz przełącznik do `lights` w danym pokoju. |
| `security_page` | Własna sekcja Ochrona (`windows`, `motion`, `leaks`, `co`, `locks`, `cameras`, `alarm`…). Dym, czad, gaz i zalanie zawsze włączają stały alarm, nawet jeśli czujnika tu nie ma. Nie dotyczy to czujników ukrytych w Home Assistancie, chyba że je tu wpiszesz. Czujniki `safety` i `tamper` włączają stały alarm tylko wtedy, gdy są tu wpisane. |
| `exclude_lights` | Encje, które nigdy nie mają być światłem ani być sterowane razem ze światłami, np. `[switch.czajnik_led]`. Ma pierwszeństwo przed `light_switches` i `lights` w pokoju. |
| `overview` | Które kafelki „Teraz” pokazać na ekranie Dom i w jakiej kolejności, np. `[lights, climate, covers, security]`; domyślnie `[lights, climate, energy, security, covers]` (kafelki bez danych same się chowają). |
| `home_header` | Domyślna górna część Domu: `auto` (domyślnie, dopasowuje się do niskich, szerokich ekranów), `full`, `compact` albo `hidden`. Wybór w **Ustawienia → Ten ekran** ma pierwszeństwo na danym urządzeniu. |
| `scale` | Domyślna wielkość całej karty w procentach: `80`, `90`, `100` (domyślnie), `110` albo `120`. Wybór w **Ustawienia → Ten ekran** ma pierwszeństwo na danym urządzeniu. |
| `room_menu` | Ustaw `true`, aby pokazać szybkie menu na kafelkach pokoi (domyślnie wyłączone). Stuknięcie małej ikony albo przytrzymanie żarówki otwiera okrągłe menu świateł, temperatury lub rolet. Nigdy nie ma w nim bram, drzwi, zamków ani nierozpoznanych napędów. Wybór w **Ustawienia → Ten ekran** ma pierwszeństwo na danym urządzeniu. |
| `hidden_tabs` | Ukryte zakładki: `rooms`, `climate`, `heating`, `covers`, `media`, `weather`, `calendar`, `energy`, `security`, `persons`, `bins`, `f1`, `football`. |
| `media_pins` | Odtwarzacze domyślnie przypięte do Domu, np. `[media_player.radio_kuchnia]` (najwyżej 3). Wybór w zakładce Multimedia ma pierwszeństwo na danym urządzeniu. |
| `tab_order` | Domyślna kolejność zakładek, np. `[energy, rooms, climate]`. Pozostałe zakładki są dalej w zwykłej kolejności. Dom jest zawsze pierwszy, a Ustawienia ostatnie. Wybór w **Ustawienia → Zakładki w menu** ma pierwszeństwo na danym urządzeniu. |
| `event_entities` | Własne zdarzenia na kuli: `{sensor.x: {to: "done", title: "…", text: "…"}}`. |
| `nav` | Układ menu: `top` (domyślnie), `side` (pasek z ikonami po lewej, od 760 px szerokości) albo `bottom` (dolny pasek na telefon z „Więcej”). Każde urządzenie może to zmienić w **Ustawienia → Menu**. |
| `nav_bottom` | Cztery zakładki dolnego paska, np. `[home, rooms, heating, energy]`; reszta jest pod „Więcej”. |
| `air_quality` | `{entities: [...]}` — czujniki jakości powietrza na zewnątrz dla zakładki Pogoda; domyślnie wykrywane z GIOŚ, Airly, Nettigo Air Monitor, Sensor.Community, WAQI, AirVisual, OpenWeatherMap…; `false` wyłącza. |
| `idle_animations` | Po ilu sekundach bez dotyku zatrzymać animacje w pętli (domyślnie `120`; `0` = zawsze w ruchu; `false` = bez animacji w pętli). Dotyk, dzwonek albo alarm je budzi. Na danym urządzeniu można to zmienić w **Ustawienia → Animacje**. |
| `persons` | Zakładka **Osoby**: lista `{entity, name, battery, battery_state, location, health}`; każde pole poza `entity` jest opcjonalne i wykrywane z aplikacji Companion; `false` wyłącza zakładkę. Domyślnie lista `people` albo wszystkie `person.*`. |
| `persons_header` | Góra zakładki Osoby: `auto` (domyślnie: *W domu 2/6* z chipem *W domu: …* i przygaszonym *Poza domem: …*, skrócone np. *Anna, Ben +4*), `summary` (sama liczba) albo `none` (bez obrazka). Wybór z koła zębatego obok tytułu wygrywa na danym ekranie. |
| `persons_address` | `true` pokazuje ulicę i miasto na kartach Osób. Domyślnie wyłączone; także w Ustawienia → Dom i domownicy. |
| `persons_since` | `true` dopisuje na kartach Osób, od kiedy osoba jest w danej strefie (*Poza domem od 08:25*). Domyślnie wyłączone. |
| `people` | Domownicy do chipu na ekranie Dom (*W domu 3/4*) i na zakładce Ochrona; domyślnie wszystkie `person.*`; `people: false` je ukrywa. |
| `language` | `pl`, `en`, `de`, `ro`, `nl`, `fr`, `cs`, `sv`, `it`, `el` albo `da`. Domyślnie język z profilu użytkownika HA, a gdy nie jest dostępny, `en`. Wybór w **Ustawienia → Język** na danym urządzeniu ma pierwszeństwo. |
| `labels` | Opcjonalne tłumaczenia własnych nazw i opisów, np. `labels: {en: {Salon: Living room}}`. Kluczem jest dokładny oryginalny napis. Bez wpisu karta pokazuje oryginał. |
| `load_font` | `false` wyłącza font Inter Tight z Google Fonts. |

### Koszty energii
Otwórz **Energia → Ustawienia kosztów energii**, aby wpisać stałą cenę za kWh, walutę i opcjonalne identyfikatory poboru z sieci, zużycia domu lub narastającego kosztu. Aura automatycznie odczytuje skonfigurowane źródła sieci w HA Energy. Zapisane statystyki kosztu HA oraz jawnie wskazane statystyki mają pierwszeństwo przed szacunkiem. Cenę dynamiczną, np. Octopus Agile, Aura pokazuje, gdy odczyt jest dostępny. Nie wycenia nią wcześniejszego zużycia.

Sekcja pokazuje odczyty za dziś i od początku miesiąca. Średnia dzieli koszt przez dni kalendarzowe łącznie z bieżącym dniem. Podsumowanie dotyczy kosztu poboru z sieci, bez rozliczania eksportu i osobno naliczanych opłat stałych. Szacunek ze stałej stawki zakłada jej obowiązywanie przez cały okres. Koszty urządzeń widnieją oddzielnie, gdy istnieje odpowiednia narastająca statystyka pieniężna. Brak odczytu lub niezgodne waluty pokazują kreskę.

### Ilustracje zakładek i piktogramy pokojów
Kołem zębatym obok tytułu zakładki wybierz **Duży**, **Mały** lub **Ukryty**. Wybór zapisuje się na tym ekranie osobno dla każdej zakładki. **Ochrona → Dostosuj** ma osobną opcję ilustracji. Brak odczytu w Ochronie jest oznaczony jako niepełne dane. Piktogram pokoju dobierany jest według nazwy.

**Ustawienia przetrwają aktualizację.** Ustawienia Aury (na koncie HA albo na tym ekranie) i YAML pulpitu zostają. Aktualizacja podmienia tylko `aura-domu.js`, więc nie zmieniaj tego pliku ręcznie: zmiany wpisuj w YAML albo w Ustawieniach.

Przy instalacji przez Marketplace (dawniej HACS) zaktualizuj tam Aurę i odśwież pulpit. Przy instalacji ręcznej podmień plik modułu i zmień adres zasobu na `/local/aura-domu.js?v=0.19.3`. Zachowaj dotychczasowy YAML i ustawienia przeglądarki.

### Pokój (`rooms[]`)
| Opcja | Opis |
|---|---|
| `id`, `name`, `subtitle` | Identyfikator (adres `#pokoje/id`), nazwa i podpis. |
| `temperature`, `humidity` | Czujnik albo `climate.*` (bierze `current_temperature`), albo `encja#atrybut`. |
| `lights` | `{entity, name, type}` — `type: fan` = pokazane, ale nieliczone jako światło. |
| `sockets` | `{entity, name, power}` — gniazdka: włącz / wyłącz i pobór mocy (`power` albo czujnik mocy tego samego urządzenia). Bez tej opcji Aura dodaje gniazdka znalezione w obszarze HA o tym samym id albo nazwie (bez tych już wpisanych w `rooms`); `sockets: []` to wyłącza. |
| `climate` | `{entity, name, note}` — termostaty i klimatyzacje. |
| `media` | `{entity, name, volume_entity, speaker}` — odtwórz / pauza i głośność. |
| `covers` | `{entity, name, type}` — pozycja i ▲ ■ ▼ według możliwości encji. Dla wejścia lub wjazdu użyj `type: gate`, `garage` albo `door`. Używaj `type: shade` **tylko** dla rolety, której karta nie rozpoznaje. Nigdy nie ma to pierwszeństwa przed klasą bramy, garażu lub drzwi z Home Assistanta ani przed listą `locks`. |
| `floor` | Nazwa piętra do grupowania na zakładce Pokoje (w trybie automatycznym z piętra obszaru HA). |
| `cameras` | `{entity, name}` — podgląd z kamery (odświeżany co 30 s); stuknięcie otwiera obraz na żywo. Także w `security_page.cameras` jako `entity`. |
| `sensors` | `{entity, name, type}` — `type`: `window`, `leak`, `motion`, `co`, `battery`, `pm`, `aq`. |
| `devices` | `{type, name, status, …}` — `type`: `washer`, `dryer`, `dishwasher`, `vacuum`, `printer`, `purifier`, `pet_feeder`, `litter_box` (`vacuum` bierze encję `vacuum.*` i pokazuje Sprzątaj / Wstrzymaj / Do stacji według możliwości robota); dowolne pola z encjami (`remaining`, `progress`, `filter`…) pokazują się jako wiersze; `switches`, `problems` i przyciski (`pause`, `resume`, `stop`, `feed`, `clean`, `power`, `light`). |

## Pulpit na cały ekran
Bez paska HA i menu bocznego — jak na zrzutach. Zainstaluj [kiosk-mode](https://github.com/NemesisRE/kiosk-mode) z Marketplace (dawniej HACS) i dodaj na górze YAML pulpitu:
```yaml
kiosk_mode:
  kiosk: true
```
Do ustawień HA wchodzisz wtedy z zakładki **Ustawienia** karty. Żeby edytować pulpit, dopisz do adresu `?disable_km&edit=1` albo użyj przycisku „Edytuj pulpit” w Ustawieniach.

## FAQ

**Widzę „Custom element doesn't exist: aura-domu”.** Przeglądarka ma starą wersję w pamięci. Zrób twarde odświeżenie (Ctrl+Shift+R); przy instalacji ręcznej zmień `?v=` w adresie zasobu.

**Nie widzę jakiejś zakładki.** Zakładka bez danych chowa się sama (np. Kosze bez Waste Collection Schedule). Sprawdź też **Ustawienia → Zakładki w menu**.

**Karta pokazuje za dużo albo za mało w pokoju.** W trybie automatycznym bierze encje z obszarów. Skopiuj **Gotową konfigurację**, usuń zbędne i dopisz brakujące — wtedy pokazuje tylko Twoją listę.

**Pogoda pokazuje „pochmurno”, a pada.** Integracje pogody (np. met.no) to prognoza, nie pomiar. Karta bierze opady z prognozy na bieżącą godzinę, ale czujnik deszczu dałby dokładny stan.

**Czy karta coś zmienia w HA sama?** Nie. Steruje tylko tym, co klikniesz. Zmiana trybu ogrzewania wymaga drugiego stuknięcia. Karta nigdy nie zmienia konfiguracji Twojego pulpitu.

## Opinie i propozycje
To wersja beta — każda uwaga pomaga: [zgłoś błąd albo zaproponuj zmianę](../../issues/new/choose). Przy błędzie dołącz wersję karty (konsola przeglądarki pokazuje `AURA-DOMU v…`), wersję HA i fragment konfiguracji — bez haseł i tokenów.

## 💛 Podziękowania
Dziękuję osobom, które pomagają ulepszać Aurę domu:

- **Michael Dias**: za testowanie Aury, znajdowanie błędów, szczegółowe uwagi i świetne pomysły.

## ☕ Wsparcie projektu
Aura domu jest darmowa, a wszystkie funkcje są dostępne dla każdego. Jeśli Ci się podoba, możesz [postawić mi kawę](https://buymeacoffee.com/krystianokris). To całkowicie dobrowolne. Pomysły, zgłoszenia błędów i tłumaczenia pomagają tak samo. Dziękuję!

## Licencja
[MIT](LICENSE)
