import React from 'react';
import { FlaskConical, Github, Globe, Sparkles } from 'lucide-react';

const ORG_URL = 'https://github.com/l1br3-io';

interface Project {
  id: string;
  name: string;
  url: string;
  // Project's own site, null when the GitHub homepage is just l1br3.com
  // (self-referential from this page) or none is set.
  website: string | null;
  tagline: string;
  description: string;
  // '<version> · <Mon YYYY>' or 'template' for released projects; null
  // renders no badge.
  released: string | null;
  license: string;
  // One vocabulary: where the project runs.
  tags: string[];
  // External showcase listing the project, rendered as a footer link.
  featuredIn: { name: string; url: string } | null;
}

// Facts sourced from each repo's README and the GitHub API (see
// SPEC-real-content.md); release versions and dates re-verified via
// `gh api` on 2026-12-15. Private repos are named in IN_THE_WORKS, never
// linked.
const PROJECTS: Project[] = [
  {
    id: 'dropterm',
    name: 'DropTerm',
    // Renamed from cosmic-ext-dropterm (2026-11); keep the new name, not the redirect.
    url: `${ORG_URL}/dropterm`,
    website: 'https://l1br3-io.github.io/dropterm/',
    tagline: 'The Yakuake/Guake drop-down terminal, rebuilt in Rust on GPUI for every desktop.',
    description:
      'A global key summons the terminal from the top or bottom edge and hides it again; your shell session stays alive while hidden. A true Wayland layer-shell overlay on Linux, a real summonable window on macOS and Windows. Tabs and profiles, fish-style autocomplete, a command palette, and Lua plugins.',
    released: 'v0.9.0 · Dec 2026',
    license: 'GPL-3.0',
    tags: ['Linux', 'macOS', 'Windows'],
    // gpui-kit.com lists DropTerm in its showcase of GPUI-built apps
    // (the general app list, not its maintainer-featured tier).
    featuredIn: { name: 'Featured on GPUI Kit', url: 'https://gpui-kit.com/apps/' },
  },
  {
    id: 'cosmic-ext-airlock',
    name: 'Airlock',
    url: `${ORG_URL}/cosmic-ext-airlock`,
    website: 'https://l1br3-io.github.io/cosmic-ext-airlock/',
    tagline: 'Workspace-isolated Alt+Tab for the COSMIC desktop.',
    description:
      'Cycles only the windows on your current workspace, so nothing parked elsewhere leaks into your focus.',
    released: 'v0.4.7 · Nov 2026',
    license: 'GPL-3.0',
    tags: ['Linux', 'COSMIC'],
  },
  {
    id: 'flintshot',
    name: 'Flintshot',
    url: `${ORG_URL}/flintshot`,
    website: null,
    tagline: 'Cross-platform screenshot capture and annotation, in pure Rust.',
    description:
      "Capture through the OS's own selection UI, then annotate in a real editor with full undo history. Tray daemon with global hotkeys.",
    released: 'v0.1.1 · Oct 2026',
    license: 'Apache-2.0',
    tags: ['Wayland', 'X11', 'macOS', 'Windows'],
  },
  {
    id: 'pomotoro',
    name: 'Pomotoro',
    // Lives under the personal account, not the l1br3-io org.
    url: 'https://github.com/kulapoo/pomotoro',
    website: 'https://kulapoo.github.io/pomotoro/',
    tagline: 'Pomodoro focus timer with task queues and screen-blocking breaks. Rust + Tauri.',
    description:
      'Configurable work/break cycles, multi-session task queues, ambient focus audio, and a full-screen blocker that makes you actually take the break. Native speed with SQLite persistence; prebuilt installers for Windows, macOS, and Linux.',
    released: 'v0.1.8 · Jul 2026',
    license: 'MIT',
    tags: ['Windows', 'macOS', 'Linux'],
  },
  {
    id: 'l1br3-prompt',
    name: 'l1br3 Prompt',
    url: 'https://github.com/kulapoo/l1br3-prompt',
    website: null,
    tagline:
      'Save, enhance, and surface the perfect prompt from a browser sidebar. Local-first.',
    description:
      'A prompt library that stays on your machine: FastAPI + SQLite backend with a WXT sidebar extension for Chrome and Firefox. One-click copy, AI-powered rewriting via Ollama, template variables, and a Ctrl+Shift+Y hotkey.',
    released: null,
    license: 'MIT',
    tags: ['Chrome', 'Firefox', 'Desktop'],
  },
  {
    id: 'obsidian-template',
    name: 'Zettelkasten Template',
    url: 'https://github.com/kulapoo/obsidian-template',
    website: null,
    tagline:
      'Yet another Zettelkasten template for Obsidian — flat, tag-driven note organization.',
    description:
      'A ready-to-use vault for researchers, students, and writers: folder-free organization controlled by tags, optional Maps of Content, rich templates for notes, journals, meetings, and references, automated metadata, habit tracking, and Excalidraw support. Download, open in Obsidian, and go.',
    // Shipped as a downloadable template, not versioned releases.
    released: 'template',
    license: 'MIT',
    tags: ['Obsidian', 'Markdown'],
  },
  {
    id: 'taletrek',
    name: 'TaleTrek',
    url: `${ORG_URL}/taletrek`,
    website: null,
    tagline: 'Turn any ebook into an audiobook, entirely on your device.',
    description:
      'Reads PDF, EPUB, MOBI, and TXT aloud with on-device TTS. No cloud, no API keys, no subscriptions. Locked-screen playback, pluggable engines, installable as a PWA.',
    released: null,
    license: 'MIT',
    tags: ['Web', 'iOS', 'Android', 'Desktop'],
  },
  {
    id: 'castify',
    name: 'Castify',
    url: `${ORG_URL}/castify`,
    website: null,
    tagline: 'Your scattered cloud videos, one self-hosted library.',
    description:
      'Connects to the cloud storage you already pay for and unifies your videos into one searchable library. The media never leaves your cloud. Ships as multi-stage Docker to a distroless image.',
    released: null,
    license: 'AGPL-3.0',
    tags: ['Docker', 'Web'],
  },
  {
    id: 'omatik',
    name: 'Omatik',
    url: `${ORG_URL}/omatik`,
    website: null,
    tagline: 'A light AI agent core that runs anywhere a shell exists.',
    description:
      'Plain-CLI and machine-mode first: a prompt goes in over a shell, the answer or a JSON event stream comes out, and every prompt, tool call and output is recorded. Works on codebases with built-in file and shell tools under an omatik.toml permission policy, against any OpenAI-compatible endpoint, cloud or local. One static binary, zero configuration, no telemetry.',
    released: null,
    license: 'Apache-2.0',
    tags: ['CLI'],
  },
  {
    id: 'memory-of-you',
    name: 'Memory of You',
    // The repo's README is a bare title; the tagline below is the repo's own
    // GitHub About description, and the card claims nothing beyond that.
    url: `${ORG_URL}/memory-of-you`,
    website: null,
    tagline: 'Your personal AI consciousness.',
    description:
      'Named and barely begun: the repository carries the code but no documentation, no releases, and no license yet. Early in development.',
    released: null,
    license: 'no license yet',
    tags: [],
  },
  {
    id: 'leadbuzz-ai',
    name: 'LeadBuzz AI',
    // README notes "leadbuzz" is a working name pending trademark checks.
    url: `${ORG_URL}/leadbuzz-ai`,
    website: null,
    tagline: 'Mobile-first lead CRM for solo sellers in SEA and Europe.',
    description:
      'Captures leads from ads, web forms, and events into one inbox and buzzes the seller in seconds; replies go out from the seller\'s own WhatsApp via a pre-filled deep link. Ships the core service foundation: one Rust binary serving the JSON API, Postgres migrations, a background-jobs worker, an installable React PWA, and magic-link or Google sign-in.',
    released: null,
    license: 'no license yet',
    tags: ['Web', 'PWA'],
  },
];

