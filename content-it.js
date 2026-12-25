// =====================================================
//  ITALIAN VERSION OF THE SITE TEXTS (auto-selected for it-* browsers).
//  Same structure as content-en.js — edit only what's in quotes.
//  Keep "slug" and "project" values the SAME as in content.js.
// =====================================================

const site_it = {
  name: "j13",
  role: "Team di sviluppo",
  location: "Pianeta Terra",
  available: "Aperti a nuovi progetti",

  // Main phrase on the first screen
  headline: "App, piattaforme e bot.",
  // Short line under the main phrase ("" — none)
  tagline: "Dall'idea al lancio.",
  intro: "Siamo un piccolo team di sviluppo. Realizziamo piattaforme web, app e bot per le aziende: dall'idea al lancio, e poi restiamo al vostro fianco per l'assistenza.",

  // Running line under the first screen
  marquee: [
    { text: "Piattaforme web",     project: "hotel" },
    { text: "Vernola", project: "maps" },
    { text: "Kulisy", project: "kulisy" },
    { text: "Per band", project: "kulisy" },
    { text: "Wattly App", project: "wattly-app" },
    { text: "App per Mac", project: "wattly-app" },
    { text: "Wattly Web", project: "wattly" },
    { text: "Calcolatore di luce", project: "wattly" },
    { text: "SportScope", project: "sportscope" },
    { text: "Calcio · basket · tennis", project: "sportscope" },
    { text: "J13 Logistica", project: "logistyka" },
    { text: "Sistema di approvvigionamento", project: "logistyka" },
    { text: "Gioco mobile", project: "game" },
    { text: "Bot Telegram",     project: "bots" },
    { text: "Bot WhatsApp",     project: "bots" },
    { text: "Automazione",        project: "bots" },
    { text: "Sistemi di prenotazione",   project: "hotel" },
    { text: "Allenatore di dattilografia",    project: "klavogin" },
    { text: "App sportiva",      project: "plai" }
  ],

  // Counters
  stats: [
    { value: 15, suffix: "+",  label: "bot per social creati dal nostro team" },
    { value: 6,  suffix: "+",  label: "grandi progetti nel portfolio" },
    { value: 24, suffix: "/7", label: "i nostri bot lavorano senza giorni liberi" }
  ],

  projects: [
    {
      slug: "hotel",
      title: "Piattaforma per hotel",
      year: "2026",
      status: "in sviluppo",
      live: true,
      description:
        "Un sistema per hotel: le cameriere ai piani vedono le loro camere sul telefono, la governante controlla la pulizia e la reception sa in tempo reale quali camere sono pronte.",
      tech: ["Web app", "Telefono + PC", "Modalità offline"],
      mock: "hotel",          // картка: ПК рецепції + телефон покоївки (скріни з gallery)
      image: "",
      link: "",
      details: {
        task: "Gli stati delle camere passavano via radio e su carta: la reception non sapeva se una camera era pronta per l'arrivo e le cameriere da dove iniziare.",
        solution: "Un sistema per tutti i ruoli: la cameriera riceve le camere nell'ordine giusto, la governante controlla e vede i rischi, la reception ha una bacheca di tutto l'hotel sul PC e la manutenzione riceve le richieste di riparazione.",
        result: "Le camere per gli arrivi anticipati sono pronte in tempo, i rischi si vedono prima e tutto il team comunica in un unico posto — anche senza Wi‑Fi.",
        features: ["Elenco camere con priorità e timer", "Controllo della pulizia da parte della governante", "Bacheca reception: stato di ogni camera in tempo reale", "Avviso se l'ospite arriva prima che la camera sia pronta", "Briefing mattutino, chat del team e pulsante SOS", "Riparazioni, oggetti smarriti, funziona offline"],
        // скріншоти: kind "desk" — у рамці браузера, "phone" — у рамці телефона; cap — підпис
        gallery: [
          { src: "images/hotel-reception.jpg", kind: "desk", cap: "Reception: bacheca live di tutto l'hotel" },
          { src: "images/hotel-rooms.jpg", kind: "phone", cap: "Cameriera: le mie camere di oggi" },
          { src: "images/hotel-room.jpg", kind: "phone", cap: "Scheda camera prima della pulizia" },
          { src: "images/hotel-briefing.jpg", kind: "phone", cap: "Briefing mattutino della governante" },
          { src: "images/hotel-inspect.jpg", kind: "phone", cap: "Governante: arrivi a rischio" },
          { src: "images/hotel-team.jpg", kind: "phone", cap: "Team in servizio" }
        ]
      }
    },
    {
      slug: "maps",
      title: "Vernola",
      year: "2026",
      status: "in test",
      live: true,
      description:
        "Vernola è un'app per Windows e Mac in cui le mappe della conoscenza insegnano: dividi un tema in rami, ripassa le schede e mostra i processi in movimento. Funziona offline. Ora in test.",
      tech: ["Windows e Mac", "Offline", "Assistente IA"],
      mock: "duo",            // картка: великий скрін у браузері + телефон (з gallery)
      image: "",
      link: "https://rkpvrkddsb-sketch.github.io/vernola/",
      details: {
        task: "La conoscenza è sparsa tra note, chat e documenti: un tema complesso è difficile da vedere per intero e ancora più da imparare.",
        solution: "Un'app per computer in cui ogni tema si divide in blocchi, rami e collegamenti. Schede con ripetizione dilazionata e modalità esame, scenari animati dei processi, volo 3D sulla mappa e più lingue nella stessa mappa.",
        result: "Vernola è in test: si può già scaricare gratis per Windows e Mac dal suo sito. Raccogliamo feedback prima del rilascio completo.",
        features: ["Mappe con rami, blocchi e collegamenti", "Studio: schede con ripetizione dilazionata e modalità esame", "Scenari animati dei processi e registrazione video", "Volo 3D sulla mappa", "Più lingue in una mappa", "Funziona offline, i dati restano sul tuo computer"],
        gallery: [
          { src: "images/km-map.jpg", kind: "desk", cap: "Una mappa in Vernola" },
          { src: "images/km-home.jpg", kind: "desk", cap: "Tutte le mappe" },
          { src: "images/km-phone.jpg", kind: "phone", cap: "Finestra stretta" }
        ]
      }
    },
    {
      slug: "kulisy",
      title: "Kulisy",
      icon: "images/kulisy-icon.svg",
      year: "2026",
      status: "in sviluppo",
      description:
        "Kulisy è un'app per una band e il suo staff: tour, programma del giorno del concerto, stage plot, scaletta, rider e soldi in un unico posto. Il manager prepara tutto, tecnici e musicisti vedono un piano pronto.",
      tech: ["App web", "Telefono + computer", "Per band e tour"],
      mock: "duo",
      image: "",
      link: "",
      details: {
        task: "Un tour si regge su decine di chat, fogli di calcolo e PDF: chi arriva quando, dove va l'ampli, quale scaletta stasera. Qualcosa si perde sempre all'ultimo momento.",
        solution: "Un'unica app per tutto il tour: calendario dei concerti con lo stato di ogni data, programma della giornata, stage plot con trascinamento, scaletta con tempi, rider, staff, lista ospiti e soldi per ogni concerto.",
        result: "Ora in sviluppo. L'obiettivo: il giorno del concerto tutto lo staff apre una sola pagina e sa cosa fare, anche offline.",
        features: ["Tour: calendario e stato di ogni data", "Programma del giorno: dal carico all'ingresso sul palco", "Stage plot: sposta l'attrezzatura con mouse o dito", "Scaletta con tempi e note", "Rider, staff e lista ospiti", "Soldi: cachet, merch e spese per concerto"],
        gallery: [
          { src: "images/kul-stage.jpg", kind: "desk", cap: "Stage plot" },
          { src: "images/kul-day.jpg", kind: "desk", cap: "Programma del giorno del concerto" },
          { src: "images/kul-tour.jpg", kind: "desk", cap: "Tour e stato delle date" },
          { src: "images/kul-phone-day.jpg", kind: "phone", cap: "Giorno del concerto sul telefono" },
          { src: "images/kul-phone-stage.jpg", kind: "phone", cap: "Palco sul telefono" },
          { src: "images/kul-phone-set.jpg", kind: "phone", cap: "Scaletta" }
        ]
      }
    },
    {
      slug: "wattly-app",
      title: "Wattly App",
      icon: "images/wattly-app-icon.svg",
      year: "2026",
      status: "in sviluppo",
      description:
        "Wattly App è un'app per computer che in background calcola quanta energia consuma il computer e quanto costa con la tua tariffa. Watt in tempo reale, previsione del mese, budget e costo di ogni programma. Senza internet né registrazione.",
      tech: ["Mac · Windows · Linux", "In background", "Offline"],
      image: "images/wapp-overview.jpg",
      link: "",
      details: {
        task: "Wattly Web mostra già quanto costano gli apparecchi di casa. Ma il più delle volte siamo al computer senza sapere quanto consuma adesso e quali programmi ne sono responsabili.",
        solution: "L'app funziona in background e nella barra dei menu del Mac. Su un MacBook legge i dati reali dal controller di alimentazione; sugli altri computer stima in base al carico della CPU. Mostra i watt in tempo reale, i totali di oggi e del mese con previsione, la ripartizione per programma, la cronologia e un report. Dentro c'è anche il calcolatore della casa della versione web.",
        result: "Ora in sviluppo, versione 0.1. Si compila già per Mac, e si stanno preparando le build automatiche per Windows e Linux.",
        features: ["Consumo in tempo reale in watt e grafico degli ultimi minuti", "Oggi, ieri, questo mese e previsione", "Quanto costa ogni programma: Chrome, Telegram, giochi", "Budget mensile con notifiche", "Icona nella barra dei menu del Mac e avvio automatico", "La mia casa: calcolatore, blackout, solare", "Cronologia, report ed esportazione CSV", "5 temi chiari e scuri"],
        gallery: [
          { src: "images/wapp-overview.jpg", kind: "desk", cap: "Panoramica, tema Wattly" },
          { src: "images/wapp-apricot-overview.jpg", kind: "desk", cap: "Panoramica, tema Apricot" },
          { src: "images/wapp-fog-overview.jpg", kind: "desk", cap: "Panoramica, tema Fog (chiaro)" },
          { src: "images/wapp-apricot-home.jpg", kind: "desk", cap: "La mia casa, tema Apricot (chiaro)" },
          { src: "images/wapp-fog-home.jpg", kind: "desk", cap: "La mia casa, tema Fog" },
          { src: "images/wapp-moss-apps.jpg", kind: "desk", cap: "Programmi, tema Moss" },
          { src: "images/wapp-moss-history.jpg", kind: "desk", cap: "Cronologia, tema Moss (chiaro)" },
          { src: "images/wapp-dusk-report.jpg", kind: "desk", cap: "Report, tema Dusk" }
        ]
      }
    },
    {
      slug: "wattly",
      title: "Wattly Web",
      icon: "images/wattly-icon.svg",
      year: "2026",
      status: "in sviluppo",
      description:
        "Wattly Web è un calcolatore di elettricità nel browser: aggiungi i tuoi dispositivi e vedi subito quanto costano al giorno, al mese e all'anno. In più pannelli solari, blackout e consigli per pagare meno.",
      tech: ["App web", "Telefono + computer", "UA / EN"],
      mock: "duo",
      image: "",
      link: "",
      details: {
        task: "La bolletta arriva come un unico numero, e non si capisce cosa consuma di più: il computer, lo scaldabagno o il NAS. Durante un blackout bisogna anche sapere quanto durerà la power station.",
        solution: "Un calcolatore in cui ogni dispositivo ha potenza, ore e giorni di utilizzo. Wattly calcola il costo con la tariffa del paese, mostra il carico per ora e per settimana, divide la spesa per luoghi e stanze, dimensiona i pannelli solari e calcola quanto dura un UPS o un generatore.",
        result: "Ora in sviluppo. Il calcolo funziona già in ucraino e in inglese, con la tariffa ucraina attuale e il contatore bioraria.",
        features: ["Costo di ogni dispositivo al giorno, mese e anno", "Grafico del carico ora per ora", "Luoghi e stanze: appartamento, casa di campagna, ufficio", "Pannelli solari: quanti servono e quando si ripagano", "Blackout: quanto dura una power station o un generatore", "Letture del contatore e consigli per pagare meno"],
        gallery: [
          { src: "images/wat-main.jpg", kind: "desk", cap: "Schermata principale" },
          { src: "images/wat-devices.jpg", kind: "desk", cap: "I miei dispositivi e tariffa" },
          { src: "images/wat-solar.jpg", kind: "desk", cap: "Pannelli solari" },
          { src: "images/wat-outage.jpg", kind: "desk", cap: "Blackout" },
          { src: "images/wat-phone-main.jpg", kind: "phone", cap: "Home sul telefono" },
          { src: "images/wat-phone-devices.jpg", kind: "phone", cap: "Dispositivi sul telefono" },
          { src: "images/wat-phone-outage.jpg", kind: "phone", cap: "Blackout sul telefono" }
        ]
      }
    },
    {
      slug: "sportscope",
      title: "SportScope",
      icon: "images/sportscope-icon.png",
      year: "2026",
      status: "in sviluppo",
      description:
        "SportScope è un'app per lo sport amatoriale, gli amici e gli allenatori: calcio, basket, pallavolo, tennis e hockey, più un tuo formato di gioco. Campo interattivo, formazioni, partita in diretta, tattica e statistiche. Funziona offline.",
      tech: ["5 sport", "iPhone · iPad · Mac", "Offline"],
      mock: "duo",
      image: "",
      link: "",
      details: {
        task: "Lo sport amatoriale vive di chat e memoria: chi ha giocato, com'è finita, chi ha segnato. Ogni sport ha regole, campo e punteggio propri, e agli allenatori manca uno strumento semplice per tutto.",
        solution: "La base è uguale per tutti gli sport, e ognuno porta il suo campo, le regole di punteggio, gli eventi e i ruoli. Il campo occupa tutto lo schermo e i comandi galleggiano sopra su pannelli di vetro. Trascini i giocatori e segni gli eventi nella loro scheda. Ci sono lavagna tattica, bilanciamento squadre, tornei, piano di allenamento e analisi della stagione.",
        result: "Ora in sviluppo, versione 0.21. Calcio, basket, pallavolo, tennis e hockey funzionano già con le proprie regole, e puoi creare un tuo formato.",
        features: ["5 sport: calcio, basket, pallavolo, tennis, hockey", "Formato personalizzato: giocatori, tempi, campo, punteggio, eventi", "Campo e punteggio propri: gol, punti, set", "Partita in diretta: eventi, cambi, timer", "Lavagna tattica: passaggi, zone, schemi passo passo", "Rosa, bilanciamento squadre e scheda giocatore", "Modalità per te, amici e allenatore", "Tornei e analisi, offline"],
        gallery: [
          { src: "images/ss-sports.jpg", kind: "desk", cap: "5 sport" },
          { src: "images/ss-match.jpg", kind: "desk", cap: "Calcio" },
          { src: "images/ss-basketball.jpg", kind: "desk", cap: "Basket" },
          { src: "images/ss-volleyball.jpg", kind: "desk", cap: "Pallavolo" },
          { src: "images/ss-tennis.jpg", kind: "desk", cap: "Tennis" },
          { src: "images/ss-hockey.jpg", kind: "desk", cap: "Hockey" },
          { src: "images/ss-tactics.jpg", kind: "desk", cap: "Lavagna tattica" },
          { src: "images/ss-squad.jpg", kind: "desk", cap: "Rosa e formazione" },
          { src: "images/ss-phone-match.jpg", kind: "phone", cap: "Partita sul telefono" },
          { src: "images/ss-phone-player.jpg", kind: "phone", cap: "Scheda giocatore" },
          { src: "images/ss-phone-overview.jpg", kind: "phone", cap: "Panoramica allenatore" },
          { src: "images/ss-phone-insights.jpg", kind: "phone", cap: "Analisi" }
        ]
      }
    },
    {
      slug: "logistyka",
      title: "J13 Logistica",
      icon: "images/logistyka-icon.svg",
      year: "2026",
      status: "in sviluppo",
      description:
        "Un sistema di approvvigionamento per una fabbrica: magazzino, ordini, produzione, contratti e qualità in un unico posto. Il server sta in fabbrica, il personale entra dal browser e il magazzino appare come una mappa 3D dal vivo.",
      tech: ["Node.js", "Browser", "Magazzino 3D"],
      mock: "duo",
      image: "",
      link: "",
      details: {
        task: "In produzione magazzino, acquisti e contratti stanno in fogli separati. Nessuno vede cosa sta per finire, quali ordini sono in ritardo né se la fabbrica rispetterà un contratto.",
        solution: "Un unico sistema con ruoli di direttore, manager e magazziniere. Prelievi, ricevimenti e inventari, scorte minime, approvazione degli ordini oltre il limite, prodotti con distinta base e ordini di lavoro, contratti con rischio di ritardo, controllo qualità dei lotti, documenti stampabili e un registro dei movimenti non modificabile. La schermata principale mostra cosa decidere oggi.",
        result: "Ora in sviluppo, versione 0.1. Le sezioni principali funzionano già nella rete della fabbrica; seguiranno percorsi di spedizione, parco mezzi, finanze e inglese.",
        features: ["Magazzino: prelievi, ricevimenti, inventario, minimi", "Mappa 3D del magazzino con editor di scaffali e zone", "Ordini con approvazione e affidabilità dei fornitori", "Produzione: prodotti, ordini, quanto si può assemblare ora", "Contratti con rischio di ritardo e spedizioni parziali", "Qualità: controllo lotti, scarti, numeri di serie", "Bolle e verbali da stampare o in PDF", "Excel e CSV, backup, modifiche visibili subito a tutti"],
        gallery: [
          { src: "images/lg-factory.jpg", kind: "desk", cap: "Fabbrica: cosa decidere oggi" },
          { src: "images/lg-stock.jpg", kind: "desk", cap: "Magazzino" },
          { src: "images/lg-orders.jpg", kind: "desk", cap: "Ordini" },
          { src: "images/lg-production.jpg", kind: "desk", cap: "Produzione" },
          { src: "images/lg-contracts.jpg", kind: "desk", cap: "Contratti" },
          { src: "images/lg-quality.jpg", kind: "desk", cap: "Qualità" },
          { src: "images/lg-phone.jpg", kind: "phone", cap: "Sul telefono" }
        ]
      }
    },
    {
      slug: "game",
      title: "Il nostro gioco mobile",
      year: "2026",
      status: "in sviluppo",
      description:
        "Un gioco mobile per iOS e Android a cui il nostro team sta lavorando adesso. Teniamo i dettagli segreti fino all'uscita 🤫",
      tech: ["iOS", "Android", "Game design"],
      mock: "game",
      image: "",
      link: "",
      details: {
        task: "Creare un gioco a cui viene voglia di tornare: regole semplici all'inizio e una profondità che si scopre col tempo.",
        solution: "Partite brevi pensate per il telefono, controlli facili con un dito e una difficoltà che cresce piano piano, così non annoia mai.",
        result: "Ora in sviluppo. Presto mostreremo i primi screenshot e la data d'uscita: restate sintonizzati.",
        features: ["Per iOS e Android", "Controlli con un dito", "Partite brevi: gioca ovunque", "Livelli sempre più difficili", "Classifica"],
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
        "Un allenatore online di velocità di scrittura: lezioni di dattilografia, mappa di calore degli errori e 8 lingue. Gratis, senza registrazione.",
      tech: ["JavaScript", "HTML", "CSS"],
      image: "images/klavogin.jpg",
      link: "klavogin/",
      details: {
        task: "La maggior parte degli allenatori di dattilografia è piena di pubblicità, richiede un account o gestisce male i layout non inglesi.",
        solution: "Un allenatore leggero che si apre all'istante: scrivi parole, proverbi o un tuo testo, e lui mostra velocità, errori e i tasti su cui lavorare.",
        result: "Funziona direttamente nel browser su qualsiasi computer, senza installare nulla. I progressi restano sul dispositivo, così vedi crescere la tua velocità.",
        features: ["Lezioni di dattilografia passo dopo passo", "Test di velocità con mappa di calore degli errori", "Arcade: scrivi le parole prima che cadano", "Gara contro il fantasma e 24 obiettivi", "Allenamento quotidiano sulle tue lettere deboli", "Funziona offline e si installa come app"],
        gallery: [
          { src: "images/kl-home.jpg", kind: "desk", cap: "Home: quattro modalità" },
          { src: "images/kl-lessons.jpg", kind: "desk", cap: "Lezioni di dattilografia" },
          { src: "images/kl-test.jpg", kind: "desk", cap: "Test di velocità con tastiera a schermo" },
          { src: "images/kl-arcade.jpg", kind: "desk", cap: "Arcade: le parole cadono" },
          { src: "images/kl-ach.jpg", kind: "desk", cap: "24 obiettivi" }
        ]
      }
    },
    {
      slug: "plai",
      title: "Plai",
      year: "2026",
      status: "in arrivo sull'App Store",
      description:
        "Una community sportiva per chi ama muoversi: corsa, camminata, trekking e bici. Allenamenti con GPS, percorsi sulla mappa, sfide con gli amici e dati di Apple Health in un unico posto.",
      tech: ["iOS", "Android", "Apple Health", "Mappe e GPS"],
      mock: "phones",
      image: "",
      link: "",
      details: {
        task: "Chi è attivo tiene i passi in un'app, i percorsi in un'altra e parla con gli amici altrove. Volevamo un unico posto dove muoversi è anche una community.",
        solution: "Plai raccoglie la tua giornata da Apple Health e Health Connect, registra corse ed escursioni con il GPS, mostra i percorsi vicini e aggiunge il lato social: bacheca degli amici, like, club, uscite di gruppo e sfide.",
        result: "L'app è pronta e in preparazione per l'App Store. Tutti i requisiti di Apple sono già soddisfatti: eliminazione dell'account, moderazione e privacy.",
        features: ["Passi, sonno e prontezza all'allenamento da Apple Health", "Registrazione GPS di corse ed escursioni: ritmo, distanza, dislivello", "Percorsi vicini con recensioni e foto", "Bacheca amici, commenti, club e uscite di gruppo", "Sfide e classifica dei passi tra amici", "Niente pubblicità né tracciamento, zone privacy sulla mappa"],
        gallery: [
          { src: "images/plai-today.jpg", kind: "phone", cap: "Oggi: nuovo allenamento da Apple Health" },
          { src: "images/plai-social.jpg", kind: "phone", cap: "Community: bacheca amici" },
          { src: "images/plai-explore.jpg", kind: "phone", cap: "Esplora: percorsi e allenamenti" },
          { src: "images/plai-today2.jpg", kind: "phone", cap: "Passi degli amici oggi" }
        ]
      }
    },
    {
      slug: "bots",
      title: "Bot per Telegram e WhatsApp",
      year: "2025 — oggi",
      status: "su ordinazione",
      description:
        "Chatbot per le aziende: ricevono richieste e prenotazioni, rispondono alle domande frequenti e inviano promemoria.",
      tech: ["Telegram Bot API", "WhatsApp API", "Automazione"],
      mock: "phones",
      image: "",
      link: "",
      details: {
        task: "Le aziende perdono clienti quando non riescono a rispondere in tempo sui messenger, soprattutto la sera e nel weekend.",
        solution: "Un bot Telegram o WhatsApp che risponde da solo alle domande tipiche, riceve richieste e prenotazioni e passa il cliente a una persona quando serve.",
        result: "I clienti ricevono una risposta in pochi secondi, 24/7, e il titolare vede tutte le richieste in un unico posto.",
        features: [
          "Richieste e prenotazioni",
          "Risposte alle domande frequenti",
          "Promemoria per i clienti",
          "Passaggio della chat a un operatore",
          "Avvisi al titolare sulle nuove richieste"
        ],
        gallery: [
          { src: "images/bot-book.jpg", kind: "phone", cap: "Prenotazione del tavolo in 4 passi" },
          { src: "images/bot-menu.jpg", kind: "phone", cap: "Menù e risposte" },
          { src: "images/bot-human.jpg", kind: "phone", cap: "Passaggio a un operatore" }
        ]
      }
    }
  ],

  skills: ["JavaScript", "React", "React Native", "Node.js", "Python", "Swift", "SQL", "Supabase", "Apple Health", "Telegram Bot API", "WhatsApp API", "Git"],

  experience: [
    { period: "2026 — oggi", title: "Piattaforma per hotel", place: "Progetto del team" },
    { period: "2026 — oggi", title: "Gioco mobile", place: "Progetto del team" },
    { period: "2025 — 2026", title: "Plai — app sportiva", place: "Progetto del team" },
    { period: "2026", title: "Klavogin — allenatore di dattilografia", place: "Progetto del team" },
    { period: "2025 — oggi", title: "Bot per Telegram e WhatsApp", place: "Su ordinazione" }
  ],

  // Testimonials — the section stays hidden while the list is empty.
  // { text: "The bot took half the calls off us in a week!", name: "Olena", role: "Café owner" },
  testimonials: [
  ],

  // How we work
  process: [
    { title: "Richiesta",    text: "Clicchi su «Ordina» e ci scrivi in breve cosa ti serve." },
    { title: "Confronto", text: "Chiariamo il compito, proponiamo una soluzione e concordiamo prezzo e tempi." },
    { title: "Sviluppo", text: "Realizziamo il progetto e ti mostriamo i progressi lungo il percorso." },
    { title: "Lancio",     text: "Lanciamo, ti mostriamo come usarlo e restiamo in contatto per l'assistenza." }
  ],

  faq: [
    {
      q: "Quanto costa un bot?",
      a: "Dipende dal compito: un bot semplice per richieste e FAQ è economico; uno complesso con pagamenti, CRM e più flussi costa di più. Dicci cosa ti serve e ti daremo un prezzo esatto."
    },
    {
      q: "Quanto dura lo sviluppo?",
      a: "Un bot semplice richiede pochi giorni. Un progetto più grande, come una piattaforma o un bot con integrazioni, da qualche settimana. I tempi si concordano all'inizio."
    },
    {
      q: "Si può cambiare qualcosa dopo?",
      a: "Sì. Testi, pulsanti, flussi e nuove funzioni si possono aggiungere dopo il lancio: restiamo in contatto e aiutiamo con gli aggiornamenti."
    },
    {
      q: "Lavorate solo con Telegram e WhatsApp?",
      a: "I bot soprattutto per questi, perché è lì che i clienti già parlano. Realizziamo anche piattaforme web e app per aziende specifiche."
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
