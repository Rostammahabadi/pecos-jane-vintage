export default function Press() {
  return (
    <section id="press" className="py-24 lg:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-xs tracking-[0.3em] uppercase text-terracotta mb-4 block">
            In the Press
          </span>
          <h2 className="editorial-heading text-4xl sm:text-5xl lg:text-6xl text-charcoal mb-12">
            As Featured In
          </h2>

          {/* Vogue Feature Card */}
          <div className="relative border border-charcoal/10 p-12 lg:p-16 mb-12 bg-white">
            {/* Corner decorations */}
            <div className="absolute top-3 left-3 w-6 h-6 border-t border-l border-terracotta/40" />
            <div className="absolute top-3 right-3 w-6 h-6 border-t border-r border-terracotta/40" />
            <div className="absolute bottom-3 left-3 w-6 h-6 border-b border-l border-terracotta/40" />
            <div className="absolute bottom-3 right-3 w-6 h-6 border-b border-r border-terracotta/40" />

            <p className="editorial-heading text-6xl sm:text-7xl lg:text-8xl text-charcoal mb-4 italic">
              Vogue
            </p>
            <hr className="editorial-rule w-16 mx-auto my-6" />
            <p className="text-xs tracking-[0.25em] uppercase text-warm-gray mb-6">
              &ldquo;Best Vintage Stores in Austin&rdquo;
            </p>
            <p className="max-w-lg mx-auto text-warm-gray leading-relaxed text-sm">
              Pecos Jane Vintage was selected by Vogue as one of Austin&apos;s
              premier vintage destinations — recognized for its exceptional
              curation, quality, and the unmistakable East Austin atmosphere that
              makes every visit feel like a discovery.
            </p>
          </div>

          {/* Additional Press Mentions */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 items-center opacity-40">
            <div className="text-center">
              <p className="editorial-heading text-lg italic text-charcoal">Vogue</p>
            </div>
            <div className="text-center">
              <p className="editorial-heading text-lg text-charcoal">Instagram</p>
              <p className="text-[0.6rem] tracking-[0.15em] uppercase text-warm-gray mt-1">16.8K+</p>
            </div>
            <div className="text-center">
              <p className="editorial-heading text-lg text-charcoal">TikTok</p>
              <p className="text-[0.6rem] tracking-[0.15em] uppercase text-warm-gray mt-1">@pecosjane</p>
            </div>
            <div className="text-center">
              <p className="editorial-heading text-lg text-charcoal">Google</p>
              <p className="text-[0.6rem] tracking-[0.15em] uppercase text-warm-gray mt-1">56 Reviews</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
