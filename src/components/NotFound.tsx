import React, { useEffect } from 'react';
import { Github } from 'lucide-react';

/**
 * Client-side 404 for unknown paths. Under the Vercel catch-all rewrite in
 * vercel.json every unknown URL is served index.html with HTTP status 200,
 * so this cannot be a true 404 — crawlers keep seeing a soft one. The
 * noindex meta injected here stops them from indexing these URLs. A true
 * 404 needs the prerendered per-project routes (see SPEC deferred
 * decisions), which are designed to supersede this component.
 */
export function NotFound() {
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex';
    document.head.appendChild(meta);
    return () => {
      meta.remove();
    };
  }, []);

  return (
    <section className="flex min-h-[min(60vh,700px)] flex-col items-start justify-center px-6 py-20 md:px-12 lg:px-24 max-w-7xl mx-auto w-full">
      <h1 className="text-4xl md:text-6xl lg:text-7xl font-mono font-bold tracking-tight mb-6 leading-[1.1]">
        <span className="text-accent">404</span> — page not found.
      </h1>
      <p className="text-pretty text-lg md:text-xl text-cream-muted max-w-2xl mb-10 font-sans leading-relaxed">
        There's nothing at this address. Everything we've shipped lives on the
        homepage and on GitHub.
      </p>
      <div className="flex flex-wrap items-center gap-4">
        <a
          href={import.meta.env.BASE_URL}
          className="inline-flex items-center justify-center space-x-2 bg-cream text-charcoal px-6 py-3 rounded-md font-sans font-medium hover:bg-accent transition-colors duration-200">
          <span>Back to the homepage</span>
        </a>
        <a
          href="https://github.com/l1br3-io"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center space-x-2 bg-transparent text-cream border border-cream/20 px-6 py-3 rounded-md font-sans font-medium hover:border-accent hover:text-accent transition-colors duration-200">
          <Github className="w-5 h-5" />
          <span>github.com/l1br3-io</span>
        </a>
      </div>
    </section>
  );
}
