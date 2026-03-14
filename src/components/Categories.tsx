const categories = [
  {
    name: "Western & Fringe",
    description: "Iconic western wear with character",
    icon: "🤠",
    accent: "Signature Pieces",
  },
  {
    name: "Designer & Luxury",
    description: "Curated high-end vintage finds",
    icon: "✦",
    accent: "Premium Selection",
  },
  {
    name: "Boots & Footwear",
    description: "From cowboy boots to vintage heels",
    icon: "👢",
    accent: "Walk the Walk",
  },
  {
    name: "Vintage Furs",
    description: "Statement coats with history",
    icon: "🧥",
    accent: "Timeless Luxury",
  },
  {
    name: "Colorful & Bold",
    description: "Vibrant pieces that stand out",
    icon: "🎨",
    accent: "Express Yourself",
  },
  {
    name: "Accessories",
    description: "The finishing touches",
    icon: "✧",
    accent: "Details Matter",
  },
];

export default function Categories() {
  return (
    <section id="shop" className="py-24 lg:py-32 bg-charcoal text-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-24">
          <span className="text-xs tracking-[0.3em] uppercase text-terracotta-light mb-4 block">
            The Collection
          </span>
          <h2 className="editorial-heading text-4xl sm:text-5xl lg:text-6xl text-cream mb-6">
            Shop by Category
          </h2>
          <p className="max-w-md mx-auto text-warm-gray text-sm leading-relaxed">
            Every piece is hand-selected. Browse our curated categories or visit
            us in East Austin to discover your next treasure.
          </p>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <a
              key={cat.name}
              href="https://instagram.com/pecosjanevintage"
              target="_blank"
              rel="noopener noreferrer"
              className="category-card group relative bg-cream/5 border border-cream/10 p-8 lg:p-10 cursor-pointer"
            >
              <div className="category-overlay absolute inset-0 bg-terracotta/10 opacity-0 transition-opacity duration-500" />
              <div className="relative">
                <span className="text-3xl mb-4 block">{cat.icon}</span>
                <span className="text-[0.65rem] tracking-[0.25em] uppercase text-terracotta-light block mb-2">
                  {cat.accent}
                </span>
                <h3 className="editorial-heading text-xl lg:text-2xl text-cream mb-2">
                  {cat.name}
                </h3>
                <p className="text-warm-gray text-sm">{cat.description}</p>
                <span className="inline-block mt-4 text-xs tracking-[0.15em] uppercase text-cream/50 group-hover:text-terracotta-light transition-colors duration-300">
                  View on Instagram →
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <a
            href="https://instagram.com/pecosjanevintage"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border border-cream/30 text-cream text-xs tracking-[0.2em] uppercase px-10 py-4 hover:bg-cream hover:text-charcoal transition-all duration-500"
          >
            Browse Full Collection on Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
