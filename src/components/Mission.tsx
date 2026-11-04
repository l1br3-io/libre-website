import React from 'react';
export function Mission() {
  return (
    <section
      id="mission"
      className="py-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto w-full border-t border-charcoal-lighter scroll-mt-20">

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">
        <div>
          <h2 className="text-3xl md:text-4xl font-mono font-bold mb-6">
            The Philosophy of L1br3
          </h2>
          <div className="w-20 h-1 bg-accent/50 mb-8 rounded-full"></div>
        </div>

        <div className="text-pretty space-y-6 text-cream-muted font-sans text-lg leading-relaxed">
          <p>
            The name{' '}
            <strong className="text-cream font-mono font-normal">L1br3</strong>{' '}
            is derived from the word <em>libre</em>, meaning free. Not just free
            as in price, but free as in freedom.
          </p>
          <p>
            In an era where software is increasingly locked down, monetized
            through surveillance, and hidden behind walled gardens, we believe
            there is a critical need for tools that respect the user.
          </p>
          <p>
            Our mission is simple: build highly useful, performant, and
            well-designed software, and give it away. We write code in the open
            so anyone can audit it, learn from it, modify it, and host it
            themselves.
          </p>
          <blockquote className="border-l-2 border-accent pl-6 py-2 my-8 text-cream italic font-mono text-base">
            "Software should empower the user, not the creator."
          </blockquote>
        </div>
      </div>
    </section>);

}
