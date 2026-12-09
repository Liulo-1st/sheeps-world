# Changelog

## 0.19.3

- PL: **Dansk.** Pełne tłumaczenie na duński, przysłane przez społeczność. Przy duńskim profilu HA karta przełącza się sama.
- EN: **Dansk.** A full Danish translation from the community. With a Danish HA profile the card switches by itself.
- PL: **Daty z czujników** podawane jako tekst (np. 2026-10-15T14:36:42…) są pokazywane czytelnie: dziś sama godzina, inny dzień data i godzina.
- PL: **Ikona urządzenia:** w oknie urządzenia można wybrać ikonę Aury (36 do wyboru). Aura ma własne ikony w jednym stylu i nie używa ikon z HA.
- PL: **Kafelek Piłki na Domu** ma swój rysunek.
- EN: **Dates from sensors** sent as text (for example 2026-10-15T14:36:42…) now show in a readable way: only the time for today, the date and time for other days.
- EN: **Device icon:** choose an Aura icon in the device window (36 to pick from). Aura has its own icons in one style and doesn't use HA icons.
- EN: **The Football tile on Home** has its own drawing.
- PL: **Zakładka Osoby** (od społeczności): gdzie jest każdy domownik, bateria telefonu i ładowanie, opcjonalnie odczyty zdrowia (YAML). Dane z aplikacji Home Assistant na telefonie. **Adres jest domyślnie ukryty**; włączysz go w Ustawienia → Dom i domownicy.
- EN: **People tab** (from the community): where each person is, phone battery and charging, optional health readings (YAML). Data from the Home Assistant app on the phone. **The address is hidden by default**; turn it on in Settings → Home and household.
- PL: **Nowy obszar z HA** (jeszcze bez urządzeń) jest na liście pokoi w oknie urządzenia. Po przeniesieniu urządzenia pokój pojawia się w Aurze.
- EN: **A new HA area** (still without devices) is in the room list in the device window. Move a device there and the room shows in Aura.
- PL: **„Zeruj naliczanie”** w ustawieniach kosztów nie zwija już okna, więc od razu widać „Stuknij ponownie, aby wyzerować”.
- EN: **"Reset counting"** in the energy cost settings no longer closes them, so "Tap again to reset" shows right away.
- PL: **Nowe rysunki:** czytelniejsze Wejście, Światła i Ochrona na Domu oraz nowe piktogramy pokoi: Biuro, Pokój dziecka, Balkon / Taras, Kotłownia, Strych i Siłownia.
- EN: **New drawings:** clearer Entrance, Lights and Security on Home, and new room pictures: Office, Kids room, Balcony / Terrace, Boiler room, Attic and Gym.
- PL: Dziękuję wszystkim za sugestie i zgłoszenia!
- EN: Thank you all for your suggestions and reports!

## 0.19.2

- PL: **Zegar 12 / 24 h.** Domyślnie jak w profilu użytkownika HA; w Ustawieniach → Ten ekran można wybrać 24 h albo 12 h (AM/PM) na danym urządzeniu. Dotyczy zegara i wszystkich godzin w Aurze.
- PL: **Włączniki światła** nazwane od pomieszczenia (np. „Kuchnia”) trafiają do świateł, gdy model urządzenia w HA to np. „Wall Switch”, „Light Switch” albo „Dimmer”.
- EN: **12 / 24 h clock.** By default it follows your HA user profile; in Settings → This screen you can choose 24 h or 12 h (AM/PM) on each device. It covers the clock and all times in Aura.
- EN: **Light switches** named after a room (for example "Kitchen") now show as lights when the HA device model is for example "Wall Switch", "Light Switch" or "Dimmer".
- PL: Dziękuję wszystkim za sugestie i zgłoszenia!
- EN: Thank you all for your suggestions and reports!

## 0.19.1

- PL: **Nowy wykres cen prądu:** 24 zaokrąglone słupki godzinowe (dane co 15 i 30 min są uśredniane), przełącznik Dzisiaj / Jutro, „Aktualna cena” w kolorze, przerywana linia „Teraz”, najniższa i najwyższa cena na dole.
- PL: **Gniazdka:** przy dwóch czujnikach mocy Aura pomija „zużycie własne” gniazdka i bierze właściwy pobór. W oknie gniazdka można też wybrać czujnik mocy ręcznie.
- EN: **New electricity price chart:** 24 rounded hourly bars (15 and 30 minute data is averaged), a Today / Tomorrow switch, the current price in colour, a dashed "Now" line, the lowest and highest price at the bottom.
- EN: **Sockets:** with two power sensors, Aura skips the plug's own consumption and uses the real power use. You can also choose the power sensor in the socket window.
- PL: Dziękuję wszystkim za sugestie i zgłoszenia!
- EN: Thank you all for your suggestions and reports!

## 0.19.0

- PL: **Piłka nożna.** Nowa zakładka obok F1: najbliższy mecz z odliczaniem i rysunkiem stadionu, wynik na żywo z minutą, ostatni wynik, forma (W/R/P) z historii HA, tabela ligi wokół ulubionej drużyny i terminarz. Dane z darmowej integracji Team Tracker (HACS, ESPN). Tabela i terminarz z dowolnej integracji, która je podaje (np. Soccer Live), albo z encji w `football`. Drużyny mają tarcze Aury z inicjałami i kolorami; logo z integracji jest opcją.
- PL: **Ustawienia → Sport:** F1, piłka nożna, oba albo ukryte; ulubiona drużyna; tryb bez spoilerów; herby. Opcjonalny kafelek meczu w „Teraz” na Domu.
- EN: **Football.** A new tab next to F1: the next match with a countdown and a stadium drawing, the live score with the minute, the last result, form (W/D/L) from HA history, the league table around your favourite team, and fixtures. Data from the free Team Tracker integration (HACS, ESPN). The table and fixtures come from any integration that provides them (for example Soccer Live) or from entities set in `football`. Teams get Aura shields with initials and colours; logos from the integration are optional.
- EN: **Settings → Sport:** F1, football, both or hidden; favourite team; spoiler-free mode; badges. An optional match tile in "Now" on Home.
- PL: Dziękuję wszystkim za sugestie i zgłoszenia!
- EN: Thank you all for your suggestions and reports!

## 0.18.10

- PL: **Ελληνικά.** Pełne tłumaczenie na grecki, przysłane przez społeczność jako pull request. Wybór w Ustawieniach → Język, a przy greckim profilu HA karta przełącza się sama.
- PL: **Koszty energii z własnych czujników.** Ustawienia kosztów energii: wskaż czujniki z HA dla kosztu dnia, kosztu miesiąca i prognozy rachunku (np. z opustem albo z własnej taryfy). Aura pokaże je zamiast własnego wyliczenia, a prognoza pojawi się na karcie kosztów. Zapis na koncie HA.
- PL: **Prostsze ustawienia kosztów:** stała cena bez wpisanej waluty używa waluty z Home Assistant; „zł” jest rozpoznawane jako PLN.
- EN: **Ελληνικά.** A full Greek translation from the community, sent as a pull request. Choose it in Settings → Language; with a Greek HA profile the card switches by itself.
- EN: **Energy costs from your own sensors.** In the energy cost settings, choose HA sensors for today's cost, this month's cost and a bill forecast (for example with a discount or your own tariff). Aura shows them instead of its own calculation, and the forecast appears on the cost card. Saved to your HA account.
- EN: **Simpler cost settings:** a fixed price without a currency uses the Home Assistant currency; "zł" is recognised as PLN.
- PL: Dziękuję wszystkim za sugestie i zgłoszenia!
- EN: Thank you all for your suggestions and reports!

## 0.18.9

- PL: **Górne menu na komputerze.** Gdy zakładki się nie mieszczą, po bokach pojawiają się strzałki, a kółko myszy przewija pasek w poziomie. Logo „Aura domu” wraca na Dom. Aktywna zakładka jest zawsze cała widoczna. Na telefonie bez zmian.
- PL: **Klimatyzacja:** w trybie bez jednej nastawy (sam nawiew, osuszanie) albo z zakresem od–do karta nie pisze już „wyłączone”, tylko pokazuje tryb albo zakres.
- PL: **Ceny prądu:** rozpoznawane jest też „groszy/kWh”, a ceny w PLN za MWh (np. RCE) są przeliczane na kWh.
- EN: **Top menu on a computer.** When the tabs don't fit, arrows show at the sides and the mouse wheel scrolls the bar sideways. The "Aura domu" logo goes back to Home. The active tab is always fully visible. No change on phones.
- EN: **Air conditioning:** in a mode without a single set point (fan only, dry) or with a from–to range, the card no longer says "off". It shows the mode or the range.
- EN: **Electricity prices:** "groszy/kWh" is recognised too, and prices in PLN per MWh (for example RCE) are converted to kWh.
- PL: **Ustawienia → Dom i domownicy (bez YAML).** Szybkie akcje pod kulą: sceny, skrypty, światła i przełączniki, w wybranej kolejności. Pokoje na Domu: które i w jakiej kolejności (zakładka Pokoje pokazuje wszystkie). Domownicy: np. bez konta technicznego. Kalendarze do zakładki Kalendarz i ukrywanie wydarzeń ze słowami (np. urodziny). Ikona każdej szybkiej akcji do wyboru. Kosze z dowolnego kalendarza HA. Temperatura na zewnątrz z własnego czujnika zamiast prognozy. Zapis na koncie HA.
- PL: **Okno urządzenia:** „Tylko podgląd” chowa przyciski i blokuje polecenia z Aury. „Nie licz w ocenie Ochrony” pomija błędnie wykryty czujnik w stanie domu, a urządzenie dalej jest widoczne w pokoju. „Ukryj w Aura domu” działa jak dotąd.
- EN: **Settings → Home and household (no YAML).** Quick actions under the orb: scenes, scripts, lights and switches, in your order. Rooms on Home: which ones and in what order (the Rooms tab shows all). Household: for example without a technical account. Calendars for the Calendar tab, and hiding events with chosen words (for example birthday). A chosen icon for each quick action. Bins from any HA calendar. Outdoor temperature from your own sensor instead of the forecast. Saved to your HA account.
- EN: **Device window:** "View only" hides the buttons and blocks commands from Aura. "Don't count in Security status" leaves a wrongly detected sensor out of the home status, while the device still shows in its room. "Hide in Aura domu" works as before.
- PL: **Gniazdka:** Aura rozpoznaje też gniazdka nazwane od sprzętu (np. „Lodówka”) po modelu urządzenia w HA, np. „Zigbee smart plug”, „Smart Plug”, TS011F.
- EN: **Sockets:** Aura also finds plugs named after what they power (for example "Fridge") by the device model in HA, for example "Zigbee smart plug", "Smart Plug", TS011F.
- PL: Dziękuję wszystkim za sugestie i zgłoszenia!
- EN: Thank you all for your suggestions and reports!

## 0.18.8

