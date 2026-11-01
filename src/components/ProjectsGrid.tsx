import React from 'react';
import { FlaskConical, Github } from 'lucide-react';

const ORG_URL = 'https://github.com/l1br3-io';

interface Project {
  id: string;
  name: string;
  url: string;
  tagline: string;
  description: string;
  status: string;
  license: string;
  tags: string[];
}

// Facts sourced from each repo's README and the GitHub API (see
// SPEC-real-content.md). Private repos are named in IN_THE_WORKS, never
// linked.
const PROJECTS: Project[] = [
  {
    id: 'flintshot',
    name: 'Flintshot',
    url: `${ORG_URL}/flintshot`,
    tagline: 'Cross-platform screenshot capture and annotation, in pure Rust.',
    description:
      "Capture through the OS's own selection UI — the XDG portal on Wayland, native grabs on X11, macOS, and Windows — then annotate in a real editor: crop, shapes, arrows, text, numbered steps, blur/redact, with full undo history. Tray daemon with global hotkeys.",
    status: 'v0.1.1 released',
    license: 'Apache-2.0',
    tags: ['Rust', 'Wayland', 'Cross-platform'],
  },
  {
    id: 'cosmic-ext-dropterm',
    name: 'DropTerm',
    url: `${ORG_URL}/cosmic-ext-dropterm`,
    tagline: 'Quake-style drop-down terminal for the COSMIC desktop.',
    description:
      'A true Wayland layer-shell overlay — not a minimize/restore trick — toggled by a global shortcut, hidden from Alt-Tab and the dock, with a panel applet. Your shell session stays alive while hidden. Release tarballs for x86_64 and aarch64 with sha256 verification.',
    status: 'v0.3.0 released',
    license: 'GPL-3.0',
    tags: ['Rust', 'libcosmic', 'Wayland'],
  },
  {
    id: 'taletrek',
    name: 'TaleTrek',
    url: `${ORG_URL}/taletrek`,
    tagline: 'Turn any ebook into an audiobook — entirely on your device.',
    description:
      'Reads PDF, EPUB, MOBI, and TXT aloud with on-device TTS. No cloud, no API keys, no subscriptions. Installable PWA with locked-screen playback and pluggable playback engines; Rust core, web frontend, iOS/Android/desktop targets.',
    status: 'in development',
    license: 'MIT',
    tags: ['Rust', 'PWA', 'On-device TTS'],
  },
  {
    id: 'castify',
    name: 'Castify',
    url: `${ORG_URL}/castify`,
    tagline: 'Your scattered cloud videos, one self-hosted library.',
    description:
      'Connects to the cloud storage you already pay for and unifies your videos into one organized, searchable library — the media never leaves your cloud. Rust workspace (api, core, storage, auth, catalog, cache, bench) behind a Vite/React SPA, shipped as multi-stage Docker to a distroless image.',
    status: 'active development',
    license: 'AGPL-3.0',
    tags: ['Rust', 'React', 'Docker'],
  },
  {
    id: 'cosmic-ext-airlock',
    name: 'Airlock',
    url: `${ORG_URL}/cosmic-ext-airlock`,
    tagline: 'Workspace-isolated Alt+Tab for the COSMIC desktop.',
    description:
      'The window switcher lists and cycles only the windows on the current workspace, so nothing parked on another workspace leaks into your focus.',
    status: 'early development',
    license: 'GPL-3.0',
    tags: ['Rust', 'COSMIC', 'Wayland'],
  },
];

// Private repositories: named to show breadth, never linked.
const IN_THE_WORKS = [
  {
    name: 'bartlorant',
    blurb:
      'Tactical FPS bots prototype — Bevy ECS, data-driven RON assets, headless simulation tests.',
  },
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
        <p className="text-cream-muted font-sans max-w-2xl">
          What we've shipped and what's next. Everything lands in the open at{' '}
          <a
            href={ORG_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-cream hover:text-accent transition-colors">
            github.com/l1br3-io
          </a>{' '}
          — free to use, modify, and distribute.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PROJECTS.map((project) => {
          const isReleased = project.status.includes('released');
          return (
            <a
              key={project.id}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col bg-charcoal-light border border-charcoal-lighter hover:border-cream/25 rounded-lg p-6 transition-colors duration-300 h-full">

              <div className="flex items-start justify-between gap-3 mb-3">
                <h3 className="text-xl font-mono font-bold text-cream group-hover:text-accent transition-colors">
                  {project.name}
                </h3>
                <span
                  className={`text-xs font-mono px-2 py-1 rounded border whitespace-nowrap ${
                    isReleased
                      ? 'text-accent border-accent/30 bg-accent/5'
                      : 'text-muted border-charcoal-lighter bg-charcoal'
                  }`}>
                  {project.status}
                </span>
              </div>

              <p className="text-sm font-sans text-cream font-medium leading-snug mb-3">
                {project.tagline}
              </p>

              <p className="text-cream-muted text-sm mb-6 flex-grow leading-relaxed font-sans">
                {project.description}
              </p>

              <div className="flex flex-wrap items-center gap-2">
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
            </a>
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
              <p className="text-cream-muted text-sm font-sans mt-1 leading-relaxed">
                {item.blurb}
              </p>
            </div>
          )}
        </div>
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
