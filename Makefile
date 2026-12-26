# The checks of the kit come from the plugin astro-kit, in a clone of ui-components-marketplace.
MARKETPLACE ?= ../ui-components-marketplace
KIT = PYTHONPATH=$(MARKETPLACE)/plugins/astro-kit/src python3 -m
export ASTRO_TELEMETRY_DISABLED = 1

.PHONY: help install dev check typecheck kit build test links image

help: ## Show each command
	@grep -E '^[a-z]+:.*##' $(MAKEFILE_LIST) | sed -E 's/:.*## /: /'

install: ## Install the packages
	pnpm install --frozen-lockfile

dev: ## Start the site on this machine
	pnpm dev

check: typecheck kit build test ## Run each check. Do it before a commit

typecheck: ## Check the types
	pnpm typecheck

kit: ## Check the use of ui-components-kit
	$(KIT) ui_astro.facts --root .
	$(KIT) ui_astro.audit --root .

build: ## Build the site into dist
	pnpm build

test: ## Test the content and the built site
	pnpm test

links: ## Open each outside link of the built site
	node scripts/links.mjs

image: ## Draw the image for shared links
	rsvg-convert -w 1200 -h 630 assets/og-image.svg -o public/og-image.png
