import type { Localized } from '../i18n/locale.ts';

export const groups = ['ai', 'systems', 'product'] as const;
export type Group = (typeof groups)[number];

export interface Project {
  /** The name of the repository. It is also the anchor of the card. */
  name: string;
  /** The part of the page that shows the project. */
  group: Group;
  /** The tools, 2 to 4. */
  stack: string[];
  text: Localized;
  links: { kind: 'repository' | 'site' | 'storybook' | 'npm'; href: string }[];
}

/** The page shows the projects of a group in this order. */
export const projects: Project[] = [
  {
    name: 'ocr-reader',
    group: 'ai',
    stack: ['Python', 'FastAPI', 'MCP', 'Ollama'],
    text: {
      en: 'Turns any bank statement, from CSV to a phone photo, into one verified report. It runs fully offline. Code reads what it can, a local model reads the rest, and balance checks flag what does not add up.',
      sv: 'Gör om vilket kontoutdrag som helst, från CSV till mobilfoto, till en verifierad rapport. Allt körs offline. Koden läser det den kan, en lokal modell läser resten och saldokontroller flaggar det som inte går ihop.',
    },
    links: [{ kind: 'repository', href: 'https://github.com/odere-pro/ocr-reader' }],
  },
  {
    name: 'acme-reference-check',
    group: 'ai',
    stack: ['Python', 'FHIR R4', 'Ollama'],
    text: {
      en: 'Reads a draft GP referral and lists what the receiving unit needs but the draft lacks, each with its evidence. Rules decide what is required, and the GP always decides what to send. Synthetic data only.',
      sv: 'Läser ett utkast till remiss och listar det som den mottagande enheten behöver men som saknas, med belägg för varje punkt. Regler avgör vad som krävs, och läkaren bestämmer alltid vad som skickas. Endast syntetiska data.',
    },
    links: [
      { kind: 'site', href: 'https://odere-pro.github.io/acme-reference-check/' },
      { kind: 'repository', href: 'https://github.com/odere-pro/acme-reference-check' },
    ],
  },
  {
    name: 'weekly-engineering-digest-agent',
    group: 'ai',
    stack: ['TypeScript', 'Node', 'Ollama'],
    text: {
      en: 'Picks the 3 to 5 AI and platform releases that matter to a team each week, and says what to do about each. It runs on local models at no cost per run, and treats all feed text as untrusted.',
      sv: 'Väljer varje vecka de 3 till 5 släpp inom AI och plattform som är viktiga för ett team, och säger vad man ska göra åt vart och ett. Den körs på lokala modeller utan kostnad per körning och litar inte på text från flödena.',
    },
    links: [
      { kind: 'repository', href: 'https://github.com/odere-pro/weekly-engineering-digest-agent' },
    ],
  },
  {
    name: 'agentic-dev-kit',
    group: 'systems',
    stack: ['Claude Code', 'Plugins', 'Python'],
    text: {
      en: 'A Claude Code marketplace with 6 plugins and 2 agent teams. It stops personal data before the model sees it, checks regulations, runs evals, and works a task file until no task is open.',
      sv: 'En marknadsplats för Claude Code med 6 plugins och 2 agentteam. Den stoppar personuppgifter innan modellen ser dem, kontrollerar regelverk, kör utvärderingar och arbetar sig igenom en uppgiftsfil tills inget är kvar.',
    },
    links: [{ kind: 'repository', href: 'https://github.com/odere-pro/agentic-dev-kit' }],
  },
  {
    name: 'software-design-atlas',
    group: 'systems',
    stack: ['Astro', 'TypeScript', 'Markdown'],
    text: {
      en: '448 linked pages on software design: patterns, case studies, hazards and principles. Search by the problem you have, or let an agent read each page as clean text.',
      sv: '448 länkade sidor om mjukvarudesign: mönster, fallstudier, risker och principer. Sök på problemet du har, eller låt en agent läsa varje sida som ren text.',
    },
    links: [
      { kind: 'site', href: 'https://odere-pro.github.io/software-design-atlas/' },
      { kind: 'repository', href: 'https://github.com/odere-pro/software-design-atlas' },
    ],
  },
  {
    name: 'ui-components-kit',
    group: 'product',
    stack: ['Astro', 'Svelte', 'TypeScript', 'Design tokens'],
    text: {
      en: 'My design system: tokens, themes and the same components for Astro and Svelte, including parts for work with an agent. Each package ships facts that a coding agent can read. This site runs on it.',
      sv: 'Mitt designsystem: tokens, teman och samma komponenter för Astro och Svelte, även delar för arbete med en agent. Varje paket innehåller fakta som en kodagent kan läsa. Den här sidan är byggd med det.',
    },
    links: [
      { kind: 'storybook', href: 'https://odere-pro.github.io/ui-components-kit/astro/' },
      { kind: 'npm', href: 'https://www.npmjs.com/package/@odere-pro/ui-components-kit-astro' },
      { kind: 'repository', href: 'https://github.com/odere-pro/ui-components-kit' },
    ],
  },
  {
    name: 'ui-components-marketplace',
    group: 'product',
    stack: ['Claude Code', 'Plugins', 'Storybook'],
    text: {
      en: '4 Claude Code plugins to design, build, test and debug interfaces. 2 of them build with ui-components-kit, and 2 work with any framework.',
      sv: '4 plugins till Claude Code för att designa, bygga, testa och felsöka gränssnitt. 2 av dem bygger med ui-components-kit, och 2 fungerar med alla ramverk.',
    },
    links: [{ kind: 'repository', href: 'https://github.com/odere-pro/ui-components-marketplace' }],
  },
];
