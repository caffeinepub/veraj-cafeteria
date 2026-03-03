import { Skeleton } from "@/components/ui/skeleton";
import { useMenuItemsByCategory } from "@/hooks/useQueries";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const CATEGORIES = [
  { label: "All", value: "All", icon: "🍽️", image: null },
  {
    label: "Burgers",
    value: "Burgers",
    icon: "🍔",
    image: "/assets/generated/menu-burger.dim_600x400.jpg",
  },
  {
    label: "Pasta",
    value: "Pasta",
    icon: "🍝",
    image: "/assets/generated/menu-pasta.dim_600x400.jpg",
  },
  {
    label: "Sandwiches",
    value: "Sandwiches",
    icon: "🥪",
    image: "/assets/generated/menu-sandwich.dim_600x400.jpg",
  },
  {
    label: "Snacks",
    value: "Snacks",
    icon: "🍟",
    image: "/assets/generated/menu-snacks.dim_600x400.jpg",
  },
  {
    label: "Beverages",
    value: "Beverages",
    icon: "🥤",
    image: "/assets/generated/menu-beverages.dim_600x400.jpg",
  },
  {
    label: "Healthy Options",
    value: "Healthy Options",
    icon: "🥗",
    image: "/assets/generated/menu-healthy.dim_600x400.jpg",
  },
];

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const { data: items = [], isLoading } =
    useMenuItemsByCategory(activeCategory);

  return (
    <section id="menu" className="py-24 bg-[oklch(0.11_0_0)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-xs font-display font-semibold uppercase tracking-widest text-primary/80 mb-3 block">
            What We Serve
          </span>
          <h2 className="section-heading-center font-display font-black text-4xl sm:text-5xl text-foreground mb-4">
            Our Menu
          </h2>
          <p className="text-foreground/60 font-body text-base max-w-xl mx-auto">
            From hearty burgers to wholesome bowls, every item is made fresh
            daily. Price range ₹59–₹199.
          </p>
        </motion.div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {CATEGORIES.map(({ label, value, icon }, idx) => (
            <button
              type="button"
              key={value}
              data-ocid={`menu.tab.${idx + 1}`}
              onClick={() => setActiveCategory(value)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium font-display transition-all duration-200 ${
                activeCategory === value
                  ? "bg-primary text-white shadow-lg shadow-primary/30"
                  : "bg-[oklch(0.15_0_0)] text-foreground/70 hover:bg-[oklch(0.18_0_0)] hover:text-foreground border border-[oklch(0.22_0_0)]"
              }`}
            >
              <span>{icon}</span>
              {label}
            </button>
          ))}
        </div>

        {/* Menu grid */}
        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
              data-ocid="menu.loading_state"
            >
              {Array.from({ length: 8 }, (_, i) => `sk-${i}`).map((id) => (
                <div
                  key={id}
                  className="bg-[oklch(0.13_0_0)] border border-[oklch(0.2_0_0)] rounded-xl p-4 space-y-3"
                >
                  <Skeleton className="h-4 w-3/4 bg-[oklch(0.18_0_0)]" />
                  <Skeleton className="h-3 w-full bg-[oklch(0.18_0_0)]" />
                  <Skeleton className="h-3 w-2/3 bg-[oklch(0.18_0_0)]" />
                  <Skeleton className="h-6 w-16 bg-[oklch(0.18_0_0)]" />
                </div>
              ))}
            </motion.div>
          ) : items.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-16 text-foreground/40 font-body"
              data-ocid="menu.empty_state"
            >
              <p className="text-4xl mb-3">🍽️</p>
              <p className="text-lg">No items in this category yet.</p>
            </motion.div>
          ) : (
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
            >
              {items.map((item, idx) => (
                <motion.div
                  key={item.name}
                  data-ocid={idx < 6 ? `menu.item.${idx + 1}` : undefined}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  className="group relative bg-[oklch(0.13_0_0)] border border-[oklch(0.2_0_0)] rounded-xl p-5 card-lift overflow-hidden"
                >
                  {/* Category badge */}
                  <div className="absolute top-3 right-3 flex items-center gap-1.5">
                    {item.vegetarian && (
                      <span className="w-5 h-5 rounded-sm border-2 border-green-500 flex items-center justify-center">
                        <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
                      </span>
                    )}
                  </div>

                  {/* Category icon */}
                  <div className="text-2xl mb-3">
                    {CATEGORIES.find((c) => c.value === item.category)?.icon ??
                      "🍽️"}
                  </div>

                  <h3 className="font-display font-bold text-base text-foreground mb-1.5 pr-6 leading-snug">
                    {item.name}
                  </h3>
                  <p className="text-xs text-foreground/55 font-body leading-relaxed mb-4 line-clamp-2">
                    {item.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="font-display font-black text-xl text-accent">
                      ₹{Number(item.price)}
                    </span>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                        item.vegetarian
                          ? "bg-green-500/15 text-green-400"
                          : "bg-red-500/15 text-red-400"
                      }`}
                    >
                      {item.vegetarian ? "Veg" : "Non-Veg"}
                    </span>
                  </div>

                  {/* Hover glow */}
                  <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none bg-gradient-to-b from-primary/5 to-transparent" />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
