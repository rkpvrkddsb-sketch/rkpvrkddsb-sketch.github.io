// =====================================================
//  FRENCH VERSION OF THE SITE TEXTS (auto-selected for fr-* browsers).
//  Same structure as content-en.js — edit only what's in quotes.
//  Keep "slug" and "project" values the SAME as in content.js.
// =====================================================

const site_fr = {
  name: "j13",
  role: "Équipe de développement",
  location: "Planète Terre",
  available: "Ouverts aux nouveaux projets",

  // Main phrase on the first screen
  headline: "Applis, plateformes & bots.",
  // Short line under the main phrase ("" — none)
  tagline: "De l'idée au lancement.",
  intro: "Nous sommes une petite équipe de développement. Nous créons des plateformes web, des applis et des bots pour les entreprises — de l'idée au lancement, puis nous restons là pour le support.",

  // Running line under the first screen
  marquee: [
    { text: "Plateformes web",     project: "hotel" },
    { text: "Vernola", project: "maps" },
    { text: "Kulisy", project: "kulisy" },
    { text: "Pour les groupes", project: "kulisy" },
    { text: "Wattly App", project: "wattly-app" },
    { text: "Appli Mac", project: "wattly-app" },
    { text: "Wattly Web", project: "wattly" },
    { text: "Calculateur d'électricité", project: "wattly" },
    { text: "SportScope", project: "sportscope" },
    { text: "Foot · basket · tennis", project: "sportscope" },
    { text: "J13 Logistique", project: "logistyka" },
    { text: "Système d'approvisionnement", project: "logistyka" },
    { text: "Jeu mobile", project: "game" },
    { text: "Bots Telegram",     project: "bots" },
    { text: "Bots WhatsApp",     project: "bots" },
    { text: "Automatisation",        project: "bots" },
    { text: "Systèmes de réservation",   project: "hotel" },
    { text: "Entraîneur de frappe",    project: "klavogin" },
    { text: "Appli sportive",      project: "plai" }
  ],

  // Counters
  stats: [
    { value: 15, suffix: "+",  label: "bots pour réseaux sociaux créés par notre équipe" },
    { value: 6,  suffix: "+",  label: "grands projets dans le portfolio" },
    { value: 24, suffix: "/7", label: "nos bots travaillent sans jour de repos" }
  ],

  projects: [
    {
      slug: "hotel",
      title: "Plateforme hôtelière",
      year: "2026",
      status: "en cours",
      live: true,
      description:
        "Un système pour hôtel : les femmes de chambre voient leurs chambres sur le téléphone, la gouvernante contrôle le ménage et la réception sait en temps réel quelles chambres sont prêtes.",
      tech: ["Appli web", "Téléphone + PC", "Mode hors ligne"],
      mock: "hotel",          // картка: ПК рецепції + телефон покоївки (скріни з gallery)
      image: "",
      link: "",
      details: {
        task: "Les statuts des chambres passaient par talkie-walkie et sur papier : la réception ne savait pas si une chambre était prête pour l'arrivée, et les femmes de chambre par où commencer.",
        solution: "Un seul système pour tous les rôles : la femme de chambre reçoit ses chambres dans le bon ordre, la gouvernante contrôle et voit les risques, la réception a un tableau de tout l'hôtel sur PC, la maintenance reçoit les demandes de réparation.",
        result: "Les chambres des arrivées anticipées sont prêtes à temps, les risques se voient à l'avance et toute l'équipe communique au même endroit — même sans Wi‑Fi.",
        features: ["Liste des chambres avec priorités et minuteur", "Contrôle du ménage par la gouvernante", "Tableau de réception : statut de chaque chambre en direct", "Alerte si le client arrive avant que la chambre soit prête", "Briefing du matin, chat d'équipe et bouton SOS", "Réparations, objets trouvés, fonctionne hors ligne"],
        // скріншоти: kind "desk" — у рамці браузера, "phone" — у рамці телефона; cap — підпис
        gallery: [
          { src: "images/hotel-reception.jpg", kind: "desk", cap: "Réception : tableau en direct de tout l'hôtel" },
          { src: "images/hotel-rooms.jpg", kind: "phone", cap: "Femme de chambre : mes chambres du jour" },
          { src: "images/hotel-room.jpg", kind: "phone", cap: "Fiche de la chambre avant le ménage" },
          { src: "images/hotel-briefing.jpg", kind: "phone", cap: "Briefing du matin de la gouvernante" },
          { src: "images/hotel-inspect.jpg", kind: "phone", cap: "Gouvernante : arrivées à risque" },
          { src: "images/hotel-team.jpg", kind: "phone", cap: "Équipe en service" }
        ]
      }
    },
    {
      slug: "maps",
      title: "Vernola",
      year: "2026",
      status: "en test",
      live: true,
      description:
        "Vernola est une appli pour Windows et Mac où les cartes de connaissances enseignent : découpez un sujet en branches, révisez des fiches et montrez des processus en mouvement. Fonctionne hors ligne. Actuellement en test.",
      tech: ["Windows et Mac", "Hors ligne", "Assistant IA"],
      mock: "duo",            // картка: великий скрін у браузері + телефон (з gallery)
      image: "",
      link: "https://rkpvrkddsb-sketch.github.io/vernola/",
      details: {
        task: "Le savoir est éparpillé entre notes, chats et documents : un sujet complexe est difficile à voir en entier, et encore plus à apprendre.",
        solution: "Une appli de bureau où chaque sujet se découpe en blocs, branches et liens. Fiches à répétition espacée et mode examen, scénarios animés de processus, survol 3D de la carte et plusieurs langues dans une même carte.",
        result: "Vernola est en test : on peut déjà la télécharger gratuitement pour Windows et Mac depuis son site. Nous recueillons des avis avant la sortie complète.",
        features: ["Cartes avec branches, blocs et liens", "Apprentissage : fiches à répétition espacée et mode examen", "Scénarios animés de processus et enregistrement vidéo", "Survol 3D de la carte", "Plusieurs langues dans une carte", "Fonctionne hors ligne, vos données restent sur votre ordinateur"],
        gallery: [
          { src: "images/km-map.jpg", kind: "desk", cap: "Une carte dans Vernola" },
          { src: "images/km-home.jpg", kind: "desk", cap: "Toutes les cartes" },
          { src: "images/km-phone.jpg", kind: "phone", cap: "Fenêtre étroite" }
        ]
      }
    },
    {
      slug: "kulisy",
      title: "Kulisy",
      icon: "images/kulisy-icon.svg",
      year: "2026",
      status: "en développement",
      description:
        "Kulisy est une appli pour un groupe et son équipe : tournée, planning du jour J, plan de scène, setlist, rider et finances au même endroit. Le manager prépare tout, techniciens et musiciens voient un plan prêt.",
      tech: ["Appli web", "Mobile + ordinateur", "Pour groupes et tournées"],
      mock: "duo",
      image: "",
      link: "",
      details: {
        task: "Une tournée repose sur des dizaines de chats, tableurs et PDF : qui arrive quand, où va l'ampli, quelle setlist ce soir. Il y a toujours quelque chose qui se perd au dernier moment.",
        solution: "Une seule appli pour toute la tournée : calendrier des concerts avec l'état de chaque date, planning du jour J, plan de scène en glisser-déposer, setlist minutée, rider, équipe, liste d'invités et finances par concert.",
        result: "En développement. Objectif : le jour du concert, toute l'équipe ouvre une seule page et sait quoi faire, même hors ligne.",
        features: ["Tournée : calendrier et état de chaque date", "Planning du jour : du déchargement à la montée sur scène", "Plan de scène : déplacez le matériel à la souris ou au doigt", "Setlist minutée avec notes", "Rider, équipe et liste d'invités", "Finances : cachet, merch et dépenses par concert"],
        gallery: [
          { src: "images/kul-stage.jpg", kind: "desk", cap: "Plan de scène" },
          { src: "images/kul-day.jpg", kind: "desk", cap: "Planning du jour J" },
          { src: "images/kul-tour.jpg", kind: "desk", cap: "Tournée et état des dates" },
          { src: "images/kul-phone-day.jpg", kind: "phone", cap: "Jour J sur mobile" },
          { src: "images/kul-phone-stage.jpg", kind: "phone", cap: "Scène sur mobile" },
          { src: "images/kul-phone-set.jpg", kind: "phone", cap: "Setlist" }
        ]
      }
    },
    {
      slug: "wattly-app",
      title: "Wattly App",
      icon: "images/wattly-app-icon.svg",
      year: "2026",
      status: "en développement",
      description:
        "Wattly App est une appli de bureau qui calcule en arrière-plan combien d'électricité consomme votre ordinateur et ce que cela coûte à votre tarif. Watts en direct, prévision du mois, budget et coût de chaque programme. Sans internet ni inscription.",
      tech: ["Mac · Windows · Linux", "En arrière-plan", "Hors ligne"],
      image: "images/wapp-overview.jpg",
      link: "",
      details: {
        task: "Wattly Web montre déjà ce que coûtent les appareils de la maison. Mais on passe surtout du temps devant l'ordinateur sans savoir combien il consomme maintenant ni quels programmes en sont responsables.",
        solution: "L'appli tourne en arrière-plan et dans la barre des menus du Mac. Sur un MacBook, elle lit les vraies données du contrôleur d'alimentation ; ailleurs, elle estime selon la charge du processeur. Elle affiche les watts en direct, les totaux du jour et du mois avec prévision, la répartition par programme, l'historique et un rapport. Le calculateur de la maison de la version web est aussi inclus.",
        result: "En développement, version 0.1. Elle se compile déjà pour Mac, et des builds automatiques pour Windows et Linux sont en préparation.",
        features: ["Consommation en direct en watts et graphique des dernières minutes", "Aujourd'hui, hier, ce mois et prévision", "Coût de chaque programme : Chrome, Telegram, jeux", "Budget mensuel avec alertes", "Icône dans la barre des menus du Mac et lancement automatique", "Ma maison : calculateur d'appareils, coupures, solaire", "Historique, rapport et export CSV", "5 thèmes clairs et sombres"],
        gallery: [
          { src: "images/wapp-overview.jpg", kind: "desk", cap: "Vue d'ensemble, thème Wattly" },
          { src: "images/wapp-apricot-overview.jpg", kind: "desk", cap: "Vue d'ensemble, thème Apricot" },
          { src: "images/wapp-fog-overview.jpg", kind: "desk", cap: "Vue d'ensemble, thème Fog (clair)" },
          { src: "images/wapp-apricot-home.jpg", kind: "desk", cap: "Ma maison, thème Apricot (clair)" },
          { src: "images/wapp-fog-home.jpg", kind: "desk", cap: "Ma maison, thème Fog" },
          { src: "images/wapp-moss-apps.jpg", kind: "desk", cap: "Programmes, thème Moss" },
          { src: "images/wapp-moss-history.jpg", kind: "desk", cap: "Historique, thème Moss (clair)" },
          { src: "images/wapp-dusk-report.jpg", kind: "desk", cap: "Rapport, thème Dusk" }
        ]
      }
    },
    {
      slug: "wattly",
      title: "Wattly Web",
      icon: "images/wattly-icon.svg",
      year: "2026",
      status: "en développement",
      description:
        "Wattly Web est un calculateur d'électricité dans le navigateur : ajoutez vos appareils et voyez tout de suite ce qu'ils coûtent par jour, mois et an. Plus panneaux solaires, coupures de courant et astuces pour payer moins.",
      tech: ["Appli web", "Mobile + ordinateur", "UA / EN"],
      mock: "duo",
      image: "",
      link: "",
      details: {
        task: "La facture d'électricité arrive en un seul chiffre, sans savoir ce qui consomme le plus : l'ordinateur, le chauffe-eau ou le NAS. Pendant une coupure, il faut aussi savoir combien de temps tiendra la station électrique.",
        solution: "Un calculateur où chaque appareil a sa puissance, ses heures et ses jours d'utilisation. Wattly calcule le coût au tarif du pays, montre la charge par heure et par semaine, répartit les dépenses par lieux et pièces, dimensionne les panneaux solaires et calcule l'autonomie d'un onduleur ou d'un groupe électrogène.",
        result: "En développement. Le calcul fonctionne déjà en ukrainien et en anglais, avec le tarif ukrainien actuel et un compteur heures pleines / creuses.",
        features: ["Coût de chaque appareil par jour, mois et an", "Graphique de charge par heure", "Lieux et pièces : appartement, maison de campagne, bureau", "Panneaux solaires : combien et quand ils sont rentables", "Coupures : autonomie d'une station ou d'un groupe électrogène", "Relevés du compteur et astuces pour payer moins"],
        gallery: [
          { src: "images/wat-main.jpg", kind: "desk", cap: "Écran principal" },
          { src: "images/wat-devices.jpg", kind: "desk", cap: "Mes appareils et tarif" },
          { src: "images/wat-solar.jpg", kind: "desk", cap: "Panneaux solaires" },
          { src: "images/wat-outage.jpg", kind: "desk", cap: "Coupure de courant" },
          { src: "images/wat-phone-main.jpg", kind: "phone", cap: "Accueil sur mobile" },
          { src: "images/wat-phone-devices.jpg", kind: "phone", cap: "Appareils sur mobile" },
          { src: "images/wat-phone-outage.jpg", kind: "phone", cap: "Coupure sur mobile" }
        ]
      }
    },
    {
      slug: "sportscope",
      title: "SportScope",
      icon: "images/sportscope-icon.png",
      year: "2026",
      status: "en développement",
      description:
        "SportScope est une appli pour le sport amateur, les amis et les entraîneurs : foot, basket, volley, tennis et hockey, plus votre propre format de jeu. Terrain interactif, compositions, match en direct, tactique et statistiques. Fonctionne hors ligne.",
      tech: ["5 sports", "iPhone · iPad · Mac", "Hors ligne"],
      mock: "duo",
      image: "",
      link: "",
      details: {
        task: "Le sport amateur repose sur les groupes de discussion et la mémoire : qui a joué, quel score, qui a marqué. Chaque sport a ses règles, son terrain et son comptage, et les entraîneurs manquent d'un outil simple pour tout.",
        solution: "L'interface est la même pour tous les sports, chaque sport apporte son terrain, ses règles de score, ses événements et ses postes. Le terrain occupe tout l'écran et les commandes flottent au-dessus sur des panneaux de verre. On déplace les joueurs et on note les événements dans leur fiche. Tableau tactique, équilibrage des équipes, tournois, plan de séance et analyse de la saison.",
        result: "En développement, version 0.21. Foot, basket, volley, tennis et hockey fonctionnent déjà avec leurs propres règles, et on peut créer son propre format.",
        features: ["5 sports : foot, basket, volley, tennis, hockey", "Format personnalisé : joueurs, périodes, terrain, score, événements", "Terrain et score propres : buts, points, sets", "Match en direct : événements, changements, chrono", "Tableau tactique : passes, zones, étapes de jeu", "Effectif, équilibrage des équipes et fiche joueur", "Modes pour soi, les amis et l'entraîneur", "Tournois et analyse, hors ligne"],
        gallery: [
          { src: "images/ss-sports.jpg", kind: "desk", cap: "5 sports" },
          { src: "images/ss-match.jpg", kind: "desk", cap: "Football" },
          { src: "images/ss-basketball.jpg", kind: "desk", cap: "Basket" },
          { src: "images/ss-volleyball.jpg", kind: "desk", cap: "Volley" },
          { src: "images/ss-tennis.jpg", kind: "desk", cap: "Tennis" },
          { src: "images/ss-hockey.jpg", kind: "desk", cap: "Hockey" },
          { src: "images/ss-tactics.jpg", kind: "desk", cap: "Tableau tactique" },
          { src: "images/ss-squad.jpg", kind: "desk", cap: "Effectif et composition" },
          { src: "images/ss-phone-match.jpg", kind: "phone", cap: "Match sur mobile" },
          { src: "images/ss-phone-player.jpg", kind: "phone", cap: "Fiche joueur" },
          { src: "images/ss-phone-overview.jpg", kind: "phone", cap: "Vue de l'entraîneur" },
          { src: "images/ss-phone-insights.jpg", kind: "phone", cap: "Analyse" }
        ]
      }
    },
    {
      slug: "logistyka",
      title: "J13 Logistique",
      icon: "images/logistyka-icon.svg",
      year: "2026",
      status: "en développement",
      description:
        "Un système d'approvisionnement pour une usine : stock, commandes, production, contrats et qualité au même endroit. Le serveur est à l'usine, le personnel y accède par le navigateur, et l'entrepôt s'affiche en plan 3D vivant.",
      tech: ["Node.js", "Navigateur", "Entrepôt 3D"],
      mock: "duo",
      image: "",
      link: "",
      details: {
        task: "En production, le stock, les achats et les contrats vivent dans des tableurs séparés. Personne ne voit ce qui va manquer, quelles commandes sont en retard ni si l'usine tiendra un contrat.",
        solution: "Un seul système avec les rôles directeur, manager et magasinier. Sorties, réceptions et inventaires, seuils minimums, validation des commandes au-delà de la limite, produits avec nomenclature et ordres de fabrication, contrats avec risque de retard, contrôle qualité des lots, documents imprimables et journal des mouvements infalsifiable. L'écran d'accueil montre quoi décider aujourd'hui.",
        result: "En développement, version 0.1. Les sections principales tournent déjà sur le réseau de l'usine ; suivront tournées de livraison, flotte, finances et anglais.",
        features: ["Stock : sorties, réceptions, inventaire, minimums", "Plan 3D de l'entrepôt avec éditeur de rayonnages et zones", "Commandes avec validation et fiabilité des fournisseurs", "Production : produits, ordres, combien on peut assembler", "Contrats avec risque de retard et livraisons partielles", "Qualité : contrôle des lots, rebuts, numéros de série", "Bons de livraison et procès-verbaux à imprimer ou en PDF", "Excel et CSV, sauvegardes, changements visibles par tous aussitôt"],
        gallery: [
          { src: "images/lg-factory.jpg", kind: "desk", cap: "Usine : quoi décider aujourd'hui" },
          { src: "images/lg-stock.jpg", kind: "desk", cap: "Stock" },
          { src: "images/lg-orders.jpg", kind: "desk", cap: "Commandes" },
          { src: "images/lg-production.jpg", kind: "desk", cap: "Production" },
          { src: "images/lg-contracts.jpg", kind: "desk", cap: "Contrats" },
          { src: "images/lg-quality.jpg", kind: "desk", cap: "Qualité" },
          { src: "images/lg-phone.jpg", kind: "phone", cap: "Sur mobile" }
        ]
      }
    },
    {
      slug: "game",
      title: "Notre jeu mobile",
      year: "2026",
      status: "en cours",
      description:
        "Un jeu mobile pour iOS et Android sur lequel notre équipe travaille en ce moment. On garde les détails secrets jusqu'à la sortie 🤫",
      tech: ["iOS", "Android", "Game design"],
      mock: "game",
      image: "",
      link: "",
      details: {
        task: "Créer un jeu auquel on a envie de revenir : des règles simples au départ et une profondeur qui se révèle avec le temps.",
        solution: "Des parties courtes pensées pour le téléphone, une prise en main à un doigt et une difficulté progressive pour ne jamais s'ennuyer.",
        result: "En développement. Premières captures et date de sortie très bientôt — restez à l'écoute.",
        features: ["Pour iOS et Android", "Contrôle à un doigt", "Parties courtes — jouez partout", "Niveaux de plus en plus difficiles", "Classement"],
        gallery: []
      }
    },
    {
      slug: "klavogin",
      title: "Klavogin",
      year: "2026",
      status: "en ligne",
      live: true,
      description:
        "Un entraîneur de vitesse de frappe en ligne : leçons de dactylographie, carte thermique des erreurs et 8 langues. Gratuit, sans inscription.",
      tech: ["JavaScript", "HTML", "CSS"],
      image: "images/klavogin.jpg",
      link: "klavogin/",
      details: {
        task: "La plupart des entraîneurs de frappe sont bourrés de pub, exigent un compte ou gèrent mal les dispositions non anglaises.",
        solution: "Un entraîneur léger qui s'ouvre instantanément : tapez des mots, des proverbes ou votre propre texte, il affiche votre vitesse, vos erreurs et les touches à travailler.",
        result: "Fonctionne directement dans le navigateur sur n'importe quel ordinateur, rien à installer. La progression est enregistrée sur l'appareil pour voir sa vitesse augmenter.",
        features: ["Leçons de dactylo pas à pas", "Test de vitesse avec carte thermique des erreurs", "Arcade : tapez les mots avant qu'ils ne tombent", "Course contre le fantôme et 24 succès", "Entraînement quotidien de vos lettres faibles", "Fonctionne hors ligne et s'installe comme une appli"],
        gallery: [
          { src: "images/kl-home.jpg", kind: "desk", cap: "Accueil : quatre modes" },
          { src: "images/kl-lessons.jpg", kind: "desk", cap: "Leçons de dactylo" },
          { src: "images/kl-test.jpg", kind: "desk", cap: "Test de vitesse avec clavier à l'écran" },
          { src: "images/kl-arcade.jpg", kind: "desk", cap: "Arcade : les mots tombent" },
          { src: "images/kl-ach.jpg", kind: "desk", cap: "24 succès" }
        ]
      }
    },
    {
      slug: "plai",
      title: "Plai",
      year: "2026",
      status: "bientôt sur l'App Store",
      description:
        "Une communauté sportive pour ceux qui aiment bouger : course, marche, randonnée et vélo. Entraînements GPS, parcours sur la carte, défis entre amis et données Apple Health au même endroit.",
      tech: ["iOS", "Android", "Apple Health", "Cartes & GPS"],
      mock: "phones",
      image: "",
      link: "",
      details: {
        task: "Les sportifs ont leurs pas dans une appli, leurs parcours dans une autre et parlent à leurs amis ailleurs. Nous voulions un seul endroit où bouger, c'est aussi une communauté.",
        solution: "Plai récupère votre journée depuis Apple Health et Health Connect, enregistre courses et randos au GPS, montre les parcours à proximité et ajoute le social : fil d'amis, likes, clubs, sorties de groupe et défis.",
        result: "L'appli est terminée et en préparation pour l'App Store. Toutes les exigences d'Apple sont déjà remplies : suppression du compte, modération et confidentialité.",
        features: ["Pas, sommeil et forme du jour depuis Apple Health", "Enregistrement GPS des courses et randos : allure, distance, dénivelé", "Parcours à proximité avec avis et photos", "Fil d'amis, commentaires, clubs et sorties de groupe", "Défis et classement des pas entre amis", "Sans pub ni pistage, zones de confidentialité sur la carte"],
        gallery: [
          { src: "images/plai-today.jpg", kind: "phone", cap: "Aujourd'hui : nouvelle séance Apple Health" },
          { src: "images/plai-social.jpg", kind: "phone", cap: "Communauté : fil d'amis" },
          { src: "images/plai-explore.jpg", kind: "phone", cap: "Explorer : parcours et séances" },
          { src: "images/plai-today2.jpg", kind: "phone", cap: "Pas des amis aujourd'hui" }
        ]
      }
    },
    {
      slug: "bots",
      title: "Bots pour Telegram et WhatsApp",
      year: "2025 — aujourd'hui",
      status: "sur commande",
      description:
        "Des chatbots pour les entreprises : ils prennent demandes et réservations, répondent aux questions fréquentes et envoient des rappels.",
      tech: ["Telegram Bot API", "WhatsApp API", "Automatisation"],
      mock: "phones",
      image: "",
      link: "",
      details: {
        task: "Les entreprises perdent des clients quand elles ne répondent pas assez vite sur les messageries — surtout le soir et le week-end.",
        solution: "Un bot Telegram ou WhatsApp qui répond seul aux questions courantes, prend demandes et réservations et passe le client à une vraie personne si besoin.",
        result: "Les clients obtiennent une réponse en quelques secondes, 24h/24, et le gérant voit toutes les demandes au même endroit.",
        features: [
          "Demandes et réservations",
          "Réponses aux questions fréquentes",
          "Rappels pour les clients",
          "Transfert du chat à un conseiller",
          "Alertes au gérant pour chaque nouvelle demande"
        ],
        gallery: [
          { src: "images/bot-book.jpg", kind: "phone", cap: "Réserver une table en 4 étapes" },
          { src: "images/bot-menu.jpg", kind: "phone", cap: "Menu et réponses" },
          { src: "images/bot-human.jpg", kind: "phone", cap: "Transfert à un conseiller" }
        ]
      }
    }
  ],

  skills: ["JavaScript", "React", "React Native", "Node.js", "Python", "Swift", "SQL", "Supabase", "Apple Health", "Telegram Bot API", "WhatsApp API", "Git"],

  experience: [
    { period: "2026 — aujourd'hui", title: "Plateforme hôtelière", place: "Projet d'équipe" },
    { period: "2026 — aujourd'hui", title: "Jeu mobile", place: "Projet d'équipe" },
    { period: "2025 — 2026", title: "Plai — appli sportive", place: "Projet d'équipe" },
    { period: "2026", title: "Klavogin — entraîneur de frappe", place: "Projet d'équipe" },
    { period: "2025 — aujourd'hui", title: "Bots pour Telegram et WhatsApp", place: "Sur commande" }
  ],

  // Testimonials — the section stays hidden while the list is empty.
  // { text: "The bot took half the calls off us in a week!", name: "Olena", role: "Café owner" },
  testimonials: [
  ],

  // How we work
  process: [
    { title: "Demande",    text: "Vous cliquez sur « Commander » et décrivez brièvement votre besoin." },
    { title: "Échange", text: "Nous précisons la tâche, proposons une solution et convenons du prix et des délais." },
    { title: "Développement", text: "Nous réalisons le projet et vous montrons l'avancement en cours de route." },
    { title: "Lancement",     text: "Nous lançons, vous montrons comment l'utiliser et restons disponibles pour le support." }
  ],

  faq: [
    {
      q: "Combien coûte un bot ?",
      a: "Ça dépend de la tâche : un bot simple pour les demandes et la FAQ est abordable ; un bot complexe avec paiements, CRM et plusieurs scénarios coûte plus. Dites-nous ce qu'il vous faut et nous donnerons un prix exact."
    },
    {
      q: "Combien de temps prend le développement ?",
      a: "Un bot simple prend quelques jours. Un projet plus gros, comme une plateforme ou un bot avec intégrations, à partir de quelques semaines. Les délais sont fixés dès le départ."
    },
    {
      q: "Peut-on modifier des choses plus tard ?",
      a: "Oui. Textes, boutons, scénarios et nouvelles fonctions peuvent être ajoutés après le lancement — nous restons en contact et aidons aux mises à jour."
    },
    {
      q: "Travaillez-vous uniquement avec Telegram et WhatsApp ?",
      a: "Pour les bots, surtout ceux-là, car c'est là que les clients discutent déjà. Nous créons aussi des plateformes web et des applis pour des entreprises précises."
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
