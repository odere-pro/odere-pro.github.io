export const profile = {
  name: 'Oleksandr Derechei',
  handle: 'odere-pro',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/oleksander-derechei' },
    { label: 'GitHub', href: 'https://github.com/odere-pro' },
    { label: 'Medium', href: 'https://medium.com/@odere.pub' },
  ],
} as const;

/** The published Storybook of ui-components-kit. */
export const storybook = 'https://odere-pro.github.io/ui-components-kit/svelte/';

/** The number of components in the installed version of ui-components-kit. A test checks it. */
export const componentCount = 66;

// What the marketplaces agentic-dev-kit and ui-components-marketplace publish.
// Count again after a release: plugins/*/agents/*.md and plugins/*/skills/*/SKILL.md.
// Counted on 2026-12-26: 13 + 0 agents, 26 + 28 skills.
export const published = { marketplaces: 2, agents: 13, skills: 54 };
