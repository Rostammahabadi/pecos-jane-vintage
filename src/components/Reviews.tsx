const reviews = [
  {
    text: "The selection is amazing, with high-end pieces at unbeatable prices. Every time I visit, I find something incredible.",
    author: "Google Review",
    stars: 5,
  },
  {
    text: "Love shopping high end, great quality vintage clothing. This place is a hidden gem in East Austin.",
    author: "Google Review",
    stars: 5,
  },
  {
    text: "Friendly service and an amazing collection. The owner has an incredible eye for quality and style.",
    author: "Google Review",
    stars: 5,
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 lg:py-32 bg-cream-dark">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs tracking-[0.3em] uppercase text-terracotta mb-4 block">
            What They Say
          </span>
          <h2 className="editorial-heading text-4xl sm:text-5xl lg:text-6xl text-charcoal mb-4">
            Loved by
            <br />
            Our Community
          </h2>
          <div className="flex items-center justify-center gap-1 mt-4">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="text-terracotta text-lg">★</span>
            ))}
          </div>
          <p className="text-xs tracking-[0.15em] uppercase text-warm-gray mt-2">
            56 Five-Star Reviews on Google
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {reviews.map((review, index) => (
            <div key={index} className="bg-cream p-8 lg:p-10">
              <div className="review-quote">
                <p className="text-charcoal leading-relaxed mb-6 italic">
                  &ldquo;{review.text}&rdquo;
                </p>
              </div>
              <div className="flex items-center gap-1 mb-2">
                {[...Array(review.stars)].map((_, i) => (
                  <span key={i} className="text-terracotta text-xs">★</span>
                ))}
              </div>
              <p className="text-xs tracking-[0.15em] uppercase text-warm-gray">
                — {review.author}
              </p>
            </div>
          ))}
        </div>

        {/* Google Reviews CTA */}
        <div className="text-center mt-12">
          <a
            href="https://www.google.com/maps/place/Pecos+Jane+Vintage"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs tracking-[0.15em] uppercase text-terracotta hover:text-terracotta-dark transition-colors"
          >
            Read All Reviews on Google →
          </a>
        </div>
      </div>
    </section>
  );
}
