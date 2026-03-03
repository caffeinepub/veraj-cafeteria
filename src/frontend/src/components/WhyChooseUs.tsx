import { Armchair, Clock, Heart, Users, Zap } from "lucide-react";
import { motion } from "motion/react";

const FEATURES = [
  {
    icon: Heart,
    title: "Premium Taste",
    desc: "Every recipe is carefully crafted to deliver bold, memorable flavours that keep you coming back.",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: Zap,
    title: "Healthy Fast Food",
    desc: "No maida, no refined sugar — just clean, nutrient-dense ingredients cooked the right way.",
    color: "text-green-400",
    bg: "bg-green-400/10",
  },
  {
    icon: Clock,
    title: "Quick Service",
    desc: "We respect your time. Most orders are ready in under 15 minutes so you can eat and go.",
    color: "text-accent",
    bg: "bg-accent/10",
  },
  {
    icon: Armchair,
    title: "Comfortable Seating",
    desc: "A cozy, modern space to dine in comfort — perfect for solo visits or group outings.",
    color: "text-secondary",
    bg: "bg-secondary/10",
  },
  {
    icon: Users,
    title: "Trusted by 33+ Customers",
    desc: "A growing community of food lovers who've made Veraj Cafeteria their regular go-to spot.",
    color: "text-blue-400",
    bg: "bg-blue-400/10",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="py-24 bg-[oklch(0.09_0_0)] relative overflow-hidden"
    >
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-xs font-display font-semibold uppercase tracking-widest text-primary/80 mb-3 block">
            Our Edge
          </span>
          <h2 className="section-heading-center font-display font-black text-4xl sm:text-5xl text-foreground mb-4">
            Why Choose Us?
          </h2>
          <p className="text-foreground/60 font-body text-base max-w-lg mx-auto">
            We're not just another fast food joint — we're a philosophy on a
            plate.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {FEATURES.map(({ icon: Icon, title, desc, color, bg }, idx) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative bg-[oklch(0.13_0_0)] border border-[oklch(0.2_0_0)] rounded-2xl p-6 card-lift text-center"
            >
              {/* Icon */}
              <div
                className={`w-14 h-14 ${bg} rounded-2xl flex items-center justify-center mx-auto mb-5 transition-transform duration-300 group-hover:scale-110`}
              >
                <Icon size={24} className={color} />
              </div>

              <h3 className={`font-display font-bold text-base ${color} mb-2`}>
                {title}
              </h3>
              <p className="text-xs text-foreground/60 font-body leading-relaxed">
                {desc}
              </p>

              {/* Bottom accent line */}
              <div
                className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-0 group-hover:w-12 h-0.5 ${bg.replace("bg-", "bg-").replace("/10", "")} transition-all duration-300 rounded-full`}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
