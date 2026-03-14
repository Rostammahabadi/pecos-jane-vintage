export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-cream pt-16">
      {/* Subtle background texture */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 text-center">
        {/* Vogue Badge */}
        <div className="animate-fade-up mb-8">
          <span className="vogue-badge">
            As Featured in Vogue
          </span>
        </div>

        {/* Main Heading */}
        <h1 className="animate-fade-up-delay editorial-heading text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-charcoal mb-6">
          Pecos Jane
        </h1>

        <div className="animate-fade-up-delay-2">
          <p className="text-xs sm:text-sm tracking-[0.3em] uppercase text-warm-gray mb-4">
            Curated Vintage &middot; East Austin
          </p>

          <hr className="editorial-rule w-16 mx-auto my-8" />

          <p className="max-w-lg mx-auto text-warm-gray leading-relaxed text-sm sm:text-base mb-10">
            Where western heritage meets luxury fashion. High-end vintage
            curated for the bold, the discerning, and the beautifully original.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://instagram.com/pecosjanevintage"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-charcoal text-cream text-xs tracking-[0.2em] uppercase px-8 py-4 hover:bg-terracotta transition-colors duration-500"
            >
              Shop on Instagram
            </a>
            <a
              href="#visit"
              className="text-xs tracking-[0.2em] uppercase px-8 py-4 border border-warm-gray/30 text-charcoal hover:border-terracotta hover:text-terracotta transition-all duration-300"
            >
              Visit the Store
            </a>
          </div>

          {/* Social Proof */}
          <p className="mt-12 text-xs tracking-[0.15em] uppercase text-warm-gray/60">
            16.8K+ Instagram Followers &middot; 56 Five-Star Reviews
          </p>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="w-px h-12 bg-warm-gray/30 relative overflow-hidden">
          <div className="absolute top-0 w-px h-4 bg-terracotta animate-bounce" />
        </div>
      </div>
    </section>
  );
}
