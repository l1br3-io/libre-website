import React from 'react';
import { Github } from 'lucide-react';
import { motion } from 'framer-motion';
export function Hero() {
  return (
    <section className="relative flex min-h-[min(85vh,900px)] flex-col items-start justify-center px-6 py-20 md:px-12 lg:px-24 max-w-7xl mx-auto w-full">
      <motion.div
        initial={{
          opacity: 0,
          y: 20
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        transition={{
          duration: 0.6,
          ease: 'easeOut'
        }}
        className="max-w-4xl">

        <h1 className="text-4xl md:text-7xl lg:text-8xl font-mono font-bold tracking-tight mb-6 leading-[1.1]">
          Building <br className="hidden md:block" />
          <span className="relative inline-block">
            <span className="relative z-10 text-accent">Free</span>
            <span className="absolute bottom-2 left-0 w-full h-4 bg-accent/20 -z-10 transform -rotate-1"></span>
          </span>{' '}
          Software <br className="hidden md:block" />
          for Everyone.
        </h1>

        <p className="text-lg md:text-xl text-cream-muted max-w-2xl mb-10 font-sans leading-relaxed">
          L1br3 is dedicated to creating open-source tools that empower users,
          respect privacy, and remain accessible to all. No paywalls, no
          tracking, just useful code.
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href="https://github.com/l1br3-io"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center space-x-2 bg-cream text-charcoal px-6 py-3 rounded-md font-sans font-medium hover:bg-accent transition-colors duration-200">

            <Github className="w-5 h-5" />
            <span>View GitHub</span>
          </a>
          <a
            href="#projects"
            className="inline-flex items-center justify-center space-x-2 bg-transparent text-cream border border-cream/20 px-6 py-3 rounded-md font-sans font-medium hover:border-accent hover:text-accent transition-colors duration-200">

            <span>Explore Projects</span>
          </a>
        </div>
      </motion.div>
    </section>);

}
