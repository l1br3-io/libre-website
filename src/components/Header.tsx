import React, { useEffect, useRef, useState } from 'react';
import { Github, Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Projects', href: '#projects' },
  { label: 'Engineering', href: '#engineering' },
  { label: 'Mission', href: '#mission' },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const wasOpen = useRef(false);

  // Section anchors only resolve against the homepage; from any other path a
  // bare #href rewrites the URL and scrolls nowhere, so route them home.
  // BASE_URL keeps root detection and link targets correct under GitHub
  // Pages, where the site lives at /libre-website/ instead of /.
  const onRoot = window.location.pathname === import.meta.env.BASE_URL;
  const hrefFor = (href: string) => (onRoot ? href : `${import.meta.env.BASE_URL}${href}`);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  // Move focus into the drawer when it opens; hand it back to the toggle
  // when it closes. The wasOpen guard keeps first mount from stealing focus.
  useEffect(() => {
    if (open) {
      firstLinkRef.current?.focus();
    } else if (wasOpen.current) {
      toggleRef.current?.focus();
    }
    wasOpen.current = open;
  }, [open]);

  return (
    <header className="sticky top-0 z-20 border-b border-charcoal-lighter bg-charcoal/80 backdrop-blur">
      <div className="flex h-14 items-center justify-between px-6 md:px-12 lg:px-24 max-w-7xl mx-auto w-full">
        <a
          href={import.meta.env.BASE_URL}
          className="font-mono font-bold text-lg tracking-tight hover:text-accent transition-colors">
          L1br3
        </a>

        <nav className="hidden md:flex items-center gap-6 text-sm">
          {NAV_ITEMS.map((item) =>
            <a
              key={item.href}
              href={hrefFor(item.href)}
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
            className="flex items-center gap-2 py-3.5 -my-3.5 px-2 -mx-2 text-sm text-muted hover:text-cream transition-colors">
            <Github className="w-4 h-4" />
            <span className="hidden sm:inline font-mono">github.com/l1br3-io</span>
            <span className="sm:hidden font-mono">GitHub</span>
          </a>
          <button
            type="button"
            ref={toggleRef}
            className="md:hidden p-2.5 -m-2.5 text-cream hover:text-accent transition-colors"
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
            {NAV_ITEMS.map((item, index) =>
              <li key={item.href}>
                <a
                  ref={index === 0 ? firstLinkRef : undefined}
                  href={hrefFor(item.href)}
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
