import React, { useEffect, useState } from 'react';
import { Github, Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Projects', href: '#projects' },
  { label: 'Engineering', href: '#engineering' },
  { label: 'Mission', href: '#mission' },
];

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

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

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/l1br3-io"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-muted hover:text-cream transition-colors">
            <Github className="w-4 h-4" />
            <span className="hidden sm:inline font-mono">github.com/l1br3-io</span>
          </a>
          <button
            type="button"
            className="md:hidden text-cream hover:text-accent transition-colors"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close navigation' : 'Open navigation'}
            onClick={() => setOpen(!open)}>
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          className="md:hidden border-t border-charcoal-lighter bg-charcoal/95 backdrop-blur">
          <ul className="flex flex-col gap-1 px-6 py-4">
            {NAV_ITEMS.map((item) =>
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-base text-muted hover:text-cream transition-colors">
                  {item.label}
                </a>
              </li>
            )}
            <li>
              <a
                href="https://github.com/l1br3-io"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 py-3 text-base text-muted hover:text-cream transition-colors">
                <Github className="w-4 h-4" />
                <span className="font-mono">github.com/l1br3-io</span>
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
