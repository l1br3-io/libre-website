import React from 'react';
import { MotionConfig } from 'framer-motion';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectsGrid } from './components/ProjectsGrid';
import { Callout } from './components/Callout';
import { Engineering } from './components/Engineering';
import { Mission } from './components/Mission';
import { Footer } from './components/Footer';
import { NotFound } from './components/NotFound';
export function App() {
  const isRoot = window.location.pathname === '/';
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-charcoal text-cream selection:bg-accent selection:text-charcoal overflow-x-hidden">
        <Header />
        {/* Subtle background gradient noise/glow effect */}
        <div className="fixed inset-0 z-0 pointer-events-none opacity-20">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-accent/20 blur-[120px]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-accent/10 blur-[120px]"></div>
        </div>

        {/* Main Content */}
        <main className="relative z-10 flex flex-col w-full">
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
    </MotionConfig>
  );

}
