import type { Texts } from './en.ts';

export const sv: Texts = {
  role: 'AI-ingenjör',
  newTab: '(öppnas i en ny flik)',
  nav: {
    label: 'Sidor',
    menu: 'Lista över sidor',
    skip: 'Hoppa till innehållet',
    work: 'Projekt',
    writing: 'Artiklar',
    about: 'Om mig',
  },
  mode: {
    dark: 'Mörkt',
    light: 'Ljust',
    toDark: 'Byt till mörkt läge',
    toLight: 'Byt till ljust läge',
  },
  search: {
    label: 'Sök',
    field: 'Sök projekt och artiklar',
    close: 'Stäng sökningen',
    results: 'Träffar',
    count: 'Träffar: {shown}',
    empty: 'Inga träffar. Prova ett verktyg, till exempel Ollama eller Astro.',
  },
  links: {
    repository: 'Kod',
    site: 'Webbplats',
    storybook: 'Storybook',
    npm: 'npm-paket',
  },
  home: {
    description:
      'Oleksandr Derechei är en AI-ingenjör som tänker i system och produkter. Lokala agenter, plugins till Claude Code och ett designsystem, allt med öppen källkod.',
    lead: 'Jag heter Oleksandr Derechei. Jag tänker i system och i produkter: agenter som gör verkligt arbete, kontroller som håller dem ärliga och gränssnitt som folk vill använda.',
    stats: {
      projects: 'Projekt',
      projectsDetail: 'Öppen källkod, på GitHub',
      components: 'UI-komponenter',
      componentsDetail: 'I mitt designsystem. Den här sidan är byggd med det',
      storybook: 'Se UI-komponenterna i Storybook',
      agents: 'AI-agenter',
      agentsDetail: 'Redo att installera, från planering till QA',
      marketplaces: 'Marknadsplatser',
      marketplacesDetail: 'Med 10 plugins till Claude Code',
      skills: 'Skills',
      skillsDetail: 'För regelverk, utvärdering, UI med mera',
    },
    projects: 'Projekt',
    writing: 'Senaste artiklarna',
    allWriting: 'Se alla artiklar',
    about: 'Så arbetar jag',
    aboutText:
      'Jag använder en modell där den hjälper och kod där svaret måste vara rätt. Jag utformar hela flödet runt den, och jag utgår från den som ska agera på resultatet.',
    aboutLink: 'Läs om hur jag arbetar',
  },
  groups: {
    ai: 'Tillämpad AI',
    systems: 'System',
    product: 'Produkt och gränssnitt',
  },
  writing: {
    title: 'Artiklar',
    description:
      'Artiklar av Oleksandr Derechei om agentbaserad utveckling, Claude Code, lokal AI och SDLC-fabriken. Artiklarna är på engelska.',
    lead: 'Det jag lär mig när jag bygger med agenter. Artiklarna är på engelska.',
    series: 'SDLC-fabriken i 4 delar',
    more: 'Fler artiklar',
    medium: 'Följ mig på Medium',
  },
  about: {
    title: 'Om mig',
    description:
      'Så arbetar Oleksandr Derechei som AI-ingenjör, systemtänkare och produkttänkare, med ett projekt bakom varje punkt.',
    lead: 'Ingenjör först, med blick för hela systemet och för den som använder det.',
    ai: {
      title: 'AI-ingenjör',
      text: [
        'Jag använder en modell där den hjälper och kod där svaret måste vara rätt.',
        'I ocr-reader läser koden alla bankformat den kan, och en lokal modell läser bara resten. Om saldona inte går ihop granskar en människa filen. I acme-reference-check avgör regler vad en remiss behöver, och koden verifierar varje citat som modellen hittar.',
      ],
    },
    systems: {
      title: 'Systemtänkare',
      text: [
        'En bra prompt är en liten del av en fungerande agent. Jag utformar hela flödet: vad som kommer in, vad som kontrollerar det och vad som händer när ett steg misslyckas.',
        'agentic-dev-kit packar det flödet i plugins: integritetsskydd, regelkontroller, utvärderingar och agentteam. Software Design Atlas gör samma sak för designkunskap. Den länkar 448 sidor med mönster, fallstudier och risker till sina grannar.',
      ],
    },
    product: {
      title: 'Produkttänkare',
      text: [
        'Jag börjar med den som ska agera på resultatet och arbetar mig bakåt till tekniken.',
        'Veckobrevet tar upp 3 till 5 släpp i veckan, och varje punkt säger vad du ska göra. ui-components-kit ger människor och kodagenter samma delar och samma fakta om dem. Den här sidan är byggd med det.',
      ],
    },
  },
  contact: {
    title: 'Kontakt',
    text: 'Öppen för roller inom tillämpad AI och i grundarteam.',
  },
  notFound: {
    title: 'Sidan finns inte',
    lead: 'Det finns ingen sida på den här adressen. Den kan ha flyttats när webbplatsen byggdes om.',
    back: 'Gå till mina projekt',
  },
};
