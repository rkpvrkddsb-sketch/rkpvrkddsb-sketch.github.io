// =====================================================
//  GERMAN VERSION OF THE SITE TEXTS (auto-selected for de-* browsers).
//  Same structure as content-en.js — edit only what's in quotes.
//  Keep "slug" and "project" values the SAME as in content.js.
// =====================================================

const site_de = {
  name: "j13",
  role: "Entwicklungsteam",
  location: "Planet Erde",
  available: "Offen für neue Projekte",

  // Main phrase on the first screen
  headline: "Apps, Plattformen & Bots.",
  // Short line under the main phrase ("" — none)
  tagline: "Von der Idee bis zum Launch.",
  intro: "Wir sind ein kleines Entwicklungsteam. Wir bauen Webplattformen, Apps und Bots für Unternehmen – von der Idee bis zum Launch, und danach kümmern wir uns um den Support.",

  // Running line under the first screen
  marquee: [
    { text: "Webplattformen",     project: "hotel" },
    { text: "Vernola", project: "maps" },
    { text: "Kulisy", project: "kulisy" },
    { text: "Für Bands", project: "kulisy" },
    { text: "Wattly App", project: "wattly-app" },
    { text: "Mac-App", project: "wattly-app" },
    { text: "Wattly Web", project: "wattly" },
    { text: "Stromrechner", project: "wattly" },
    { text: "SportScope", project: "sportscope" },
    { text: "Fußball · Basketball · Tennis", project: "sportscope" },
    { text: "J13 Logistik", project: "logistyka" },
    { text: "Versorgungssystem", project: "logistyka" },
    { text: "Mobile Game", project: "game" },
    { text: "Telegram-Bots",     project: "bots" },
    { text: "WhatsApp-Bots",     project: "bots" },
    { text: "Automatisierung",        project: "bots" },
    { text: "Buchungssysteme",   project: "hotel" },
    { text: "Tipptrainer",    project: "klavogin" },
    { text: "Sport-App",      project: "plai" }
  ],

  // Counters
  stats: [
    { value: 15, suffix: "+",  label: "Social-Media-Bots hat unser Team gebaut" },
    { value: 6,  suffix: "+",  label: "große Projekte im Portfolio" },
    { value: 24, suffix: "/7", label: "unsere Bots arbeiten ohne freie Tage" }
  ],

  projects: [
    {
      slug: "hotel",
      title: "Hotelplattform",
      year: "2026",
      status: "in Arbeit",
      live: true,
      description:
        "Ein Hotelsystem: Zimmermädchen sehen ihre Zimmer auf dem Handy, die Hausdame kontrolliert die Reinigung und die Rezeption weiß in Echtzeit, welche Zimmer bezugsfertig sind.",
      tech: ["Web-App", "Handy + PC", "Offline-Modus"],
      mock: "hotel",          // картка: ПК рецепції + телефон покоївки (скріни з gallery)
      image: "",
      link: "",
      details: {
        task: "Zimmerstatus wurden per Funk und auf Papier weitergegeben: Die Rezeption wusste nicht, ob ein Zimmer zur Ankunft fertig ist, und das Housekeeping nicht, wo es anfangen soll.",
        solution: "Ein System für alle Rollen: Zimmermädchen bekommen ihre Zimmer in der richtigen Reihenfolge, die Hausdame kontrolliert und sieht Risiken, die Rezeption hat ein Live-Board des ganzen Hotels am PC, die Technik bekommt Reparaturaufträge.",
        result: "Zimmer für frühe Anreisen sind rechtzeitig fertig, Risiken sind vorher sichtbar und das ganze Team ist an einem Ort verbunden — auch wenn das WLAN ausfällt.",
        features: ["Zimmerliste mit Prioritäten und Timer", "Reinigungskontrolle durch die Hausdame", "Rezeptions-Board: Status jedes Zimmers live", "Warnung, wenn der Gast vor der Fertigstellung anreist", "Morgenbriefing, Team-Chat und SOS-Taste", "Reparaturen, Fundsachen, funktioniert offline"],
        // скріншоти: kind "desk" — у рамці браузера, "phone" — у рамці телефона; cap — підпис
        gallery: [
          { src: "images/hotel-reception.jpg", kind: "desk", cap: "Rezeption: Live-Board des ganzen Hotels" },
          { src: "images/hotel-rooms.jpg", kind: "phone", cap: "Zimmermädchen: meine Zimmer heute" },
          { src: "images/hotel-room.jpg", kind: "phone", cap: "Zimmerkarte vor der Reinigung" },
          { src: "images/hotel-briefing.jpg", kind: "phone", cap: "Morgenbriefing der Hausdame" },
          { src: "images/hotel-inspect.jpg", kind: "phone", cap: "Hausdame: gefährdete Anreisen" },
          { src: "images/hotel-team.jpg", kind: "phone", cap: "Team im Dienst" }
        ]
      }
    },
    {
      slug: "maps",
      title: "Vernola",
      year: "2026",
      status: "im Test",
      live: true,
      description:
        "Vernola ist eine App für Windows und Mac, in der Wissenskarten lehren: Themen in Zweige gliedern, Karteikarten wiederholen und Abläufe in Bewegung zeigen. Funktioniert offline. Jetzt im Test.",
      tech: ["Windows & Mac", "Offline", "KI-Assistent"],
      mock: "duo",            // картка: великий скрін у браузері + телефон (з gallery)
      image: "",
      link: "https://rkpvrkddsb-sketch.github.io/vernola/",
      details: {
        task: "Wissen ist über Notizen, Chats und Dokumente verstreut: Ein komplexes Thema lässt sich schwer als Ganzes sehen und noch schwerer lernen.",
        solution: "Eine Desktop-App, in der sich jedes Thema in Blöcke, Zweige und Verbindungen gliedert. Karteikarten mit Spaced Repetition und Prüfungsmodus, animierte Ablauf-Szenarien, ein 3D-Flug über die Karte und mehrere Sprachen in einer Karte.",
        result: "Vernola ist jetzt im Test: Die App lässt sich bereits kostenlos für Windows und Mac auf ihrer Website herunterladen. Wir sammeln Feedback vor dem vollen Release.",
        features: ["Karten mit Zweigen, Blöcken und Verbindungen", "Lernen: Karteikarten mit Spaced Repetition und Prüfungsmodus", "Animierte Ablauf-Szenarien und Videoaufnahme", "3D-Flug über die Karte", "Mehrere Sprachen in einer Karte", "Funktioniert offline, Daten bleiben auf dem Computer"],
        gallery: [
          { src: "images/km-map.jpg", kind: "desk", cap: "Eine Karte in Vernola" },
          { src: "images/km-home.jpg", kind: "desk", cap: "Alle Karten" },
          { src: "images/km-phone.jpg", kind: "phone", cap: "Schmales Fenster" }
        ]
      }
    },
    {
      slug: "kulisy",
      title: "Kulisy",
      icon: "images/kulisy-icon.svg",
      year: "2026",
      status: "in Entwicklung",
      description:
        "Kulisy ist eine App für Bands und ihre Crew: Tour, Tagesablauf am Showtag, Bühnenplan, Setlist, Rider und Finanzen an einem Ort. Das Management plant, Technik und Band sehen einen fertigen Plan.",
      tech: ["Web-App", "Handy + Desktop", "Für Bands & Touren"],
      mock: "duo",
      image: "",
      link: "",
      details: {
        task: "Eine Tour läuft über Dutzende Chats, Tabellen und PDFs: wer wann ankommt, wo der Verstärker steht, welche Setlist heute gilt. Irgendetwas geht immer in letzter Minute verloren.",
        solution: "Eine App für die ganze Tour: Konzertkalender mit Status jedes Termins, Tagesablauf, Bühnenplan per Drag-and-drop, Setlist mit Timing, Rider, Crew, Gästeliste und Finanzen pro Show.",
        result: "Jetzt in Entwicklung. Ziel: Am Showtag öffnet die ganze Crew eine Seite und weiß, was zu tun ist – auch offline.",
        features: ["Tour: Terminkalender und Status jeder Show", "Tagesablauf: vom Load-in bis zum Auftritt", "Bühnenplan: Equipment mit Maus oder Finger verschieben", "Setlist mit Timing und Notizen", "Rider, Crew und Gästeliste", "Finanzen: Gage, Merch und Kosten pro Show"],
        gallery: [
          { src: "images/kul-stage.jpg", kind: "desk", cap: "Bühnenplan" },
          { src: "images/kul-day.jpg", kind: "desk", cap: "Tagesablauf am Showtag" },
          { src: "images/kul-tour.jpg", kind: "desk", cap: "Tour und Status der Termine" },
          { src: "images/kul-phone-day.jpg", kind: "phone", cap: "Showtag auf dem Handy" },
          { src: "images/kul-phone-stage.jpg", kind: "phone", cap: "Bühne auf dem Handy" },
          { src: "images/kul-phone-set.jpg", kind: "phone", cap: "Setlist" }
        ]
      }
    },
    {
      slug: "wattly-app",
      title: "Wattly App",
      icon: "images/wattly-app-icon.svg",
      year: "2026",
      status: "in Entwicklung",
      description:
        "Wattly App ist eine Desktop-App, die im Hintergrund misst, wie viel Strom der Computer verbraucht und was das zu Ihrem Tarif kostet. Live-Watt, Monatsprognose, Budget und Kosten pro Programm. Ohne Internet und Anmeldung.",
      tech: ["Mac · Windows · Linux", "Läuft im Hintergrund", "Offline"],
      image: "images/wapp-overview.jpg",
      link: "",
      details: {
        task: "Wattly Web zeigt bereits, was Haushaltsgeräte kosten. Doch meist sitzt man am Computer und weiß nicht, wie viel er gerade verbraucht und welche Programme schuld sind.",
        solution: "Die App läuft im Hintergrund und in der Mac-Menüleiste. Auf einem MacBook liest sie echte Daten vom Power-Controller, auf anderen Rechnern schätzt sie nach CPU-Last. Sie zeigt Live-Watt, Summen für heute und den Monat mit Prognose, Aufteilung nach Programmen, Verlauf und Bericht. Der Haushaltsrechner der Web-Version ist auch dabei.",
        result: "Jetzt in Entwicklung, Version 0.1. Sie lässt sich bereits für Mac bauen, automatische Builds für Windows und Linux sind in Vorbereitung.",
        features: ["Live-Verbrauch in Watt mit Diagramm der letzten Minuten", "Heute, gestern, dieser Monat und Prognose", "Was jedes Programm kostet: Chrome, Telegram, Spiele", "Monatsbudget mit Benachrichtigungen", "Symbol in der Mac-Menüleiste und Autostart", "Mein Zuhause: Gerätrechner, Ausfälle, Solar", "Verlauf, Bericht und CSV-Export", "5 Themes hell und dunkel"],
        gallery: [
          { src: "images/wapp-overview.jpg", kind: "desk", cap: "Übersicht, Theme Wattly" },
          { src: "images/wapp-apricot-overview.jpg", kind: "desk", cap: "Übersicht, Theme Apricot" },
          { src: "images/wapp-fog-overview.jpg", kind: "desk", cap: "Übersicht, Theme Fog (hell)" },
          { src: "images/wapp-apricot-home.jpg", kind: "desk", cap: "Mein Zuhause, Theme Apricot (hell)" },
          { src: "images/wapp-fog-home.jpg", kind: "desk", cap: "Mein Zuhause, Theme Fog" },
          { src: "images/wapp-moss-apps.jpg", kind: "desk", cap: "Programme, Theme Moss" },
          { src: "images/wapp-moss-history.jpg", kind: "desk", cap: "Verlauf, Theme Moss (hell)" },
          { src: "images/wapp-dusk-report.jpg", kind: "desk", cap: "Bericht, Theme Dusk" }
        ]
      }
    },
    {
      slug: "wattly",
      title: "Wattly Web",
      icon: "images/wattly-icon.svg",
      year: "2026",
      status: "in Entwicklung",
      description:
        "Wattly Web ist ein Stromrechner im Browser: Geräte hinzufügen und sofort sehen, was sie pro Tag, Monat und Jahr kosten. Dazu Solaranlagen, Stromausfälle und Spartipps.",
      tech: ["Web-App", "Handy + Desktop", "UA / EN"],
      mock: "duo",
      image: "",
      link: "",
      details: {
        task: "Die Stromrechnung kommt als eine Zahl, und unklar ist, was am meisten verbraucht: PC, Boiler oder NAS. Bei Stromausfällen muss man zudem wissen, wie lange die Powerstation reicht.",
        solution: "Ein Rechner, in dem jedes Gerät eigene Leistung, Stunden und Tage hat. Wattly berechnet die Kosten nach Landestarif, zeigt die Last pro Stunde und Woche, teilt Kosten nach Orten und Räumen auf, plant Solarmodule und berechnet, wie lange USV oder Generator halten.",
        result: "Jetzt in Entwicklung. Die Berechnung funktioniert bereits auf Ukrainisch und Englisch, mit aktuellem ukrainischem Tarif und Tag-/Nachtzähler.",
        features: ["Kosten jedes Geräts pro Tag, Monat und Jahr", "Lastdiagramm nach Stunden", "Orte und Räume: Wohnung, Datscha, Büro", "Solaranlage: wie viele Module und wann sie sich lohnt", "Stromausfall: wie lange Powerstation oder Generator reichen", "Zählerstände und Spartipps"],
        gallery: [
          { src: "images/wat-main.jpg", kind: "desk", cap: "Startbildschirm" },
          { src: "images/wat-devices.jpg", kind: "desk", cap: "Meine Geräte und Tarif" },
          { src: "images/wat-solar.jpg", kind: "desk", cap: "Solaranlage" },
          { src: "images/wat-outage.jpg", kind: "desk", cap: "Stromausfall" },
          { src: "images/wat-phone-main.jpg", kind: "phone", cap: "Start auf dem Handy" },
          { src: "images/wat-phone-devices.jpg", kind: "phone", cap: "Geräte auf dem Handy" },
          { src: "images/wat-phone-outage.jpg", kind: "phone", cap: "Stromausfall auf dem Handy" }
        ]
      }
    },
    {
      slug: "sportscope",
      title: "SportScope",
      icon: "images/sportscope-icon.png",
      year: "2026",
      status: "in Entwicklung",
      description:
        "SportScope ist eine App für Amateursport, Freunde und Trainer: Fußball, Basketball, Volleyball, Tennis und Hockey, dazu ein eigenes Spielformat. Interaktives Spielfeld, Aufstellungen, Live-Spielverlauf, Taktik und Spielerstatistiken. Funktioniert offline.",
      tech: ["5 Sportarten", "iPhone · iPad · Mac", "Offline"],
      mock: "duo",
      image: "",
      link: "",
      details: {
        task: "Amateursport läuft über Chats und Gedächtnis: wer gespielt hat, wie es ausging, wer getroffen hat. Jede Sportart hat eigene Regeln, Felder und Zählweisen, und Trainern fehlt ein einfaches Werkzeug für alles.",
        solution: "Die Oberfläche ist für alle Sportarten gleich, jede Sportart bringt ihr Feld, ihre Zählregeln, Ereignisse und Positionen mit. Das Feld füllt den Bildschirm, die Bedienung schwebt darüber auf Glasflächen. Spieler werden verschoben, Ereignisse in der Spielerkarte erfasst. Dazu Taktiktafel, Teamausgleich, Turniere, Trainingsplan und Saisonanalyse.",
        result: "Jetzt in Entwicklung, Version 0.21. Fußball, Basketball, Volleyball, Tennis und Hockey laufen bereits mit eigenen Regeln, und ein eigenes Format lässt sich anlegen.",
        features: ["5 Sportarten: Fußball, Basketball, Volleyball, Tennis, Hockey", "Eigenes Format: Spieler, Spielzeiten, Feld, Wertung, Ereignisse", "Eigenes Feld und Zählweise: Tore, Punkte, Sätze", "Spielverlauf: Ereignisse, Wechsel, Uhr", "Taktiktafel: Pässe, Zonen, Spielzüge", "Kader, Teamausgleich und Spielerkarte", "Modi für dich, Freunde und Trainer", "Turniere und Analyse, alles offline"],
        gallery: [
          { src: "images/ss-sports.jpg", kind: "desk", cap: "5 Sportarten" },
          { src: "images/ss-match.jpg", kind: "desk", cap: "Fußball" },
          { src: "images/ss-basketball.jpg", kind: "desk", cap: "Basketball" },
          { src: "images/ss-volleyball.jpg", kind: "desk", cap: "Volleyball" },
          { src: "images/ss-tennis.jpg", kind: "desk", cap: "Tennis" },
          { src: "images/ss-hockey.jpg", kind: "desk", cap: "Hockey" },
          { src: "images/ss-tactics.jpg", kind: "desk", cap: "Taktiktafel" },
          { src: "images/ss-squad.jpg", kind: "desk", cap: "Kader und Aufstellung" },
          { src: "images/ss-phone-match.jpg", kind: "phone", cap: "Spiel auf dem Handy" },
          { src: "images/ss-phone-player.jpg", kind: "phone", cap: "Spielerkarte" },
          { src: "images/ss-phone-overview.jpg", kind: "phone", cap: "Übersicht für Trainer" },
          { src: "images/ss-phone-insights.jpg", kind: "phone", cap: "Analyse" }
        ]
      }
    },
    {
      slug: "logistyka",
      title: "J13 Logistik",
      icon: "images/logistyka-icon.svg",
      year: "2026",
      status: "in Entwicklung",
      description:
        "Ein Versorgungssystem für ein Werk: Lager, Bestellungen, Produktion, Verträge und Qualität an einem Ort. Der Server steht im Werk, die Mitarbeiter arbeiten im Browser, das Lager erscheint als lebendige 3D-Karte.",
      tech: ["Node.js", "Browser", "3D-Lager"],
      mock: "duo",
      image: "",
      link: "",
      details: {
        task: "In der Produktion stehen Lager, Einkauf und Verträge in getrennten Tabellen. Niemand sieht, was bald fehlt, welche Bestellungen sich verspäten und ob das Werk einen Vertrag schafft.",
        solution: "Ein System mit Rollen für Leitung, Management und Lagerist. Ausgabe, Annahme und Inventur, Mindestbestände, Freigabe für Bestellungen über dem Limit, Produkte mit Stücklisten und Aufträgen, Verträge mit Verzugsrisiko, Qualitätsprüfung von Chargen, druckbare Dokumente und ein unveränderliches Bewegungsjournal. Der Startbildschirm zeigt, was heute zu entscheiden ist.",
        result: "Jetzt in Entwicklung, Version 0.1. Die Kernbereiche laufen bereits im Werksnetz; Lieferrouten, Fuhrpark, Finanzen und Englisch folgen.",
        features: ["Lager: Ausgabe, Annahme, Inventur, Mindestbestände", "3D-Lagerkarte mit Editor für Regale und Zonen", "Bestellungen mit Freigabe und Lieferantenbewertung", "Produktion: Produkte, Aufträge, was sich jetzt bauen lässt", "Verträge mit Verzugsrisiko und Teillieferungen", "Qualität: Chargenprüfung, Ausschuss, Seriennummern", "Lieferscheine und Protokolle zum Drucken oder als PDF", "Excel und CSV, Backups, Änderungen sofort für alle sichtbar"],
        gallery: [
          { src: "images/lg-factory.jpg", kind: "desk", cap: "Werk: was heute zu entscheiden ist" },
          { src: "images/lg-stock.jpg", kind: "desk", cap: "Lager" },
          { src: "images/lg-orders.jpg", kind: "desk", cap: "Bestellungen" },
          { src: "images/lg-production.jpg", kind: "desk", cap: "Produktion" },
          { src: "images/lg-contracts.jpg", kind: "desk", cap: "Verträge" },
          { src: "images/lg-quality.jpg", kind: "desk", cap: "Qualität" },
          { src: "images/lg-phone.jpg", kind: "phone", cap: "Auf dem Handy" }
        ]
      }
    },
    {
      slug: "game",
      title: "Unser Mobile Game",
      year: "2026",
      status: "in Arbeit",
      description:
        "Ein Mobile Game für iOS und Android, an dem unser Team gerade arbeitet. Details bleiben bis zum Release geheim 🤫",
      tech: ["iOS", "Android", "Game Design"],
      mock: "game",
      image: "",
      link: "",
      details: {
        task: "Ein Spiel, zu dem man gern zurückkehrt: einfache Regeln am Anfang, aber Tiefe, die sich mit der Zeit zeigt.",
        solution: "Kurze Spielrunden fürs Handy, einfache Ein-Finger-Steuerung und ein langsam steigender Schwierigkeitsgrad, damit es nie langweilig wird.",
        result: "Gerade in Entwicklung. Erste Screenshots und ein Release-Datum gibt es bald — bleib dran.",
        features: ["Für iOS und Android", "Ein-Finger-Steuerung", "Kurze Runden — überall spielbar", "Level werden nach und nach schwerer", "Bestenliste"],
        gallery: []
      }
    },
    {
      slug: "klavogin",
      title: "Klavogin",
      year: "2026",
      status: "online",
      live: true,
      description:
        "Ein Online-Trainer für Tippgeschwindigkeit: Lektionen im Zehnfingersystem, Fehler-Heatmap und 8 Sprachen. Kostenlos, ohne Anmeldung.",
      tech: ["JavaScript", "HTML", "CSS"],
      image: "images/klavogin.jpg",
      link: "klavogin/",
      details: {
        task: "Die meisten Tipptrainer sind voller Werbung, verlangen ein Konto oder kommen mit nicht-englischen Tastaturlayouts schlecht zurecht.",
        solution: "Ein leichter Trainer, der sofort startet: Wörter, Sprichwörter oder eigenen Text tippen – er zeigt Tempo und Fehler und sagt, an welchen Tasten man arbeiten sollte.",
        result: "Läuft direkt im Browser auf jedem Computer, ohne Installation. Der Fortschritt wird auf dem Gerät gespeichert, so sieht man, wie das Tempo wächst.",
        features: ["Zehnfinger-Lektionen Schritt für Schritt", "Tempotest mit Fehler-Heatmap", "Arcade: tippe die fallenden Wörter, bevor sie landen", "Rennen gegen den Geist und 24 Erfolge", "Tägliches Training deiner schwachen Buchstaben", "Funktioniert offline und lässt sich als App installieren"],
        gallery: [
          { src: "images/kl-home.jpg", kind: "desk", cap: "Start: vier Modi" },
          { src: "images/kl-lessons.jpg", kind: "desk", cap: "Zehnfinger-Lektionen" },
          { src: "images/kl-test.jpg", kind: "desk", cap: "Tempotest mit Bildschirmtastatur" },
          { src: "images/kl-arcade.jpg", kind: "desk", cap: "Arcade: Wörter fallen von oben" },
          { src: "images/kl-ach.jpg", kind: "desk", cap: "24 Erfolge" }
        ]
      }
    },
    {
      slug: "plai",
      title: "Plai",
      year: "2026",
      status: "bald im App Store",
      description:
        "Eine Sport-Community für alle, die sich gern bewegen: Laufen, Gehen, Wandern und Radfahren. GPS-Workouts, Routen auf der Karte, Challenges mit Freunden und Apple-Health-Daten an einem Ort.",
      tech: ["iOS", "Android", "Apple Health", "Karten & GPS"],
      mock: "phones",
      image: "",
      link: "",
      details: {
        task: "Aktive Menschen haben ihre Schritte in einer App, Routen in einer anderen und schreiben Freunden noch woanders. Wir wollten einen Ort, an dem Bewegung auch Gemeinschaft ist.",
        solution: "Plai holt deinen Tag aus Apple Health und Health Connect, zeichnet Läufe und Wanderungen per GPS auf, zeigt Routen in der Nähe und bringt das Soziale dazu: Freundes-Feed, Likes, Clubs, gemeinsame Touren und Challenges.",
        result: "Die App ist fertig und wird für den App Store vorbereitet. Alle Anforderungen von Apple sind schon erfüllt: Kontolöschung, Moderation und Datenschutz.",
        features: ["Schritte, Schlaf und Trainingsbereitschaft aus Apple Health", "GPS-Aufzeichnung für Läufe und Wanderungen: Tempo, Distanz, Höhenmeter", "Routen in der Nähe mit Bewertungen und Fotos", "Freundes-Feed, Kommentare, Clubs und gemeinsame Touren", "Challenges und Schritte-Rangliste unter Freunden", "Keine Werbung, kein Tracking, Privatsphäre-Zonen auf der Karte"],
        gallery: [
          { src: "images/plai-today.jpg", kind: "phone", cap: "Heute: neues Workout aus Apple Health" },
          { src: "images/plai-social.jpg", kind: "phone", cap: "Community: Freundes-Feed" },
          { src: "images/plai-explore.jpg", kind: "phone", cap: "Entdecken: Routen und Workouts" },
          { src: "images/plai-today2.jpg", kind: "phone", cap: "Schritte der Freunde heute" }
        ]
      }
    },
    {
      slug: "bots",
      title: "Bots für Telegram und WhatsApp",
      year: "2025 — heute",
      status: "auf Bestellung",
      description:
        "Chatbots für Unternehmen: Sie nehmen Anfragen und Buchungen an, beantworten häufige Fragen und verschicken Erinnerungen.",
      tech: ["Telegram Bot API", "WhatsApp API", "Automatisierung"],
      mock: "phones",
      image: "",
      link: "",
      details: {
        task: "Unternehmen verlieren Kunden, wenn sie in Messengern nicht schnell genug antworten – besonders abends und am Wochenende.",
        solution: "Ein Telegram- oder WhatsApp-Bot, der typische Fragen selbst beantwortet, Anfragen und Buchungen annimmt und den Kunden bei Bedarf an einen Menschen übergibt.",
        result: "Kunden bekommen rund um die Uhr in Sekunden eine Antwort, und der Inhaber sieht alle Anfragen an einem Ort.",
        features: [
          "Anfragen und Buchungen",
          "Antworten auf häufige Fragen",
          "Erinnerungen für Kunden",
          "Übergabe des Chats an einen Mitarbeiter",
          "Benachrichtigung des Inhabers über neue Anfragen"
        ],
        gallery: [
          { src: "images/bot-book.jpg", kind: "phone", cap: "Tischreservierung in 4 Schritten" },
          { src: "images/bot-menu.jpg", kind: "phone", cap: "Speisekarte und Antworten" },
          { src: "images/bot-human.jpg", kind: "phone", cap: "Übergabe an einen Mitarbeiter" }
        ]
      }
    }
  ],

  skills: ["JavaScript", "React", "React Native", "Node.js", "Python", "Swift", "SQL", "Supabase", "Apple Health", "Telegram Bot API", "WhatsApp API", "Git"],

  experience: [
    { period: "2026 — heute", title: "Hotelplattform", place: "Teamprojekt" },
    { period: "2026 — heute", title: "Mobile Game", place: "Teamprojekt" },
    { period: "2025 — 2026", title: "Plai — Sport-App", place: "Teamprojekt" },
    { period: "2026", title: "Klavogin — Tipptrainer", place: "Teamprojekt" },
    { period: "2025 — heute", title: "Bots für Telegram und WhatsApp", place: "Auf Bestellung" }
  ],

  // Testimonials — the section stays hidden while the list is empty.
  // { text: "The bot took half the calls off us in a week!", name: "Olena", role: "Café owner" },
  testimonials: [
  ],

  // How we work
  process: [
    { title: "Anfrage",    text: "Sie klicken auf „Bestellen“ und schreiben kurz, was Sie brauchen." },
    { title: "Besprechung", text: "Wir klären die Aufgabe, schlagen eine Lösung vor und vereinbaren Preis und Zeitplan." },
    { title: "Entwicklung", text: "Wir bauen das Projekt und zeigen unterwegs Zwischenstände." },
    { title: "Launch",     text: "Wir gehen live, zeigen Ihnen die Bedienung und bleiben für den Support erreichbar." }
  ],

  faq: [
    {
      q: "Was kostet ein Bot?",
      a: "Das hängt von der Aufgabe ab: Ein einfacher Bot für Anfragen und FAQs ist günstig, ein komplexer mit Zahlungen, CRM und mehreren Abläufen kostet mehr. Schreiben Sie uns, was Sie brauchen, und wir nennen einen genauen Preis."
    },
    {
      q: "Wie lange dauert die Entwicklung?",
      a: "Ein einfacher Bot dauert ein paar Tage. Ein größeres Projekt wie eine Plattform oder ein Bot mit Integrationen ab einigen Wochen. Den Zeitplan vereinbaren wir gleich am Anfang."
    },
    {
      q: "Kann man später noch etwas ändern?",
      a: "Ja. Texte, Buttons, Abläufe und neue Funktionen lassen sich nach dem Launch ergänzen – wir bleiben erreichbar und helfen bei Updates."
    },
    {
      q: "Arbeiten Sie nur mit Telegram und WhatsApp?",
      a: "Bots vor allem dafür, weil Kunden dort ohnehin schreiben. Außerdem bauen wir Webplattformen und Apps für konkrete Unternehmen."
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
