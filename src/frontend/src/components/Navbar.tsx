import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Home", href: "#home", ocid: "nav.home_link" },
  { label: "About", href: "#about", ocid: "nav.about_link" },
  { label: "Menu", href: "#menu", ocid: "nav.menu_link" },
  { label: "Why Us", href: "#why-us", ocid: "nav.whyus_link" },
  { label: "Gallery", href: "#gallery", ocid: "nav.gallery_link" },
  { label: "Contact", href: "#contact", ocid: "nav.contact_link" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -40% 0px" },
    );

    const sections = document.querySelectorAll("section[id]");
    for (const s of sections) observer.observe(s);
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[oklch(0.09_0_0/0.97)] backdrop-blur-md shadow-lg shadow-black/50 border-b border-[oklch(0.2_0_0)]"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          type="button"
          onClick={() => handleNavClick("#home")}
          className="flex items-center gap-2 group"
          aria-label="Veraj Cafeteria Home"
        >
          <img
            src="/assets/generated/veraj-logo-transparent.dim_400x200.png"
            alt="Veraj Cafeteria"
            className="h-10 w-auto"
          />
        </button>

        {/* Desktop nav links */}
        <ul className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(({ label, href, ocid }) => {
            const sectionId = href.replace("#", "");
            const isActive = activeSection === sectionId;
            return (
              <li key={label}>
                <button
                  type="button"
                  data-ocid={ocid}
                  onClick={() => handleNavClick(href)}
                  className={`relative px-4 py-2 text-sm font-medium font-display tracking-wide transition-colors duration-200 rounded-md ${
                    isActive
                      ? "text-primary"
                      : "text-foreground/70 hover:text-foreground"
                  }`}
                >
                  {label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-0.5 bg-primary rounded-full"
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        {/* CTA */}
        <a
          href="tel:09151557999"
          className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 bg-primary text-primary-foreground text-sm font-semibold font-display rounded-md btn-glow"
        >
          Order Now
        </a>

        {/* Mobile hamburger */}
        <button
          type="button"
          data-ocid="nav.toggle"
          className="md:hidden p-2 text-foreground hover:text-primary transition-colors"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-[oklch(0.11_0_0)] border-t border-border overflow-hidden"
          >
            <ul className="px-4 py-3 flex flex-col gap-1">
              {NAV_LINKS.map(({ label, href, ocid }) => (
                <li key={label}>
                  <button
                    type="button"
                    data-ocid={ocid}
                    onClick={() => handleNavClick(href)}
                    className="w-full text-left px-3 py-2.5 text-sm font-medium font-display text-foreground/80 hover:text-primary hover:bg-[oklch(0.15_0_0)] rounded-md transition-colors"
                  >
                    {label}
                  </button>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href="tel:09151557999"
                  className="block text-center px-4 py-2.5 bg-primary text-primary-foreground text-sm font-semibold font-display rounded-md btn-glow"
                >
                  Call Now
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
