# Tareas comunes del simulador. Ejecuta `make` para verlas.

.DEFAULT_GOAL := help
.PHONY: help install ci-install dev build preview lint format typecheck check banco clean reinstall

help: ## Muestra esta ayuda
	@grep -E '^[a-zA-Z_-]+:.*?## ' $(MAKEFILE_LIST) | \
		awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-12s\033[0m %s\n", $$1, $$2}'

install: ## Instala las dependencias
	npm install

ci-install: ## Instala exactamente lo que fija package-lock.json (como en CI)
	npm ci

dev: ## Servidor de desarrollo con recarga en vivo
	npm run dev

build: ## Compila el sitio en build/client
	npm run build

preview: build ## Compila y sirve el sitio en http://localhost:4173/simulador-uas-colombia/
	npm run preview

lint: ## Revisa estilo y errores con Biome
	npm run lint

format: ## Corrige formato y orden de imports con Biome
	npm run format

typecheck: ## Revisa los tipos de TypeScript
	npm run typecheck

check: lint typecheck build ## Lo mismo que corre CI: lint, tipos y build

banco: ## Regenera app/data/banco.json desde el PDF. Uso: make banco PDF="ruta/al/PILOTO UAS V3.pdf"
	npm run banco -- "$(PDF)" app/data/banco.json

clean: ## Borra archivos generados (build y tipos de React Router)
	rm -rf build .react-router

reinstall: clean ## Borra node_modules y reinstala desde cero
	rm -rf node_modules
	npm install
