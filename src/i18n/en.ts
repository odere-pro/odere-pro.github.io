export const en = {
  role: 'Applied AI Engineer',
  newTab: '(opens in a new tab)',
  nav: {
    label: 'Pages',
    menu: 'List of pages',
    skip: 'Skip to the content',
    work: 'Work',
    writing: 'Writing',
    about: 'About',
  },
  mode: {
    dark: 'Dark',
    light: 'Light',
    toDark: 'Switch to dark mode',
    toLight: 'Switch to light mode',
  },
  search: {
    label: 'Search',
    field: 'Search projects and articles',
    close: 'Close the search',
    results: 'Results',
    count: 'Results: {shown}',
    empty: 'Nothing matches. Try a tool, such as Ollama or Astro.',
  },
  links: {
    repository: 'Repository',
    site: 'Live site',
    storybook: 'Storybook',
    npm: 'npm package',
  },
  home: {
    description:
      'Oleksandr Derechei is an applied AI engineer who thinks in systems and products. Local-first agents, Claude Code plugins and a design system, all open source.',
    lead: "I'm Oleksandr Derechei. I think in systems and in products: agents that do real work, checks that keep them honest, and interfaces people want to use.",
    stats: {
      projects: 'Projects',
      projectsDetail: 'Open source, on GitHub',
      components: 'UI components',
      componentsDetail: 'In my design system. This site is built with it',
      storybook: 'See the UI components in Storybook',
      agents: 'AI agents',
      agentsDetail: 'Ready to install, from planning to QA',
      marketplaces: 'Marketplaces',
      marketplacesDetail: 'With 10 plugins for Claude Code',
      skills: 'Skills',
      skillsDetail: 'For compliance, evals, UI and more',
    },
    projects: 'Projects',
    writing: 'Latest writing',
    allWriting: 'See all the articles',
    about: 'How I work',
    aboutText:
      'I use a model where it helps and code where the answer must be right. I design the whole loop around it, and I start from the person who has to act on the result.',
    aboutLink: 'Read how I work',
  },
  groups: {
    ai: 'Applied AI',
    systems: 'Systems',
    product: 'Product and interface',
  },
  writing: {
    title: 'Writing',
    description:
      'Articles by Oleksandr Derechei on agentic engineering, Claude Code, local AI and the AI SDLC factory.',
    lead: 'What I learn when I build with agents, written down.',
    series: 'The SDLC factory, in 4 parts',
    more: 'More articles',
    medium: 'Follow me on Medium',
  },
  about: {
    title: 'About',
    description:
      'How Oleksandr Derechei works as an applied AI engineer, a system thinker and a product thinker, with a project behind each point.',
    lead: 'Engineer first, with an eye on the whole system and the person who uses it.',
    ai: {
      title: 'Applied AI engineer',
      text: [
        'I use a model where it helps and code where the answer must be right.',
        'In ocr-reader, code reads every bank format it can, and a local model reads only the rest. If the balances do not add up, a person checks the file. In acme-reference-check, rules decide what a referral needs, and code verifies each quote that the model finds.',
      ],
    },
    systems: {
      title: 'System thinker',
      text: [
        'A good prompt is a small part of a working agent. I design the whole loop: what comes in, what checks it, and what happens when a step fails.',
        'agentic-dev-kit packs that loop into plugins: privacy hooks, regulation checks, evals and agent teams. The Software Design Atlas does the same for design knowledge. It links 448 pages of patterns, case studies and hazards to their neighbours.',
      ],
    },
    product: {
      title: 'Product thinker',
      text: [
        'I start with the person who has to act on the result, and work back to the technology.',
        'The engineering digest covers 3 to 5 releases a week, and each one says what to do. ui-components-kit gives people and coding agents the same parts and the same facts about them. This site is built with it.',
      ],
    },
  },
  contact: {
    title: 'Contact',
    text: 'Open to applied AI engineering and founding-team roles.',
  },
  notFound: {
    title: 'Page not found',
    lead: 'This address has no page. It may have moved when the site was rebuilt.',
    back: 'Go to my work',
  },
};

export type Texts = typeof en;
