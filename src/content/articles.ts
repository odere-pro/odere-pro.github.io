export interface Article {
  title: string;
  /** The day of publication: YYYY-MM-DD. */
  date: string;
  href: string;
  /** The place in the SDLC factory series, from 1. */
  part?: number;
}

const medium = 'https://medium.com/@odere.pub';

/** The newest first. The titles stay in the language of the article. */
export const articles: Article[] = [
  {
    title: 'Keep Your Data Closer to You: A Technical Guide to Local AI Tools You Can Trust',
    date: '2026-12-01',
    href: `${medium}/keep-your-data-closer-to-you-a-technical-guide-to-local-ai-tools-you-can-trust-f9a1ea8b50c0`,
  },
  {
    title: 'Adopting the SDLC factory',
    date: '2026-10-20',
    href: `${medium}/04-adopting-the-sdlc-factory-b3a1bc079087`,
    part: 4,
  },
  {
    title: 'Running the SDLC factory',
    date: '2026-10-20',
    href: `${medium}/03-running-the-sdlc-factory-c91691e73958`,
    part: 3,
  },
  {
    title: 'Scaling the SDLC factory',
    date: '2026-10-19',
    href: `${medium}/designing-the-ai-sdlc-factory-3bb88b55cddb`,
    part: 2,
  },
  {
    title: 'SDLC factory',
    date: '2026-10-19',
    href: `${medium}/ai-sdlc-factory-part-1-old-dog-new-tricks-a00c1df19c8b`,
    part: 1,
  },
  {
    title: 'Build you local agentic workflows',
    date: '2026-10-19',
    href: `${medium}/build-you-local-agentic-workflows-dd2aff297244`,
  },
  {
    title: 'Production-ready SKILL',
    date: '2026-10-16',
    href: `${medium}/production-ready-skill-e1ed7145809f`,
  },
  {
    title: 'The Agentic Engineering Workflow',
    date: '2026-06-21',
    href: `${medium}/the-agentic-engineering-workflow-0dbb8c93b058`,
  },
  {
    title: 'Stop Flying Blind in Claude Code',
    date: '2026-06-08',
    href: `${medium}/stop-flying-blind-in-claude-code-595d7d8668b2`,
  },
  {
    title: 'The Language wall or how to be Included',
    date: '2026-04-13',
    href: `${medium}/the-language-wall-or-how-to-be-included-71fb66abddde`,
  },
];