- PL: **Energia na Domu: zużycie z wielu taryf.** Pod mocą karta pokazuje zużycie, np. „278,5 kWh · w tym miesiącu”. Automatycznie sumuje liczniki miesięczne (utility_meter) jednego licznika ze wszystkimi taryfami. W Ustawieniach → Czujniki energii → „Zużycie na karcie Energia” można dodać i usunąć pojedyncze czujniki. Sumowane są tylko kWh z tego samego okresu, a grupa i jej składowe nie są liczone dwa razy. Poprawka: licznik kWh z „taryfą” w nazwie nie jest już brany za cenę prądu.
- PL: **Gniazdka w pokojach.** Nowa sekcja „Gniazdka”: włącz / wyłącz i pobór mocy, gdy gniazdko ma czujnik. Aura wykrywa gniazdka (klasa outlet albo nazwa plug, socket, gniazdko) w obszarach HA, także dla pokoi z własnej listy `rooms` (obszar o tym samym id albo nazwie), ale nie światła i nie przełączniki ustawień urządzeń (LED, blokada, ochrona). Kategoria „Gniazdko” w oknie urządzenia dodaje inny przełącznik, a „Inne” albo „Ukryj” chowa gniazdko. Pokój bez gniazdek nie ma tej sekcji.
- PL: **Wykres cen prądu na zakładce Energia.** Ceny na dziś i jutro z Nord Pool, Octopus Energy, Energi Data Service, ENTSO-e, Amber i podobnych integracji: cena teraz, min. i maks., pionowa linia „Teraz” i delikatne kolory tanich, zwykłych i drogich godzin. Przedziały 15, 30 i 60 minut, ceny ujemne i strefa czasowa HA. Bez cen na jutro pokazuje tylko dziś. Wybór encji albo ukrycie w Ustawieniach → Czujniki energii. Bez ApexCharts.
- EN: **Energy on Home: usage from several tariffs.** Under the power, the card shows usage, for example "278.5 kWh · this month". By default it adds up the monthly meters (utility_meter) of one meter with all its tariffs. In Settings → Energy sensors → "Usage on the Energy card" you can add and remove single sensors. Only kWh from the same period are added up, and a group and its parts are not counted twice. Fix: a kWh meter with "tariff" in its name is no longer taken for the electricity price.
- EN: **Sockets in rooms.** A new "Sockets" section: on / off and power use when the plug has a power sensor. Aura finds plugs (outlet class, or plug, socket in the name) in HA areas, also for rooms from your own `rooms` list (the area with the same id or name), but not lights and not device settings switches (LED, child lock, protection). The "Socket" category in the device window adds another switch, and "Other" or "Hide" removes a plug. A room without plugs has no such section.
- EN: **Electricity price chart on the Energy tab.** Prices for today and tomorrow from Nord Pool, Octopus Energy, Energi Data Service, ENTSO-e, Amber and similar integrations: the price now, min and max, a vertical "Now" line, and soft colours for cheap, normal and expensive hours. 15, 30 and 60 minute slots, negative prices and the HA time zone. Without tomorrow's prices it shows only today. Choose the entity or hide the chart in Settings → Energy sensors. No ApexCharts needed.
- PL: **Instrukcja instalacji: Marketplace (dawniej HACS).** Od Home Assistant 2026.11 HACS jest wbudowany jako Marketplace (Ustawienia → Marketplace → Zainstaluj). README PL i EN opisują teraz oba sposoby: Marketplace w nowym HA i HACS w starszym. Dodana uwaga, że po aktualizacji HA Aura zainstalowana przez HACS przechodzi do Marketplace sama. Sama karta się nie zmienia.
- EN: **Install guide: Marketplace (formerly HACS).** Since Home Assistant 2026.11, HACS is built in as Marketplace (Settings → Marketplace → Install). The English and Polish READMEs now cover both: Marketplace on new HA and HACS on older HA. A note says that Aura installed with HACS moves to Marketplace by itself after the HA update. The card itself does not change.
- PL: Dziękuję wszystkim za sugestie i zgłoszenia!
- EN: Thank you all for your suggestions and reports!

## 0.18.7

- PL: **Svenska i Italiano.** Pełne tłumaczenia na szwedzki i włoski, przysłane przez społeczność jako pull requesty. Wybór w Ustawieniach → Język, a przy szwedzkim albo włoskim profilu HA karta przełącza się sama. Dziękuję @yeager (szwedzki) i @szagari (włoski)!
- EN: **Svenska and Italiano.** Full Swedish and Italian translations from the community, sent as pull requests. Choose them in Settings → Language; with a Swedish or Italian HA profile the card switches by itself. Thanks to @yeager (Swedish) and @szagari (Italian)!

## 0.18.6

- PL: **Français i Čeština.** Pełne tłumaczenia na francuski (format kanadyjski fr-CA) i czeski, przysłane przez społeczność. Wybór w Ustawieniach → Język, a przy francuskim albo czeskim profilu HA karta przełącza się sama. Dziękuję @DomoSolutionsip (francuski) i @Petekox (czeski)!
- EN: **Français and Čeština.** Full French (Canadian format, fr-CA) and Czech translations from the community. Choose them in Settings → Language; with a French or Czech HA profile the card switches by itself. Thanks to @DomoSolutionsip (French) and @Petekox (Czech)!

## 0.18.5

- PL: **Koszty energii: zerowanie naliczania.** Ustawienia → Koszty energii → „Zeruj naliczanie” (stuknij dwa razy, żeby potwierdzić). Koszt dnia i miesiąca liczy się od tej chwili, a karta kosztów pokazuje „Liczone od: …”. Ceny, czujniki i historia HA zostają bez zmian. „Przywróć pełne okresy” wraca do liczenia od początku dnia i miesiąca.
- PL: **Sieć – moc** przyjmuje teraz do 10 czujników (wcześniej 4, bez technicznego powodu). Każdy można dodać i usunąć osobno.
- PL: **Pobór domu:** każde stuknięcie w czujnik od razu go dodaje albo usuwa i zapisuje. Można dodać wiele czujników (do 10) bez usuwania poprzednich, a zamknięcie okna niczego nie gubi. Grupa i jej składowe nadal nie są liczone dwa razy.
- EN: **Energy costs: reset.** Settings → Energy costs → "Reset counting" (tap twice to confirm). Today's and this month's cost count from that moment, and the cost card shows "Counted from: …". Prices, sensors and HA history stay unchanged. "Restore full periods" goes back to counting from the start of the day and month.
- EN: **Grid power** now takes up to 10 sensors (before 4, with no technical reason). Each one can be added and removed on its own.
- EN: **Home use:** each tap on a sensor adds or removes it and saves at once. You can add many sensors (up to 10) without removing the earlier ones, and closing the window loses nothing. A group and its parts are still not counted twice.

## 0.18.4

- PL: **Energia: Dom i Sieć w „Przepływie energii”.** Kafelek Dom bierze teraz te same czujniki co „Pobór domu” w Ustawieniach (jeden albo suma kilku, bez liczenia grupy dwa razy), a bez nich czujnik „Mocy teraz” z konfiguracji. Wcześniej mógł pokazywać 0 W, gdy „Moc teraz” miała prawidłowy odczyt. Suma gniazdek nie jest już traktowana jako pobór z sieci: bez czujnika sieci kafelek Sieć pokazuje „—”, a nie fikcyjne 0 W. Prawdziwy odczyt 0 W zostaje. Przy falowniku (PV albo magazyn) sieć jest wyliczana jak wcześniej.
- EN: **Energy: Home and Grid in "Energy flow".** The Home tile now uses the same sensors as "Home use" in Settings (one, or the sum of several without counting a group twice), and without them the "Power now" sensor from the configuration. Before, it could show 0 W while "Power now" had a correct reading. A sum of smart plugs is no longer treated as power from the grid: with no grid sensor the Grid tile shows "—", not a made-up 0 W. A real 0 W reading stays. With an inverter (solar or battery), grid power is worked out as before.

## 0.18.3

- PL: **Temperatura domu.** Ustawienia → Temperatura domu: termostat (jak dotąd), jedno pomieszczenie, średnia wszystkich albo średnia wybranych pomieszczeń. W ostatnim trybie zaznaczasz pomieszczenia na liście, np. bez balkonu i piwnicy. Pominięte pomieszczenie nadal widać w Pokojach i Klimacie. Bez YAML, zapis na koncie HA.
- PL: **Kafelek Klimat bez termostatu** pokazuje teraz temperaturę pomieszczeń i ich liczbę zamiast kreski i „Brak termostatu”. Wybrane pomieszczenie pokazuje swoją nazwę. W trybie średniej nie ma przycisków −/+. Kafelek, pigułka na Domu i nagłówek Klimatu liczą to samo. Niedostępne i błędne odczyty są pomijane, działa °C i °F. Z termostatem wszystko działa jak wcześniej.
- PL: **Nederlands.** Pełne tłumaczenie na holenderski, z holenderskim formatem dat i liczb. Wybór w Ustawieniach → Język, a przy profilu HA po holendersku (nl, nl-BE) karta przełącza się sama.
- EN: **House temperature.** Settings → House temperature: thermostat (as before), one room, the average of all rooms, or the average of selected rooms. In the last mode you tick rooms in a list, for example without the balcony and the cellar. A room left out of the average still shows in Rooms and Climate. No YAML, saved to your HA account.
- EN: **Climate tile without a thermostat** now shows the room temperature and the number of rooms instead of a dash and "No thermostat". A single chosen room shows its name. In average mode there are no −/+ buttons. The tile, the pill on Home and the Climate header use the same numbers. Unavailable and invalid readings are skipped, and °C and °F both work. With a thermostat, everything works as before.
- EN: **Nederlands.** A full Dutch translation with Dutch dates and numbers. Choose it in Settings → Language; with a Dutch HA profile (nl, nl-BE) the card switches by itself.
- PL: **Poprawka:** przycisk „Edytuj” przy poborze domu w Ustawieniach i komunikat ładowania Kalendarza nie są już po polsku w innych językach. Nowy test pilnuje, żeby każdy tekst miał tłumaczenie.
- EN: **Fix:** the "Edit" button for home use in Settings and the Calendar loading message no longer show in Polish in other languages. A new test makes sure every text has a translation.

## 0.18.2

- PL: Energia wykrywa spójny zestaw czujników mocy i naładowania falownika bez konfiguracji panelu Energia w HA, m.in. Deye przez Solarman. Zachowuje ręczne przypisania i odwracanie kierunku.
- EN: Energy detects a coherent set of inverter power and battery level sensors without a configured HA Energy dashboard, including Deye via Solarman. Manual sensor assignments and direction overrides still take precedence.
- PL: **Pobór domu** może mieć kilka czujników mocy naraz: zaznaczasz je w jednym oknie i nie trzeba usuwać poprzednich. Grupa i jej składowe nie są liczone dwa razy.
- PL: **Ceny prądu w PLN** wyświetlają się jako PLN/kWh albo gr/kWh (wybór w Ustawieniach), a nie w pensach.
- PL: **Koszty energii** są prostsze: statystyki poboru, zużycia domu i narastającego kosztu Aura wykrywa sama, gdy panel Energia HA ich nie ma. Wybierasz je przyciskami, bez wpisywania identyfikatorów. Waluta domyślnie z HA.
- PL: **Klimat:** klimatyzator spoza list pokoi (np. Rotenso), widoczny na Domu, jest też w zakładce Klimat.
- PL: **Pogoda:** prognoza godzinowa i dzienna (np. OpenWeatherMap) ponawia się, gdy HA nie odpowie, a przy braku prognozy jest jasny komunikat zamiast stałego „Czekam…”.
- PL: **Ogrzewanie:** przyciski trybu ma każdy termostat, także główny, a tryby spoza listy (np. `eco_boost`) mają czytelną nazwę.
- PL: **Ukrywanie:** w Ustawieniach → Pokoje i piętra ukryjesz pokój albo całe piętro i pojedyncze żarówki należące do grupy świateł (grupa zostaje). Odtwarzacze ukryjesz jak dotąd w Multimediach („Schowaj w Aura domu”).
- PL: **Aktualizacja zachowuje ustawienia:** wszystko, co ustawiasz w Aurze (Ustawienia, konto HA, ten ekran) i YAML pulpitu, zostaje. Aktualizacja nadpisuje tylko plik `aura-domu.js`, więc ręczne zmiany w nim giną.
- EN: **Home use** can have several power sensors at once: tick them in one window, with no need to remove the previous ones. A group and its parts are not counted twice.
- EN: **Electricity prices in PLN** show as PLN/kWh or gr/kWh (choose in Settings), not in pence.
- EN: **Energy costs** are simpler: Aura finds the grid import, home use and running cost statistics by itself when the HA Energy dashboard has none. You pick them with buttons, with no IDs to type. The currency comes from HA by default.
- EN: **Climate:** an air conditioner that is not in any room list (for example Rotenso) and already shows on Home now also shows in the Climate tab.
- EN: **Weather:** the hourly and daily forecast (for example OpenWeatherMap) retries when HA does not answer, and shows a clear message instead of an endless "Waiting…" when there is no forecast.
- EN: **Heating:** every thermostat has mode buttons, including the main one, and modes outside the usual list (for example `eco_boost`) get a readable name.
- EN: **Hiding:** in Settings → Rooms and floors you can hide a room, a whole floor, and single bulbs that belong to a light group (the group stays). Hide media players as before in Media ("Hide in Aura domu").
- EN: **Updates keep your settings:** everything you set in Aura (Settings, HA account, this screen) and your dashboard YAML stays. An update only replaces the `aura-domu.js` file, so manual edits to that file are lost.

