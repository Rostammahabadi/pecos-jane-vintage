const socialLinks = [
  {
    name: "Instagram",
    href: "https://instagram.com/pecosjanevintage",
    handle: "@pecosjanevintage",
  },
  {
    name: "TikTok",
    href: "https://tiktok.com/@pecosjane",
    handle: "@pecosjane",
  },
  {
    name: "Facebook",
    href: "https://facebook.com/PecosJaneVintage",
    handle: "Pecos Jane Vintage",
  },
  {
    name: "Email",
    href: "mailto:pecosjane@gmail.com",
    handle: "pecosjane@gmail.com",
  },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {/* Brand */}
          <div>
            <p className="editorial-heading text-3xl text-cream mb-4">
              Pecos Jane
            </p>
            <p className="text-warm-gray text-sm leading-relaxed mb-4">
              Curated high-end vintage in East Austin. Western heritage meets
              luxury fashion.
            </p>
            <span className="vogue-badge text-cream/60 border-cream/20">
              As Featured in Vogue
            </span>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs tracking-[0.25em] uppercase text-cream/40 mb-6">
              Quick Links
            </h4>
            <nav className="space-y-3">
              {["About", "Shop", "Press", "Reviews", "Visit"].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="block text-sm text-warm-gray hover:text-terracotta-light transition-colors"
                >
                  {link}
                </a>
              ))}
            </nav>
          </div>

          {/* Social & Contact */}
          <div>
            <h4 className="text-xs tracking-[0.25em] uppercase text-cream/40 mb-6">
              Connect
            </h4>
            <div className="space-y-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target={social.name !== "Email" ? "_blank" : undefined}
                  rel={social.name !== "Email" ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-3 text-sm text-warm-gray hover:text-terracotta-light transition-colors group"
                >
                  <span className="text-xs tracking-[0.15em] uppercase text-cream/30 group-hover:text-terracotta-light transition-colors w-16">
                    {social.name}
                  </span>
                  <span>{social.handle}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <hr className="border-cream/10 my-12" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-cream/30">
            © {new Date().getFullYear()} Pecos Jane Vintage. All rights reserved.
          </p>
          <p className="text-xs text-cream/30">
            1008 Wheeless St, Austin, TX 78702 &middot; Open Daily 11–5
          </p>
        </div>
      </div>
    </footer>
  );
}
