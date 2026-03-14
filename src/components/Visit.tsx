export default function Visit() {
  return (
    <section id="visit" className="py-24 lg:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left - Info */}
          <div>
            <span className="text-xs tracking-[0.3em] uppercase text-terracotta mb-4 block">
              Come See Us
            </span>
            <h2 className="editorial-heading text-4xl sm:text-5xl lg:text-6xl text-charcoal mb-8">
              Visit the
              <br />
              Store
            </h2>

            <div className="space-y-8">
              {/* Address */}
              <div>
                <h3 className="text-xs tracking-[0.25em] uppercase text-charcoal mb-2">
                  Location
                </h3>
                <p className="text-warm-gray leading-relaxed">
                  1008 Wheeless St
                  <br />
                  Austin, TX 78702
                </p>
                <p className="text-xs tracking-[0.1em] uppercase text-warm-gray/60 mt-1">
                  East Austin
                </p>
              </div>

              {/* Hours */}
              <div>
                <h3 className="text-xs tracking-[0.25em] uppercase text-charcoal mb-2">
                  Hours
                </h3>
                <p className="text-warm-gray">Open Daily</p>
                <p className="editorial-heading text-2xl text-charcoal mt-1">
                  11:00 AM — 5:00 PM
                </p>
              </div>

              {/* Contact */}
              <div>
                <h3 className="text-xs tracking-[0.25em] uppercase text-charcoal mb-2">
                  Contact
                </h3>
                <a
                  href="mailto:pecosjane@gmail.com"
                  className="text-warm-gray hover:text-terracotta transition-colors"
                >
                  pecosjane@gmail.com
                </a>
              </div>

              {/* Directions */}
              <a
                href="https://www.google.com/maps/dir//1008+Wheeless+St,+Austin,+TX+78702"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-charcoal text-cream text-xs tracking-[0.2em] uppercase px-8 py-4 hover:bg-terracotta transition-colors duration-500"
              >
                Get Directions
              </a>
            </div>
          </div>

          {/* Right - Map */}
          <div className="relative">
            <div className="aspect-square lg:aspect-[4/5] bg-cream-dark overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3446.0!2d-97.72!3d30.26!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s1008+Wheeless+St%2C+Austin%2C+TX+78702!5e0!3m2!1sen!2sus!4v1"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(1) contrast(1.1) opacity(0.7)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Pecos Jane Vintage Location"
              />
            </div>
            {/* Decorative overlay */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border border-terracotta/20 -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}