## 0.18.1 — pełna aktualizacja / full update

### Najważniejsze zmiany od 0.17.10 (PL)

- **Koszty energii.** Opcjonalna sekcja pokazuje zużycie domu, dzisiejszy i miesięczny koszt poboru z sieci, średnią dzienną oraz dostępne koszty urządzeń osobno. Skorzystaj ze statystyk HA Energy lub ustaw stałą cenę bez YAML. Szacunki są oznaczone. Bieżąca stawka dynamiczna nie służy do wyceny historii.

- **Wygląd i pokoje.** Piktogramy Pokoi v2 i rysunki na Domu. Większe ilustracje zakładek z danymi na żywo. Wybierz duży, mały lub ukryty nagłówek osobno dla każdej obsługiwanej zakładki.
- **Multimedia.** Nowa zakładka grupuje odtwarzacze w pokojach, wykrywa ich rodzaj i pozwala przypiąć do trzech odtwarzaczy na Domu. Dostępne polecenia zależą od encji w Home Assistant.
- **Energia.** Przepływy sieci, fotowoltaiki i magazynu, stan naładowania, energia dzisiaj i EV. Ustawienia pozwalają przypisać czujniki mocy i odwrócić kierunek. Stawki zachowują jednostki, a brytyjskie progi dotyczą tylko GBP/GBp na kWh.
- **Ochrona.** Interaktywny rysunek pokazuje okna, wejścia, kamery i domowników. Nieznane i niedostępne odczyty są oznaczane. Brak odczytu nie potwierdza zamknięcia okien ani zaryglowania wejść.
- **Dom i ustawienia.** Kafelek Klimat otwiera zakładkę również bez głównego termostatu. Zachowano dostępne wcześniej Kosze na Domu, ustawienia Kalendarza, pełne powitanie i indywidualne nazwy encji. Przełącznik można przypisać do oświetlenia z poziomu ustawień urządzeń.
- **Języki.** Polski, angielski, niemiecki i rumuński. Uzupełniono teksty nowych ilustracji i komunikaty Ochrony.

### Highlights since 0.17.10 (EN)

- **Energy costs.** An optional section shows home consumption, today's and month-to-date grid costs, a daily average and available device costs separately. Use HA Energy statistics or enter a fixed rate without YAML. Estimates are labelled. Current dynamic prices are not applied to past usage.

- **Dashboard and rooms.** New room pictograms and Home artwork. Illustrated, live tab headers can be set to large, small or hidden on supported tabs.
- **Media.** A dedicated room-grouped tab detects player types, supports manual categories and lets you pin up to three players to Home. Available controls follow each Home Assistant entity.
- **Energy.** Grid, solar and battery flows, state of charge, today's energy and EV data. Pick power sensors or invert their direction in Settings. Tariffs retain their units and UK thresholds apply only to GBP or GBp per kWh.
- **Security.** An interactive house illustration shows windows, entrances, cameras and residents. Unknown and unavailable readings are flagged. Missing readings cannot confirm closed windows or locked entrances.
- **Home and settings.** The Climate card opens without a main thermostat. Bins on Home, Calendar preferences, full greeting names and individual entity names are retained. Switches can be assigned as lights in device settings.
- **Languages.** Polish, English, German and Romanian, including the new illustration and Security messages.

### Szczegóły techniczne i wcześniejsze zmiany włączone do wydania


- Dom zachowuje opcjonalne Kosze i ustawienia z 0.17.10. Kafelek Klimat otwiera zakładkę także bez termostatu. Energia zachowuje jednostkę taryfy, a progi cenowe dotyczą tylko GBP i pensów.
- Home retains the existing optional Bins card and existing settings from 0.17.10. The Climate card opens without a thermostat. Energy retains the tariff unit and applies price thresholds only to GBP and pence.

- Powitanie na Domu wyświetla pełną nazwę z konta HA albo pełną nazwę ustawioną w konfiguracji karty.

**Kosze na Domu**
- W **Ustawienia → Karty na Domu** włącz kafelek Kosze i ustaw jego pozycję w sekcji „Teraz”. Pokazuje najbliższy odbiór z istniejącego harmonogramu i otwiera zakładkę Kosze.

**Bins on Home (EN)**
- Go to **Settings → Home screen cards** to enable and reorder the Bins card in Now. It shows the next collection from your existing schedule and opens the Bins tab.

