import React, { useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectsGrid } from './components/ProjectsGrid';
import { Callout } from './components/Callout';
import { Engineering } from './components/Engineering';
import { Mission } from './components/Mission';
import { Footer } from './components/Footer';
import { NotFound } from './components/NotFound';
export function App() {
  // BASE_URL matches the vite base so root detection holds under GitHub
  // Pages, where the site lives at /libre-website/ instead of /.
  const isRoot = window.location.pathname === import.meta.env.BASE_URL;

  // The browser skips fragment scrolling on SPA loads: #projects doesn't exist
  // until React renders, so cross-path nav (e.g. 404 → /#projects) lands at
  // the top. Re-run the scroll once the sections are mounted.
  useEffect(() => {
    if (!isRoot || !window.location.hash) return;
    document
      .getElementById(window.location.hash.slice(1))
      ?.scrollIntoView();
  }, [isRoot]);

  return (
    <>
      {/* overflow-x-clip (not hidden): hidden turns this wrapper into a scroll
          container, which kills position:sticky for the header below. */}
      <div className="min-h-screen bg-charcoal text-cream selection:bg-accent selection:text-charcoal overflow-x-clip">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-30 bg-cream text-charcoal px-4 py-2 rounded-md font-sans text-sm font-medium">
          Skip to content
        </a>
        <Header />
        {/* Subtle background gradient noise/glow effect */}
        <div className="fixed inset-0 z-0 pointer-events-none opacity-20 overflow-hidden">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-accent/20 blur-[120px]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-accent/10 blur-[120px]"></div>
        </div>

        {/* Main Content */}
        <main id="main" tabIndex={-1} className="relative z-10 flex flex-col w-full">
          {isRoot ? (
            <>
              <Hero />
              <ProjectsGrid />
              <Callout />
              <Engineering />
              <Mission />
            </>
          ) : (
            <NotFound />
          )}
        </main>

        <div className="relative z-10">
          <Footer />
        </div>
      </div>
    </>
  );

}
