import { Clock, MapPin, Phone } from "lucide-react";
import { SiFacebook, SiInstagram } from "react-icons/si";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Why Us", href: "#why-us" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[oklch(0.07_0_0)] border-t border-[oklch(0.15_0_0)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <img
              src="/assets/generated/veraj-logo-transparent.dim_400x200.png"
              alt="Veraj Cafeteria"
              className="h-12 w-auto mb-4"
              loading="lazy"
            />
            <p className="text-foreground/60 font-body text-sm leading-relaxed max-w-xs mb-5">
              Eat Right, Not Less. A premium fast food experience crafted with
              real ingredients, zero compromises, and a whole lot of flavour —
              right in the heart of Ellenabad.
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-[oklch(0.15_0_0)] border border-[oklch(0.22_0_0)] text-foreground/60 hover:text-primary hover:border-primary transition-colors"
                aria-label="Instagram"
              >
                <SiInstagram size={15} />
              </a>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-[oklch(0.15_0_0)] border border-[oklch(0.22_0_0)] text-foreground/60 hover:text-blue-400 hover:border-blue-400 transition-colors"
                aria-label="Facebook"
              >
                <SiFacebook size={15} />
              </a>
              <a
                href="https://wa.me/919151557999?text=Hi%2C%20I%27d%20like%20to%20order"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-[oklch(0.15_0_0)] border border-[oklch(0.22_0_0)] text-foreground/60 hover:text-green-400 hover:border-green-400 transition-colors"
                aria-label="WhatsApp"
              >
                💬
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-display font-bold text-sm text-foreground uppercase tracking-widest mb-5">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() => scrollTo(href)}
                    className="text-sm text-foreground/55 hover:text-primary transition-colors font-body"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="font-display font-bold text-sm text-foreground uppercase tracking-widest mb-5">
              Contact
            </h4>
            <ul className="space-y-3.5">
              <li className="flex items-start gap-2.5 text-sm text-foreground/55 font-body">
                <MapPin size={14} className="text-primary mt-0.5 shrink-0" />
                <span className="leading-relaxed text-xs">
                  Opp. Reliance Smart Point, Near Auto Market,
                  <br />
                  Ellenabad, Haryana 125102
                </span>
              </li>
              <li className="flex items-center gap-2.5 text-sm text-foreground/55 font-body">
                <Phone size={14} className="text-accent shrink-0" />
                <a
                  href="tel:09151557999"
                  className="hover:text-accent transition-colors text-xs"
                >
                  09151557999
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-sm text-foreground/55 font-body">
                <Clock size={14} className="text-secondary shrink-0" />
                <span className="text-xs">Open · Closes 9:30 PM</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[oklch(0.13_0_0)] py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-foreground/35 font-body">
          <span>© {year} Veraj Cafeteria. All rights reserved.</span>
          <span>
            Built with ❤️ using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground/60 transition-colors underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
