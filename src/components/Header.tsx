import React from 'react';
import { Github } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Projects', href: '#projects' },
  { label: 'Engineering', href: '#engineering' },
  { label: 'Mission', href: '#mission' },
];

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-charcoal-lighter bg-charcoal/80 backdrop-blur">
      <div className="flex h-14 items-center justify-between px-6 md:px-12 lg:px-24 max-w-7xl mx-auto w-full">
        <a
          href="#"
          className="font-mono font-bold text-lg tracking-tight hover:text-accent transition-colors">
          L1br3
        </a>

        <nav className="hidden md:flex items-center gap-6 text-sm">
          {NAV_ITEMS.map((item) =>
            <a
              key={item.href}
              href={item.href}
              className="text-muted hover:text-cream transition-colors">
              {item.label}
            </a>
          )}
        </nav>

        <a
          href="https://github.com/l1br3-io"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm text-muted hover:text-cream transition-colors">
          <Github className="w-4 h-4" />
          <span className="hidden sm:inline font-mono">github.com/l1br3-io</span>
        </a>
      </div>
    </header>);

}
