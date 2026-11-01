set quiet

# Install prerequisites: Node.js (>= 18) + npm when missing, via
# whatever package manager the platform provides, then the site's npm
# dependencies. Idempotent — safe to re-run. Run this before `dev`,
# `build`, or `check` on a fresh clone.
install:
    #!/usr/bin/env sh
    set -eu

    # Node itself first: npm needs it, and a fresh machine has neither.
    if ! command -v node >/dev/null 2>&1; then
        echo "install: node not found — installing Node.js"
        if [ "$(id -u)" -eq 0 ]; then
            sudo=""
        elif command -v sudo >/dev/null 2>&1; then
            sudo="sudo"
        else
            sudo=""
        fi
        # $sudo is deliberately unquoted: it word-splits away when empty.
        if command -v apt-get >/dev/null 2>&1; then
            $sudo apt-get update -qq
            $sudo apt-get install -y nodejs npm
        elif command -v dnf >/dev/null 2>&1; then
            $sudo dnf install -y nodejs npm
        elif command -v pacman >/dev/null 2>&1; then
            $sudo pacman -S --needed --noconfirm nodejs npm
        elif command -v zypper >/dev/null 2>&1; then
            $sudo zypper --non-interactive install nodejs npm
        elif command -v brew >/dev/null 2>&1; then
            # Homebrew is user-owned; sudo would break it.
            brew install node
        elif command -v winget >/dev/null 2>&1; then
            winget install --id OpenJS.NodeJS.LTS -e \
                --accept-source-agreements --accept-package-agreements
        elif command -v choco >/dev/null 2>&1; then
            choco install nodejs -y
        else
            echo "install: no supported package manager (apt-get, dnf, pacman, zypper, brew, winget, choco)" >&2
            echo "install: install Node.js 18+ from https://nodejs.org and re-run" >&2
            exit 1
        fi
    fi
    command -v npm >/dev/null 2>&1 || {
        echo "install: node is present but npm is not — install npm alongside Node.js and re-run" >&2
        exit 1
    }
    npm install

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

# Preview deployment to Vercel (temporary URL, not production)
deploy-preview: check
    # First use: run `npx vercel login` once, then answer the
    # project-link prompts when asked. The first --yes below is npx's
    # (fetch the Vercel CLI); the second is vercel's (accept its
    # default answers to the setup prompts).
    npx --yes vercel deploy dist --yes

# Production deploy to Vercel (l1br3.com)
deploy: check
    # Runs check first and uploads the pre-built dist/, so what was
    # verified is what ships. Roll back with `npx vercel rollback`.
    npx --yes vercel deploy dist --prod --yes
