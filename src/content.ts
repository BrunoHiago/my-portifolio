export type Lang = "pt" | "en";

export const links = {
  email: "brunohiagoxavier@outlook.com",
  github: "https://github.com/BrunoHiago",
  linkedin: "https://www.linkedin.com/in/bruno-hiago",
  investtrackDemo: "https://demo-investtrack.brunoxavier.dev.br",
};

const pt = {
  theme: { light: "Usar tema claro", dark: "Usar tema escuro" },
  nav: {
    investtrack: "InvestTrack",
    experience: "Experiência",
    projects: "Projetos",
    contact: "Contato",
  },
  hero: {
    eyebrow: "Desenvolvedor full stack · Uberaba, MG",
    lead: "Trabalho com crédito e meios de pagamento na Grão Direto, mantendo um app de cartão de crédito e integrações com FIDCs. Fora do trabalho, construo o InvestTrack: um controle de investimentos em Go e Next.js que calcula quanto cada ativo vale hoje, com dados do Banco Central.",
    cta: "Ver o InvestTrack",
    demo: "Demo ao vivo",
    stackLabel: "Uso no dia a dia",
  },
  case: {
    label: "Projeto principal",
    summary: "Controle de ações, FIIs, cripto e renda fixa que mostra o valor atualizado de cada ativo, e não só o que foi aplicado.",
    problemTitle: "O problema",
    problem: "Planilhas e apps de carteira costumam mostrar a renda fixa pelo valor aplicado e converter compras antigas em dólar pela cotação de hoje. Eu queria saber quanto a carteira vale agora, seguindo as regras do mercado brasileiro.",
    facts: [
      { value: "109", label: "testes em Go, rodando contra Postgres real" },
      { value: "23", label: "endpoints documentados em OpenAPI" },
      { value: "14", label: "migrations versionadas" },
      { value: "pt · en", label: "interface traduzida, inclusive os erros" },
    ],
    decisionsTitle: "Decisões que fazem diferença",
    decisions: [
      {
        title: "Rendimento da renda fixa pelo Banco Central",
        body: "CDI e SELIC compostos dia a dia, prefixado por dias úteis sobre 252 e IPCA+ com o índice mensal pro rata. As séries vêm da API do BCB e ficam guardadas no Postgres. Conferi contra a série oficial: 100% do CDI em 12 meses bate com o acumulado publicado.",
      },
      {
        title: "Dinheiro nunca é float",
        body: "Quantidades, preços e taxas trafegam como decimal exato da tela ao banco, com validação de casas decimais por campo. Cripto aceita 8 casas sem perder nada no caminho.",
      },
      {
        title: "O câmbio do mês certo",
        body: "Ativos em dólar entram no histórico pela PTAX do último dia útil de cada mês. O gráfico de meses passados não muda quando o dólar muda.",
      },
      {
        title: "Erros como contrato",
        body: "Toda falha responde no formato RFC 9457 com um código estável. O front traduz pelo código e nunca exibe mensagem interna; um teste garante que todo código tem tradução.",
      },
      {
        title: "Feito para manter",
        body: "SQL só via sqlc, autorização com Casbin, provedores externos atrás de interfaces e logs estruturados. A CI roda lint, testes, govulncheck e gitleaks e publica as imagens Docker.",
      },
    ],
    architectureTitle: "Como as peças se falam",
    architecture: {
      web: "Web",
      webDetail: "Next.js 16 · React Query · Zod",
      api: "API",
      apiDetail: "Go · Echo + Huma · Casbin",
      auth: "Login",
      authDetail: "Zitadel (OIDC)",
      db: "Banco",
      dbDetail: "PostgreSQL · sqlc",
      cache: "Cache",
      cacheDetail: "Redis",
      external: "Fontes de mercado",
      externalDetail: "BCB · brapi · AwesomeAPI",
      externalNote: "toda chamada externa passa por um cliente HTTP que registra a requisição",
    },
    codeTitle: "Um trecho real",
    codeCaption: "CDI e SELIC: cada dia útil multiplica o fator pela taxa do dia vezes o percentual contratado.",
    stackTitle: "Stack",
    demoCta: "Abrir a demo",
    demoNote: "Carteira de exemplo calculada pela API real, com taxas do Banco Central. Sem login e somente leitura.",
    private: "O código é privado. Se quiser ver os repositórios, me chame.",
    privateCta: "Pedir acesso",
  },
  experience: {
    label: "Experiência",
    jobs: [
      {
        role: "Desenvolvedor Full Stack",
        company: "Grão Direto",
        period: "jan/2025 – hoje",
        body: "Desenvolvimento e sustentação de um app de cartão de crédito e de integrações com FIDCs (fundos de direitos creditórios).",
      },
      {
        role: "Desenvolvedor Web",
        company: "N-Soluções",
        period: "fev/2023 – ago/2023",
        body: "SPAs em React e APIs em NestJS com MongoDB.",
      },
    ],
    educationTitle: "Formação",
    education: [
      "Engenharia de Computação, IFTM (2025)",
      "IA Generativa, Compass UOL",
      "Ciência de Dados, UNIFESP",
    ],
  },
  projects: {
    label: "Outros projetos",
    items: [
      {
        title: "Agritrack",
        kind: "Web · Agritech",
        body: "Sistema para produtores rurais que centraliza áreas, custos, receitas e produtividade. Registrado no INPI (processo BR512026003992-4) em coautoria com o IFTM.",
        tags: ["NestJS", "Next.js", "PostgreSQL", "Google Maps"],
        links: [
          { label: "Site", href: "https://agritrack.com.br" },
          { label: "Registro no INPI (PDF)", href: "/certificados/registro_software_agritrack.pdf" },
        ],
        image: "/img/AgritrackBanner.png",
      },
      {
        title: "Foodie Finds",
        kind: "Android · API",
        body: "App de recomendação de restaurantes: cardápios, favoritos e dados em tempo real, com backend em NestJS.",
        tags: ["Kotlin", "Compose", "NestJS", "PostgreSQL"],
        links: [
          { label: "GitHub", href: "https://github.com/BrunoHiago/FoodApp" },
          { label: "Demonstração (GIF)", href: "/img/FoodieFinds.gif" },
        ],
        image: "/img/FoodieFindsLogo.png",
      },
      {
        title: "Galactic Meteor Smash",
        kind: "Jogo",
        body: "Jogo espacial em Python com Pygame, feito para estudar game loop e colisão.",
        tags: ["Python", "Pygame"],
        links: [{ label: "Jogar", href: "https://brunohiago.github.io/Galactic-Meteor-Smash/" }],
        image: "/projects/Galact Meteor Smash/GalacticMeteorSmash.jpg",
      },
    ],
  },
  contact: {
    label: "Contato",
    title: "Vamos conversar.",
    body: "Estou aberto a vagas full stack e backend, principalmente em fintech. O jeito mais rápido é por e-mail.",
    made: "Feito em Uberaba, MG.",
  },
};