**Kalendarz**
- Przełącznik **Ustawienia → Kalendarz → Ukryj szczegóły wydarzeń** zostawia nazwę, datę i godziny wydarzenia. Wybór jest zapamiętywany w przeglądarce. ([#7](https://github.com/krystianokris/aura-domu/issues/7))

**Ustawienia**
- Nowy układ karty „Ten ekran”, skróty do sekcji i stała ikona Ustawień obok przełącznika motywu. Istniejące preferencje są zachowane.

**Poprawki: rozpoznawanie urządzeń**
- **Samochody** (Tesla, BMW, Volvo, Kia, Skoda i inne) są rozpoznawane po lokalizacji, liczniku przebiegu i integracji. Ich okna, klapki, zamki, klimatyzacja i czujniki nie trafiają już do pokoi, rolet, ochrony ani temperatury domu. Tesla Powerwall i inne urządzenia producentów aut, które nie są autem, zostają.
- **Rolety a bramy:** zakładka Rolety i przyciski „Otwórz / Zamknij wszystkie” obejmują tylko osłony (roleta, zasłona, żaluzja, okiennica). Brama bez typu urządzenia rozpoznana po nazwie trafia do „Zamki i bramy” z podwójnym stuknięciem. Markizy i okna dachowe zostają w pokoju, ale bez „otwórz wszystkie”. Cover bez typu, nazwy i pozycji nie jest już traktowany jak roleta.
- Cover bez typu urządzenia i bez rozpoznanej nazwy (także nazwy i modelu urządzenia, np. IKEA FYRTUR) nie jest już zgadywany jako roleta, bo brama też bywa sterowana pozycją. Zostaje w pokoju jako „inne” i jest na liście „Do sprawdzenia”. Kafelek covera, lista i polecenia używają tego samego rodzaju urządzenia: brama rozpoznana po nazwie także na kafelku w pokoju otwiera się dopiero po drugim stuknięciu. W trybie Dostosuj karta nie wysyła żadnych poleceń, także przy stuknięciu w trakcie animacji wejścia. Zakładka Rolety i „Otwórz / Zamknij wszystkie” obejmują tylko rolety, także przy własnych `rooms`: markizy, okna dachowe i bramy (także rozpoznane po nazwie) nigdy. Nieznany cover z własnej listy `rooms` zostaje, ale „wszystkie” wymaga wtedy drugiego stuknięcia i podaje jego nazwę. `type: shade` przy pozycji rozstrzyga.
- Własna lista `rooms` działa jak dotąd. Nowa opcja `type` przy coverze (`shade`, `awning`, `window`, `gate`, `door`, `damper`, `other`) pozwala poprawić rozpoznanie.
- **Temperatura pokoju:** karta wybiera czujnik z rankingu, a nie pierwszy z alfabetu:
  - wygrywa czujnik pokojowy mierzący też wilgotność, potem mały czujnik;
  - elektronika (NAS, router, UPS, amplituner, TV, ładowarka, drukarka) i integracje systemowe odpadają;
  - słowa w **nazwie pokoju** („Ground floor…”, „Cinema”) nie wykluczają już czujników;
  - chwilowo niedostępny czujnik pokazuje „—”, zamiast przełączać pokój na inny, a czujnik, który zaczyna pokazywać wartość spoza pokoju (np. 70 °C), od razu ustępuje zapasowemu;
  - brak wartości temperatury (`null`, pusty tekst) to „—”, a nie 0 °C;
  - wilgotność pochodzi z tego samego urządzenia co temperatura.
  - czujniki odkurzaczy, kosiarek, multimediów i ładowarek aut (np. temperatury uchwytu i płytki Tesla Wall Connector) nigdy nie są temperaturą pokoju; model urządzenia (np. „Hue outdoor motion sensor” w garażu) nie wyklucza czujnika.
- **Mapa odkurzacza nie jest kamerą:** Dreame / Mova / Roborock (`camera.…_map`) nie trafiają już do kamer pokoju ani do Ochrony.
- **Kafelek „Klimat” na ekranie Dom** pokazuje `climate_entity`, a bez niego źródło ogrzewania albo pierwszy termostat grzewczy. Nie bierze już pierwszego alfabetycznie klimatyzatora ani klimatyzacji auta.
- **Kamery:** kilka strumieni tej samej kamery to jeden kafelek z najlepszym strumieniem i czytelną nazwą:
  - UniFi Protect „High / Medium / Low resolution channel” i wersja „(insecure)”;
  - Reolink „Clear / Fluent / Snapshots”;
  - „main / sub”.

  Inne kamery tego samego urządzenia, np. kamera paczkowa dzwonka, zostają osobno. `camera_streams: all` przywraca wszystkie strumienie, a kamery wpisane ręcznie w `rooms` się nie zmieniają.

**Ustawienia na wszystkich urządzeniach**
- Nowy kafelek **Ustawienia → Ustawienia Aura domu**. Ustawienia karty (od kolejnego kroku: ukryte, przemianowane i ręcznie wybrane urządzenia) zapisują się na **koncie użytkownika Home Assistanta**. Działają na telefonie, tablecie i komputerze i zmieniają się na żywo na wszystkich ekranach naraz.
- Każdy pulpit ma osobny zapis. Bez połączenia z HA ustawienia zostają w przeglądarce i trafiają do HA przy następnym połączeniu.
- **Kopia ustawień / Wczytaj kopię** przenosi ustawienia na inne konto, np. tabletu na ścianie.
- Karta nadal niczego nie zmienia w konfiguracji pulpitu ani w Home Assistant. Motyw, język, menu i animacje zostają osobne dla każdego urządzenia.
- Zapis nakłada tylko zmienione pozycje na najnowszą wersję z HA, więc zmiana zrobiona w tym czasie na innym urządzeniu nie ginie. Wiadomość z HA, która przyjdzie w trakcie zapisu, nie cofa nowych ustawień. Po błędzie zapis wraca przy następnej zmianie albo po ponownym połączeniu. Zmiany są zapisywane pole po polu, więc nazwa zmieniona na telefonie i ukrycie tego samego urządzenia na tablecie nie kolidują ze sobą. Każdy zapis ma identyfikator, a ustawienia w HA niosą historię ostatnich 20 zapisów. Urządzenie wie więc, czy drugie urządzenie widziało jego zmianę, nawet gdy potwierdzenie z HA przyszło z opóźnieniem. Zmiana nadpisana przez równoczesny zapis jest nakładana ponownie, a późniejsza świadoma zmiana drugiego urządzenia jest przyjmowana. Liczba ponowień jest ograniczona, więc zapisy zawsze się kończą. Gdy dwa urządzenia zapiszą naraz (HA nie ma zapisu warunkowego), karta wykrywa nadpisanie po numerze wersji i zapisuje swoje zmiany jeszcze raz, więc obie zostają. Błąd odczytu z HA przerywa zapis. Kopia w przeglądarce jest osobna dla każdego konta HA, a niezapisane zmiany przeżywają przeładowanie strony. Import i dane z HA są sprawdzane: złe pola i identyfikatory odrzucane, limit 512 KB. Wczytanie kopii najpierw sprawdza jej strukturę (zła kopia niczego nie zmienia), pusta kopia wymaga drugiego stuknięcia, a „Cofnij wczytanie” przywraca poprzedni stan. Zmiany w trakcie zapisu zostają oznaczone jako oczekujące, także gdy strona zamknie się w połowie zapisu.

**Urządzenia w Aura (Entity Manager)**
- W widoku pokoju jest nowy przycisk **Dostosuj**. W tym trybie stuknięcie w urządzenie nie przełącza go, tylko otwiera okno z ustawieniami w Aura:
  - własna nazwa;
  - kategoria: roleta, markiza, okno, brama, drzwi, przepustnica, inne; dla przełączników: światło, wentylator, inne;
  - przeniesienie do innego pokoju;
  - „to nie jest samochód”;
  - strumień kamery;
  - ukryj albo pokaż;
  - przywróć automat;
  - szczegóły w HA.
- W trybie Dostosuj można też wybrać **czujnik temperatury i wilgotności pokoju** z listy kandydatów z bieżącymi odczytami. Pokój pokazuje ukryte urządzenia, żeby dało się je przywrócić.
- **Ustawienia → Urządzenia w Aura:** wyszukiwarka i filtry *Zmienione*, *Ukryte*, *Do sprawdzenia* (covery bez rozpoznanego typu, urządzenia uznane za samochód).
- Ustawienia użytkownika mają pierwszeństwo przed automatem i przed konfiguracją YAML, ale niczego w niej nie zmieniają. Działają też w Ochronie. Ukrycie nie wyłącza ani nie zmienia urządzenia w Home Assistant.

**Energia: fotowoltaika i magazyny**
- Zakładka Energia sama czyta **ustawienia panelu Energia w Home Assistant**, niezależnie od falownika i integracji (Enphase, SolarEdge, Huawei, Tesla Powerwall…). Nowe kafle **Przepływ energii**:
  - **Dom**: zużycie teraz i dziś;
  - **Sieć**: pobór albo oddawanie teraz, pobrano i oddano dziś;
  - **Fotowoltaika**: moc i produkcja dziś, kilka instalacji razem;
  - **Magazyn energii**: poziom naładowania (kilka magazynów ważonych pojemnością), moc z kierunkiem ładowanie / rozładowanie, energia dziś.
- Kafle pojawiają się tylko dla źródeł, które dom ma. Brak odczytu to „—”, nigdy fałszywe 0. Gdy jedno z kilku źródeł danego rodzaju nie ma czujnika mocy albo statystyki dziennej, suma to „—”, a nie niepełna liczba. Zużycie domu dziś jest liczone tylko wtedy, gdy każde istniejące źródło (także ręczna fotowoltaika) ma dzienną statystykę. Ręczny czujnik zastępuje tylko źródło o tym samym numerze. Zużycie domu jest liczone tylko wtedy, gdy znane są wszystkie składniki. Kierunek przepływu wynika z konwencji HA (także odwrócony znak i para czujników od / do). W, kW i MW są przeliczane.
- „Dziś” pochodzi ze statystyk HA od północy, a nie z odejmowania stanów licznika.
- Ręczne przypisania w `energy_page`: `grid_power`, `solar_power`, `battery_power`, `battery_soc`, `home_power` (także listy).
- Zakładka Energia pojawia się sama, gdy panel Energia w HA jest skonfigurowany. Ekran Dom pokazuje moc domu z panelu Energia, gdy brak `power_entity`, i dopisek „PV 2,4 kW · magazyn 72%”.
- Własna `energy_page` (liczniki, koszty, gaz, woda) działa jak dotąd. Demo ma przykładową fotowoltaikę i magazyn.
- **Animowany diagram przepływu** (gdy dom ma fotowoltaikę albo magazyn):
  - sieć, fotowoltaika, magazyn i dom połączone liniami;
  - kropki płyną w prawdziwym kierunku energii, tym szybciej, im większa moc;
  - brak odczytu to linia przerywana bez ruchu.

  Liczby odświeżają się bez restartu animacji. Animacja zatrzymuje się razem z resztą karty po bezczynności. Wyłączenie: `energy_flow: false`.
- **Samochód elektryczny** (gdy jest w HA):
  - kafel z poziomem baterii, zasięgiem i stanem („ładuje · 7,2 kW”, „podłączony, nie ładuje”);
  - gałąź dom → auto na diagramie;
  - na ekranie Dom dopisek „auto 64% · ładuje”.

  Auto rozpoznawane jest samo (bateria trakcyjna, nie 12 V; moc ładowania; zasięg; stan ładowania). Ładowarki: Easee, Wallbox, myenergi zappi, Ohme, go-e, Tesla Wall Connector, OpenEVSE, OCPP, Zaptec i inne. Auto i ładowarka mają osobne kafle. Karta nie zgaduje, które auto ładuje dana ładowarka: gdy w domu są naraz auta i ładowarki z czujnikami mocy, suma na diagramie to „—”. Dokładną sumę daje ręczna lista `energy_page.ev`, w której każda pozycja to jedno źródło (np. moc z ładowarki). Ta lista w konfiguracji pulpitu ma pierwszeństwo przed ustawieniami konta. Ręcznie: `energy_page.ev: [{name, soc, power, range, charging}]`, wyłączenie: `ev: false`.

**Inne poprawki**
- **Multimedia (0.18.1):** nowa zakładka ze wszystkimi odtwarzaczami według pokoi. Aura sama rozpoznaje telewizor, soundbar, głośnik, radio i amplituner po modelu i nazwie, bo typ z Home Assistant bywa błędny. Rodzaj można zmienić stuknięciem w „Wykryto”. Odtwarzacze, które nie są urządzeniami w domu (aplikacja w telefonie, czujnik integracji, długo niedostępne), są schowane, ale można je pokazać. Głośnik kamery nie trafia do Multimediów. Do 3 odtwarzaczy można przypiąć do Domu: przycisk obok stanu domu włącza lub wstrzymuje odtwarzanie, a przytrzymany otwiera okrągłe menu z przyciskami, które dane urządzenie obsługuje.
- **Ochrona: rysunek domu (0.18.1).** Na górze zakładki, jak w Pogodzie, jest dom w stylu linii, który pokazuje stan na żywo: tarczę alarmu (zielona, złota, czerwona z pulsowaniem), otwarte okna na złoto, drzwi zaryglowane lub otwarte, bramę garażu, domowników przy wejściu i kamery (czerwona kropka przy wykryciu). Stuknięcie w okno, drzwi, domowników albo kamerę przewija do tej sekcji. Wielkość: **Duży / Mały / Ukryty** w „Dostosuj”, osobno na każdym urządzeniu.
- **Ogrzewanie: otwarcie zaworu.** Linia po lewej stronie kafelka pokoju wypełnia się według otwarcia zaworu (złoto, gdy zawór czeka na kocioł, terakota, gdy grzeje), a tekst pokazuje procent. Aura bierze go z termostatu, z encji zaworu tej samej głowicy (np. Shelly BLU TRV) albo, dla grupy termostatów, z najbardziej otwartego zaworu. Można też wskazać encję w `heating_page.rooms[].valve`.
- **Kocioł z czujnikiem mocy** (np. Shelly 1PM jako `boiler:`): kocioł liczy się jako grzejący dopiero od 30 W, bo w spoczynku pobiera kilka watów. Próg zmienisz opcją `boiler_on_power`. Nowa opcja `pump_name` nadaje własną nazwę pompie (np. cyrkulacji ciepłej wody).
- **Energia: kierunek magazynu i sieci.** Nowy kafelek **Ustawienia → Czujniki energii**: wybierasz tam czujniki mocy sieci, paneli, magazynów i domu (kilka instalacji PV i magazynów, zapis na koncie HA), bez YAML. Przycisk ⇅ odwraca kierunek czujnika, który liczy odwrotnie (np. Huawei EMMA pokazywała „ładowanie” przy rozładowaniu). W YAML: `energy_page.invert`.
- **Dom: Ochrona** pokazuje „Zaryglowane”, gdy alarm jest rozbrojony, a zamki i bramy są zamknięte. **Stan domu** (kula) wymienia słabe baterie czujników i czujniki bez odczytu, a pod powitaniem pojawia się o nich krótka informacja. Obrazek stanu domu to teraz domek.
- **Zakładka Ochrona:** kamery są wyżej, a przycisk „Dostosuj” pozwala ustawić kolejność sekcji i ukryć niepotrzebne (np. Domownicy) na tym urządzeniu. Tam też włączysz **kamery na żywo** (strumień z HA, tylko na otwartej zakładce). Baterie czujników: domyślnie tylko słabe, „Pokaż wszystkie” rozwija listę.
- **Kolejność pokoi:** nowy kafelek w Ustawieniach, zapis na koncie HA.
- **Zamki:** zamek, który umie otworzyć drzwi (np. Aqara, Nuki), ma trzeci przycisk **„Otwórz drzwi”**. Jak odblokowanie działa dopiero po drugim stuknięciu.
- **Termostaty:** głowice, podłogówka i inne termostaty (nie klimatyzacja) mają przyciski trybu, np. **Grzanie / Wył. / Auto**, w pokoju i na zakładce Ogrzewanie. Wyłączony termostat można więc włączyć z Aury. Kolory tarczy temperatury: niebieski przy minusie, pomarańczowy przy plusie (wcześniej były odwrócone).
- **Rolety:** jedna równa siatka na piętro, a nazwa pokoju jest na kafelku. Na telefonie mieszczą się dwie mniejsze rolety obok siebie, więc mniej przewijania. Na tablecie nie ma już pustych miejsc przy pokoju z jedną roletą.
- **Szybkie menu pokoju:** światła mają jeden przycisk. Żarówka w rogu zapala i gasi, a przytrzymana otwiera menu świateł, więc pasek na dole nie powtarza już przycisku świateł.
- **Temperatura pokoju i zadana:** czujniki temperatury zadanej, korekty i kalibracji termostatu (np. Tado, Netatmo, Z-Wave) nie są już brane za temperaturę pokoju. Kafelki pokoi na Domu, w Pokojach i w Klimacie pokazują rzeczywistą temperaturę dużymi cyframi, a temperaturę zadaną włączonego termostatu mniejszymi, np. „19,4 °C · cel 21°”.
- **Uwagi testerów:**
  - kamery z głośnikiem (np. UniFi Protect) są widoczne w pokoju i w Ochronie, a ich głośnik nie trafia do Multimediów;
  - gdy czujniki pokoju chwilowo nie odpowiadają, kafelek pokazuje „Brak odczytu” zamiast „Brak urządzeń”, a pokój zostaje w Klimacie z „—”;
  - niedostępne urządzenia są szare, a nie czerwone jak alarm;
  - zamek ma zawsze przyciski „Odblokuj” i „Zablokuj”; odblokowanie nadal wymaga drugiego stuknięcia;
  - przycisk „Dostosuj” jest w prawym górnym rogu nagłówka pokoju;
  - suwak jasności nie wychodzi poza kafelek;
  - w **Ustawienia → Zakładki w menu** można zmienić kolejność zakładek (zapamiętuje ją ten ekran; domyślna z `tab_order`);
  - szybkie menu świateł ma na pasku własną ikonę, inną niż żarówka w rogu;
  - Energia: sieć ma ikonę słupa; gdy znane jest zużycie domu (np. `home_power`), karta liczy moc sieci; stan naładowania magazynów jest liczony jak w panelu Energia HA; bez czujnika mocy sieci pojawia się podpowiedź.
- **Dzwonek (też w 0.17.5):** Wykrycia kamery z dzwonkiem, takie jak pojazd, osoba, ruch, zwierzę, paczka czy dźwięk, nie pokazują już komunikatu „Naciśnięto dzwonek” (#4). Dzwonek jest rozpoznawany po typie `doorbell` albo zdarzeniu `ring` z Home Assistant, np. w UniFi Protect, Ring, Nest, DoorBird i HomeKit. Nazwa z „doorbell”, „dzwonek” lub „visitor” wystarcza tylko wtedy, gdy w HA nie ma żadnej encji z typem `doorbell`. Dzięki temu w UniFi Protect jedno naciśnięcie nie pokazuje się już dwa razy.
- **Temperatura pokoju:** karta najpierw używa czujników temperatury i wilgotności ustawionych dla obszaru w Home Assistant, więc po aktualizacji pokój może pokazać inny czujnik. Bez nich temperatura z czujnika drzwi lub okna jest używana dopiero po zwykłych czujnikach. Wybór w „Dostosuj” i `rooms` w YAML nadal mają pierwszeństwo. W „Dostosuj” widać `entity_id` czujników.
- **Drzwi AGD:** rozpoznane drzwi pralki, suszarki, ekspresu i podobnych urządzeń nie są dodawane automatycznie do Ochrony ani nie liczą się jako otwarte okno. Zostają w pokoju. Niepewne czujniki pozostają w Ochronie. Możesz też dodać wybrane drzwi w `security_page`.
- **Energia:** gaz i urządzenia z panelu Energia w Home Assistant pojawiają się automatycznie z dzisiejszym zużyciem, a urządzenia także z mocą, jeśli jest ustawiona w panelu. Własny gaz i lista `devices` w `energy_page` mają pierwszeństwo. `devices: []` wyłącza listę urządzeń.
- **Szybkie menu w pokojach (do włączenia):** okrągłe menu świateł, temperatury i rolet na kafelkach pokoi. Otwiera je mała ikona albo przytrzymanie żarówki. Włączysz je w **Ustawienia → Ten ekran** albo przez `room_menu: true`. Bram, drzwi, zamków i nierozpoznanych napędów nie ma w tym menu.
- **Przywracanie ustawień tego ekranu:** w Ustawieniach → Ten ekran jest przycisk **„Przywróć domyślne”** (motyw, język, menu, animacje, zakładki; po drugim stuknięciu; ustawienia konta HA bez zmian). Awaryjnie, gdy Ustawień nie widać, wystarczy dopisać `#reset` na końcu adresu pulpitu. Nieprawidłowa zapisana wartość motywu daje motyw automatyczny. (Sugestia z #2)
- **Przełącznik jako światło bez YAML:** w „Dostosuj” albo w Ustawieniach → Urządzenia w Aura wybierz kategorię „Światło”. Gdy karta nie wie, gdzie pokazać urządzenie (własna lista `rooms` albo brak obszaru), prosi o wybór pokoju. Niedokończone ustawienia są na liście „Do sprawdzenia”. Sam wybór pokoju nie robi już światła ze zwykłego przełącznika (np. czajnika), kategoria „Inne” zawsze wyklucza ze świateł, a przeniesione urządzenia zachowują rodzaj z konfiguracji (wentylator, brama).
- **Okienko wyboru w stylu Aury:** język i pokój urządzenia wybiera się w okienku dopasowanym do jasnego i ciemnego motywu, a nie z listy przeglądarki. Można je zamknąć przyciskiem, klawiszem Esc albo stuknięciem obok, a po opcjach poruszać się strzałkami. Długie listy przewijają się w okienku.
- **Niemiecki i pełny rumuński:** karta ma kompletny język niemiecki, a rumuński nie ma już brakujących tekstów. Jeśli profil HA jest po niemiecku i nie ustawiono innego języka karty, przełączy się ona automatycznie. Tryb klimatyzacji „Nawiew” i „Siła nawiewu” mają osobne nazwy. Wcześniej po angielsku oba wyświetlały się jako „Fan speed”.
- **Bramy w Ustawieniach:** klasa bramy, garażu lub drzwi z Home Assistanta ma pierwszeństwo także przed kategorią wybraną w Aurze. Okno urządzenia wyjaśnia wtedy, dlaczego nadal jest chronione. Nierozpoznane urządzenia z własnej listy `rooms` nie są już w poleceniach dla wszystkich rolet, a otwarcie ich lub części samochodu wymaga dwóch stuknięć. Model sterownika, np. „Roller Shutter”, nie wystarcza już do rozpoznania rolety.
- **Przenoszenie urządzeń z `devices`:** karta urządzenia (np. oczyszczacz) przechodzi w całości do nowego pokoju, bez duplikatu. Encja ustawiona jako światło lub wentylator znika z `devices`. Przycisk świateł w pokoju steruje tylko światłami z tego pokoju.
- **Górne menu zostaje widoczne przy przewijaniu:** przykleja się pod nagłówkiem HA i robi się niższe, z przezroczystym tłem. Na telefonie zostają wtedy same zakładki. Menu boczne i dolne bez zmian.
- Obrazki kamer i zdjęcia osób są pokazywane tylko z adresów HA albo http(s). Inne adresy (np. `javascript:`, `data:`) dają „Brak podglądu”.
- Pogoda na telefonie (do 480 px): wiersze prognozy na kolejne dni mieszczą się w ekranie.
- Prognoza pogody wraca po ponownym połączeniu z Home Assistant, a nieudana subskrypcja jest ponawiana.
- Usunięta karta nie zostawia nasłuchów na oknie przeglądarki ani nasłuchu zmiany motywu systemu.
- Pogoda: długie wartości w kafelkach (np. kierunek wiatru) zawijają się zamiast ucinać.
- Błędnie zakodowany adres (np. `#%`) otwiera ekran Dom zamiast błędu.

**Wydajność**
- Zmiana stanu czujnika nie przelicza już od nowa całego domu. Karta podmienia tylko zmienioną wartość, a pokoje, rozpoznawanie urządzeń i automatyczną konfigurację liczy ponownie dopiero wtedy, gdy zmienią się urządzenia, obszary, nazwy albo dostępność encji.
- Poza ekranem Dom karta nie liczy kafelków Dom. Kosze i kalendarz nie przeszukują wszystkich encji przy każdym odświeżeniu.
- Pomiar w demo (komputer, 3000 encji, odświeżenie po jednej zmianie stanu): ekran Dom **16,2 → 3,6 ms**, inne zakładki ok. 2 ms. To ważne dla tabletów na ścianie i dużych instalacji.

**What's new (EN)**
- **Media (0.18.1):** a new tab with all your media players by room. Aura recognises TVs, soundbars, speakers, radios and receivers by model and name, because the Home Assistant device class is sometimes wrong. Tap "Detected" to change the type. Players that are not real devices (a phone app, an integration sensor, or a player unavailable for a long time) are hidden, but you can show them. Camera speakers are not listed. Pin up to 3 players to Home: the button next to the home status plays or pauses, and holding it opens a round menu with the controls that device supports.
- **Security: house picture (0.18.1).** Like the Weather tab, the top of the tab now shows a line drawing of a house with the live state: the alarm shield (green, gold, or red and pulsing), open windows in gold, the door locked or open, the garage gate, people at home by the door, and cameras (a red dot when something is detected). Tap a window, the door, the people or a camera to jump to that section. Size: **Large / Small / Hidden** in "Customise", set separately on each device.
- **Heating: valve opening.** The line on the left of each room tile now fills up to the valve opening (gold while the valve waits for the boiler, terracotta while it heats), and the text shows the percentage. Aura reads it from the thermostat, from the valve entity of the same TRV (for example Shelly BLU TRV), or for a thermostat group, from the most open valve. You can also set the entity in `heating_page.rooms[].valve`.
- **Boiler with a power sensor** (for example a Shelly 1PM as `boiler:`): the boiler counts as heating only above 30 W, because it uses a few watts when idle. Change the limit with `boiler_on_power`. The new `pump_name` option gives the pump your own name (for example hot water circulation).
- **Energy: battery and grid direction.** New tile **Settings → Energy sensors**: pick the power sensors for the grid, solar, batteries and home there (several solar systems and batteries, saved to your HA account), with no YAML. The ⇅ button flips a sensor that counts the other way (for example, Huawei EMMA showed "charging" while discharging). In YAML: `energy_page.invert`.
- **Home: Security** shows "Locked" when the alarm is disarmed and all locks and gates are closed. **Home status** (the orb) lists low sensor batteries and sensors with no reading, and a short note about them appears under the greeting. The Home status picture is now a house.
- **Security tab:** cameras are higher up, and a "Customise" button lets you order the sections and hide the ones you don't need (for example Household) on this device. You can also turn on **live cameras** there (stream from HA, only while the tab is open). Sensor batteries: only low ones by default, "Show all" opens the full list.
- **Room order:** a new tile in Settings, saved to your HA account.
- **Locks:** a lock that can open the door (for example Aqara or Nuki) has a third button, **"Open door"**. Like unlocking, it works only after a second tap.
- **Thermostats:** radiator valves, floor heating and other thermostats (not air conditioners) have mode buttons, for example **Heat / Off / Auto**, in the room and on the Heating tab. You can now turn on a thermostat that is off from Aura. Temperature dial colours: blue next to minus, orange next to plus (they were the wrong way round).
- **Blinds:** one even grid per floor, with the room name on each tile. On a phone, two smaller blinds fit side by side, so there is less scrolling. On a tablet, a room with one blind no longer leaves empty space.
- **Room quick menu:** lights have one button. The bulb in the corner turns lights on and off, and holding it opens the lights menu, so the strip at the bottom no longer repeats the lights button.
- **Room and target temperature:** thermostat setpoint, offset and calibration sensors (for example Tado, Netatmo, Z-Wave) are no longer used as the room temperature. Room tiles on Home, Rooms and Climate show the actual temperature in large digits and the target of a thermostat that is on in smaller digits, for example "19.4 °C · target 21°".
- **Tester feedback:**
  - cameras with a speaker (such as UniFi Protect) now show in the room and in Security, and their speaker is no longer listed under Media;
  - when a room's sensors are briefly unavailable, the tile shows "No reading" instead of "No devices", and the room stays on Climate with "—";
  - unavailable devices are grey instead of red like an alarm;
  - locks always show "Unlock" and "Lock"; unlocking still needs a second tap;
  - the *Customise* button is in the top-right corner of the room header;
  - the brightness slider no longer goes past the edge of the tile;
  - you can change the order of tabs in **Settings → Menu tabs** (saved on this screen; set a default with `tab_order`);
  - the quick light menu has its own icon on the strip, different from the bulb in the corner;
  - Energy: the grid has a pylon icon; if your home consumption is known (for example `home_power`), the card calculates grid power; battery charge is calculated like in the HA Energy dashboard; a tip appears if there is no grid power sensor.
- **Doorbell (also in 0.17.5):** Doorbell camera detections, such as a vehicle, person, motion, animal, package or sound, no longer show "The doorbell was pressed" (#4). Aura now recognises a doorbell press by the `doorbell` device class or the `ring` event type from Home Assistant, for example in UniFi Protect, Ring, Nest, DoorBird and HomeKit. A name with "doorbell", "dzwonek" or "visitor" is only used if no entity in HA has the `doorbell` device class. This also stops one UniFi Protect press from showing twice.
- **Room temperature:** the card first uses the temperature and humidity sensors set for the area in Home Assistant, so a room may show a different sensor after the update. Without them, a door or window sensor is only used after normal room sensors. Your choice in *Customise* and `rooms` in YAML still come first. *Customise* now shows the sensors' entity IDs.
- **Appliance doors:** recognised washer, dryer, coffee maker and similar doors are no longer added to Security automatically or counted as open windows. They stay in their room. If the card is not sure, the sensor stays in Security. You can still add any door in `security_page`.
- **Energy:** gas and individual devices from the Home Assistant Energy dashboard now appear automatically with today's use. Devices also show power if it is set there. Your own gas sensors and `devices` list in `energy_page` come first. Use `devices: []` to turn off the device list.
- **Quick menu in rooms (optional):** a round menu for lights, temperature and blinds on room tiles. Tap a small icon or hold the bulb. Turn it on in **Settings → This screen** or with `room_menu: true`. Gates, doors, locks and unrecognised covers are never in this menu.
- **Reset this screen:** Settings → This screen → *Restore defaults* (theme, language, menu, animations, tabs on this device; tap twice), and an emergency `#reset` at the end of the dashboard URL when Settings can't be reached. Suggested in #2.
- **Use a switch as a light without YAML:** choose the Light category in *Customise* or *Settings → Devices in Aura*. When the card cannot tell where to show the device (your own `rooms`, or no area), it asks you to choose a room. Unfinished setups appear under To check. Choosing only a room no longer turns an ordinary switch (such as a kettle) into a light, the Other category always excludes a device from lights, and moved devices keep their configured type (fan, gate).
- **Pop-up lists in the Aura style:** choose the language and a device's room in a pop-up that matches the light and dark themes, instead of a browser list. Close it with the button, Esc or a tap outside, and use the arrow keys to move between options. Long lists scroll inside the pop-up.
- **German and complete Romanian:** the card now has a full German translation, and Romanian has no missing texts. If your HA profile is in German and no other card language is set, the card switches automatically. The "Fan only" air conditioner mode and "Fan speed" now have separate names. Both were shown as "Fan speed" in English.
- **Gates in Settings:** a gate, garage or door class from Home Assistant also takes priority over the category chosen in Aura. The device window then explains why it is still protected. Unrecognised devices in your own `rooms` are no longer included in commands for all blinds, and opening them or a car part needs two taps. A driver model such as "Roller Shutter" is no longer enough to recognise a blind.
- **Moving devices from `devices`:** the whole device card (such as an air purifier) moves to the new room without a duplicate. An entity set as a light or fan is removed from `devices`. The room light button controls only that room's lights.
- **Energy flow from the Home Assistant Energy dashboard:** home, grid (import/export), solar and home batteries (state of charge weighted by capacity, charging/discharging) now and today, for any inverter brand; tiles only for what you have, “—” instead of a fake zero, no guessed directions. Manual `energy_page` keys `grid_power`, `solar_power`, `battery_power`, `battery_soc`, `home_power`. An animated flow diagram shows the real direction and size of each flow (`energy_flow: false` turns it off). Electric cars and chargers (Easee, Wallbox, zappi, Ohme, go-e, Wall Connector, OCPP…) get a tile with battery, range and charging state, plus a home → car branch; manual `energy_page.ev`, off with `ev: false`.
- **Devices in Aura:** a *Customise* button in each room opens per-device settings (name, category, room, not-a-car, camera stream, hide, reset) and lets you pick the room's temperature and humidity sensor; *Settings → Devices in Aura* has search and Changed / Hidden / To check filters. Settings are saved on your Home Assistant user account (synced across your devices) with backup and restore; nothing is changed in Home Assistant.
- Faster updates on large installations: a state change no longer rebuilds the whole model (3,000 entities: Home screen 16.2 → 3.6 ms per update on desktop).
- Camera streams of one device (UniFi High / Medium / Low, Reolink Clear / Fluent, main / sub) show as a single camera with the best stream; other cameras of the same device (doorbell package camera) stay separate. `camera_streams: all` shows every stream.
- Cars are detected (tracker, odometer, car integrations) and kept out of rooms, blinds, security and home temperature. *Open / close all* only acts on real shades; gates without a device class are recognised by name and need a double tap. New per-cover `type` option.
- Room temperature and humidity come from a ranked sensor choice: room sensors over electronics, room names no longer exclude sensors, and a briefly unavailable sensor shows “—” instead of switching. The Home climate card uses `climate_entity`, then the heating source, never the first A/C or a car.

## 0.17.10 — ustawienia Kalendarza i pełna nazwa w powitaniu

**Kalendarz**
- Opcję **Ukryj szczegóły wydarzeń** znajdziesz teraz w **Ustawienia → Kalendarz**. Przeglądarka zachowuje poprzedni wybór. Po ukryciu szczegółów nadal widać nazwę wydarzenia, datę i godziny. ([#7](https://github.com/krystianokris/aura-domu/issues/7))

**Dom**
- Powitanie pokazuje pełną nazwę z profilu Home Assistant, również gdy składa się z kilku słów. Ręczna nazwa w konfiguracji nadal ma pierwszeństwo.

**Calendar (EN)**
- **Hide event details** is now under **Settings → Calendar**. Your browser keeps your previous choice. With details hidden, the calendar shows the event name, date and time. ([#7](https://github.com/krystianokris/aura-domu/issues/7))

**Home (EN)**
- The greeting shows the full Home Assistant profile name, including multi-part names. A manually configured name still takes precedence.

## 0.17.9 — ukrywanie szczegółów w Kalendarzu

**Kalendarz**

- W Kalendarzu można teraz włączyć **Ukryj szczegóły wydarzeń**. Na liście zostają nazwa wydarzenia, data i godziny. Aura ukrywa lokalizację oraz nazwę kalendarza, która w niektórych integracjach jest adresem e-mail.
- Przeglądarka zapamiętuje wybór. Domyślnie nadal widać pełne szczegóły. ([#7](https://github.com/krystianokris/aura-domu/issues/7))

**Calendar (EN)**

- Turn on **Hide event details** in Calendar to show only the event name, date and time. Aura hides the location and calendar name, which some integrations display as an email address.
- Your browser remembers the choice. Full details are still shown by default. ([#7](https://github.com/krystianokris/aura-domu/issues/7))

## 0.17.8 — wygodniejsze Ustawienia

**Ustawienia**

- W zakładce **Ustawienia** karta „Ten ekran” ma więcej miejsca. Na szerokim ekranie krótsze karty „Pulpit” i „Home Assistant” są jedna pod drugą, po jej prawej stronie.
- Skróty na górze prowadzą bezpośrednio do wyglądu ekranu, kart na Domu, zakładek w menu i gotowej konfiguracji.
- Ikona koła zębatego obok przełącznika motywu otwiera Ustawienia z każdej zakładki. Dotychczasowe preferencje pozostają zapisane.

**Settings (EN)**

- **Settings** gives the “This screen” card more room. On wider screens, the shorter “Dashboard” and “Home Assistant” cards stack next to it.
- Shortcuts at the top jump directly to screen preferences, Home screen cards, menu tabs, and the ready-made configuration.
- The gear next to the theme switch opens Settings from any tab. Your existing preferences are kept.

## 0.17.7 — poprawka nazw encji

**Poprawka**

- Aura domu używa indywidualnej nazwy encji z rejestru Home Assistant. Lampy wyświetlają się jako „Garage Light” i „Parking Light” bez fragmentu nazwy przełącznika.
- Nazwy ustawione w YAML mają pierwszeństwo. Poprawka działa automatycznie po aktualizacji.

**Fix (EN)**

- Aura domu uses the individual entity name from the Home Assistant registry. Lights appear as “Garage Light” and “Parking Light” without part of the switch name.
- Names set in YAML still take priority. The fix applies automatically after updating.

## 0.17.6 — opcjonalny kafelek Kosze na Domu

**Kosze na Domu**
- W **Ustawienia → Karty na Domu** włącz kafelek Kosze i ustaw jego pozycję w sekcji „Teraz”. Pokazuje najbliższy odbiór z istniejącego harmonogramu i otwiera zakładkę Kosze.

**Bins on Home (EN)**
- Go to **Settings → Home screen cards** to enable and reorder the Bins card in Now. It shows the next collection from your existing schedule and opens the Bins tab.

## 0.17.5 — poprawka: wykrycia kamery z dzwonkiem

**Poprawka**
- Wykrycia kamery z dzwonkiem, takie jak pojazd, osoba, ruch, zwierzę, paczka czy dźwięk, nie pokazują już komunikatu „Naciśnięto dzwonek” (#4). Dzwonek jest rozpoznawany po typie `doorbell` albo zdarzeniu `ring` z Home Assistant, np. w UniFi Protect, Ring, Nest, DoorBird i HomeKit. Nazwa z „doorbell”, „dzwonek” lub „visitor” wystarcza tylko wtedy, gdy w HA nie ma żadnej encji z typem `doorbell`. Dzięki temu w UniFi Protect jedno naciśnięcie nie pokazuje się już dwa razy.

**Po aktualizacji sprawdź:** jeśli Twój dzwonek nie ma typu `doorbell`, a inna encja w HA go ma, ustaw go w `event_entities`.

**Fix (EN)**
- Doorbell camera detections, such as a vehicle, person, motion, animal, package or sound, no longer show "The doorbell was pressed" (#4). Aura now recognises a doorbell press by the `doorbell` device class or the `ring` event type from Home Assistant, for example in UniFi Protect, Ring, Nest, DoorBird and HomeKit. A name with "doorbell", "dzwonek" or "visitor" is only used if no entity in HA has the `doorbell` device class. This also stops one UniFi Protect press from showing twice.

**Check after updating:** if your doorbell has no `doorbell` device class but another entity in HA does, add it to `event_entities`.

## 0.17.4 — ważna poprawka bezpieczeństwa: bramy, zamki, światła i alarmy

**Poprawki bezpieczeństwa**
- **Bramy:** brama, garaż lub drzwi bez klasy w Home Assistancie mogły zostać uznane za roletę, także w trybie automatycznym. Mogły wtedy ruszyć przez „Otwórz wszystkie” lub „50%” albo otworzyć się po jednym stuknięciu. Teraz każdy wiarygodny znak bramy ma pierwszeństwo: klasa w HA, lista `locks`, `type: gate`, `garage` lub `door` albo nazwa. Nazwa taka jak „Brama wjazdowa” chroni też wtedy, gdy integracja podaje klasę rolety. Otwarcie bramy wymaga drugiego stuknięcia, a polecenia dla wszystkich rolet i suwak jej nie obejmują. **Urządzenia, których karta nie jest pewna, są chronione tak samo.** Okna, markizy i przepustnice nie ruszają już razem z roletami.
- **Widoczne potwierdzenie:** podczas animacji strony napis „Stuknij ponownie” mógł pojawić się z opóźnieniem, choć karta już czekała na drugie stuknięcie. Dotyczyło to bram i zamków. Teraz pojawia się od razu.
- **Światła:** w trybie automatycznym przełączniki funkcji urządzeń, np. mikrofonu, dźwięku, wyświetlacza, dzwonka lub wykrywania ruchu, nie są już uznawane za światła tylko dlatego, że mają w nazwie „LED”, „light” lub „lampa”. Dotyczy to też przełączników należących np. do klimatyzacji, kamery lub telewizora.
- **Alarmy:** dym, czad, gaz i zalanie zawsze włączają stały alarm na Domu i w Ochronie, nawet jeśli czujnika nie ma w sekcji Ochrona. Nie dotyczy to encji ukrytych w Home Assistancie, chyba że sam dodasz je do Ochrony. Alarm pokazuje nazwę czujnika i przywraca ukrytą górną część Domu.

**Po aktualizacji sprawdź**
- **Rolety:** nierozpoznana roleta bez klasy może zniknąć z zakładki Rolety i poleceń dla wszystkich rolet. Zostanie w swoim pokoju, a jej otwarcie będzie wymagało dwóch stuknięć. Okna, markizy i przepustnice też znikną z tej zakładki, ale w pokoju nadal otworzysz je jednym stuknięciem. **Tylko jeśli to na pewno roleta**, otwórz jej ustawienia w Home Assistancie i w „Pokaż jako” wybierz typ rolety. Przy własnej liście `rooms` możesz zamiast tego dopisać `type: shade`. **Nie używaj tego dla bramy, garażu ani drzwi.**
- **Światła:** jeśli prawdziwa lampa zniknie ze świateł, dodaj ją do `light_switches`. Jeśli masz własną listę `rooms`, filtr jej nie zmienia, więc usuń z `lights` wszystko, co nie jest światłem. `exclude_lights` zawsze ma pierwszeństwo.

Żaden filtr nazw nie daje pełnej pewności. Upewnij się, że bramy, garaże i drzwi mają w Home Assistancie właściwą klasę albo są na liście `locks`.

**Inne**
- Język wybiera się w okienku dopasowanym do wyglądu Aury.
- Na niskich ekranach długie powitanie nie wypycha już kart „Teraz” poza ekran, jeśli mieszczą się w ciaśniejszym układzie.

**Safety fixes (EN)**
- **Gates:** a gate, garage or door without a device class in Home Assistant could be treated as a blind, even in automatic mode. It could then move with "Open all" or "50%", or open with a single tap. Any reliable sign of a gate now takes priority: its HA device class, the `locks` list, `type: gate`, `garage` or `door`, or its name. A name such as "Front gate" also protects it if the integration reports a blind class. Opening a gate needs a second tap, and the commands for all blinds and the position slider never include it. **Devices the card is unsure about are protected in the same way.** Windows, awnings and dampers no longer move with the blinds.
- **Visible confirmation:** during a page animation, "Tap again" could appear late even though the card was already waiting for a second tap. This affected gates and locks. It now appears immediately.
- **Lights:** in automatic mode, switches for device functions, such as a microphone, sound, display, doorbell or motion detection, are no longer treated as lights just because their name contains "LED", "light" or "lamp". This also applies to switches that belong to devices such as an air conditioner, camera or TV.
- **Alarms:** smoke, carbon monoxide, gas and water leaks always show a persistent alarm on Home and in Security, even if the sensor is not in your Security section. Entities hidden in Home Assistant are not included, unless you add them to your Security section. The alarm shows the sensor name and brings back a hidden top section on Home.

**Check after updating**
- **Blinds:** an unrecognised blind without a device class may disappear from the Blinds tab and the commands for all blinds. It stays in its room, and opening it needs two taps. Windows, awnings and dampers also leave this tab, but you can still open them from their room with one tap. **Only if you are sure it is a blind**, open its settings in Home Assistant and choose a blind type under "Show as". If you use your own `rooms`, you can add `type: shade` instead. **Do not do this for a gate, garage or door.**
- **Lights:** if a real lamp disappears from the lights, add it to `light_switches`. If you use your own `rooms`, the filter does not change them, so remove anything that is not a light from `lights`. `exclude_lights` always takes priority.

No name filter is fully reliable. Make sure your gates, garages and doors have the correct device class in Home Assistant or are in the `locks` list.

**Other**
- Choose the language in a pop-up that matches the Aura style.
- On low screens, a long greeting no longer pushes the *Now* cards off the screen if they fit in a tighter layout.

## 0.17.3 — bezpieczniejsze światła, Dom na tablecie i rumuński

**Poprawka bezpieczeństwa**
- W trybie automatycznym przełącznik z „LED”, „lampa” albo „sufit” w nazwie mógł zostać uznany za światło, nawet jeśli był to np. „Czajnik LED”, „Gniazdko LED” lub „Wentylator sufitowy”. „Zgaś wszystkie” mogło go wyłączyć, a przycisk świateł w pokoju wyłączyć **albo włączyć**. Karta nie uznaje już sama za światło przełącznika, który Home Assistant oznacza jako gniazdko (`device_class: outlet`) albo którego nazwa wskazuje inne urządzenie. Filtr nie rozpozna każdej mylącej nazwy, więc sprawdź listę świateł w pokojach i dodaj do `exclude_lights` wszystko, co nie jest światłem.
- **Po aktualizacji:** lampa podłączona do takiego gniazdka może zniknąć ze świateł. Dodaj ją do `light_switches`.
- **Jeśli masz własną listę `rooms`** (np. skopiowaną z „Gotowej konfiguracji”), filtr jej nie zmienia. Usuń z `lights` wszystko, co nie jest światłem.

**Nowości**
- **Dom na tablecie (#2):** na niskim, szerokim ekranie górna część (zegar i kula) zmniejsza się, żeby karty „Teraz” zmieściły się bez przewijania, jeśli jest na to miejsce. W **Ustawienia → Ten ekran** możesz wybrać dla niej: Dopasuj do ekranu, Duża, Mała albo Ukryta (ukryta wraca przy zdarzeniu lub alarmie). Możesz też zmienić wielkość wszystkiego od 80% do 120%. W **Karty na Domu** wybierzesz karty „Teraz” i ich kolejność. Każde urządzenie ma własne ustawienia. Nowe opcje YAML: `home_header` i `scale`.
- **Rumuński i kolejne języki (#2):** karta działa też po rumuńsku, a teksty bez tłumaczenia są po angielsku. Język wybiera się z jednej listy. Jeśli Twój profil HA jest po rumuńsku i nie ustawiono innego języka karty, przełączy się ona automatycznie. Każdy język to plik `i18n/<kod>.json`. Dla tłumaczy są `i18n/TEMPLATE.json` i przewodnik `i18n/README.md`. Plik z błędem zatrzymuje budowanie karty.

**Safety fix (EN)**
- In automatic mode, a switch with "LED", "lamp" or "ceiling" in its name could be treated as a light even if it was, for example, a "Kettle LED", "Socket LED" or "Ceiling fan". "Turn all off" could switch it off, and the room light button could switch it off **or on**. The card no longer treats a switch as a light on its own if Home Assistant marks it as an outlet (`device_class: outlet`) or its name points to another device. The filter cannot catch every misleading name, so check the lights in your rooms and add anything that is not a light to `exclude_lights`.
- **After updating:** a lamp connected to such an outlet may disappear from the lights. Add it to `light_switches`.
- **If you use your own `rooms`** (for example, copied from the ready-made configuration), the filter does not change them. Remove anything that is not a light from `lights`.

**New (EN)**
- **Home on a tablet (#2):** on a low, wide screen, the top section (clock and orb) shrinks so the *Now* cards fit without scrolling if there is enough room. In **Settings → This screen**, choose Fit to screen, Large, Compact or Hidden for the top section (when hidden, it still appears for an event or an alarm). You can also set the size of everything from 80% to 120%. Under **Home screen cards**, choose the *Now* cards and their order. Each device has its own settings. New YAML options: `home_header` and `scale`.
- **Romanian and more languages (#2):** the card is now also available in Romanian, with untranslated texts shown in English. Choose a language from a single list. If your HA profile is in Romanian and no other card language is set, the card switches automatically. Each language is an `i18n/<code>.json` file. Translators can use `i18n/TEMPLATE.json` and the guide in `i18n/README.md`. A file with errors stops the card build.

## 0.17.2 — przełączniki jako światła (`light_switches`)

**Poprawka**
- Opcja `light_switches` działa teraz w trybie automatycznym. Wcześniej była pomijana, gdy karta miała pokoje, więc przełącznik ścienny lub przekaźnik bez „światło / lampa / LED” w nazwie nie mógł być światłem. Przykład: `light_switches: [switch.sonoff_1]`. Przełącznik musi mieć przypisany obszar. Rozpoznawanie po nazwie działa jak dotąd. Przy własnej liście `rooms` dopisz przełącznik do `lights` w danym pokoju.

**Fix (EN)**
- The `light_switches` option now works in automatic mode. It was ignored whenever the card had rooms, so a wall switch or relay without "light / lamp / LED" in its name could not be used as a light. Example: `light_switches: [switch.sonoff_1]`. The switch must be assigned to an area. Detection by name works as before. With your own `rooms`, add the switch to that room's `lights` instead.

## 0.17.1 — poprawka: wyłączone animacje ukrywały zakładki

**Poprawka**
- Przy animacjach ustawionych na **Wyłączone** pulpit pokazywał tylko ekran Dom, a pozostałe zakładki były niewidoczne. Animacja wejścia zakładki zatrzymywała się na pierwszej, przezroczystej klatce. To samo działo się po 2 minutach bezczynności i przy systemowym „ogranicz ruch”, a dotyczyło też komunikatów i tekstu zdarzeń. Teraz w tym trybie te animacje są wyłączane, a nie wstrzymywane. Dziękuję za zgłoszenie (#2).

**Fix (EN)**
- With animations set to **Off**, only the Home view was visible: every other view's entry fade-in was frozen on its first, transparent frame. The same happened after the idle pause and with the system “reduce motion” setting, and also affected toasts and event text. These one-shot entry animations are now skipped instead of paused. Thanks for the report (#2).

## 0.17.0 — menu boczne i dolne, jakość powietrza

**Nowości**
- **Boczne menu** (tablet poziomo, komputer): wąski pasek po lewej z ikonami i podpisami zakładek, aktywna zakładka w „dołku”; mieści 12 zakładek od 720 px wysokości i nie przeskakuje przy zmianie zakładki. Na wąskim ekranie wraca górny pasek.
- **Dolne menu** (telefon): pływający pasek z 4 zakładkami (domyślnie Dom, Pokoje, Klimat, Ochrona, własne w `nav_bottom`) i przyciskiem **Więcej**, który rozwija siatkę ze wszystkimi zakładkami. Zakładka spoza czwórki pokazuje się w miejscu „Więcej”.
- Wybór menu na każdym urządzeniu: **Ustawienia → Ten ekran → Menu: Górne / Boczne / Dolne** (zapamiętany jak motyw) albo `nav: top | side | bottom` dla całego pulpitu.
- **Jakość powietrza** na zakładce Pogoda: ocena w skali indeksu GIOŚ (od bardzo dobrej do bardzo złej) i paski PM2.5, PM10, NO₂, O₃, SO₂. Karta sama rozpoznaje stacje z integracji GIOŚ, Airly, Nettigo Air Monitor, Sensor.Community, Syngeos, LookO2, WAQI, AirVisual, OpenWeatherMap i innych; pomija czujniki oczyszczaczy w domu. Na ekranie Dom w linii pogody: „jakość powietrza: dobra”. Ręcznie: `air_quality: {entities: [...]}`, wyłączenie: `air_quality: false`.

**Poprawki (z audytu)**
- Jakość powietrza: dane zawsze z jednej stacji (dwie lokalizacje Airly się nie mieszają), wybór stacji z działającymi czujnikami, ogólny indeks GIOŚ ma pierwszeństwo przed indeksami pojedynczych zanieczyszczeń.
- Ochrona: przycisk Wstecz / Dalej kasuje rozpoczęte potwierdzenie otwarcia bramy albo zamka.
- Dolne menu: stuknięcie obok otwartej siatki tylko ją zamyka (nie uruchamia przycisku pod spodem); Escape zamyka siatkę, fokus wraca na pasek; siatka mieści się na niskich ekranach.

**What's new (EN)**
- **Side menu** for landscape tablets and desktop, **bottom tab bar** with *More* for phones; choose per device in Settings → Menu or with `nav: top | side | bottom` (`nav_bottom` picks the four bottom tabs).
- **Air quality** on the Weather tab using the GIOŚ index scale, auto-detected from outdoor air-quality integrations (GIOŚ, Airly, Nettigo Air Monitor, Sensor.Community, WAQI, AirVisual, OpenWeatherMap…) or set with `air_quality`.
- Fixes: one station at a time and the overall GIOŚ index wins; Back/Forward resets gate and lock confirmations; tapping outside the open *More* grid only closes it; Escape and keyboard focus handling.

## 0.16.1 — poprawki z audytu 0.16

- Ochrona: otwarcie bramy i drzwi garażowych dopiero po drugim stuknięciu (jak zamek); potwierdzenie kasuje się przy zmianie zakładki; kafelek Ochrona na ekranie Dom pokazuje też otwartą bramę i zamek albo bramę bez odczytu.
- Rolety: „Otwórz / Zamknij wszystkie” wysyła polecenie tylko do rolet, które je obsługują; niedostępna roleta jest wyszarzona, a „otwarta” bez procentu rysowana jako pozycja nieznana.
- Klimatyzacja: włącznik używa `turn_on` / `turn_off` tylko wtedy, gdy encja je obsługuje; w przeciwnym razie przełącza tryb na „off” i z powrotem na ostatni tryb pracy.
- Kalendarz: zmiana `days` od razu pobiera wydarzenia od nowa.
- Demo ładuje plik karty z numerem wersji (bez starej kopii z pamięci przeglądarki).
- Gate/garage open needs a second tap; Home security card counts open gates and offline entrances; group blind commands respect supported features; unavailable/unknown-position blinds drawn honestly; AC power follows turn_on/turn_off support; calendar refetches when `days` changes; demo loads a versioned card file.

## 0.16.0 — zakładka Rolety i panel klimatyzacji

- **Rolety**: osobna zakładka z rysowanymi oknami (roleta opuszczona do prawdziwej pozycji), suwakiem pozycji i ▲ ■ ▼, pogrupowana po pokojach i piętrach; Otwórz wszystkie / 50% / Zamknij wszystkie (bez bram i drzwi garażowych).
- **Kafelek Rolety** na ekranie Dom; przy 5–6 kafelkach układ 3 w rzędzie. Nowa opcja `overview` wybiera kafelki i ich kolejność.
- **Klimatyzacja**: panel z trybami, nawiewem, kierunkiem góra–dół i lewo–prawo, presetami i włącznikiem — przyciski tylko dla tego, co urządzenie podaje w HA (długie listy jako ‹ wybór ›).
- Blinds tab with drawn windows, position slider and group actions; Blinds card on Home and the `overview` option; air-conditioner panel built from the entity's own modes, fan, swing, presets.

## 0.15.0 — rolety, zamki, domownicy, piętra

- **Rolety i bramy** (`covers` w pokoju): pozycja i ▲ ■ ▼ według możliwości encji; zakładka Pokoje z „Rolety · 49%” i przyciskami Otwórz / Zamknij wszystkie; chip na ekranie Dom.
- **Zamki** (`security_page.locks`, także bramy i drzwi garażowe): zamknięcie jednym stuknięciem, otwarcie dopiero po drugim; „Odryglowane: …” na kafelku Ochrona i w banerze.
- **Domownicy** (`people`, domyślnie wszystkie `person.*`): chip „W domu 3/4” na ekranie Dom i sekcja na zakładce Ochrona (zdjęcie z profilu HA albo inicjał, strefa).
- **Piętra**: zakładka Pokoje grupuje pokoje według pięter HA (albo `floor:` w pokoju) z liczbą świateł i zakresem temperatur.
- Tryb automatyczny dobiera rolety do pokoi, a zamki, bramy i drzwi garażowe do Ochrony.
- Blinds and gates with position controls, locks with two-tap unlock, household presence, and rooms grouped by HA floors — all picked up automatically in zero-config mode.

## 0.14.0 — spoczynek animacji i rysunek toru F1

- **Spoczynek animacji**: po 2 minutach bez dotyku animacje w pętli (kula, pogoda, kocioł, F1…) zatrzymują się — tablet na ścianie nie liczy klatek całą dobę. Dotyk, dzwonek, alarm albo inne zdarzenie budzi je od razu; ukryta karta nic nie animuje; systemowe „ogranicz ruch” jest respektowane. Opcja `idle_animations` (sekundy, `0`, `false`) i wybór na urządzeniu w **Ustawienia → Animacje**. Animacje wejścia na zakładkę zostają.
- **Tor F1**: zamiast rozciągniętego obrazka (ok. 120 px) karta odczytuje przebieg toru i rysuje go gładką linią w stylu pulpitu; w trakcie sesji na żywo po torze jeździ punkt. Gdy obrazka nie da się odczytać, zostaje dotychczasowy.
- Idle mode for looping animations (`idle_animations`, Settings → Animations; touch or events wake them) and a crisp vector drawing of the F1 track traced from the F1 outline image.

## 0.13.1 — kalendarz bez niedostępnych encji

- Tryb automatyczny zakładki Kalendarz pomija kalendarze niedostępne w HA (dla nich HA zwraca błąd, więc pojawiał się fałszywy „brak odczytu”). Kalendarze wpisane w `calendar.entities` dalej zgłaszają brak odczytu.
- Zero-config Calendar skips unavailable calendar entities instead of reporting them as "no reading".

## 0.13.0 — kalendarz i AGD

- **Kalendarz**: nowa zakładka z wydarzeniami z kalendarzy HA na 14 dni (`calendar: {entities, days}`), wydarzenia całodniowe i kilkudniowe, kolor kalendarza, znacznik „teraz”, stan „brak odczytu”; najbliższe dzisiejsze wydarzenie na ekranie Dom. Dni i godziny w strefie czasowej HA.
- **Robot sprzątający** (`type: vacuum`): stan, bateria, moc ssania, przyciski Sprzątaj / Wstrzymaj / Do stacji według możliwości encji.
- **Zmywarka** (`type: dishwasher`) ze stanem, czasem do końca i postępem; zdarzenie „Zmywanie zakończone”.
- Tryb automatyczny wykrywa w obszarach roboty sprzątające oraz pralki, suszarki i zmywarki z czujnikiem stanu.
- Termostat sprawdza swój stan tuż przed wysłaniem nastawy; pompa pokazuje „—”, gdy kocioł nie ma odczytu.
- `labels` z 0.12.4 obejmuje też nazwy kalendarzy i nowych urządzeń.
- Calendar tab (HA calendars, all-day and multi-day events, HA time zone, no-reading state), robot vacuum with buttons matching the entity's features, dishwasher, appliance auto-detection in zero-config mode.

## 0.12.4 — język, animacja i menu

- Opcjonalne `labels` tłumaczy własne etykiety pokoi, urządzeń i ogrzewania po zmianie języka karty.
- Odświeżenie encji podczas animacji wejścia nie uruchamia jej ponownie. Szybka zmiana zakładki kończy poprzednią animację.
- Pasek zakładek zachowuje ręczne przewinięcie przy aktualizacji danych.
- Optional `labels` localises custom room, device and heating labels. Live state updates no longer restart the entrance animation or move the tab bar.

## 0.12.3 — poprawki z drugiego audytu

- Kliknięcie w trakcie animacji nie może już nacisnąć wyszarzonego przycisku; „+/−” nic nie wysyła do wyłączonego albo niedostępnego termostatu.
- Ochrona: tytuł i podpis banera wynikają z jednego stanu (bez „Alarm!” nad „nie ma alarmów”); niedostępna centrala liczy się jako brak odczytu („Niepełne dane”).
- Ogrzewanie: podsumowanie kuli i jej nastrój reagują na główny termostat, nie na każdą głowicę („Pokoje proszą o ciepło”); niedostępna encja kotła pokazuje „Brak odczytu” zamiast „Czuwa”.
- F1: „1 dzień” w odliczaniu.
- Clicks during the enter animation can no longer hit disabled buttons; +/− never sends to an off or unavailable thermostat. Security banner title and subtitle come from one state; an unavailable alarm panel counts as no reading. Orb summary follows the main thermostat; an unavailable boiler shows "No reading".

## 0.12.2 — poprawki z audytu

- Ochrona: uruchomiony alarm centrali ma pierwszeństwo w głównym banerze; przy czujnikach bez odczytu baner pokazuje „Niepełne dane” (pomarańczowy), a nie „Wszystko w porządku”.
- Termostaty: każdy ma własne odliczanie wysyłki — szybka zmiana dwóch termostatów nie gubi już pierwszej nastawy.
- Dom: „grzeje” tylko wtedy, gdy grzeje termostat z kafelka; gdy ciepła chcą inne pokoje (głowice), napis „pokoje proszą o ciepło”.
- Ogrzewanie: wiersz „Pokoje proszą o ciepło”, informacja, z czego wynika stan kotła (bez encji `boiler`), nowa opcja `heating_page.pump` (encja pompy obiegowej).
- Kafelki są klikalne od razu po wejściu na zakładkę, także w trakcie animacji wyłaniania.
- Security: a triggered alarm panel now wins in the main banner; offline sensors show "Incomplete data". Thermostats: quick changes on two thermostats no longer drop the first one. Home: "heating" only when the main thermostat heats, otherwise "rooms calling for heat". Tiles are clickable during the enter animation.

## 0.12.1 — poprawka menu zakładek

- Naprawione „zawieszanie się” menu: bez kiosk-mode, po pierwszej zmianie zakładki karta przewijała się pod pasek Home Assistanta i nie dało się kliknąć kolejnej zakładki. Teraz karta zatrzymuje się pod paskiem HA.
- Fixed tabs getting "stuck": without kiosk-mode, switching tabs scrolled the card under the Home Assistant header, so the next tab could not be clicked.

## 0.12.0 — kamery w pokojach

- Kamery w pokojach: podgląd z kamery (odświeżany co 30 s), stuknięcie otwiera obraz na żywo w HA. W trybie automatycznym kamery z obszarów pojawiają się same, w pokoju i na zakładce Ochrona; we własnej konfiguracji lista `cameras` w pokoju albo `entity` w `security_page.cameras`.
- Cameras in rooms: live snapshot tiles (refreshed every 30 s), tap for the live view. In zero-config mode cameras from your areas show up automatically in their room and on Security; in your own config use `cameras` in a room or `entity` in `security_page.cameras`.
- Demo: dwie przykładowe kamery.

## 0.11.0 — kosze bez integracji

- Własny harmonogram odbioru odpadów: `bins.schedule` z kolorem, rodzajem, pierwszym odbiorem i co ile dni (`every` / `weeks`) albo listą dat. Działa bez Waste Collection Schedule i bez API gminy; można łączyć z integracją. Przykład: `examples/bins.yaml`.
- Own bin schedule without any integration or council API: `bins.schedule` with colour, type, first date and `every` N days / `weeks`, or one-off `dates`.
- Kolory koszy także po polsku (czarny, żółty, niebieski…) i nowy kolor żółty (metale i tworzywa).

## 0.10.1 — przełącznik języka

- **Ustawienia → Język**: jak w Home Assistant, polski albo angielski. Wybór zapamiętuje urządzenie (jak motyw) i ma pierwszeństwo przed `language` z konfiguracji.
- **Settings → Language**: same as Home Assistant, Polski or English, remembered per device like the theme.
- Demo w całości po angielsku: wymyślony dom (pokoje, urządzenia, sceny, ochrona) zmienia język razem z kartą.

## 0.10.0 — English / po angielsku

- Interfejs po angielsku i po polsku. Karta bierze język z profilu użytkownika Home Assistanta (polski → polski, każdy inny → angielski); opcja `language: en` albo `pl` wymusza język. Daty, godziny i liczby w formacie wybranego języka.
- The card is now available in English. It follows the language of your Home Assistant profile (Polish → Polish, anything else → English); set `language: en` or `pl` to force one.
- Demo: `?lang=en` albo `?lang=pl` w adresie.
- Poprawne liczby mnogie („1 słaba bateria”, „22 światła”).

## 0.9.3 — poprawki z przeglądu HACS

- Karta nie zapisuje już konfiguracji pulpitu: zniknął przycisk „Zapisz w pulpicie”. Gotową konfigurację kopiujesz przyciskiem **Kopiuj** i wklejasz w edytorze pulpitu.
- Widoczność zakładek zapamiętuje przeglądarka na danym urządzeniu (jak motyw), dla każdego użytkownika. `hidden_tabs` w konfiguracji karty ustawia domyślne ukrycie dla wszystkich urządzeń.
- Jednostki i wartości z encji są zawsze bezpiecznie wstawiane do HTML (moc, temperatura podłogi, opady).

## 0.9.2 — dokumentacja i demo

- README po polsku i angielsku ze zrzutami każdej zakładki, opisem wszystkich opcji i FAQ.
- Demo w przeglądarce: https://krystianokris.github.io/aura-domu/demo/
- Nowe przykłady: `minimal.yaml`, `rooms-and-devices.yaml`, `tabs.yaml`.
- Walidacja HACS i sprawdzanie karty w GitHub Actions.

## 0.9.1 — start bez konfiguracji

- Tryb automatyczny: bez listy `rooms` karta buduje pokoje z obszarów HA (światła, wentylatory, termostaty, multimedia, okna, wycieki, ruch, czad, oczyszczacze, temperatura i wilgotność z czujnika pokojowego); pomija encje diagnostyczne i ukryte.
- Automatyczna Ochrona (z bateriami czujników) i Ogrzewanie (termostaty grzewcze bez klimatyzatorów, jeden obieg na pokój, podłogówka osobno, główny termostat rozpoznany po integracji).
- Ustawienia → Gotowa konfiguracja: podgląd YAML, Kopiuj, Zapisz w pulpicie (administrator, potwierdzenie drugim stuknięciem).
- Temperatura pokoju nie jest brana z czujników drukarek, lodówek, podłogówek itp.

## 0.9.0 — pierwsze publiczne wydanie (beta)

- Zakładki: Dom, Pokoje, Klimat, Ogrzewanie, Pogoda, Energia, Ochrona, Kosze, F1, Ustawienia.
- Pokoje tylko z encji wpisanych w konfiguracji (`rooms`), z sekcjami Światła, Klimat, Multimedia, Czujniki, Urządzenia; tryb zapasowy z obszarów HA.
- Ogrzewanie: kocioł, obiegi, podłogówka, tryby Auto / Komfort / Eco / Boost z potwierdzeniem, czas pracy kotła z historii.
- Pogoda: animowana rysowana scena, prognoza godzinowa i dzienna; opady z prognozy na bieżącą godzinę, gdy stan główny ich nie pokazuje.
- Kosze: Waste Collection Schedule, kolory koszy, przypomnienie dzień przed odbiorem.
- F1: F1 Sensor, odliczanie, plan weekendu, podium, klasyfikacje, tor, pogoda, tryb na żywo, tryb bez spoilerów.
- Ustawienia: motyw, włączanie i wyłączanie zakładek (`hidden_tabs`), wyjście do ustawień HA (działa z kiosk-mode).
- Efekt wejścia: kafelki wyłaniają się z wklęsłych dołków; wyłączony przy „ogranicz animacje” w systemie.
- Pasek zakładek przewija się na wąskich ekranach.
