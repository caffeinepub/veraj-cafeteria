import { ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";

const SLIDES = [
  {
    image: "/assets/generated/hero-burger.dim_1400x800.jpg",
    headline: "Burgers That Hit Different",
    sub: "Crafted with premium ingredients, zero compromises",
  },
  {
    image: "/assets/generated/hero-pasta.dim_1400x800.jpg",
    headline: "Pasta Like Never Before",
    sub: "Italian classics with an Indian heart",
  },
  {
    image: "/assets/generated/hero-healthy.dim_1400x800.jpg",
    headline: "Fast Food, Healthy You",
    sub: "No sugar, no maida — just real, honest food",
  },
  {
    image: "/assets/generated/hero-snacks.dim_1400x800.jpg",
    headline: "Snack Time, Elevated",
    sub: "Every bite is a flavour adventure",
  },
];

const INTERVAL = 4500;

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);

  const goTo = useCallback(
    (idx: number) => {
      setDirection(idx > current ? 1 : -1);
      setCurrent(idx);
    },
    [current],
  );

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((c) => (c + 1) % SLIDES.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((c) => (c - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, INTERVAL);
    return () => clearInterval(id);
  }, [next, paused]);

  const scrollToMenu = () => {
    const el = document.getElementById("menu");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? "8%" : "-8%",
      opacity: 0,
      scale: 1.04,
    }),
    center: { x: 0, opacity: 1, scale: 1 },
    exit: (dir: number) => ({
      x: dir > 0 ? "-8%" : "8%",
      opacity: 0,
      scale: 0.97,
    }),
  };

  return (
    <section
      id="home"
      className="relative h-screen min-h-[600px] overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Slides */}
      <AnimatePresence custom={direction} initial={false}>
        <motion.div
          key={current}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.75, ease: [0.32, 0, 0.67, 0] }}
          className="absolute inset-0"
        >
          <img
            src={SLIDES[current].image}
            alt={SLIDES[current].headline}
            className="w-full h-full object-cover"
          />
          {/* Multi-layer overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.06_0_0/0.92)] via-[oklch(0.06_0_0/0.55)] to-[oklch(0.06_0_0/0.2)]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.06_0_0/0.6)] to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center px-6 md:px-16 lg:px-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="max-w-2xl"
          >
            {/* Badge */}
            <span className="inline-block mb-4 px-3 py-1 bg-primary/20 border border-primary/40 text-primary text-xs font-semibold font-display uppercase tracking-widest rounded-full">
              ⭐ Rated 4.7 · Ellenabad, Haryana
            </span>

            {/* Restaurant name */}
            <h1 className="font-display font-black text-5xl sm:text-6xl md:text-7xl text-white leading-none tracking-tight mb-3">
              VERAJ
              <br />
              <span className="text-primary">CAFETERIA</span>
            </h1>

            {/* Slide headline */}
            <p className="font-display text-xl sm:text-2xl font-semibold text-white/90 mb-2">
              {SLIDES[current].headline}
            </p>
            <p className="text-base sm:text-lg text-white/65 mb-2 font-body">
              {SLIDES[current].sub}
            </p>

            {/* Tagline */}
            <p className="text-accent font-display font-semibold text-sm sm:text-base italic mb-8 tracking-wide">
              "You Don't Have to Eat Less, You Just Have to Eat Right"
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <button
                type="button"
                data-ocid="hero.primary_button"
                onClick={scrollToMenu}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary text-white font-display font-bold text-sm uppercase tracking-wide rounded-md btn-glow"
              >
                🍔 Order Now
              </button>
              <a
                data-ocid="hero.secondary_button"
                href="tel:09151557999"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/10 backdrop-blur border border-white/25 text-white font-display font-semibold text-sm uppercase tracking-wide rounded-md hover:bg-white/20 transition-colors"
              >
                📞 Call Now
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Prev / Next arrows */}
      <button
        type="button"
        data-ocid="hero.pagination_prev"
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center bg-black/40 border border-white/15 text-white rounded-full hover:bg-primary/80 transition-colors"
        aria-label="Previous slide"
      >
        <ChevronLeft size={18} />
      </button>
      <button
        type="button"
        data-ocid="hero.pagination_next"
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center bg-black/40 border border-white/15 text-white rounded-full hover:bg-primary/80 transition-colors"
        aria-label="Next slide"
      >
        <ChevronRight size={18} />
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5">
        {SLIDES.map((slide, i) => (
          <button
            type="button"
            key={slide.headline}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`rounded-full transition-all duration-300 ${
              i === current
                ? "w-7 h-2.5 bg-primary"
                : "w-2.5 h-2.5 bg-white/30 hover:bg-white/60"
            }`}
          />
        ))}
      </div>

      {/* Bottom gradient fade to page */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[oklch(0.09_0_0)] to-transparent z-10 pointer-events-none" />
    </section>
  );
}
