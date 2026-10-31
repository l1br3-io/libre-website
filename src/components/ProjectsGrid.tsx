import React from 'react';
import { Github } from 'lucide-react';
interface Project {
  id: string;
  name: string;
  description: string;
  tags: string[];
}
const PROJECTS: Project[] = [
{
  id: 'librechat',
  name: 'LibreChat',
  description:
  'A privacy-first chat application. Self-hostable, with end-to-end encryption designed in from the start.',
  tags: ['React', 'TypeScript', 'WebSocket']
},
{
  id: 'freenotes',
  name: 'FreeNotes',
  description:
  'Markdown note-taking with local-first storage. Your notes never leave your device unless you choose to sync them.',
  tags: ['React', 'IndexedDB']
},
{
  id: 'openapi-kit',
  name: 'OpenAPI Kit',
  description:
  'A toolkit for testing, mocking, and documenting APIs locally, without cloud dependencies.',
  tags: ['TypeScript', 'Node.js']
},
{
  id: 'l1br3-ui',
  name: 'L1br3 UI',
  description:
  'A minimalist, accessible component library designed specifically for libre and open-source projects.',
  tags: ['React', 'Tailwind CSS']
},
{
  id: 'dataforge',
  name: 'DataForge',
  description:
  'A data transformation pipeline for cleaning and processing large datasets efficiently on local hardware.',
  tags: ['Python', 'TypeScript']
},
{
  id: 'securevault',
  name: 'SecureVault',
  description:
  'End-to-end encrypted file storage, leveraging WebAssembly for high-performance client-side cryptography.',
  tags: ['Rust', 'WebAssembly']
}];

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
          What we're building first. Everything lands in the open at{' '}
          <a
            href="https://github.com/l1br3"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-cream hover:text-accent transition-colors">
            github.com/l1br3
          </a>{' '}
          — free to use, modify, and distribute.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PROJECTS.map((project) =>
        <div
          key={project.id}
          className="group flex flex-col bg-charcoal-light border border-charcoal-lighter hover:border-cream/25 rounded-lg p-6 transition-colors duration-300 h-full">

            <h3 className="text-xl font-mono font-bold text-cream mb-3 group-hover:text-accent transition-colors">
              {project.name}
            </h3>

            <p className="text-cream-muted text-sm mb-6 flex-grow leading-relaxed font-sans">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) =>
            <span
              key={tag}
              className="text-xs font-mono text-muted bg-charcoal px-2 py-1 rounded border border-charcoal-lighter">

                  {tag}
                </span>
            )}
            </div>
          </div>
        )}
      </div>

      <div className="mt-12">
        <a
          href="https://github.com/l1br3"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-sans text-muted hover:text-cream transition-colors">

          <Github className="w-4 h-4" />
          <span>Follow along as the first projects land</span>
        </a>
      </div>
    </section>);

}
