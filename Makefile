.PHONY: dev build preview install

install:
	cd docs && npm install

dev:
	cd docs && SITE_BASE_PATH="" npx astro dev --force

build:
	cd docs && npm run build

preview: build
	cd docs && npm run preview
