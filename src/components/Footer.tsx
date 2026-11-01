import React from 'react';
import { Github, Code2 } from 'lucide-react';
export function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="border-t border-charcoal-lighter bg-charcoal-light py-12 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center space-x-2">
          <Code2 className="w-6 h-6 text-accent" />
          <span className="font-mono font-bold text-xl tracking-tight">
            L1br3
          </span>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 text-sm">
          <a
            href="https://github.com/l1br3-io"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-muted hover:text-accent transition-colors flex items-center">

            <Github className="w-4 h-4 mr-2" />
            github.com/l1br3-io
          </a>
          <span className="font-mono text-muted">l1br3.com</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-8 text-center md:text-left text-xs font-sans text-muted">
        <p>
          © {currentYear} L1br3. All software is open source and freely
          available.
        </p>
      </div>
    </footer>);

}