export type Content = typeof pt;

const en: Content = {
  theme: { light: "Use light theme", dark: "Use dark theme" },
  nav: {
    investtrack: "InvestTrack",
    experience: "Experience",
    projects: "Projects",
    contact: "Contact",
  },
  hero: {
    eyebrow: "Full stack developer · Uberaba, Brazil",
    lead: "I work on credit and payments at Grão Direto, maintaining a credit card app and integrations with FIDCs (receivables funds). Outside work I'm building InvestTrack: an investment tracker in Go and Next.js that works out what each asset is worth today, using Brazilian Central Bank data.",
    cta: "See InvestTrack",
    demo: "Live demo",
    stackLabel: "What I use day to day",
  },
  case: {
    label: "Main project",
    summary: "A tracker for stocks, REITs, crypto and fixed income that shows what each asset is worth now, not just what went into it.",
    problemTitle: "The problem",
    problem: "Spreadsheets and portfolio apps usually show fixed income at its purchase cost and convert old dollar purchases at today's rate. I wanted to know what the portfolio is worth right now, following Brazilian market rules.",
    facts: [
      { value: "109", label: "Go tests, run against a real Postgres" },
      { value: "23", label: "endpoints documented in OpenAPI" },
      { value: "14", label: "versioned migrations" },
      { value: "pt · en", label: "translated UI, errors included" },
    ],
    decisionsTitle: "Decisions that matter",
    decisions: [
      {
        title: "Fixed income yield from the Central Bank",
        body: "CDI and SELIC compounded daily, fixed rates by business days over 252, and inflation-linked bonds with the monthly index prorated. Series come from the BCB API and are stored in Postgres. Checked against the official series: 100% of CDI over 12 months matches the published figure.",
      },
      {
        title: "Money is never a float",
        body: "Quantities, prices and rates travel as exact decimals from the screen to the database, with per-field decimal place validation. Crypto keeps all 8 decimal places.",
      },
      {
        title: "The right month's exchange rate",
        body: "Dollar assets enter the history at the PTAX rate of each month's last business day, so past months don't move when the dollar does.",
      },
      {
        title: "Errors as a contract",
        body: "Every failure answers in RFC 9457 format with a stable code. The frontend translates by code and never shows internal messages; a test checks that every code has a translation.",
      },
      {
        title: "Built to maintain",
        body: "SQL only through sqlc, Casbin authorization, external providers behind interfaces and structured logs. CI runs lint, tests, govulncheck and gitleaks and publishes Docker images.",
      },
    ],
    architectureTitle: "How the pieces talk",
    architecture: {
      web: "Web",
      webDetail: "Next.js 16 · React Query · Zod",
      api: "API",
      apiDetail: "Go · Echo + Huma · Casbin",
      auth: "Sign-in",
      authDetail: "Zitadel (OIDC)",
      db: "Database",
      dbDetail: "PostgreSQL · sqlc",
      cache: "Cache",
      cacheDetail: "Redis",
      external: "Market data",
      externalDetail: "BCB · brapi · AwesomeAPI",
      externalNote: "every external call goes through an HTTP client that logs the request",
    },
    codeTitle: "A real excerpt",
    codeCaption: "CDI and SELIC: each business day multiplies the factor by that day's rate times the contracted percentage.",
    stackTitle: "Stack",
    demoCta: "Open the demo",
    demoNote: "A sample portfolio computed by the real API with Brazilian Central Bank rates. No login, read-only.",
    private: "The code is private. If you'd like to see the repositories, get in touch.",
    privateCta: "Ask for access",
  },
  experience: {
    label: "Experience",
    jobs: [
      {
        role: "Full Stack Developer",
        company: "Grão Direto",
        period: "Jan 2025 – now",
        body: "Building and maintaining a credit card app and integrations with FIDCs (receivables investment funds).",
      },
      {
        role: "Web Developer",
        company: "N-Soluções",
        period: "Feb 2023 – Aug 2023",
        body: "React SPAs and NestJS APIs with MongoDB.",
      },
    ],
    educationTitle: "Education",
    education: [
      "Computer Engineering, IFTM (2025)",
      "Generative AI, Compass UOL",
      "Data Science, UNIFESP",
    ],
  },
  projects: {
    label: "Other projects",
    items: [
      {
        title: "Agritrack",
        kind: "Web · Agritech",
        body: "A farm management system that brings together areas, costs, revenue and productivity. Registered with INPI, Brazil's IP office (process BR512026003992-4), co-authored with IFTM.",
        tags: ["NestJS", "Next.js", "PostgreSQL", "Google Maps"],
        links: [
          { label: "Website", href: "https://agritrack.com.br" },
          { label: "INPI registration (PDF)", href: "/certificados/registro_software_agritrack.pdf" },
        ],
        image: "/img/AgritrackBanner.png",
      },
      {
        title: "Foodie Finds",
        kind: "Android · API",
        body: "A restaurant recommendation app with menus, favorites and real-time data, backed by a NestJS API.",
        tags: ["Kotlin", "Compose", "NestJS", "PostgreSQL"],
        links: [
          { label: "GitHub", href: "https://github.com/BrunoHiago/FoodApp" },
          { label: "Demo (GIF)", href: "/img/FoodieFinds.gif" },
        ],
        image: "/img/FoodieFindsLogo.png",
      },
      {
        title: "Galactic Meteor Smash",
        kind: "Game",
        body: "A space game in Python with Pygame, built to learn about game loops and collision.",
        tags: ["Python", "Pygame"],
        links: [{ label: "Play", href: "https://brunohiago.github.io/Galactic-Meteor-Smash/" }],
        image: "/projects/Galact Meteor Smash/GalacticMeteorSmash.jpg",
      },
    ],
  },
  contact: {
    label: "Contact",
    title: "Let's talk.",
    body: "I'm open to full stack and backend roles, especially in fintech. Email is the fastest way to reach me.",
    made: "Made in Uberaba, Brazil.",
  },
};

export const content: Record<Lang, Content> = { pt, en };

export const stack = ["Go", "TypeScript", "Next.js", "NestJS", "Kotlin", "PostgreSQL", "Docker"];

export const investtrackStack = [
  "Go 1.26", "Echo", "Huma", "sqlc", "PostgreSQL", "Redis", "Casbin", "Zitadel",
  "Next.js 16", "React 19", "TanStack Query", "Zod", "Vitest", "Storybook", "Docker",
];

export const accrualExcerpt = `func dailyIndexFactor(daily []indexRate, start, end time.Time,
    percentOfIndex decimal.Decimal) (decimal.Decimal, time.Time) {
  factor := decimal.NewFromInt(1)
  share := percentOfIndex.Div(hundred)
  var last time.Time
  for _, r := range daily {
    if r.date.Before(start) || !r.date.Before(end) {
      continue
    }
    dayRate := r.value.Div(hundred).Mul(share)
    factor = factor.Mul(decimal.NewFromInt(1).Add(dayRate)).
      Round(accrualPrecision)
    last = r.date
  }
  return factor, last
}`;
