# odere-pro.github.io

The portfolio of Oleksandr Derechei, at [odere-pro.github.io](https://odere-pro.github.io/). It is an Astro site in English and Swedish, built with [ui-components-kit](https://github.com/odere-pro/ui-components-kit).

## Start

You need Node 26 and pnpm.

```bash
make install
make dev
```

## Change the content

| To change | Edit |
|---|---|
| A project | [src/content/projects.ts](src/content/projects.ts) |
| An article | [src/content/articles.ts](src/content/articles.ts) |
| Any other text | [src/i18n/en.ts](src/i18n/en.ts) and [src/i18n/sv.ts](src/i18n/sv.ts) |
| The image for shared links | [assets/og-image.svg](assets/og-image.svg), then `make image` |

To add a project, add 1 entry to `projects`. The card, the search and the number of projects follow from it. The type check fails if a language has no text.

## Check

```bash
make check
```

It checks the types and the use of the kit, builds the site and tests it. The check of the kit needs a clone of [ui-components-marketplace](https://github.com/odere-pro/ui-components-marketplace) next to this folder. `make links` opens each outside link.

## Publish

A push to `main` publishes the site with [the Pages workflow](.github/workflows/pages.yml). In the settings of the repository, the source of Pages is "GitHub Actions".
