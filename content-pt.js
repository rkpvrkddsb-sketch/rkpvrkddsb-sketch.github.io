// =====================================================
//  PORTUGUESE VERSION OF THE SITE TEXTS (auto-selected for pt-* browsers).
//  Same structure as content-en.js — edit only what's in quotes.
//  Keep "slug" and "project" values the SAME as in content.js.
// =====================================================

const site_pt = {
  name: "j13",
  role: "Equipa de desenvolvimento",
  location: "Planeta Terra",
  available: "Abertos a novos projetos",

  // Main phrase on the first screen
  headline: "Apps, plataformas e bots.",
  // Short line under the main phrase ("" — none)
  tagline: "Da ideia ao lançamento.",
  intro: "Somos uma pequena equipa de desenvolvimento. Criamos plataformas web, apps e bots para empresas — da ideia ao lançamento, e continuamos por perto para dar suporte.",

  // Running line under the first screen
  marquee: [
    { text: "Plataformas web",     project: "hotel" },
    { text: "Vernola", project: "maps" },
    { text: "Kulisy", project: "kulisy" },
    { text: "Para bandas", project: "kulisy" },
    { text: "Wattly App", project: "wattly-app" },
    { text: "App para Mac", project: "wattly-app" },
    { text: "Wattly Web", project: "wattly" },
    { text: "Calculadora de energia", project: "wattly" },
    { text: "SportScope", project: "sportscope" },
    { text: "Futebol · basquete · tênis", project: "sportscope" },
    { text: "J13 Logística", project: "logistyka" },
    { text: "Sistema de suprimentos", project: "logistyka" },
    { text: "Jogo mobile", project: "game" },
    { text: "Bots de Telegram",     project: "bots" },
    { text: "Bots de WhatsApp",     project: "bots" },
    { text: "Automação",        project: "bots" },
    { text: "Sistemas de reservas",   project: "hotel" },
    { text: "Treinador de digitação",    project: "klavogin" },
    { text: "App desportiva",      project: "plai" }
  ],

  // Counters
  stats: [
    { value: 15, suffix: "+",  label: "bots para redes sociais criados pela nossa equipa" },
    { value: 6,  suffix: "+",  label: "grandes projetos no portfólio" },
    { value: 24, suffix: "/7", label: "os nossos bots trabalham sem folgas" }
  ],

  projects: [
    {
      slug: "hotel",
      title: "Plataforma para hotel",
      year: "2026",
      status: "em desenvolvimento",
      live: true,
      description:
        "Um sistema para hotéis: as empregadas de quarto veem os seus quartos no telemóvel, a governanta inspeciona a limpeza e a receção sabe em tempo real que quartos estão prontos.",
      tech: ["App web", "Telemóvel + PC", "Modo offline"],
      mock: "hotel",          // картка: ПК рецепції + телефон покоївки (скріни з gallery)
      image: "",
      link: "",
      details: {
        task: "Os estados dos quartos passavam por rádio e em papel: a receção não sabia se o quarto estava pronto para a chegada e as empregadas não sabiam por onde começar.",
        solution: "Um sistema para todos os papéis: a empregada recebe os quartos na ordem certa, a governanta inspeciona e vê os riscos, a receção tem um painel do hotel inteiro no PC e a manutenção recebe os pedidos de reparação.",
        result: "Os quartos para chegadas antecipadas ficam prontos a tempo, os riscos veem-se com antecedência e a equipa toda comunica num só lugar — mesmo sem Wi‑Fi.",
        features: ["Lista de quartos com prioridades e temporizador", "Inspeção da limpeza pela governanta", "Painel da receção: estado de cada quarto ao vivo", "Aviso se o hóspede chegar antes do quarto estar pronto", "Briefing da manhã, chat da equipa e botão SOS", "Reparações, perdidos e achados, funciona offline"],
        // скріншоти: kind "desk" — у рамці браузера, "phone" — у рамці телефона; cap — підпис
        gallery: [
          { src: "images/hotel-reception.jpg", kind: "desk", cap: "Receção: painel ao vivo do hotel inteiro" },
          { src: "images/hotel-rooms.jpg", kind: "phone", cap: "Empregada: os meus quartos de hoje" },
          { src: "images/hotel-room.jpg", kind: "phone", cap: "Ficha do quarto antes da limpeza" },
          { src: "images/hotel-briefing.jpg", kind: "phone", cap: "Briefing da manhã da governanta" },
          { src: "images/hotel-inspect.jpg", kind: "phone", cap: "Governanta: chegadas em risco" },
          { src: "images/hotel-team.jpg", kind: "phone", cap: "Equipa de serviço" }
        ]
      }
    },
    {
      slug: "maps",
      title: "Vernola",
      year: "2026",
      status: "em testes",
      live: true,
      description:
        "Vernola é um app para Windows e Mac em que os mapas de conhecimento ensinam: divida um tema em ramos, revise cartões e mostre processos em movimento. Funciona offline. Agora em testes.",
      tech: ["Windows e Mac", "Offline", "Assistente de IA"],
      mock: "duo",            // картка: великий скрін у браузері + телефон (з gallery)
      image: "",
      link: "https://rkpvrkddsb-sketch.github.io/vernola/",
      details: {
        task: "O conhecimento está espalhado em notas, chats e documentos: um tema complexo é difícil de ver por inteiro e ainda mais de aprender.",
        solution: "Um app para computador em que qualquer tema se divide em blocos, ramos e conexões. Cartões com repetição espaçada e modo prova, cenários animados de processos, voo 3D pelo mapa e vários idiomas no mesmo mapa.",
        result: "Vernola está em testes: já dá para baixar grátis para Windows e Mac no site dele. Estamos recolhendo opiniões antes do lançamento completo.",
        features: ["Mapas com ramos, blocos e conexões", "Estudo: cartões com repetição espaçada e modo prova", "Cenários animados de processos e gravação de vídeo", "Voo 3D pelo mapa", "Vários idiomas num mapa", "Funciona offline, seus dados ficam no computador"],
        gallery: [
          { src: "images/km-map.jpg", kind: "desk", cap: "Um mapa no Vernola" },
          { src: "images/km-home.jpg", kind: "desk", cap: "Todos os mapas" },
          { src: "images/km-phone.jpg", kind: "phone", cap: "Janela estreita" }
        ]
      }
    },
    {
      slug: "kulisy",
      title: "Kulisy",
      icon: "images/kulisy-icon.svg",
      year: "2026",
      status: "em desenvolvimento",
      description:
        "Kulisy é um app para uma banda e sua equipe: turnê, cronograma do dia do show, mapa de palco, setlist, rider e dinheiro num só lugar. O empresário monta tudo, e técnicos e músicos veem um plano pronto.",
      tech: ["App web", "Celular + computador", "Para bandas e turnês"],
      mock: "duo",
      image: "",
      link: "",
      details: {
        task: "Uma turnê depende de dezenas de chats, planilhas e PDFs: quem chega quando, onde fica o amplificador, qual setlist hoje. Sempre algo se perde na última hora.",
        solution: "Um único app para a turnê inteira: calendário de shows com o status de cada data, cronograma do dia, mapa de palco com arrastar e soltar, setlist com tempos, rider, equipe, lista de convidados e dinheiro por show.",
        result: "Em desenvolvimento. O objetivo: no dia do show, toda a equipe abre uma página e sabe o que fazer, mesmo offline.",
        features: ["Turnê: calendário e status de cada show", "Cronograma do dia: da chegada à subida ao palco", "Mapa de palco: arraste o equipamento com mouse ou dedo", "Setlist com tempos e notas", "Rider, equipe e lista de convidados", "Dinheiro: cachê, merch e custos por show"],
        gallery: [
          { src: "images/kul-stage.jpg", kind: "desk", cap: "Mapa de palco" },
          { src: "images/kul-day.jpg", kind: "desk", cap: "Cronograma do dia do show" },
          { src: "images/kul-tour.jpg", kind: "desk", cap: "Turnê e status das datas" },
          { src: "images/kul-phone-day.jpg", kind: "phone", cap: "Dia do show no celular" },
          { src: "images/kul-phone-stage.jpg", kind: "phone", cap: "Palco no celular" },
          { src: "images/kul-phone-set.jpg", kind: "phone", cap: "Setlist" }
        ]
      }
    },
    {
      slug: "wattly-app",
      title: "Wattly App",
      icon: "images/wattly-app-icon.svg",
      year: "2026",
      status: "em desenvolvimento",
      description:
        "Wattly App é um app de computador que, em segundo plano, calcula quanta energia o computador consome e quanto isso custa na sua tarifa. Watts ao vivo, previsão do mês, orçamento e custo de cada programa. Sem internet nem cadastro.",
      tech: ["Mac · Windows · Linux", "Em segundo plano", "Offline"],
      image: "images/wapp-overview.jpg",
      link: "",
      details: {
        task: "O Wattly Web já mostra quanto custam os aparelhos de casa. Mas na maior parte do tempo estamos no computador sem saber quanto ele consome agora e quais programas são os culpados.",
        solution: "O app roda em segundo plano e na barra de menus do Mac. Num MacBook lê dados reais do controlador de energia; em outros computadores estima pela carga do processador. Mostra watts ao vivo, totais de hoje e do mês com previsão, divisão por programa, histórico e relatório. A calculadora da casa da versão web também está incluída.",
        result: "Em desenvolvimento, versão 0.1. Já compila para Mac, e as compilações automáticas para Windows e Linux estão sendo preparadas.",
        features: ["Consumo ao vivo em watts e gráfico dos últimos minutos", "Hoje, ontem, este mês e previsão", "Quanto custa cada programa: Chrome, Telegram, jogos", "Orçamento mensal com alertas", "Ícone na barra de menus do Mac e início automático", "Minha casa: calculadora de aparelhos, quedas de energia, solar", "Histórico, relatório e exportação CSV", "5 temas claros e escuros"],
        gallery: [
          { src: "images/wapp-overview.jpg", kind: "desk", cap: "Visão geral, tema Wattly" },
          { src: "images/wapp-apricot-overview.jpg", kind: "desk", cap: "Visão geral, tema Apricot" },
          { src: "images/wapp-fog-overview.jpg", kind: "desk", cap: "Visão geral, tema Fog (claro)" },
          { src: "images/wapp-apricot-home.jpg", kind: "desk", cap: "Minha casa, tema Apricot (claro)" },
          { src: "images/wapp-fog-home.jpg", kind: "desk", cap: "Minha casa, tema Fog" },
          { src: "images/wapp-moss-apps.jpg", kind: "desk", cap: "Programas, tema Moss" },
          { src: "images/wapp-moss-history.jpg", kind: "desk", cap: "Histórico, tema Moss (claro)" },
          { src: "images/wapp-dusk-report.jpg", kind: "desk", cap: "Relatório, tema Dusk" }
        ]
      }
    },
    {
      slug: "wattly",
      title: "Wattly Web",
      icon: "images/wattly-icon.svg",
      year: "2026",
      status: "em desenvolvimento",
      description:
        "Wattly Web é uma calculadora de energia no navegador: adicione seus aparelhos e veja na hora quanto custam por dia, mês e ano. Além de painéis solares, quedas de energia e dicas para pagar menos.",
      tech: ["App web", "Celular + computador", "UA / EN"],
      mock: "duo",
      image: "",
      link: "",
      details: {
        task: "A conta de luz chega como um único número, e não dá para saber o que mais consome: o computador, o aquecedor ou o NAS. E na falta de energia é preciso saber quanto tempo a estação de energia aguenta.",
        solution: "Uma calculadora em que cada aparelho tem sua potência, horas e dias de uso. Wattly calcula o custo pela tarifa do país, mostra a carga por hora e por semana, divide os gastos por imóveis e cômodos, dimensiona painéis solares e calcula quanto dura um nobreak ou gerador.",
        result: "Em desenvolvimento. O cálculo já funciona em ucraniano e inglês, com a tarifa ucraniana atual e medidor de dois horários.",
        features: ["Custo de cada aparelho por dia, mês e ano", "Gráfico de carga por hora", "Imóveis e cômodos: apartamento, casa de campo, escritório", "Painéis solares: quantos e quando se pagam", "Quedas de energia: quanto dura uma estação ou gerador", "Leituras do medidor e dicas para pagar menos"],
        gallery: [
          { src: "images/wat-main.jpg", kind: "desk", cap: "Tela principal" },
          { src: "images/wat-devices.jpg", kind: "desk", cap: "Meus aparelhos e tarifa" },
          { src: "images/wat-solar.jpg", kind: "desk", cap: "Painéis solares" },
          { src: "images/wat-outage.jpg", kind: "desk", cap: "Queda de energia" },
          { src: "images/wat-phone-main.jpg", kind: "phone", cap: "Início no celular" },
          { src: "images/wat-phone-devices.jpg", kind: "phone", cap: "Aparelhos no celular" },
          { src: "images/wat-phone-outage.jpg", kind: "phone", cap: "Queda de energia no celular" }
        ]
      }
    },
    {
      slug: "sportscope",
      title: "SportScope",
      icon: "images/sportscope-icon.png",
      year: "2026",
      status: "em desenvolvimento",
      description:
        "SportScope é um app para esporte amador, amigos e treinadores: futebol, basquete, vôlei, tênis e hóquei, além do seu próprio formato de jogo. Campo interativo, escalações, partida ao vivo, tática e estatísticas. Funciona offline.",
      tech: ["5 esportes", "iPhone · iPad · Mac", "Offline"],
      mock: "duo",
      image: "",
      link: "",
      details: {
        task: "O esporte amador vive de grupos de conversa e memória: quem jogou, qual foi o placar, quem marcou. Cada esporte tem suas regras, quadra e contagem, e falta aos treinadores uma ferramenta simples para tudo.",
        solution: "A base é a mesma para todos os esportes, e cada um traz sua quadra, regras de pontuação, eventos e posições. A quadra ocupa a tela toda e os controles flutuam por cima em painéis de vidro. Você arrasta jogadores e registra eventos no cartão do jogador. Há prancheta tática, equilíbrio de times, torneios, plano de treino e análise da temporada.",
        result: "Em desenvolvimento, versão 0.21. Futebol, basquete, vôlei, tênis e hóquei já funcionam com suas próprias regras, e dá para montar seu próprio formato.",
        features: ["5 esportes: futebol, basquete, vôlei, tênis, hóquei", "Formato próprio: jogadores, tempos, quadra, pontuação, eventos", "Quadra e placar próprios: gols, pontos, sets", "Partida ao vivo: eventos, substituições, cronômetro", "Prancheta tática: passes, zonas, jogadas passo a passo", "Elenco, equilíbrio de times e cartão do jogador", "Modos para você, amigos e treinador", "Torneios e análise, offline"],
        gallery: [
          { src: "images/ss-sports.jpg", kind: "desk", cap: "5 esportes" },
          { src: "images/ss-match.jpg", kind: "desk", cap: "Futebol" },
          { src: "images/ss-basketball.jpg", kind: "desk", cap: "Basquete" },
          { src: "images/ss-volleyball.jpg", kind: "desk", cap: "Vôlei" },
          { src: "images/ss-tennis.jpg", kind: "desk", cap: "Tênis" },
          { src: "images/ss-hockey.jpg", kind: "desk", cap: "Hóquei" },
          { src: "images/ss-tactics.jpg", kind: "desk", cap: "Prancheta tática" },
          { src: "images/ss-squad.jpg", kind: "desk", cap: "Elenco e escalação" },
          { src: "images/ss-phone-match.jpg", kind: "phone", cap: "Partida no celular" },
          { src: "images/ss-phone-player.jpg", kind: "phone", cap: "Cartão do jogador" },
          { src: "images/ss-phone-overview.jpg", kind: "phone", cap: "Visão do treinador" },
          { src: "images/ss-phone-insights.jpg", kind: "phone", cap: "Análise" }
        ]
      }
    },
    {
      slug: "logistyka",
      title: "J13 Logística",
      icon: "images/logistyka-icon.svg",
      year: "2026",
      status: "em desenvolvimento",
      description:
        "Um sistema de suprimentos para uma fábrica: estoque, pedidos, produção, contratos e qualidade num só lugar. O servidor fica na fábrica, a equipe acessa pelo navegador e o armazém aparece como um mapa 3D ao vivo.",
      tech: ["Node.js", "Navegador", "Armazém 3D"],
      mock: "duo",
      image: "",
      link: "",
      details: {
        task: "Na produção, estoque, compras e contratos ficam em planilhas separadas. Ninguém vê o que vai faltar em breve, quais pedidos estão atrasados nem se a fábrica vai cumprir um contrato.",
        solution: "Um único sistema com papéis de diretor, gerente e almoxarife. Saídas, entradas e inventário, mínimos, aprovação de pedidos acima do limite, produtos com componentes e ordens de produção, contratos com risco de atraso, controle de qualidade de lotes, documentos para imprimir e um registro de movimentos inalterável. A tela inicial mostra o que decidir hoje.",
        result: "Em desenvolvimento, versão 0.1. As seções principais já funcionam na rede da fábrica; depois vêm rotas de entrega, frota, finanças e inglês.",
        features: ["Estoque: saídas, entradas, inventário, mínimos", "Mapa 3D do armazém com editor de prateleiras e zonas", "Pedidos com aprovação e confiabilidade de fornecedores", "Produção: produtos, ordens, quanto dá para montar agora", "Contratos com risco de atraso e envios parciais", "Qualidade: controle de lotes, defeitos, números de série", "Notas e termos para imprimir ou em PDF", "Excel e CSV, backups, mudanças visíveis para todos na hora"],
        gallery: [
          { src: "images/lg-factory.jpg", kind: "desk", cap: "Fábrica: o que decidir hoje" },
          { src: "images/lg-stock.jpg", kind: "desk", cap: "Estoque" },
          { src: "images/lg-orders.jpg", kind: "desk", cap: "Pedidos" },
          { src: "images/lg-production.jpg", kind: "desk", cap: "Produção" },
          { src: "images/lg-contracts.jpg", kind: "desk", cap: "Contratos" },
          { src: "images/lg-quality.jpg", kind: "desk", cap: "Qualidade" },
          { src: "images/lg-phone.jpg", kind: "phone", cap: "No celular" }
        ]
      }
    },
    {
      slug: "game",
      title: "O nosso jogo mobile",
      year: "2026",
      status: "em desenvolvimento",
      description:
        "Um jogo mobile para iOS e Android em que a nossa equipa está a trabalhar agora. Guardamos os detalhes em segredo até ao lançamento 🤫",
      tech: ["iOS", "Android", "Game design"],
      mock: "game",
      image: "",
      link: "",
      details: {
        task: "Criar um jogo a que apetece voltar: regras simples no início e uma profundidade que se revela com o tempo.",
        solution: "Partidas curtas pensadas para o telemóvel, controlo fácil com um dedo e dificuldade gradual para nunca aborrecer.",
        result: "Em desenvolvimento. Em breve mostramos as primeiras imagens e a data de lançamento — fica atento.",
        features: ["Para iOS e Android", "Controlo com um dedo", "Partidas curtas — joga em qualquer lado", "Níveis cada vez mais difíceis", "Tabela de recordes"],
        gallery: []
      }
    },
    {
      slug: "klavogin",
      title: "Klavogin",
      year: "2026",
      status: "ativo",
      live: true,
      description:
        "Um treinador online de velocidade de digitação: lições de digitação cega, mapa de calor de erros e 8 idiomas. Grátis e sem registo.",
      tech: ["JavaScript", "HTML", "CSS"],
      image: "images/klavogin.jpg",
      link: "klavogin/",
      details: {
        task: "A maioria dos treinadores de digitação está cheia de anúncios, exige conta ou lida mal com teclados que não são ingleses.",
        solution: "Um treinador leve que abre num instante: escreves palavras, provérbios ou o teu próprio texto, e ele mostra a velocidade, os erros e as teclas a melhorar.",
        result: "Funciona diretamente no navegador em qualquer computador, sem instalar nada. O progresso fica guardado no dispositivo, para veres a velocidade a crescer.",
        features: ["Lições de digitação passo a passo", "Teste de velocidade com mapa de calor de erros", "Arcade: escreve as palavras antes que caiam", "Corrida contra o fantasma e 24 conquistas", "Treino diário das tuas letras fracas", "Funciona offline e instala-se como app"],
        gallery: [
          { src: "images/kl-home.jpg", kind: "desk", cap: "Início: quatro modos" },
          { src: "images/kl-lessons.jpg", kind: "desk", cap: "Lições de digitação" },
          { src: "images/kl-test.jpg", kind: "desk", cap: "Teste de velocidade com teclado no ecrã" },
          { src: "images/kl-arcade.jpg", kind: "desk", cap: "Arcade: as palavras caem" },
          { src: "images/kl-ach.jpg", kind: "desk", cap: "24 conquistas" }
        ]
      }
    },
    {
      slug: "plai",
      title: "Plai",
      year: "2026",
      status: "a caminho da App Store",
      description:
        "Uma comunidade desportiva para quem gosta de se mexer: corrida, caminhada, trilhos e bicicleta. Treinos com GPS, rotas no mapa, desafios com amigos e dados do Apple Health num só lugar.",
      tech: ["iOS", "Android", "Apple Health", "Mapas e GPS"],
      mock: "phones",
      image: "",
      link: "",
      details: {
        task: "Quem é ativo tem os passos numa app, as rotas noutra e fala com os amigos noutro sítio. Queríamos um só lugar onde mexer-se é também uma comunidade.",
        solution: "O Plai junta o teu dia a partir do Apple Health e do Health Connect, grava corridas e trilhos com GPS, mostra rotas por perto e acrescenta o lado social: feed de amigos, gostos, clubes, saídas em grupo e desafios.",
        result: "A app está pronta e a ser preparada para a App Store. Todos os requisitos da Apple já estão cumpridos: eliminação de conta, moderação e privacidade.",
        features: ["Passos, sono e prontidão para treinar a partir do Apple Health", "Gravação GPS de corridas e trilhos: ritmo, distância, desnível", "Rotas por perto com avaliações e fotos", "Feed de amigos, comentários, clubes e saídas em grupo", "Desafios e ranking de passos entre amigos", "Sem anúncios nem rastreio, zonas de privacidade no mapa"],
        gallery: [
          { src: "images/plai-today.jpg", kind: "phone", cap: "Hoje: novo treino do Apple Health" },
          { src: "images/plai-social.jpg", kind: "phone", cap: "Comunidade: feed de amigos" },
          { src: "images/plai-explore.jpg", kind: "phone", cap: "Explorar: rotas e treinos" },
          { src: "images/plai-today2.jpg", kind: "phone", cap: "Passos dos amigos hoje" }
        ]
      }
    },
    {
      slug: "bots",
      title: "Bots para Telegram e WhatsApp",
      year: "2025 — hoje",
      status: "por encomenda",
      description:
        "Chatbots para empresas: recebem pedidos e reservas, respondem a perguntas frequentes e enviam lembretes.",
      tech: ["Telegram Bot API", "WhatsApp API", "Automação"],
      mock: "phones",
      image: "",
      link: "",
      details: {
        task: "As empresas perdem clientes quando não respondem a tempo nas mensagens — sobretudo à noite e aos fins de semana.",
        solution: "Um bot de Telegram ou WhatsApp que responde sozinho às perguntas típicas, recebe pedidos e reservas e passa o cliente a uma pessoa quando é preciso.",
        result: "Os clientes recebem resposta em segundos, 24/7, e o dono vê todos os pedidos num só lugar.",
        features: [
          "Pedidos e reservas",
          "Respostas a perguntas frequentes",
          "Lembretes para clientes",
          "Passar a conversa a um gestor",
          "Alertas ao dono sobre novos pedidos"
        ],
        gallery: [
          { src: "images/bot-book.jpg", kind: "phone", cap: "Reserva de mesa em 4 passos" },
          { src: "images/bot-menu.jpg", kind: "phone", cap: "Menu e respostas" },
          { src: "images/bot-human.jpg", kind: "phone", cap: "Passar a conversa a um gestor" }
        ]
      }
    }
  ],

  skills: ["JavaScript", "React", "React Native", "Node.js", "Python", "Swift", "SQL", "Supabase", "Apple Health", "Telegram Bot API", "WhatsApp API", "Git"],

  experience: [
    { period: "2026 — hoje", title: "Plataforma para hotel", place: "Projeto da equipa" },
    { period: "2026 — hoje", title: "Jogo mobile", place: "Projeto da equipa" },
    { period: "2025 — 2026", title: "Plai — app desportiva", place: "Projeto da equipa" },
    { period: "2026", title: "Klavogin — treinador de digitação", place: "Projeto da equipa" },
    { period: "2025 — hoje", title: "Bots para Telegram e WhatsApp", place: "Por encomenda" }
  ],

  // Testimonials — the section stays hidden while the list is empty.
  // { text: "The bot took half the calls off us in a week!", name: "Olena", role: "Café owner" },
  testimonials: [
  ],

  // How we work
  process: [
    { title: "Pedido",    text: "Carregas em «Encomendar» e dizes em poucas palavras o que precisas." },
    { title: "Conversa", text: "Esclarecemos a tarefa, propomos uma solução e combinamos preço e prazos." },
    { title: "Desenvolvimento", text: "Construímos o projeto e mostramos o progresso pelo caminho." },
    { title: "Lançamento",     text: "Lançamos, mostramos como usar e ficamos em contacto para dar suporte." }
  ],

  faq: [
    {
      q: "Quanto custa um bot?",
      a: "Depende da tarefa: um bot simples para pedidos e perguntas frequentes é acessível; um complexo com pagamentos, CRM e vários fluxos custa mais. Diz-nos o que precisas e damos-te um preço exato."
    },
    {
      q: "Quanto tempo demora o desenvolvimento?",
      a: "Um bot simples leva alguns dias. Um projeto maior, como uma plataforma ou um bot com integrações, a partir de algumas semanas. Combinamos os prazos logo no início."
    },
    {
      q: "Dá para mudar coisas depois?",
      a: "Sim. Textos, botões, fluxos e novas funções podem ser adicionados depois do lançamento — ficamos em contacto e ajudamos com as atualizações."
    },
    {
      q: "Só trabalham com Telegram e WhatsApp?",
      a: "Os bots, sobretudo para esses, porque é lá que os clientes já conversam. Também criamos plataformas web e apps para negócios específicos."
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
