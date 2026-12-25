// =====================================================
//  ENGLISH VERSION OF THE SITE TEXTS.
//  Same structure as content.js — edit only what's in quotes.
//  Keep "slug" and "project" values the SAME as in content.js.
// =====================================================

const site_en = {
  name: "j13",
  role: "Development team",
  location: "Planet Earth",
  available: "Open to new projects",

  // Main phrase on the first screen
  headline: "Apps, platforms & bots.",
  // Short line under the main phrase ("" — none)
  tagline: "From idea to launch.",
  intro: "We are a small development team. We build web platforms, apps and bots for businesses — from idea to launch, and we stay around for support.",

  // Running line under the first screen
  marquee: [
    { text: "Web platforms",     project: "hotel" },
    { text: "Vernola", project: "maps" },
    { text: "Kulisy", project: "kulisy" },
    { text: "For bands", project: "kulisy" },
    { text: "Wattly App", project: "wattly-app" },
    { text: "Mac app", project: "wattly-app" },
    { text: "Wattly Web", project: "wattly" },
    { text: "Power calculator", project: "wattly" },
    { text: "SportScope", project: "sportscope" },
    { text: "Football · basketball · tennis", project: "sportscope" },
    { text: "J13 Logistics", project: "logistyka" },
    { text: "Supply system", project: "logistyka" },
    { text: "Mobile game", project: "game" },
    { text: "Telegram bots",     project: "bots" },
    { text: "WhatsApp bots",     project: "bots" },
    { text: "Automation",        project: "bots" },
    { text: "Booking systems",   project: "hotel" },
    { text: "Typing trainer",    project: "klavogin" },
    { text: "Sports app",      project: "plai" }
  ],

  // Counters
  stats: [
    { value: 15, suffix: "+",  label: "social media bots built by our team" },
    { value: 6,  suffix: "+",  label: "major projects in the portfolio" },
    { value: 24, suffix: "/7", label: "our bots work without days off" }
  ],

  projects: [
    {
      slug: "hotel",
      title: "Hotel platform",
      year: "2026",
      status: "in progress",
      live: true,
      description:
        "A hotel system: housekeepers see their rooms on the phone, the supervisor inspects the cleaning, and reception knows in real time which rooms are ready for check-in.",
      tech: ["Web app", "Phone + PC", "Offline mode"],
      mock: "hotel",          // картка: ПК рецепції + телефон покоївки (скріни з gallery)
      image: "",
      link: "",
      details: {
        task: "Room statuses were passed on by radio and on paper: reception didn't know if a room was ready for the guest's arrival, and housekeepers didn't know where to start.",
        solution: "One system for every role: housekeepers get their rooms in the right order, the supervisor inspects and sees risks, reception gets a live board of the whole hotel on the PC, and maintenance gets repair tickets.",
        result: "Rooms for early arrivals are ready on time, risks are visible in advance, and the whole team stays connected in one place — even when the Wi‑Fi drops.",
        features: ["Housekeeper room list with priorities and a timer", "Cleaning inspection by the supervisor", "Reception board: every room's status live", "Warnings when a guest arrives before the room is ready", "Morning briefing, team chat and an SOS button", "Repair tickets, Lost & Found, works offline"],
        // скріншоти: kind "desk" — у рамці браузера, "phone" — у рамці телефона; cap — підпис
        gallery: [
          { src: "images/hotel-reception.jpg", kind: "desk", cap: "Reception: live board of the whole hotel" },
          { src: "images/hotel-rooms.jpg", kind: "phone", cap: "Housekeeper: my rooms today" },
          { src: "images/hotel-room.jpg", kind: "phone", cap: "Room card before cleaning" },
          { src: "images/hotel-briefing.jpg", kind: "phone", cap: "Morning briefing from the supervisor" },
          { src: "images/hotel-inspect.jpg", kind: "phone", cap: "Supervisor: arrivals at risk" },
          { src: "images/hotel-team.jpg", kind: "phone", cap: "Team on shift" }
        ]
      }
    },
    {
      slug: "maps",
      title: "Vernola",
      year: "2026",
      status: "in testing",
      live: true,
      description:
        "Vernola is a Windows and Mac app where knowledge maps teach: break any topic into branches, review cards and show processes in motion. Works offline. Now in testing.",
      tech: ["Windows & Mac", "Offline", "AI assistant"],
      mock: "duo",            // картка: великий скрін у браузері + телефон (з gallery)
      image: "",
      link: "https://rkpvrkddsb-sketch.github.io/vernola/",
      details: {
        task: "Knowledge is scattered across notes, chats and documents: a complex topic is hard to see as a whole, and even harder to learn.",
        solution: "A desktop app where any topic breaks down into blocks, branches and links. Spaced-repetition cards and exam mode, animated process scenarios, a 3D fly-through of the map and several languages in one map.",
        result: "Vernola is in testing now: you can already download it for free for Windows and Mac from its website. We're collecting feedback before the full release.",
        features: ["Maps with branches, blocks and links", "Learning: spaced-repetition cards and exam mode", "Animated process scenarios and video recording", "3D fly-through of the map", "Several languages in one map", "Works offline, your data stays on your computer"],
        gallery: [
          { src: "images/km-map.jpg", kind: "desk", cap: "A map in Vernola" },
          { src: "images/km-home.jpg", kind: "desk", cap: "All maps" },
          { src: "images/km-phone.jpg", kind: "phone", cap: "Narrow window" }
        ]
      }
    },
    {
      slug: "kulisy",
      title: "Kulisy",
      icon: "images/kulisy-icon.svg",
      year: "2026",
      status: "in development",
      description:
        "Kulisy is an app for a band and its crew: tour, show-day schedule, stage plot, setlist, rider and money in one place. The manager builds it all, and techs and artists see a ready plan.",
      tech: ["Web app", "Phone + desktop", "For bands & tours"],
      mock: "duo",
      image: "",
      link: "",
      details: {
        task: "A band's tour runs on dozens of chats, spreadsheets and PDFs: who loads in when, where the amp goes, which setlist tonight. Something always gets lost at the last minute.",
        solution: "One app for the whole tour: a show calendar with readiness for each date, a show-day schedule, a drag-and-drop stage plot, a timed setlist, rider, crew, guest list and money per show.",
        result: "In development now. The goal: on show day the whole crew opens one page and knows what to do, even offline.",
        features: ["Tour: date calendar and readiness of each show", "Day sheet: from load-in to stage time", "Stage plot: drag gear with a mouse or finger", "Setlist with timing and notes", "Rider, crew and guest list", "Money: fee, merch and costs per show"],
        gallery: [
          { src: "images/kul-stage.jpg", kind: "desk", cap: "Stage plot" },
          { src: "images/kul-day.jpg", kind: "desk", cap: "Show-day schedule" },
          { src: "images/kul-tour.jpg", kind: "desk", cap: "Tour and date readiness" },
          { src: "images/kul-phone-day.jpg", kind: "phone", cap: "Show day on a phone" },
          { src: "images/kul-phone-stage.jpg", kind: "phone", cap: "Stage on a phone" },
          { src: "images/kul-phone-set.jpg", kind: "phone", cap: "Setlist" }
        ]
      }
    },
    {
      slug: "wattly-app",
      title: "Wattly App",
      icon: "images/wattly-app-icon.svg",
      year: "2026",
      status: "in development",
      description:
        "Wattly App is a desktop app that quietly tracks how much power your computer uses and what it costs at your tariff. Live watts, a monthly forecast, a budget and the cost of each app. No internet or sign-up needed.",
      tech: ["Mac · Windows · Linux", "Runs in the background", "Works offline"],
      image: "images/wapp-overview.jpg",
      link: "",
      details: {
        task: "Wattly Web already shows what home devices cost. But most of the time people sit at a computer and have no idea how much it uses right now or which apps are to blame.",
        solution: "The app lives in the background and in the Mac menu bar. On a MacBook it reads real data from the power controller; on other computers it estimates from CPU load. It shows live watts, totals for today and the month with a forecast, a per-app breakdown, history and a report. The home calculator from the web version is built in too.",
        result: "In development now, version 0.1. It already builds for Mac, and automatic builds for Windows and Linux are being set up.",
        features: ["Live power in watts with a chart of recent minutes", "Today, yesterday, this month and a forecast", "What each app costs: Chrome, Telegram, games", "Monthly budget with alerts", "Mac menu bar icon and launch at login", "My home: device calculator, outages, solar", "History, report and CSV export", "5 themes in light and dark"],
        gallery: [
          { src: "images/wapp-overview.jpg", kind: "desk", cap: "Overview, Wattly theme" },
          { src: "images/wapp-apricot-overview.jpg", kind: "desk", cap: "Overview, Apricot theme" },
          { src: "images/wapp-fog-overview.jpg", kind: "desk", cap: "Overview, Fog theme (light)" },
          { src: "images/wapp-apricot-home.jpg", kind: "desk", cap: "My home, Apricot theme (light)" },
          { src: "images/wapp-fog-home.jpg", kind: "desk", cap: "My home, Fog theme" },
          { src: "images/wapp-moss-apps.jpg", kind: "desk", cap: "Apps, Moss theme" },
          { src: "images/wapp-moss-history.jpg", kind: "desk", cap: "History, Moss theme (light)" },
          { src: "images/wapp-dusk-report.jpg", kind: "desk", cap: "Report, Dusk theme" }
        ]
      }
    },
    {
      slug: "wattly",
      title: "Wattly Web",
      icon: "images/wattly-icon.svg",
      year: "2026",
      status: "in development",
      description:
        "Wattly Web is an in-browser electricity calculator: add your devices and instantly see what they cost per day, month and year. Plus solar panels, power outages and tips to pay less.",
      tech: ["Web app", "Phone + desktop", "UA / EN"],
      mock: "duo",
      image: "",
      link: "",
      details: {
        task: "The power bill arrives as one number, and it's unclear what uses the most: the computer, the water heater or the NAS. During outages you also need to know how long a power station will last.",
        solution: "A calculator where every device has its own wattage, hours and days of use. Wattly prices it at your country's tariff, shows a daily and weekly load chart, splits costs by places and rooms, sizes solar panels and works out how long a UPS or generator will last.",
        result: "In development now. The calculation already works in Ukrainian and English, with the current Ukrainian tariff and a day/night meter.",
        features: ["Cost of each device per day, month and year", "Hourly load chart", "Places and rooms: flat, country house, office", "Solar panels: how many you need and when they pay off", "Outages: how long a power station or generator lasts", "Meter readings and tips to pay less"],
        gallery: [
          { src: "images/wat-main.jpg", kind: "desk", cap: "Main screen" },
          { src: "images/wat-devices.jpg", kind: "desk", cap: "My devices and tariff" },
          { src: "images/wat-solar.jpg", kind: "desk", cap: "Solar panels" },
          { src: "images/wat-outage.jpg", kind: "desk", cap: "Power outage" },
          { src: "images/wat-phone-main.jpg", kind: "phone", cap: "Main screen on a phone" },
          { src: "images/wat-phone-devices.jpg", kind: "phone", cap: "Devices on a phone" },
          { src: "images/wat-phone-outage.jpg", kind: "phone", cap: "Outage on a phone" }
        ]
      }
    },
    {
      slug: "sportscope",
      title: "SportScope",
      icon: "images/sportscope-icon.png",
      year: "2026",
      status: "in development",
      description:
        "SportScope is an app for amateur sport, friends and coaches: football, basketball, volleyball, tennis and hockey, plus your own game format. An interactive pitch, line-ups, live match tracking, tactics and player stats. Works offline.",
      tech: ["5 sports", "iPhone · iPad · Mac", "Offline"],
      mock: "duo",
      image: "",
      link: "",
      details: {
        task: "Amateur sport runs on group chats and memory: who played, what the score was, who scored. Every sport has its own rules, court and scoring, and coaches lack one simple tool for all of it.",
        solution: "The shell is the same for every sport, and each sport brings its own court, scoring rules, events and positions. The court fills the screen and the controls float above it on glass panels. Drag players around and log events in the player card. There's a tactics board, team balancing, tournaments, a coach's session plan and season analytics.",
        result: "In development now, version 0.21. Football, basketball, volleyball, tennis and hockey already work with their own rules, and you can build your own game format.",
        features: ["5 sports: football, basketball, volleyball, tennis, hockey", "Custom format: players, periods, court, scoring, events", "Each sport's own court and scoring: goals, points, sets", "Match tracking: events, subs, timer", "Tactics board: passes, zones, play steps", "Line-ups, team balancing and player cards", "Modes for yourself, friends and coaches", "Tournaments and analytics, all offline"],
        gallery: [
          { src: "images/ss-sports.jpg", kind: "desk", cap: "5 sports" },
          { src: "images/ss-match.jpg", kind: "desk", cap: "Football" },
          { src: "images/ss-basketball.jpg", kind: "desk", cap: "Basketball" },
          { src: "images/ss-volleyball.jpg", kind: "desk", cap: "Volleyball" },
          { src: "images/ss-tennis.jpg", kind: "desk", cap: "Tennis" },
          { src: "images/ss-hockey.jpg", kind: "desk", cap: "Hockey" },
          { src: "images/ss-tactics.jpg", kind: "desk", cap: "Tactics board" },
          { src: "images/ss-squad.jpg", kind: "desk", cap: "Line-up and formation" },
          { src: "images/ss-phone-match.jpg", kind: "phone", cap: "Match on a phone" },
          { src: "images/ss-phone-player.jpg", kind: "phone", cap: "Player card" },
          { src: "images/ss-phone-overview.jpg", kind: "phone", cap: "Coach overview" },
          { src: "images/ss-phone-insights.jpg", kind: "phone", cap: "Analytics" }
        ]
      }
    },
    {
      slug: "logistyka",
      title: "J13 Logistics",
      icon: "images/logistyka-icon.svg",
      year: "2026",
      status: "in development",
      description:
        "A supply system for a factory: stock, orders, production, contracts and quality in one place. The server runs at the factory, staff use it in the browser, and the warehouse appears as a live 3D map.",
      tech: ["Node.js", "Browser", "3D warehouse"],
      mock: "duo",
      image: "",
      link: "",
      details: {
        task: "In manufacturing, stock, purchasing and contracts live in separate spreadsheets. Nobody sees what will run out soon, which orders are late, or whether the factory will meet a contract.",
        solution: "One system with director, manager and storekeeper roles. Issuing, receiving and stocktakes, minimum levels, approval for orders over the limit, products with bills of materials and jobs, contracts with delay risk, batch quality checks, printable documents and a tamper-proof movement log. The home screen shows what to decide today.",
        result: "In development now, version 0.1. The core sections already run on the factory network; shipment routes, fleet, finance and English come next.",
        features: ["Stock: issue, receive, stocktake, minimums", "3D warehouse map with a racks and zones editor", "Orders with approvals and supplier reliability", "Production: products, jobs, how many can be built now", "Contracts with delay risk and partial shipments", "Quality: batch checks, defects, serial numbers", "Waybills and certificates to print or PDF", "Excel and CSV, backups, changes visible to everyone at once"],
        gallery: [
          { src: "images/lg-factory.jpg", kind: "desk", cap: "Factory: what to decide today" },
          { src: "images/lg-stock.jpg", kind: "desk", cap: "Stock" },
          { src: "images/lg-orders.jpg", kind: "desk", cap: "Orders" },
          { src: "images/lg-production.jpg", kind: "desk", cap: "Production" },
          { src: "images/lg-contracts.jpg", kind: "desk", cap: "Contracts" },
          { src: "images/lg-quality.jpg", kind: "desk", cap: "Quality" },
          { src: "images/lg-phone.jpg", kind: "phone", cap: "On a phone" }
        ]
      }
    },
    {
      slug: "game",
      title: "Our mobile game",
      year: "2026",
      status: "in progress",
      description:
        "A mobile game for iOS and Android that our team is working on right now. We're keeping the details secret until release 🤫",
      tech: ["iOS", "Android", "Game design"],
      mock: "game",
      image: "",
      link: "",
      details: {
        task: "Make a game you want to come back to: simple rules at the start, with depth that opens up over time.",
        solution: "Short play sessions made for a phone, easy one-finger controls and a gradual difficulty curve so it never gets boring.",
        result: "In development now. First screenshots and a release date are coming soon — stay tuned.",
        features: ["For iOS and Android", "One-finger controls", "Short sessions — play anywhere", "Levels that gradually get harder", "Leaderboard"],
        gallery: []
      }
    },
    {
      slug: "klavogin",
      title: "Klavogin",
      year: "2026",
      status: "live",
      live: true,
      description:
        "An online typing speed trainer: touch-typing lessons, an error heatmap and 8 languages. Free, no sign-up.",
      tech: ["JavaScript", "HTML", "CSS"],
      image: "images/klavogin.jpg",
      link: "klavogin/",
      details: {
        task: "Most typing trainers are full of ads, require an account or handle non-English layouts poorly.",
        solution: "A lightweight trainer that opens instantly: type words, proverbs or your own text, and it shows your speed and mistakes and points out which keys to work on.",
        result: "Runs right in the browser on any computer, nothing to install. Progress is saved on the device, so you can watch your speed grow.",
        features: ["Step-by-step touch-typing lessons", "Speed test with an error heatmap", "Arcade: type the falling words before they land", "Ghost race and 24 achievements", "Daily training of your own weak letters", "Works offline and installs as an app"],
        gallery: [
          { src: "images/kl-home.jpg", kind: "desk", cap: "Home: four modes" },
          { src: "images/kl-lessons.jpg", kind: "desk", cap: "Touch-typing lessons" },
          { src: "images/kl-test.jpg", kind: "desk", cap: "Speed test with on-screen keyboard" },
          { src: "images/kl-arcade.jpg", kind: "desk", cap: "Arcade: words fall from above" },
          { src: "images/kl-ach.jpg", kind: "desk", cap: "24 achievements" }
        ]
      }
    },
    {
      slug: "plai",
      title: "Plai",
      year: "2026",
      status: "coming to the App Store",
      description:
        "A sports community for people who love to move: running, walking, hiking and cycling. GPS workouts, trails on the map, challenges with friends and Apple Health data in one place.",
      tech: ["iOS", "Android", "Apple Health", "Maps & GPS"],
      mock: "phones",
      image: "",
      link: "",
      details: {
        task: "Active people keep their steps in one app, routes in another and talk to friends somewhere else. We wanted one place where moving is also a community.",
        solution: "Plai pulls your day from Apple Health and Health Connect, records runs and hikes with GPS, shows trails nearby and adds the social side: a friends feed, likes, clubs, group outings and challenges.",
        result: "The app is finished and being prepared for the App Store. All of Apple's requirements are already covered: account deletion, moderation and privacy.",
        features: ["Steps, sleep and training readiness from Apple Health", "GPS recording for runs and hikes: pace, distance, elevation", "Trails nearby with reviews and photos", "Friends feed, comments, clubs and group outings", "Challenges and a friends' step leaderboard", "No ads, no tracking, privacy zones on the map"],
        gallery: [
          { src: "images/plai-today.jpg", kind: "phone", cap: "Today: a new workout from Apple Health" },
          { src: "images/plai-social.jpg", kind: "phone", cap: "Community: friends feed" },
          { src: "images/plai-explore.jpg", kind: "phone", cap: "Explore: trails and workouts" },
          { src: "images/plai-today2.jpg", kind: "phone", cap: "Friends' steps today" }
        ]
      }
    },
    {
      slug: "bots",
      title: "Bots for Telegram and WhatsApp",
      year: "2025 — now",
      status: "made to order",
      description:
        "Chatbots for business: they take requests and bookings, answer common questions and send reminders.",
      tech: ["Telegram Bot API", "WhatsApp API", "Automation"],
      mock: "phones",
      image: "",
      link: "",
      details: {
        task: "Businesses lose customers when they can't reply in messengers fast enough — especially in the evenings and at weekends.",
        solution: "A Telegram or WhatsApp bot that answers typical questions on its own, takes requests and bookings, and hands the customer to a real person when needed.",
        result: "Customers get a reply within seconds, 24/7, and the owner sees every request in one place.",
        features: [
          "Requests and bookings",
          "Answers to common questions",
          "Reminders for customers",
          "Handing the chat to a manager",
          "Alerts to the owner about new requests"
        ],
        gallery: [
          { src: "images/bot-book.jpg", kind: "phone", cap: "Booking a table in 4 steps" },
          { src: "images/bot-menu.jpg", kind: "phone", cap: "Menu and answers to questions" },
          { src: "images/bot-human.jpg", kind: "phone", cap: "Handing the chat to a manager" }
        ]
      }
    }
  ],

  skills: ["JavaScript", "React", "React Native", "Node.js", "Python", "Swift", "SQL", "Supabase", "Apple Health", "Telegram Bot API", "WhatsApp API", "Git"],

  experience: [
    { period: "2026 — now", title: "Hotel platform", place: "Team project" },
    { period: "2026 — now", title: "Mobile game", place: "Team project" },
    { period: "2025 — 2026", title: "Plai — sports app", place: "Team project" },
    { period: "2026", title: "Klavogin — typing trainer", place: "Team project" },
    { period: "2025 — now", title: "Bots for Telegram and WhatsApp", place: "Made to order" }
  ],

  // Testimonials — the section stays hidden while the list is empty.
  // { text: "The bot took half the calls off us in a week!", name: "Olena", role: "Café owner" },
  testimonials: [
  ],

  // How we work
  process: [
    { title: "Request",    text: "You hit “Order” and tell us briefly what you need." },
    { title: "Discussion", text: "We clarify the task, propose a solution and agree on price and timeline." },
    { title: "Development", text: "We build the project and show progress along the way." },
    { title: "Launch",     text: "We launch, show you how to use it and stay in touch for support." }
  ],

  faq: [
    {
      q: "How much does a bot cost?",
      a: "It depends on the task: a simple bot for requests and FAQs is affordable; a complex one with payments, a CRM and several flows costs more. Tell us what you need and we'll give you an exact price."
    },
    {
      q: "How long does development take?",
      a: "A simple bot takes a few days. A bigger project, like a platform or a bot with integrations, takes from a few weeks. We agree on the timeline at the start."
    },
    {
      q: "Can things be changed later?",
      a: "Yes. Texts, buttons, flows and new features can be added after launch — we stay in touch and help with updates."
    },
    {
      q: "Do you only work with Telegram and WhatsApp?",
      a: "Bots — mostly for those, because that's where customers already talk. We also build web platforms and apps for specific businesses."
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
