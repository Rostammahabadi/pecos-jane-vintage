export default function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left - Editorial Image Placeholder */}
          <div className="relative">
            <div className="aspect-[3/4] bg-cream-dark relative overflow-hidden">
              {/* Decorative frame */}
              <div className="absolute inset-4 border border-terracotta/20" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-12">
                <span className="text-6xl mb-4">✦</span>
                <p className="editorial-heading text-2xl text-charcoal mb-2">Est. Austin, TX</p>
                <p className="text-xs tracking-[0.2em] uppercase text-warm-gray">East Side</p>
              </div>
            </div>
            {/* Offset accent block */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-terracotta/10 -z-10" />
          </div>

          {/* Right - Content */}
          <div>
            <span className="text-xs tracking-[0.3em] uppercase text-terracotta mb-4 block">
              The Story
            </span>
            <h2 className="editorial-heading text-4xl sm:text-5xl lg:text-6xl text-charcoal mb-8">
              Curated for
              <br />
              the Original
            </h2>
            <div className="space-y-6 text-warm-gray leading-relaxed">
              <p>
                Tucked into East Austin&apos;s vibrant creative district, Pecos Jane
                Vintage is more than a store — it&apos;s a destination. Every piece in
                our collection is hand-selected for quality, character, and that
                unmistakable sense of style.
              </p>
              <p>
                From rare western fringe jackets and vintage fur coats to luxury
                designer finds and perfectly worn-in boots, our collection spans
                decades of fashion history. We believe the best style is timeless,
                sustainable, and deeply personal.
              </p>
              <p>
                Whether you&apos;re hunting for a statement piece or building a
                wardrobe with soul, Pecos Jane offers something extraordinary at
                every price point — for men and women alike.
              </p>
            </div>

            <hr className="editorial-rule w-12 my-8" />

            <div className="flex gap-12">
              <div>
                <p className="editorial-heading text-3xl text-charcoal">16.8K+</p>
                <p className="text-xs tracking-[0.15em] uppercase text-warm-gray mt-1">
                  Followers
                </p>
              </div>
              <div>
                <p className="editorial-heading text-3xl text-charcoal">56</p>
                <p className="text-xs tracking-[0.15em] uppercase text-warm-gray mt-1">
                  5-Star Reviews
                </p>
              </div>
              <div>
                <p className="editorial-heading text-3xl text-terracotta">Vogue</p>
                <p className="text-xs tracking-[0.15em] uppercase text-warm-gray mt-1">
                  Featured
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
