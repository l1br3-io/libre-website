import React from 'react';
export function Callout() {
  return (
    <section className="py-20 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto w-full">
      <div className="border border-accent/30 bg-accent/5 rounded-lg px-8 py-14 md:px-16 md:py-20 text-center">

        <p className="font-mono text-2xl md:text-4xl lg:text-5xl font-bold leading-tight tracking-tight text-cream max-w-4xl mx-auto">
          If software can be free,
          <br className="hidden md:block" />
          why should you pay for it?
        </p>
        <p className="text-pretty mt-6 text-cream-muted font-sans text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
          We don't believe useful tools should hide behind subscriptions, ads,
          or data harvesting. Great software can be built openly and given
          freely. No strings attached.
        </p>
      </div>
    </section>);

}