// Private repositories: named to show breadth, never linked.
const IN_THE_WORKS = [
  {
    name: 'Itala',
    blurb:
      'A knowledge-management kernel where storage, editing, search, sync, and AI are all plugins. In design.',
  },
];

export function ProjectsGrid() {
  return (
    <section
      id="projects"
      className="py-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto w-full scroll-mt-20">

      <div className="mb-16">
        <h2 className="text-3xl md:text-4xl font-mono font-bold mb-4">
          Open Source Projects
        </h2>
        <p className="text-pretty text-cream-muted font-sans max-w-2xl">
          What we've shipped and what's next. Everything lands in the open at{' '}
          <a
            href={ORG_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-cream hover:text-accent transition-colors">
            github.com/l1br3-io
          </a>
          , free to use, modify, and distribute.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PROJECTS.map((project) => {
          return (
            <article
              key={project.id}
              className="group flex flex-col bg-charcoal-light border border-charcoal-lighter hover:border-cream/25 rounded-lg p-6 transition-colors duration-300 h-full">

              <div className="flex items-start justify-between gap-3 mb-3">
                <h3 className="text-xl font-mono font-bold text-cream group-hover:text-accent transition-colors">
                  {project.name}
                </h3>
                {project.released &&
                  <span className="text-xs font-mono px-2 py-1 rounded border whitespace-nowrap text-accent border-accent/30 bg-accent/5">
                    {project.released}
                  </span>
                }
              </div>

              <p className="text-pretty text-sm font-sans text-cream font-medium leading-snug mb-3">
                {project.tagline}
              </p>

              <p className="text-pretty text-cream-muted text-sm mb-6 flex-grow leading-relaxed font-sans">
                {project.description}
              </p>

              <div className="flex flex-wrap items-center gap-2 mb-4">
                {project.tags.map((tag) =>
                  <span
                    key={tag}
                    className="text-xs font-mono text-muted bg-charcoal px-2 py-1 rounded border border-charcoal-lighter">

                    {tag}
                  </span>
                )}
                <span className="ml-auto text-xs font-mono text-muted">
                  {project.license}
                </span>
              </div>

              <div className="mt-auto flex items-center gap-5 pt-4 border-t border-charcoal-lighter">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.name} on GitHub`}
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-cream-muted hover:text-accent transition-colors">

                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
                {project.website &&
                  <a
                    href={project.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.name} website`}
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-cream-muted hover:text-accent transition-colors">

                    <Globe className="w-3.5 h-3.5" />
                    <span>Website</span>
                  </a>
                }
                {project.featuredIn &&
                  <a
                    href={project.featuredIn.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.name} featured on ${project.featuredIn.name}`}
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-cream-muted hover:text-accent transition-colors">

                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{project.featuredIn.name}</span>
                  </a>
                }
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-12">
        <p className="font-mono text-xs text-muted uppercase tracking-wider mb-4 flex items-center gap-2">
          <FlaskConical className="w-3.5 h-3.5" />
          In the works
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {IN_THE_WORKS.map((item) =>
            <div
              key={item.name}
              className="p-4 border border-dashed border-charcoal-lighter rounded-lg">

              <span className="font-mono font-bold text-cream text-sm">
                {item.name}
              </span>
              <p className="text-pretty text-cream-muted text-sm font-sans mt-1 leading-relaxed">
                {item.blurb}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Lower-profile public repos: linked without a featured card. */}
      <div className="mt-6">
        <p className="text-sm font-sans text-muted">
          Also on GitHub:{' '}
          <a
            href="https://github.com/kulapoo/smart-search-web-component"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-cream hover:text-accent transition-colors">
            smart-search-web-component
          </a>{' '}
          — a framework-agnostic smart search input built on Web Components
          (~11 kB gzipped),{' '}
          <a
            href="https://kulapoo.github.io/smart-search-web-component/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-cream hover:text-accent transition-colors">
            live demo
          </a>
          .
        </p>
      </div>

      <div className="mt-12">
        <a
          href={ORG_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-sans text-muted hover:text-cream transition-colors">

          <Github className="w-4 h-4" />
          <span>Follow along at github.com/l1br3-io</span>
        </a>
      </div>
    </section>);
}
