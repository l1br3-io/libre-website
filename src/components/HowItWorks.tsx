import React from 'react';
import { Database, Server, CreditCard, Plug, User, ArrowRight } from 'lucide-react';
const INTEGRATIONS = [
{
  icon: Database,
  label: 'Databases',
  description:
  'Each tool ships with built-in connectors — plug in your own database provider and pay them directly at their price.',
  example: 'e.g. Supabase, PlanetScale, Turso'
},
{
  icon: Server,
  label: 'Hosting',
  description:
  'Deploy wherever you want. Use the built-in connectors to hook up your preferred hosting provider in minutes.',
  example: 'e.g. Railway, Fly.io, Hetzner'
},
{
  icon: CreditCard,
  label: 'Payments',
  description:
  "Need to accept payments? Connect your own gateway through the app's connectors — no middlemen, no markup.",
  example: 'e.g. Stripe, LemonSqueezy'
},
{
  icon: Plug,
  label: 'Third-Party Services',
  description:
  'Auth, email, analytics — use connectors to integrate the services you already trust, on your own terms.',
  example: 'e.g. Resend, Clerk, PostHog'
}];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto w-full scroll-mt-20">

      <div className="mb-16 max-w-2xl">
        <h2 className="text-3xl md:text-4xl font-mono font-bold mb-4">
          Pay Only for What You Use
        </h2>
        <p className="text-cream-muted font-sans text-lg leading-relaxed">
          Every L1br3 software is free — forever. When you need infrastructure
          like databases, hosting, or payment processing, each app ships with
          built-in connectors: you plug in your own providers directly. You
          choose the service, you own the relationship, you pay only for what
          you use.
        </p>
      </div>

      {/* Model diagram */}
      <div className="relative mb-16 p-6 md:p-10 bg-charcoal-light border border-charcoal-lighter rounded-lg">
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 text-center">
          <div className="flex flex-col items-center px-6 py-4">
            <span className="font-mono text-sm text-muted mb-2">You</span>
            <div className="w-14 h-14 rounded-full bg-accent/15 border border-accent/30 flex items-center justify-center">
              <User className="w-5 h-5 text-accent" />
            </div>
          </div>

          <ArrowRight className="w-5 h-5 text-muted hidden md:block" />
          <div className="w-px h-6 bg-muted/30 md:hidden"></div>

          <div className="flex flex-col items-center px-6 py-4 bg-accent/5 border border-accent/20 rounded-lg">
            <span className="font-mono text-sm text-accent mb-2">
              L1br3 Software
            </span>
            <div className="w-14 h-14 rounded-full bg-accent/15 border border-accent/30 flex items-center justify-center">
              <span className="font-mono text-accent text-lg font-bold">
                Free
              </span>
            </div>
            <span className="font-mono text-xs text-accent mt-2">
              with connectors
            </span>
          </div>

          <ArrowRight className="w-5 h-5 text-muted hidden md:block" />
          <div className="w-px h-6 bg-muted/30 md:hidden"></div>

          <div className="flex flex-col items-center px-6 py-4">
            <span className="font-mono text-sm text-muted mb-2">
              Infrastructure
            </span>
            <div className="w-14 h-14 rounded-full bg-charcoal border border-charcoal-lighter flex items-center justify-center">
              <Server className="w-5 h-5 text-cream-muted" />
            </div>
            <span className="font-mono text-xs text-muted mt-2">
              Pay the provider directly
            </span>
          </div>
        </div>
      </div>

      {/* Integration cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {INTEGRATIONS.map((item) =>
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
              <p className="text-cream-muted text-sm leading-relaxed mb-2 font-sans">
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
