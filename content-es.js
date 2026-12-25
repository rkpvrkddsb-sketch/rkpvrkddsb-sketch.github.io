// =====================================================
//  SPANISH VERSION OF THE SITE TEXTS (auto-selected for es-* browsers).
//  Same structure as content-en.js — edit only what's in quotes.
//  Keep "slug" and "project" values the SAME as in content.js.
// =====================================================

const site_es = {
  name: "j13",
  role: "Equipo de desarrollo",
  location: "Planeta Tierra",
  available: "Abiertos a nuevos proyectos",

  // Main phrase on the first screen
  headline: "Apps, plataformas y bots.",
  // Short line under the main phrase ("" — none)
  tagline: "De la idea al lanzamiento.",
  intro: "Somos un pequeño equipo de desarrollo. Creamos plataformas web, apps y bots para empresas: de la idea al lanzamiento, y seguimos dando soporte después.",

  // Running line under the first screen
  marquee: [
    { text: "Plataformas web",     project: "hotel" },
    { text: "Vernola", project: "maps" },
    { text: "Kulisy", project: "kulisy" },
    { text: "Para bandas", project: "kulisy" },
    { text: "Wattly App", project: "wattly-app" },
    { text: "App para Mac", project: "wattly-app" },
    { text: "Wattly Web", project: "wattly" },
    { text: "Calculadora de luz", project: "wattly" },
    { text: "SportScope", project: "sportscope" },
    { text: "Fútbol · baloncesto · tenis", project: "sportscope" },
    { text: "J13 Logística", project: "logistyka" },
    { text: "Sistema de suministro", project: "logistyka" },
    { text: "Juego móvil", project: "game" },
    { text: "Bots de Telegram",     project: "bots" },
    { text: "Bots de WhatsApp",     project: "bots" },
    { text: "Automatización",        project: "bots" },
    { text: "Sistemas de reservas",   project: "hotel" },
    { text: "Entrenador de mecanografía",    project: "klavogin" },
    { text: "App deportiva",      project: "plai" }
  ],

  // Counters
  stats: [
    { value: 15, suffix: "+",  label: "bots para redes sociales creados por nuestro equipo" },
    { value: 6,  suffix: "+",  label: "grandes proyectos en el portafolio" },
    { value: 24, suffix: "/7", label: "nuestros bots trabajan sin días libres" }
  ],

  projects: [
    {
      slug: "hotel",
      title: "Plataforma para hotel",
      year: "2026",
      status: "en desarrollo",
      live: true,
      description:
        "Un sistema para hoteles: las camareras ven sus habitaciones en el móvil, la supervisora revisa la limpieza y recepción sabe en tiempo real qué habitaciones están listas.",
      tech: ["App web", "Móvil + PC", "Modo sin conexión"],
      mock: "hotel",          // картка: ПК рецепції + телефон покоївки (скріни з gallery)
      image: "",
      link: "",
      details: {
        task: "Los estados de las habitaciones se pasaban por radio y en papel: recepción no sabía si una habitación estaba lista para el huésped y las camareras no sabían por dónde empezar.",
        solution: "Un sistema para todos los roles: la camarera recibe sus habitaciones en el orden correcto, la supervisora revisa y ve los riesgos, recepción tiene un panel de todo el hotel en el PC y mantenimiento recibe las averías.",
        result: "Las habitaciones para llegadas tempranas están listas a tiempo, los riesgos se ven con antelación y todo el equipo se comunica en un solo lugar, incluso sin Wi‑Fi.",
        features: ["Lista de habitaciones con prioridades y temporizador", "Revisión de la limpieza por la supervisora", "Panel de recepción: estado de cada habitación en vivo", "Aviso si el huésped llega antes de que la habitación esté lista", "Briefing matinal, chat del equipo y botón SOS", "Averías, objetos perdidos y funciona sin conexión"],
        // скріншоти: kind "desk" — у рамці браузера, "phone" — у рамці телефона; cap — підпис
        gallery: [
          { src: "images/hotel-reception.jpg", kind: "desk", cap: "Recepción: panel en vivo de todo el hotel" },
          { src: "images/hotel-rooms.jpg", kind: "phone", cap: "Camarera: mis habitaciones de hoy" },
          { src: "images/hotel-room.jpg", kind: "phone", cap: "Ficha de la habitación antes de limpiar" },
          { src: "images/hotel-briefing.jpg", kind: "phone", cap: "Briefing matinal de la supervisora" },
          { src: "images/hotel-inspect.jpg", kind: "phone", cap: "Supervisora: llegadas en riesgo" },
          { src: "images/hotel-team.jpg", kind: "phone", cap: "Equipo en turno" }
        ]
      }
    },
    {
      slug: "maps",
      title: "Vernola",
      year: "2026",
      status: "en pruebas",
      live: true,
      description:
        "Vernola es una app para Windows y Mac donde los mapas de conocimiento enseñan: divide cualquier tema en ramas, repasa tarjetas y muestra procesos en movimiento. Funciona sin conexión. Ahora en pruebas.",
      tech: ["Windows y Mac", "Sin conexión", "Asistente IA"],
      mock: "duo",            // картка: великий скрін у браузері + телефон (з gallery)
      image: "",
      link: "https://rkpvrkddsb-sketch.github.io/vernola/",
      details: {
        task: "El conocimiento está disperso en notas, chats y documentos: un tema complejo es difícil de ver entero y aún más de aprender.",
        solution: "Una app de escritorio donde cualquier tema se divide en bloques, ramas y conexiones. Tarjetas con repaso espaciado y modo examen, escenarios animados de procesos, vuelo 3D por el mapa y varios idiomas en un mismo mapa.",
        result: "Vernola está en pruebas: ya se puede descargar gratis para Windows y Mac desde su web. Recogemos opiniones antes del lanzamiento completo.",
        features: ["Mapas con ramas, bloques y conexiones", "Aprendizaje: tarjetas con repaso espaciado y modo examen", "Escenarios animados de procesos y grabación de vídeo", "Vuelo 3D por el mapa", "Varios idiomas en un mapa", "Funciona sin conexión, tus datos se quedan en tu ordenador"],
        gallery: [
          { src: "images/km-map.jpg", kind: "desk", cap: "Un mapa en Vernola" },
          { src: "images/km-home.jpg", kind: "desk", cap: "Todos los mapas" },
          { src: "images/km-phone.jpg", kind: "phone", cap: "Ventana estrecha" }
        ]
      }
    },
    {
      slug: "kulisy",
      title: "Kulisy",
      icon: "images/kulisy-icon.svg",
      year: "2026",
      status: "en desarrollo",
      description:
        "Kulisy es una app para una banda y su equipo: gira, horario del día del concierto, plano del escenario, setlist, rider y dinero en un solo lugar. El mánager lo arma y técnicos y músicos ven un plan listo.",
      tech: ["App web", "Móvil + ordenador", "Para bandas y giras"],
      mock: "duo",
      image: "",
      link: "",
      details: {
        task: "Una gira vive en decenas de chats, hojas de cálculo y PDF: quién llega cuándo, dónde va el ampli, qué setlist toca hoy. Siempre se pierde algo en el último momento.",
        solution: "Una sola app para toda la gira: calendario de conciertos con el estado de cada fecha, horario del día del show, plano del escenario arrastrable, setlist con tiempos, rider, equipo, lista de invitados y dinero por concierto.",
        result: "Ahora en desarrollo. El objetivo: el día del concierto todo el equipo abre una sola página y sabe qué hacer, incluso sin conexión.",
        features: ["Gira: calendario y estado de cada fecha", "Horario del día: de la descarga a salir al escenario", "Plano del escenario: arrastra el equipo con ratón o dedo", "Setlist con tiempos y notas", "Rider, equipo y lista de invitados", "Dinero: caché, merch y gastos por concierto"],
        gallery: [
          { src: "images/kul-stage.jpg", kind: "desk", cap: "Plano del escenario" },
          { src: "images/kul-day.jpg", kind: "desk", cap: "Horario del día del show" },
          { src: "images/kul-tour.jpg", kind: "desk", cap: "Gira y estado de fechas" },
          { src: "images/kul-phone-day.jpg", kind: "phone", cap: "Día del show en el móvil" },
          { src: "images/kul-phone-stage.jpg", kind: "phone", cap: "Escenario en el móvil" },
          { src: "images/kul-phone-set.jpg", kind: "phone", cap: "Setlist" }
        ]
      }
    },
    {
      slug: "wattly-app",
      title: "Wattly App",
      icon: "images/wattly-app-icon.svg",
      year: "2026",
      status: "en desarrollo",
      description:
        "Wattly App es una app de escritorio que, en segundo plano, calcula cuánta electricidad consume tu ordenador y cuánto cuesta con tu tarifa. Vatios en vivo, previsión del mes, presupuesto y coste de cada programa. Sin internet ni registro.",
      tech: ["Mac · Windows · Linux", "En segundo plano", "Sin conexión"],
      image: "images/wapp-overview.jpg",
      link: "",
      details: {
        task: "Wattly Web ya muestra cuánto cuestan los aparatos de casa. Pero casi siempre estamos frente al ordenador sin saber cuánto consume ahora mismo ni qué programas tienen la culpa.",
        solution: "La app vive en segundo plano y en la barra de menús del Mac. En un MacBook lee datos reales del controlador de energía; en otros equipos estima según la carga de la CPU. Muestra vatios en vivo, totales de hoy y del mes con previsión, desglose por programa, historial e informe. La calculadora de casa de la versión web también está dentro.",
        result: "Ahora en desarrollo, versión 0.1. Ya se compila para Mac, y se prepara la compilación automática para Windows y Linux.",
        features: ["Consumo en vivo en vatios y gráfico de los últimos minutos", "Hoy, ayer, este mes y previsión", "Cuánto cuesta cada programa: Chrome, Telegram, juegos", "Presupuesto mensual con avisos", "Icono en la barra de menús del Mac e inicio automático", "Mi casa: calculadora de aparatos, cortes, solar", "Historial, informe y exportación CSV", "5 temas en claro y oscuro"],
        gallery: [
          { src: "images/wapp-overview.jpg", kind: "desk", cap: "Resumen, tema Wattly" },
          { src: "images/wapp-apricot-overview.jpg", kind: "desk", cap: "Resumen, tema Apricot" },
          { src: "images/wapp-fog-overview.jpg", kind: "desk", cap: "Resumen, tema Fog (claro)" },
          { src: "images/wapp-apricot-home.jpg", kind: "desk", cap: "Mi casa, tema Apricot (claro)" },
          { src: "images/wapp-fog-home.jpg", kind: "desk", cap: "Mi casa, tema Fog" },
          { src: "images/wapp-moss-apps.jpg", kind: "desk", cap: "Programas, tema Moss" },
          { src: "images/wapp-moss-history.jpg", kind: "desk", cap: "Historial, tema Moss (claro)" },
          { src: "images/wapp-dusk-report.jpg", kind: "desk", cap: "Informe, tema Dusk" }
        ]
      }
    },
    {
      slug: "wattly",
      title: "Wattly Web",
      icon: "images/wattly-icon.svg",
      year: "2026",
      status: "en desarrollo",
      description:
        "Wattly Web es una calculadora de electricidad en el navegador: añade tus aparatos y ve al instante cuánto cuestan al día, al mes y al año. Además, paneles solares, cortes de luz y consejos para pagar menos.",
      tech: ["App web", "Móvil + ordenador", "UA / EN"],
      mock: "duo",
      image: "",
      link: "",
      details: {
        task: "La factura de la luz llega como un solo número y no se sabe qué consume más: el ordenador, el termo o el NAS. Y en un apagón hay que saber cuánto aguantará la estación de carga.",
        solution: "Una calculadora donde cada aparato tiene su potencia, horas y días de uso. Wattly calcula el coste con la tarifa del país, muestra la carga por horas y semanas, separa el gasto por lugares y habitaciones, dimensiona paneles solares y calcula cuánto dura un SAI o un generador.",
        result: "Ahora en desarrollo. El cálculo ya funciona en ucraniano e inglés, con la tarifa ucraniana actual y contador de doble tarifa.",
        features: ["Coste de cada aparato al día, al mes y al año", "Gráfico de carga por horas", "Lugares y habitaciones: piso, casa de campo, oficina", "Paneles solares: cuántos hacen falta y cuándo se amortizan", "Apagones: cuánto dura una estación de carga o un generador", "Lecturas del contador y consejos para pagar menos"],
        gallery: [
          { src: "images/wat-main.jpg", kind: "desk", cap: "Pantalla principal" },
          { src: "images/wat-devices.jpg", kind: "desk", cap: "Mis aparatos y tarifa" },
          { src: "images/wat-solar.jpg", kind: "desk", cap: "Paneles solares" },
          { src: "images/wat-outage.jpg", kind: "desk", cap: "Corte de luz" },
          { src: "images/wat-phone-main.jpg", kind: "phone", cap: "Inicio en el móvil" },
          { src: "images/wat-phone-devices.jpg", kind: "phone", cap: "Aparatos en el móvil" },
          { src: "images/wat-phone-outage.jpg", kind: "phone", cap: "Corte de luz en el móvil" }
        ]
      }
    },
    {
      slug: "sportscope",
      title: "SportScope",
      icon: "images/sportscope-icon.png",
      year: "2026",
      status: "en desarrollo",
      description:
        "SportScope es una app para el deporte amateur, amigos y entrenadores: fútbol, baloncesto, voleibol, tenis y hockey, y también tu propio formato. Campo interactivo, alineaciones, partido en vivo, táctica y estadísticas. Funciona sin conexión.",
      tech: ["5 deportes", "iPhone · iPad · Mac", "Sin conexión"],
      mock: "duo",
      image: "",
      link: "",
      details: {
        task: "El deporte amateur vive en chats y en la memoria: quién jugó, cómo quedó, quién marcó. Cada deporte tiene sus reglas, su pista y su marcador, y a los entrenadores les falta una herramienta sencilla para todo.",
        solution: "La base es igual para todos los deportes, y cada deporte aporta su pista, sus reglas de puntuación, eventos y posiciones. La pista ocupa toda la pantalla y los controles flotan encima en paneles de cristal. Arrastras jugadores y anotas eventos en su ficha. Hay pizarra táctica, equilibrio de equipos, torneos, plan de entrenamiento y análisis de la temporada.",
        result: "Ahora en desarrollo, versión 0.21. Fútbol, baloncesto, voleibol, tenis y hockey ya funcionan con sus propias reglas, y puedes crear tu propio formato.",
        features: ["5 deportes: fútbol, baloncesto, voleibol, tenis, hockey", "Formato propio: jugadores, tiempos, pista, puntuación, eventos", "Pista y marcador propios: goles, puntos, sets", "Partido en vivo: eventos, cambios, cronómetro", "Pizarra táctica: pases, zonas, jugadas paso a paso", "Plantilla, equilibrio de equipos y ficha del jugador", "Modos para ti, amigos y entrenador", "Torneos y análisis, sin conexión"],
        gallery: [
          { src: "images/ss-sports.jpg", kind: "desk", cap: "5 deportes" },
          { src: "images/ss-match.jpg", kind: "desk", cap: "Fútbol" },
          { src: "images/ss-basketball.jpg", kind: "desk", cap: "Baloncesto" },
          { src: "images/ss-volleyball.jpg", kind: "desk", cap: "Voleibol" },
          { src: "images/ss-tennis.jpg", kind: "desk", cap: "Tenis" },
          { src: "images/ss-hockey.jpg", kind: "desk", cap: "Hockey" },
          { src: "images/ss-tactics.jpg", kind: "desk", cap: "Pizarra táctica" },
          { src: "images/ss-squad.jpg", kind: "desk", cap: "Plantilla y alineación" },
          { src: "images/ss-phone-match.jpg", kind: "phone", cap: "Partido en el móvil" },
          { src: "images/ss-phone-player.jpg", kind: "phone", cap: "Ficha del jugador" },
          { src: "images/ss-phone-overview.jpg", kind: "phone", cap: "Resumen del entrenador" },
          { src: "images/ss-phone-insights.jpg", kind: "phone", cap: "Análisis" }
        ]
      }
    },
    {
      slug: "logistyka",
      title: "J13 Logística",
      icon: "images/logistyka-icon.svg",
      year: "2026",
      status: "en desarrollo",
      description:
        "Un sistema de suministro para una fábrica: almacén, pedidos, producción, contratos y calidad en un solo lugar. El servidor está en la fábrica, el personal entra desde el navegador y el almacén se ve como un mapa 3D en vivo.",
      tech: ["Node.js", "Navegador", "Almacén 3D"],
      mock: "duo",
      image: "",
      link: "",
      details: {
        task: "En la producción, el almacén, las compras y los contratos están en hojas separadas. Nadie ve qué va a faltar pronto, qué pedidos se retrasan ni si la fábrica cumplirá un contrato.",
        solution: "Un solo sistema con roles de director, gerente y almacenero. Salidas, entradas e inventario, mínimos, aprobación de pedidos sobre el límite, productos con componentes y órdenes de trabajo, contratos con riesgo de retraso, control de calidad de lotes, documentos para imprimir y un registro de movimientos inalterable. La pantalla principal muestra qué decidir hoy.",
        result: "Ahora en desarrollo, versión 0.1. Las secciones principales ya funcionan en la red de la fábrica; siguen rutas de envío, flota, finanzas e inglés.",
        features: ["Almacén: salidas, entradas, inventario, mínimos", "Mapa 3D del almacén con editor de estanterías y zonas", "Pedidos con aprobaciones y fiabilidad de proveedores", "Producción: productos, órdenes, cuánto se puede montar ya", "Contratos con riesgo de retraso y envíos parciales", "Calidad: control de lotes, defectos, números de serie", "Albaranes y actas para imprimir o en PDF", "Excel y CSV, copias de seguridad, cambios visibles al instante"],
        gallery: [
          { src: "images/lg-factory.jpg", kind: "desk", cap: "Fábrica: qué decidir hoy" },
          { src: "images/lg-stock.jpg", kind: "desk", cap: "Almacén" },
          { src: "images/lg-orders.jpg", kind: "desk", cap: "Pedidos" },
          { src: "images/lg-production.jpg", kind: "desk", cap: "Producción" },
          { src: "images/lg-contracts.jpg", kind: "desk", cap: "Contratos" },
          { src: "images/lg-quality.jpg", kind: "desk", cap: "Calidad" },
          { src: "images/lg-phone.jpg", kind: "phone", cap: "En el móvil" }
        ]
      }
    },
    {
      slug: "game",
      title: "Nuestro juego móvil",
      year: "2026",
      status: "en desarrollo",
      description:
        "Un juego móvil para iOS y Android en el que nuestro equipo está trabajando ahora. Guardamos los detalles en secreto hasta el lanzamiento 🤫",
      tech: ["iOS", "Android", "Diseño de juegos"],
      mock: "game",
      image: "",
      link: "",
      details: {
        task: "Crear un juego al que apetezca volver: reglas sencillas al principio y una profundidad que se descubre con el tiempo.",
        solution: "Partidas cortas pensadas para el móvil, control fácil con un dedo y una dificultad que sube poco a poco para que no aburra.",
        result: "Ahora en desarrollo. Pronto mostraremos las primeras capturas y la fecha de lanzamiento: ¡atentos!",
        features: ["Para iOS y Android", "Control con un dedo", "Partidas cortas: juega donde sea", "Niveles cada vez más difíciles", "Tabla de récords"],
        gallery: []
      }
    },
    {
      slug: "klavogin",
      title: "Klavogin",
      year: "2026",
      status: "en marcha",
      live: true,
      description:
        "Un entrenador online de velocidad de escritura: lecciones de mecanografía al tacto, mapa de calor de errores y 8 idiomas. Gratis y sin registro.",
      tech: ["JavaScript", "HTML", "CSS"],
      image: "images/klavogin.jpg",
      link: "klavogin/",
      details: {
        task: "La mayoría de los entrenadores de mecanografía están llenos de anuncios, piden una cuenta o manejan mal las distribuciones de teclado no inglesas.",
        solution: "Un entrenador ligero que se abre al instante: escribes palabras, refranes o tu propio texto, y te muestra la velocidad, los errores y qué teclas mejorar.",
        result: "Funciona directamente en el navegador de cualquier ordenador, sin instalar nada. El progreso se guarda en el dispositivo, así ves cómo crece tu velocidad.",
        features: ["Lecciones de mecanografía paso a paso", "Test de velocidad con mapa de calor de errores", "Arcade: escribe las palabras antes de que caigan", "Carrera contra el fantasma y 24 logros", "Entrenamiento diario de tus letras débiles", "Funciona sin conexión y se instala como app"],
        gallery: [
          { src: "images/kl-home.jpg", kind: "desk", cap: "Inicio: cuatro modos" },
          { src: "images/kl-lessons.jpg", kind: "desk", cap: "Lecciones de mecanografía" },
          { src: "images/kl-test.jpg", kind: "desk", cap: "Test de velocidad con teclado en pantalla" },
          { src: "images/kl-arcade.jpg", kind: "desk", cap: "Arcade: las palabras caen" },
          { src: "images/kl-ach.jpg", kind: "desk", cap: "24 logros" }
        ]
      }
    },
    {
      slug: "plai",
      title: "Plai",
      year: "2026",
      status: "llegando al App Store",
      description:
        "Una comunidad deportiva para quienes aman moverse: correr, caminar, senderismo y bici. Entrenamientos con GPS, rutas en el mapa, retos con amigos y datos de Apple Health en un solo lugar.",
      tech: ["iOS", "Android", "Apple Health", "Mapas y GPS"],
      mock: "phones",
      image: "",
      link: "",
      details: {
        task: "La gente activa guarda los pasos en una app, las rutas en otra y habla con sus amigos en otro sitio. Queríamos un único lugar donde moverse sea también una comunidad.",
        solution: "Plai reúne tu día desde Apple Health y Health Connect, registra carreras y caminatas con GPS, muestra rutas cercanas y añade lo social: muro de amigos, likes, clubes, quedadas y retos.",
        result: "La app está terminada y en preparación para el App Store. Ya cumple todos los requisitos de Apple: borrado de cuenta, moderación y privacidad.",
        features: ["Pasos, sueño y preparación desde Apple Health", "Registro de carreras y rutas con GPS: ritmo, distancia, desnivel", "Rutas cercanas con reseñas y fotos", "Muro de amigos, comentarios, clubes y quedadas", "Retos y clasificación de pasos entre amigos", "Sin anuncios ni rastreo, zonas de privacidad en el mapa"],
        gallery: [
          { src: "images/plai-today.jpg", kind: "phone", cap: "Hoy: nuevo entrenamiento de Apple Health" },
          { src: "images/plai-social.jpg", kind: "phone", cap: "Comunidad: muro de amigos" },
          { src: "images/plai-explore.jpg", kind: "phone", cap: "Explorar: rutas y entrenamientos" },
          { src: "images/plai-today2.jpg", kind: "phone", cap: "Pasos de amigos hoy" }
        ]
      }
    },
    {
      slug: "bots",
      title: "Bots para Telegram y WhatsApp",
      year: "2025 — hoy",
      status: "por encargo",
      description:
        "Chatbots para empresas: reciben solicitudes y reservas, responden preguntas frecuentes y envían recordatorios.",
      tech: ["Telegram Bot API", "WhatsApp API", "Automatización"],
      mock: "phones",
      image: "",
      link: "",
      details: {
        task: "Las empresas pierden clientes cuando no responden a tiempo en los mensajeros, sobre todo por la noche y los fines de semana.",
        solution: "Un bot de Telegram o WhatsApp que responde solo a las preguntas típicas, recibe solicitudes y reservas y pasa al cliente a una persona cuando hace falta.",
        result: "Los clientes reciben respuesta en segundos, 24/7, y el dueño ve todas las solicitudes en un solo lugar.",
        features: [
          "Solicitudes y reservas",
          "Respuestas a preguntas frecuentes",
          "Recordatorios para clientes",
          "Pasar el chat a un responsable",
          "Avisos al dueño sobre nuevas solicitudes"
        ],
        gallery: [
          { src: "images/bot-book.jpg", kind: "phone", cap: "Reserva de mesa en 4 pasos" },
          { src: "images/bot-menu.jpg", kind: "phone", cap: "Menú y respuestas" },
          { src: "images/bot-human.jpg", kind: "phone", cap: "Pasar el chat a un responsable" }
        ]
      }
    }
  ],

  skills: ["JavaScript", "React", "React Native", "Node.js", "Python", "Swift", "SQL", "Supabase", "Apple Health", "Telegram Bot API", "WhatsApp API", "Git"],

  experience: [
    { period: "2026 — hoy", title: "Plataforma para hotel", place: "Proyecto del equipo" },
    { period: "2026 — hoy", title: "Juego móvil", place: "Proyecto del equipo" },
    { period: "2025 — 2026", title: "Plai — app deportiva", place: "Proyecto del equipo" },
    { period: "2026", title: "Klavogin — entrenador de mecanografía", place: "Proyecto del equipo" },
    { period: "2025 — hoy", title: "Bots para Telegram y WhatsApp", place: "Por encargo" }
  ],

  // Testimonials — the section stays hidden while the list is empty.
  // { text: "The bot took half the calls off us in a week!", name: "Olena", role: "Café owner" },
  testimonials: [
  ],

  // How we work
  process: [
    { title: "Solicitud",    text: "Pulsas «Encargar» y nos cuentas en pocas palabras qué necesitas." },
    { title: "Conversación", text: "Aclaramos la tarea, proponemos una solución y acordamos precio y plazos." },
    { title: "Desarrollo", text: "Creamos el proyecto y te mostramos el avance por el camino." },
    { title: "Lanzamiento",     text: "Lanzamos, te enseñamos a usarlo y seguimos en contacto para el soporte." }
  ],

  faq: [
    {
      q: "¿Cuánto cuesta un bot?",
      a: "Depende de la tarea: un bot sencillo para solicitudes y preguntas frecuentes es asequible; uno complejo con pagos, CRM y varios flujos cuesta más. Cuéntanos qué necesitas y te daremos un precio exacto."
    },
    {
      q: "¿Cuánto tarda el desarrollo?",
      a: "Un bot sencillo, unos días. Un proyecto mayor, como una plataforma o un bot con integraciones, desde unas semanas. Los plazos se acuerdan al principio."
    },
    {
      q: "¿Se puede cambiar algo después?",
      a: "Sí. Textos, botones, flujos y nuevas funciones se pueden añadir tras el lanzamiento: seguimos en contacto y ayudamos con las actualizaciones."
    },
    {
      q: "¿Solo trabajáis con Telegram y WhatsApp?",
      a: "Los bots, sobre todo para ellos, porque ahí es donde ya hablan los clientes. También creamos plataformas web y apps para negocios concretos."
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
