import React from 'react';
import { Cog, GitBranch, MonitorSmartphone, Package } from 'lucide-react';

// Every claim here is backed by a public repo's README or release artifacts
// (see SPEC-real-content.md — "Under the hood" facts).
const STRENGTHS = [
  {
    icon: Cog,
    label: 'Systems Rust',
    description:
      'Everything from the terminal emulator to the media server is written in Rust: libcosmic UI on the desktop, workspace crates with dedicated benchmark crates on the server. No Electron, no telemetry.',
    example: 'Flintshot · DropTerm · Castify',
  },
  {
    icon: MonitorSmartphone,
    label: 'Wayland-native',
    description:
      'Built against the modern Linux desktop: layer-shell overlays, XDG portals, workspace protocols. First-class COSMIC (Pop!_OS) support alongside X11, macOS, and Windows.',
    example: 'DropTerm · Airlock · Flintshot',
  },
  {
    icon: Package,
    label: 'Ship everywhere',
    description:
      'Release engineering as a first-class concern: signed tarballs with sha256sums, winget, Homebrew, AUR, cargo-binstall, deb/rpm/AppImage, multi-stage Docker down to distroless, and installable PWAs.',
    example: 'Flintshot packaging · Castify Docker · TaleTrek PWA',
  },
  {
    icon: GitBranch,
    label: 'Built in the open',
    description:
      'CI on every push, architecture decision records, curated release notes, and vision and roadmap docs living in each repository.',
    example: 'TaleTrek ADRs · DropTerm release notes · Flintshot CI',
  },
];

export function Engineering() {
  return (
    <section
      id="engineering"
      className="py-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto w-full scroll-mt-20">

      <div className="mb-16 max-w-2xl">
        <h2 className="text-3xl md:text-4xl font-mono font-bold mb-4">
          Under the Hood
        </h2>
        <p className="text-pretty text-cream-muted font-sans text-lg leading-relaxed">
          One discipline runs through every project: native performance, modern
          platform integration, and releases you can install anywhere. All in
          the open, all verifiable.
        </p>
      </div>

      {/* Strength cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {STRENGTHS.map((item) =>
          <div
            key={item.label}
            className="flex gap-5 p-6 bg-charcoal-light border border-charcoal-lighter rounded-lg hover:border-cream/25 transition-colors duration-300">

            <div className="flex-shrink-0 w-10 h-10 rounded-md bg-accent/10 border border-accent/20 flex items-center justify-center">
              <item.icon className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h3 className="font-mono font-bold text-cream mb-1">
                {item.label}
              </h3>
              <p className="text-pretty text-cream-muted text-sm leading-relaxed mb-2 font-sans">
                {item.description}
              </p>
              <span className="font-mono text-xs text-muted">
                {item.example}
              </span>
            </div>
          </div>
        )}
      </div>
    </section>);
}
