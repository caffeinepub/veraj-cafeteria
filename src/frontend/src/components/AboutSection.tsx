import { Clock, MapPin, Star, TrendingUp } from "lucide-react";
import { motion } from "motion/react";

const STATS = [
  { icon: Star, value: "4.7", label: "Average Rating", color: "text-accent" },
  {
    icon: TrendingUp,
    value: "33+",
    label: "Happy Reviews",
    color: "text-primary",
  },
  {
    icon: Clock,
    value: "25–60",
    label: "Visit Duration (min)",
    color: "text-secondary",
  },
  {
    icon: MapPin,
    value: "₹200–400",
    label: "Price Range",
    color: "text-accent",
  },
];

const HIGHLIGHTS = [
  { emoji: "🌾", text: "No Maida, No Compromises" },
  { emoji: "🚫", text: "Zero Refined Sugar" },
  { emoji: "🥗", text: "Fresh Local Ingredients" },
  { emoji: "⚡", text: "Ready in Under 15 Minutes" },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-24 bg-[oklch(0.09_0_0)] relative overflow-hidden"
    >
      {/* Background decorative shape */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-xs font-display font-semibold uppercase tracking-widest text-primary/80 mb-3 block">
              Our Story
            </span>
            <h2 className="section-heading font-display font-black text-4xl sm:text-5xl text-foreground mb-6 leading-tight">
              Eat Right,
              <br />
              <span className="text-primary">Not Less</span>
            </h2>

            <p className="text-foreground/75 font-body text-base leading-relaxed mb-5">
              At{" "}
              <strong className="text-white font-semibold">
                Veraj Cafeteria
              </strong>
              , we believe you shouldn't have to choose between taste and
              health. Located in the heart of Ellenabad, we're redefining fast
              food for the modern generation — vibrant flavours, honest
              ingredients, zero guilt.
            </p>
            <p className="text-foreground/70 font-body text-base leading-relaxed mb-8">
              Our kitchen runs on a simple philosophy:{" "}
              <em className="text-accent font-medium">
                no refined flour (maida), no added sugar
              </em>
              , and only the freshest local produce. From our crispy burgers to
              our creamy pastas, every item is crafted to fuel your day — not
              slow you down.
            </p>

            {/* Highlight pills */}
            <div className="grid grid-cols-2 gap-3">
              {HIGHLIGHTS.map(({ emoji, text }) => (
                <div
                  key={text}
                  className="flex items-center gap-2.5 px-4 py-2.5 bg-[oklch(0.13_0_0)] border border-[oklch(0.2_0_0)] rounded-lg"
                >
                  <span className="text-lg">{emoji}</span>
                  <span className="text-sm font-medium text-foreground/85 font-body">
                    {text}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="space-y-5"
          >
            {/* Rating hero card */}
            <div className="relative p-8 bg-[oklch(0.13_0_0)] border border-[oklch(0.2_0_0)] rounded-2xl overflow-hidden grain-overlay">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-2xl" />
              <div className="relative">
                <div className="flex items-end gap-3 mb-3">
                  <span className="font-display font-black text-7xl text-accent leading-none">
                    4.7
                  </span>
                  <div className="pb-3">
                    <div className="flex gap-0.5 mb-1">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          size={20}
                          className={
                            s <= 4
                              ? "fill-accent text-accent"
                              : "fill-accent/40 text-accent/40"
                          }
                        />
                      ))}
                    </div>
                    <span className="text-xs text-foreground/60 font-body">
                      Based on 33 reviews
                    </span>
                  </div>
                </div>
                <p className="text-sm text-foreground/70 font-body">
                  Our customers love us — and we love them back with every dish
                  we serve.
                </p>
              </div>
            </div>

            {/* Stat cards grid */}
            <div className="grid grid-cols-3 gap-4">
              {STATS.slice(1).map(({ icon: Icon, value, label, color }) => (
                <div
                  key={label}
                  className="p-4 bg-[oklch(0.13_0_0)] border border-[oklch(0.2_0_0)] rounded-xl text-center card-lift"
                >
                  <Icon size={18} className={`${color} mx-auto mb-2`} />
                  <div className={`font-display font-black text-xl ${color}`}>
                    {value}
                  </div>
                  <div className="text-xs text-foreground/50 font-body mt-0.5 leading-tight">
                    {label}
                  </div>
                </div>
              ))}
            </div>

            {/* Location card */}
            <div className="flex items-start gap-3 p-4 bg-[oklch(0.13_0_0)] border border-[oklch(0.2_0_0)] rounded-xl">
              <MapPin size={18} className="text-primary mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-semibold font-display text-foreground mb-0.5">
                  Find Us
                </p>
                <p className="text-xs text-foreground/60 font-body leading-relaxed">
                  Sirsa - Ellenabad Rd, Opp. Reliance Smart Point, Near Auto
                  Market, Ellenabad, Haryana 125102
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
