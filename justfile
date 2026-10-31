set quiet

# Start the Vite dev server
dev:
    npm run dev

# Production build
build:
    npm run build

# Lint
lint:
    npm run lint

# Preview the production build
preview:
    npm run preview

# Verification gate: lint + production build
check: lint build
