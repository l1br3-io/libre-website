set quiet

# Run a command via the shell, printing its combined output only when it
# fails. Agent-facing gates route through this so a green run costs zero
# output tokens while a red one replays the full log with its exit code.
[private]
quietly command:
    #!/usr/bin/env bash
    set -euo pipefail
    out="$(mktemp)"
    set +e
    bash -c '{{command}}' >"$out" 2>&1
    status=$?
    set -e
    if [ "$status" -ne 0 ]; then
        cat "$out"
        rm -f "$out"
        exit "$status"
    fi
    rm -f "$out"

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
    {{just_executable()}} quietly 'npm install'

# Start the Vite dev server
dev:
    npm run dev

# Production build
build:
    {{just_executable()}} quietly 'npm run build'

# Lint
lint:
    {{just_executable()}} quietly 'npm run lint'

# Preview the production build
preview:
    npm run preview

# Liveness gate: the deployed site must actually serve real content.
# NOT part of `check` — it needs the network. Before DNS is restored,
# point it at a preview server: `just check-live http://localhost:4173`.
# The www probe runs only for the production default, where www must
# serve or redirect to the apex; overrides (local/staging) skip it.
check-live base="https://l1br3.com":
    #!/usr/bin/env sh
    set -eu
    # just does not export recipe parameters into shebang scripts; bake
    # the value in at parse time with brace interpolation instead.
    base_url='{{base}}'
    body="$(curl -fsS "$base_url")" || { echo "check-live: $base_url unreachable" >&2; exit 1; }
    echo "$body" | grep -q 'L1br3' || { echo "check-live: expected L1br3 content at $base_url" >&2; exit 1; }
    curl -fsS "$base_url/sitemap.xml" >/dev/null || { echo "check-live: sitemap.xml not serving at $base_url" >&2; exit 1; }
    if [ "$base_url" = "https://l1br3.com" ]; then
        curl -fsS -o /dev/null https://www.l1br3.com || { echo "check-live: www.l1br3.com does not serve or redirect to the apex" >&2; exit 1; }
    fi

# Verification gate: lint + production build
check: lint build

# Preview deployment to Vercel (temporary URL, not production)
deploy-preview: check
    # First use: run `npx vercel login` once, then answer the
    # project-link prompts when asked. The first --yes below is npx's
    # (fetch the Vercel CLI); the second is vercel's (accept its
    # default answers to the setup prompts).
    # check-live is deliberately not wired here: the ephemeral URL
    # would have to be scraped from the vercel CLI's stdout, which is
    # fragile across CLI versions. Pipe the printed URL through
    # `just check-live <url>` by hand instead.
    npx --yes vercel deploy dist --yes

# Production deploy to Vercel (l1br3.com)
deploy: check
    # Runs check first and uploads the pre-built dist/, so what was
    # verified is what ships. The trailing check-live fails the recipe
    # when prod is left dead — a deploy that ships rot is a failure,
    # not a success. Content rollbacks: `npx vercel rollback`; DNS
    # itself has no rollback (see docs/dns-runbook.md).
    npx --yes vercel deploy dist --prod --yes
    just check-live https://l1br3.com
