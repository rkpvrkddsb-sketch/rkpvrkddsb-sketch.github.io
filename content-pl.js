// =====================================================
//  POLISH VERSION OF THE SITE TEXTS (auto-selected for pl-* browsers).
//  Same structure as content-en.js — edit only what's in quotes.
//  Keep "slug" and "project" values the SAME as in content.js.
// =====================================================

const site_pl = {
  name: "j13",
  role: "Zespół deweloperski",
  location: "Planeta Ziemia",
  available: "Otwarci na nowe projekty",

  // Main phrase on the first screen
  headline: "Aplikacje, platformy i boty.",
  // Short line under the main phrase ("" — none)
  tagline: "Od pomysłu do startu.",
  intro: "Jesteśmy małym zespołem deweloperskim. Tworzymy platformy internetowe, aplikacje i boty dla firm — od pomysłu do startu, a potem zapewniamy wsparcie.",

  // Running line under the first screen
  marquee: [
    { text: "Platformy internetowe",     project: "hotel" },
    { text: "Vernola", project: "maps" },
    { text: "Kulisy", project: "kulisy" },
    { text: "Dla zespołów", project: "kulisy" },
    { text: "Wattly App", project: "wattly-app" },
    { text: "Aplikacja na Maca", project: "wattly-app" },
    { text: "Wattly Web", project: "wattly" },
    { text: "Kalkulator prądu", project: "wattly" },
    { text: "SportScope", project: "sportscope" },
    { text: "Piłka · koszykówka · tenis", project: "sportscope" },
    { text: "J13 Logistyka", project: "logistyka" },
    { text: "System zaopatrzenia", project: "logistyka" },
    { text: "Gra mobilna", project: "game" },
    { text: "Boty Telegram",     project: "bots" },
    { text: "Boty WhatsApp",     project: "bots" },
    { text: "Automatyzacja",        project: "bots" },
    { text: "Systemy rezerwacji",   project: "hotel" },
    { text: "Trener pisania",    project: "klavogin" },
    { text: "Aplikacja sportowa",      project: "plai" }
  ],

  // Counters
  stats: [
    { value: 15, suffix: "+",  label: "botów do social mediów stworzył nasz zespół" },
    { value: 6,  suffix: "+",  label: "duże projekty w portfolio" },
    { value: 24, suffix: "/7", label: "nasze boty pracują bez dni wolnych" }
  ],

  projects: [
    {
      slug: "hotel",
      title: "Platforma dla hotelu",
      year: "2026",
      status: "w trakcie",
      live: true,
      description:
        "System dla hotelu: pokojówki widzą swoje pokoje w telefonie, kierowniczka sprawdza sprzątanie, a recepcja w czasie rzeczywistym wie, które pokoje są gotowe.",
      tech: ["Aplikacja webowa", "Telefon + PC", "Tryb offline"],
      mock: "hotel",          // картка: ПК рецепції + телефон покоївки (скріни з gallery)
      image: "",
      link: "",
      details: {
        task: "Statusy pokoi przekazywano przez krótkofalówkę i na papierze: recepcja nie wiedziała, czy pokój jest gotowy na przyjazd gościa, a pokojówki — od czego zacząć.",
        solution: "Jeden system dla wszystkich ról: pokojówka dostaje pokoje we właściwej kolejności, kierowniczka sprawdza i widzi ryzyka, recepcja ma tablicę całego hotelu na PC, a technik zgłoszenia napraw.",
        result: "Pokoje na wczesne przyjazdy są gotowe na czas, ryzyka widać z wyprzedzeniem, a cały zespół jest w kontakcie w jednym miejscu — nawet bez Wi‑Fi.",
        features: ["Lista pokoi z priorytetami i timerem", "Kontrola sprzątania przez kierowniczkę", "Tablica recepcji: status każdego pokoju na żywo", "Ostrzeżenie, gdy gość przyjedzie przed gotowością pokoju", "Poranna odprawa, czat zespołu i przycisk SOS", "Naprawy, rzeczy znalezione, działa offline"],
        // скріншоти: kind "desk" — у рамці браузера, "phone" — у рамці телефона; cap — підпис
        gallery: [
          { src: "images/hotel-reception.jpg", kind: "desk", cap: "Recepcja: tablica całego hotelu na żywo" },
          { src: "images/hotel-rooms.jpg", kind: "phone", cap: "Pokojówka: moje pokoje na dziś" },
          { src: "images/hotel-room.jpg", kind: "phone", cap: "Karta pokoju przed sprzątaniem" },
          { src: "images/hotel-briefing.jpg", kind: "phone", cap: "Poranna odprawa od kierowniczki" },
          { src: "images/hotel-inspect.jpg", kind: "phone", cap: "Kierowniczka: zagrożone przyjazdy" },
          { src: "images/hotel-team.jpg", kind: "phone", cap: "Zespół na zmianie" }
        ]
      }
    },
    {
      slug: "maps",
      title: "Vernola",
      year: "2026",
      status: "w testach",
      live: true,
      description:
        "Vernola to aplikacja na Windows i Mac, w której mapy wiedzy uczą: rozkładaj temat na gałęzie, powtarzaj fiszki i pokazuj procesy w ruchu. Działa offline. Teraz w testach.",
      tech: ["Windows i Mac", "Offline", "Asystent AI"],
      mock: "duo",            // картка: великий скрін у браузері + телефон (з gallery)
      image: "",
      link: "https://rkpvrkddsb-sketch.github.io/vernola/",
      details: {
        task: "Wiedza jest rozrzucona po notatkach, czatach i dokumentach: złożony temat trudno zobaczyć w całości, a jeszcze trudniej się go nauczyć.",
        solution: "Aplikacja na komputer, w której każdy temat rozkłada się na bloki, gałęzie i połączenia. Fiszki z powtórkami w odstępach i tryb egzaminu, animowane scenariusze procesów, przelot 3D nad mapą i kilka języków w jednej mapie.",
        result: "Vernola jest teraz w testach: można ją już bezpłatnie pobrać na Windows i Mac z jej strony. Zbieramy opinie przed pełną premierą.",
        features: ["Mapy z gałęziami, blokami i połączeniami", "Nauka: fiszki z powtórkami w odstępach i tryb egzaminu", "Animowane scenariusze procesów i nagrywanie wideo", "Przelot 3D nad mapą", "Kilka języków w jednej mapie", "Działa offline, dane zostają na komputerze"],
        gallery: [
          { src: "images/km-map.jpg", kind: "desk", cap: "Mapa w Vernola" },
          { src: "images/km-home.jpg", kind: "desk", cap: "Wszystkie mapy" },
          { src: "images/km-phone.jpg", kind: "phone", cap: "Wąskie okno" }
        ]
      }
    },
    {
      slug: "kulisy",
      title: "Kulisy",
      icon: "images/kulisy-icon.svg",
      year: "2026",
      status: "w trakcie tworzenia",
      description:
        "Kulisy to aplikacja dla zespołu i jego ekipy: trasa, plan dnia koncertu, plan sceny, setlista, rider i pieniądze w jednym miejscu. Menedżer wszystko układa, a technicy i muzycy widzą gotowy plan.",
      tech: ["Aplikacja webowa", "Telefon + komputer", "Dla zespołów i tras"],
      mock: "duo",
      image: "",
      link: "",
      details: {
        task: "Trasa zespołu opiera się na dziesiątkach czatów, arkuszy i PDF-ów: kto kiedy przyjeżdża, gdzie stoi wzmacniacz, jaka setlista dziś. Zawsze coś ginie w ostatniej chwili.",
        solution: "Jedna aplikacja na całą trasę: kalendarz koncertów z gotowością każdej daty, plan dnia koncertu, plan sceny z przeciąganiem sprzętu, setlista z czasami, rider, ekipa, lista gości i pieniądze dla każdego koncertu.",
        result: "Teraz w trakcie tworzenia. Cel: w dniu koncertu cała ekipa otwiera jedną stronę i wie, co robić, nawet offline.",
        features: ["Trasa: kalendarz dat i gotowość każdego koncertu", "Plan dnia: od przyjazdu do wyjścia na scenę", "Plan sceny: sprzęt przeciągasz myszką lub palcem", "Setlista z czasami i notatkami", "Rider, ekipa i lista gości", "Pieniądze: gaża, merch i koszty każdego koncertu"],
        gallery: [
          { src: "images/kul-stage.jpg", kind: "desk", cap: "Plan sceny" },
          { src: "images/kul-day.jpg", kind: "desk", cap: "Plan dnia koncertu" },
          { src: "images/kul-tour.jpg", kind: "desk", cap: "Trasa i gotowość dat" },
          { src: "images/kul-phone-day.jpg", kind: "phone", cap: "Dzień koncertu na telefonie" },
          { src: "images/kul-phone-stage.jpg", kind: "phone", cap: "Scena na telefonie" },
          { src: "images/kul-phone-set.jpg", kind: "phone", cap: "Setlista" }
        ]
      }
    },
    {
      slug: "wattly-app",
      title: "Wattly App",
      icon: "images/wattly-app-icon.svg",
      year: "2026",
      status: "w trakcie tworzenia",
      description:
        "Wattly App to aplikacja na komputer, która w tle liczy, ile prądu zużywa komputer i ile to kosztuje według twojej taryfy. Waty na żywo, prognoza na miesiąc, budżet i koszt każdego programu. Bez internetu i rejestracji.",
      tech: ["Mac · Windows · Linux", "Działa w tle", "Offline"],
      image: "images/wapp-overview.jpg",
      link: "",
      details: {
        task: "Wattly Web pokazuje już, ile kosztują domowe urządzenia. Ale najczęściej siedzimy przy komputerze i nie wiemy, ile zużywa teraz i które programy są winne.",
        solution: "Aplikacja działa w tle i na pasku menu Maca. Na MacBooku czyta prawdziwe dane z kontrolera zasilania, na innych komputerach szacuje według obciążenia procesora. Pokazuje waty na żywo, sumy z dziś i z miesiąca z prognozą, podział na programy, historię i raport. Kalkulator domu z wersji webowej też jest w środku.",
        result: "Teraz w trakcie tworzenia, wersja 0.1. Już buduje się na Maca, a automatyczne kompilacje na Windows i Linux są w przygotowaniu.",
        features: ["Zużycie na żywo w watach i wykres ostatnich minut", "Dziś, wczoraj, ten miesiąc i prognoza", "Ile kosztuje każdy program: Chrome, Telegram, gry", "Budżet na miesiąc z powiadomieniami", "Ikona na pasku menu Maca i autostart", "Mój dom: kalkulator urządzeń, wyłączenia, fotowoltaika", "Historia, raport i eksport CSV", "5 motywów jasnych i ciemnych"],
        gallery: [
          { src: "images/wapp-overview.jpg", kind: "desk", cap: "Przegląd, motyw Wattly" },
          { src: "images/wapp-apricot-overview.jpg", kind: "desk", cap: "Przegląd, motyw Apricot" },
          { src: "images/wapp-fog-overview.jpg", kind: "desk", cap: "Przegląd, motyw Fog (jasny)" },
          { src: "images/wapp-apricot-home.jpg", kind: "desk", cap: "Mój dom, motyw Apricot (jasny)" },
          { src: "images/wapp-fog-home.jpg", kind: "desk", cap: "Mój dom, motyw Fog" },
          { src: "images/wapp-moss-apps.jpg", kind: "desk", cap: "Programy, motyw Moss" },
          { src: "images/wapp-moss-history.jpg", kind: "desk", cap: "Historia, motyw Moss (jasny)" },
          { src: "images/wapp-dusk-report.jpg", kind: "desk", cap: "Raport, motyw Dusk" }
        ]
      }
    },
    {
      slug: "wattly",
      title: "Wattly Web",
      icon: "images/wattly-icon.svg",
      year: "2026",
      status: "w trakcie tworzenia",
      description:
        "Wattly Web to kalkulator prądu w przeglądarce: dodaj swoje urządzenia i od razu zobacz, ile kosztują dziennie, miesięcznie i rocznie. Do tego panele słoneczne, wyłączenia prądu i porady, jak płacić mniej.",
      tech: ["Aplikacja webowa", "Telefon + komputer", "UA / EN"],
      mock: "duo",
      image: "",
      link: "",
      details: {
        task: "Rachunek za prąd przychodzi jako jedna liczba i nie wiadomo, co zużywa najwięcej: komputer, bojler czy NAS. Podczas wyłączeń trzeba też wiedzieć, na ile starczy stacji zasilania.",
        solution: "Kalkulator, w którym każde urządzenie ma własną moc, godziny i dni pracy. Wattly liczy koszt według taryfy kraju, pokazuje obciążenie w ciągu doby i tygodnia, dzieli wydatki na obiekty i pokoje, dobiera panele słoneczne i liczy, ile wytrzyma UPS lub agregat.",
        result: "Teraz w trakcie tworzenia. Obliczenia już działają po ukraińsku i angielsku, z aktualną ukraińską taryfą i licznikiem dwustrefowym.",
        features: ["Koszt każdego urządzenia na dobę, miesiąc i rok", "Wykres obciążenia godzina po godzinie", "Obiekty i pokoje: mieszkanie, działka, biuro", "Panele słoneczne: ile potrzeba i kiedy się zwrócą", "Wyłączenia: na ile starczy stacji lub agregatu", "Odczyty licznika i porady, jak płacić mniej"],
        gallery: [
          { src: "images/wat-main.jpg", kind: "desk", cap: "Ekran główny" },
          { src: "images/wat-devices.jpg", kind: "desk", cap: "Moje urządzenia i taryfa" },
          { src: "images/wat-solar.jpg", kind: "desk", cap: "Panele słoneczne" },
          { src: "images/wat-outage.jpg", kind: "desk", cap: "Wyłączenie prądu" },
          { src: "images/wat-phone-main.jpg", kind: "phone", cap: "Ekran główny na telefonie" },
          { src: "images/wat-phone-devices.jpg", kind: "phone", cap: "Urządzenia na telefonie" },
          { src: "images/wat-phone-outage.jpg", kind: "phone", cap: "Wyłączenie na telefonie" }
        ]
      }
    },
    {
      slug: "sportscope",
      title: "SportScope",
      icon: "images/sportscope-icon.png",
      year: "2026",
      status: "w trakcie tworzenia",
      description:
        "SportScope to aplikacja do sportu amatorskiego, dla przyjaciół i trenerów: piłka nożna, koszykówka, siatkówka, tenis i hokej, a także własny format gry. Interaktywne boisko, składy, mecz na żywo, taktyka i statystyki. Działa offline.",
      tech: ["5 dyscyplin", "iPhone · iPad · Mac", "Offline"],
      mock: "duo",
      image: "",
      link: "",
      details: {
        task: "Sport amatorski opiera się na czatach i pamięci: kto grał, jaki był wynik, kto zdobył punkty. Każda dyscyplina ma swoje zasady, boisko i liczenie, a trenerom brakuje jednego prostego narzędzia do wszystkiego.",
        solution: "Interfejs jest wspólny dla wszystkich dyscyplin, a każda przynosi swoje boisko, zasady liczenia, zdarzenia i pozycje. Boisko zajmuje cały ekran, a sterowanie unosi się nad nim na szklanych panelach. Przeciągasz zawodników i zapisujesz zdarzenia w ich karcie. Jest tablica taktyczna, balans drużyn, turnieje, plan zajęć i analityka sezonu.",
        result: "Teraz w trakcie tworzenia, wersja 0.21. Piłka nożna, koszykówka, siatkówka, tenis i hokej już działają według własnych zasad, a do tego można złożyć własny format.",
        features: ["5 dyscyplin: piłka nożna, koszykówka, siatkówka, tenis, hokej", "Własny format: zawodnicy, części gry, boisko, punktacja, zdarzenia", "Własne boisko i wynik: gole, punkty, sety", "Prowadzenie meczu: zdarzenia, zmiany, zegar", "Tablica taktyczna: podania, strefy, kroki akcji", "Skład, balans drużyn i karta zawodnika", "Tryby dla siebie, przyjaciół i trenera", "Turnieje i analityka, offline"],
        gallery: [
          { src: "images/ss-sports.jpg", kind: "desk", cap: "5 dyscyplin" },
          { src: "images/ss-match.jpg", kind: "desk", cap: "Piłka nożna" },
          { src: "images/ss-basketball.jpg", kind: "desk", cap: "Koszykówka" },
          { src: "images/ss-volleyball.jpg", kind: "desk", cap: "Siatkówka" },
          { src: "images/ss-tennis.jpg", kind: "desk", cap: "Tenis" },
          { src: "images/ss-hockey.jpg", kind: "desk", cap: "Hokej" },
          { src: "images/ss-tactics.jpg", kind: "desk", cap: "Tablica taktyczna" },
          { src: "images/ss-squad.jpg", kind: "desk", cap: "Skład i ustawienie" },
          { src: "images/ss-phone-match.jpg", kind: "phone", cap: "Mecz na telefonie" },
          { src: "images/ss-phone-player.jpg", kind: "phone", cap: "Karta zawodnika" },
          { src: "images/ss-phone-overview.jpg", kind: "phone", cap: "Przegląd trenera" },
          { src: "images/ss-phone-insights.jpg", kind: "phone", cap: "Analityka" }
        ]
      }
    },
    {
      slug: "logistyka",
      title: "J13 Logistyka",
      icon: "images/logistyka-icon.svg",
      year: "2026",
      status: "w trakcie tworzenia",
      description:
        "System zaopatrzenia dla zakładu: magazyn, zamówienia, produkcja, kontrakty i jakość w jednym miejscu. Serwer stoi w zakładzie, pracownicy wchodzą przez przeglądarkę, a magazyn widać jako żywy plan 3D.",
      tech: ["Node.js", "Przeglądarka", "Magazyn 3D"],
      mock: "duo",
      image: "",
      link: "",
      details: {
        task: "W produkcji magazyn, zakupy i kontrakty są w osobnych arkuszach. Nikt nie widzi, czego wkrótce zabraknie, które zamówienia się spóźniają i czy zakład zdąży z kontraktem.",
        solution: "Jeden system z rolami dyrektora, menedżera i magazyniera. Wydania, przyjęcia i inwentaryzacja, minima, zatwierdzanie zamówień ponad limit, wyroby ze składnikami i zlecenia, kontrakty z ryzykiem opóźnienia, kontrola jakości partii, dokumenty do druku i niezmienny dziennik ruchów. Ekran główny pokazuje, co trzeba dziś zdecydować.",
        result: "Teraz w trakcie tworzenia, wersja 0.1. Główne działy działają już w sieci zakładu; dalej trasy wysyłek, flota, finanse i język angielski.",
        features: ["Magazyn: wydania, przyjęcia, inwentaryzacja, minima", "Plan 3D magazynu z edytorem regałów i stref", "Zamówienia z zatwierdzaniem i rzetelnością dostawców", "Produkcja: wyroby, zlecenia, ile można złożyć teraz", "Kontrakty z ryzykiem opóźnienia i wysyłkami częściowymi", "Jakość: kontrola partii, braki, numery seryjne", "Listy przewozowe i protokoły do druku lub PDF", "Excel i CSV, kopie zapasowe, zmiany widoczne od razu dla wszystkich"],
        gallery: [
          { src: "images/lg-factory.jpg", kind: "desk", cap: "Zakład: co zdecydować dziś" },
          { src: "images/lg-stock.jpg", kind: "desk", cap: "Magazyn" },
          { src: "images/lg-orders.jpg", kind: "desk", cap: "Zamówienia" },
          { src: "images/lg-production.jpg", kind: "desk", cap: "Produkcja" },
          { src: "images/lg-contracts.jpg", kind: "desk", cap: "Kontrakty" },
          { src: "images/lg-quality.jpg", kind: "desk", cap: "Jakość" },
          { src: "images/lg-phone.jpg", kind: "phone", cap: "Na telefonie" }
        ]
      }
    },
    {
      slug: "game",
      title: "Nasza gra mobilna",
      year: "2026",
      status: "w trakcie",
      description:
        "Gra mobilna na iOS i Androida, nad którą właśnie pracuje nasz zespół. Szczegóły trzymamy w tajemnicy do premiery 🤫",
      tech: ["iOS", "Android", "Projektowanie gier"],
      mock: "game",
      image: "",
      link: "",
      details: {
        task: "Stworzyć grę, do której chce się wracać: proste zasady na start i głębia, która odkrywa się z czasem.",
        solution: "Krótkie sesje pod telefon, łatwe sterowanie jednym palcem i stopniowo rosnący poziom trudności, żeby się nie nudziło.",
        result: "Teraz w produkcji. Wkrótce pokażemy pierwsze screeny i datę premiery — bądźcie czujni.",
        features: ["Na iOS i Androida", "Sterowanie jednym palcem", "Krótkie sesje — graj wszędzie", "Poziomy coraz trudniejsze", "Tabela rekordów"],
        gallery: []
      }
    },
    {
      slug: "klavogin",
      title: "Klavogin",
      year: "2026",
      status: "działa",
      live: true,
      description:
        "Internetowy trener szybkiego pisania: lekcje pisania bezwzrokowego, mapa cieplna błędów i 8 języków. Za darmo, bez rejestracji.",
      tech: ["JavaScript", "HTML", "CSS"],
      image: "images/klavogin.jpg",
      link: "klavogin/",
      details: {
        task: "Większość trenerów pisania jest pełna reklam, wymaga konta albo słabo obsługuje nieangielskie układy klawiatury.",
        solution: "Lekki trener, który otwiera się od razu: piszesz słowa, przysłowia lub własny tekst, a on pokazuje szybkość, błędy i podpowiada, nad którymi klawiszami popracować.",
        result: "Działa prosto w przeglądarce na każdym komputerze, bez instalacji. Postęp zapisuje się na urządzeniu, więc widać, jak rośnie szybkość.",
        features: ["Lekcje pisania bezwzrokowego krok po kroku", "Test szybkości z mapą cieplną błędów", "Arkada: wpisz spadające słowa, zanim spadną", "Wyścig z duchem i 24 osiągnięcia", "Codzienny trening Twoich słabych liter", "Działa offline i instaluje się jak aplikacja"],
        gallery: [
          { src: "images/kl-home.jpg", kind: "desk", cap: "Start: cztery tryby" },
          { src: "images/kl-lessons.jpg", kind: "desk", cap: "Lekcje pisania bezwzrokowego" },
          { src: "images/kl-test.jpg", kind: "desk", cap: "Test szybkości z klawiaturą na ekranie" },
          { src: "images/kl-arcade.jpg", kind: "desk", cap: "Arkada: słowa spadają z góry" },
          { src: "images/kl-ach.jpg", kind: "desk", cap: "24 osiągnięcia" }
        ]
      }
    },
    {
      slug: "plai",
      title: "Plai",
      year: "2026",
      status: "wkrótce w App Store",
      description:
        "Sportowa społeczność dla tych, którzy kochają ruch: bieganie, chodzenie, hiking i rower. Treningi z GPS, trasy na mapie, wyzwania ze znajomymi i dane z Apple Health w jednym miejscu.",
      tech: ["iOS", "Android", "Apple Health", "Mapy i GPS"],
      mock: "phones",
      image: "",
      link: "",
      details: {
        task: "Aktywni ludzie mają kroki w jednej aplikacji, trasy w drugiej, a ze znajomymi rozmawiają jeszcze gdzie indziej. Chcieliśmy jednego miejsca, gdzie ruch to także społeczność.",
        solution: "Plai zbiera Twój dzień z Apple Health i Health Connect, zapisuje biegi i wędrówki z GPS, pokazuje trasy w pobliżu i dodaje część społeczną: tablicę znajomych, polubienia, kluby, wspólne wyjścia i wyzwania.",
        result: "Aplikacja jest gotowa i przygotowywana do App Store. Wszystkie wymagania Apple są już spełnione: usuwanie konta, moderacja i prywatność.",
        features: ["Kroki, sen i gotowość do treningu z Apple Health", "Zapis biegów i wędrówek z GPS: tempo, dystans, przewyższenie", "Trasy w pobliżu z opiniami i zdjęciami", "Tablica znajomych, komentarze, kluby i wspólne wyjścia", "Wyzwania i ranking kroków wśród znajomych", "Bez reklam i śledzenia, strefy prywatności na mapie"],
        gallery: [
          { src: "images/plai-today.jpg", kind: "phone", cap: "Dziś: nowy trening z Apple Health" },
          { src: "images/plai-social.jpg", kind: "phone", cap: "Społeczność: tablica znajomych" },
          { src: "images/plai-explore.jpg", kind: "phone", cap: "Odkrywaj: trasy i treningi" },
          { src: "images/plai-today2.jpg", kind: "phone", cap: "Kroki znajomych dziś" }
        ]
      }
    },
    {
      slug: "bots",
      title: "Boty dla Telegram i WhatsApp",
      year: "2025 — teraz",
      status: "na zamówienie",
      description:
        "Chatboty dla biznesu: przyjmują zgłoszenia i rezerwacje, odpowiadają na częste pytania i wysyłają przypomnienia.",
      tech: ["Telegram Bot API", "WhatsApp API", "Automatyzacja"],
      mock: "phones",
      image: "",
      link: "",
      details: {
        task: "Firmy tracą klientów, gdy nie nadążają z odpowiedziami w komunikatorach — zwłaszcza wieczorami i w weekendy.",
        solution: "Bot w Telegramie lub WhatsAppie, który sam odpowiada na typowe pytania, przyjmuje zgłoszenia i rezerwacje, a w razie potrzeby przekazuje klienta człowiekowi.",
        result: "Klienci dostają odpowiedź w kilka sekund, 24/7, a właściciel widzi wszystkie zgłoszenia w jednym miejscu.",
        features: [
          "Zgłoszenia i rezerwacje",
          "Odpowiedzi na częste pytania",
          "Przypomnienia dla klientów",
          "Przekazanie rozmowy menedżerowi",
          "Powiadomienia dla właściciela o nowych zgłoszeniach"
        ],
        gallery: [
          { src: "images/bot-book.jpg", kind: "phone", cap: "Rezerwacja stolika w 4 krokach" },
          { src: "images/bot-menu.jpg", kind: "phone", cap: "Menu i odpowiedzi na pytania" },
          { src: "images/bot-human.jpg", kind: "phone", cap: "Przekazanie rozmowy menedżerowi" }
        ]
      }
    }
  ],

  skills: ["JavaScript", "React", "React Native", "Node.js", "Python", "Swift", "SQL", "Supabase", "Apple Health", "Telegram Bot API", "WhatsApp API", "Git"],

  experience: [
    { period: "2026 — teraz", title: "Platforma dla hotelu", place: "Projekt zespołu" },
    { period: "2026 — teraz", title: "Gra mobilna", place: "Projekt zespołu" },
    { period: "2025 — 2026", title: "Plai — aplikacja sportowa", place: "Projekt zespołu" },
    { period: "2026", title: "Klavogin — trener pisania", place: "Projekt zespołu" },
    { period: "2025 — teraz", title: "Boty dla Telegram i WhatsApp", place: "Na zamówienie" }
  ],

  // Testimonials — the section stays hidden while the list is empty.
  // { text: "The bot took half the calls off us in a week!", name: "Olena", role: "Café owner" },
  testimonials: [
  ],

  // How we work
  process: [
    { title: "Zgłoszenie",    text: "Klikasz „Zamów” i krótko piszesz, czego potrzebujesz." },
    { title: "Omówienie", text: "Doprecyzowujemy zadanie, proponujemy rozwiązanie i ustalamy cenę oraz terminy." },
    { title: "Realizacja", text: "Tworzymy projekt i po drodze pokazujemy postępy." },
    { title: "Start",     text: "Uruchamiamy, pokazujemy, jak korzystać, i zostajemy w kontakcie, by wspierać." }
  ],

  faq: [
    {
      q: "Ile kosztuje bot?",
      a: "To zależy od zadania: prosty bot do zgłoszeń i częstych pytań jest niedrogi, złożony z płatnościami, CRM i kilkoma scenariuszami kosztuje więcej. Napisz, czego potrzebujesz, a podamy dokładną cenę."
    },
    {
      q: "Ile trwa realizacja?",
      a: "Prosty bot to kilka dni. Większy projekt, jak platforma czy bot z integracjami, od kilku tygodni. Terminy ustalamy na początku."
    },
    {
      q: "Czy można coś zmienić później?",
      a: "Tak. Teksty, przyciski, scenariusze i nowe funkcje można dodać po starcie — zostajemy w kontakcie i pomagamy przy aktualizacjach."
    },
    {
      q: "Pracujecie tylko z Telegramem i WhatsAppem?",
      a: "Boty — głównie dla nich, bo tam klienci już rozmawiają. Tworzymy też platformy internetowe i aplikacje dla konkretnych firm."
    }
  ],

  contacts: {
    instagram: "https://www.instagram.com/j13_team/",
    discord: "https://discord.gg/EvvuTusm",
    tiktok: "https://www.tiktok.com/@j13_team",
    x: "https://x.com/j13_team",
    email: "hello@example.com",
    github: "https://github.com/",
    linkedin: "https://linkedin.com/",
    telegram: "https://t.me/"
  }
};
