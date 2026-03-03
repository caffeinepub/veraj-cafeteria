import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const GALLERY_IMAGES = [
  {
    src: "/assets/generated/gallery-interior.dim_800x600.jpg",
    alt: "Veraj Cafeteria Interior",
    caption: "Our cozy dining space",
  },
  {
    src: "/assets/generated/gallery-spread.dim_800x600.jpg",
    alt: "Food Spread",
    caption: "A feast for the senses",
  },
  {
    src: "/assets/generated/gallery-feast.dim_800x600.jpg",
    alt: "Grand Feast",
    caption: "Our signature spread",
  },
  {
    src: "/assets/generated/gallery-drinks.dim_800x600.jpg",
    alt: "Premium Beverages",
    caption: "Refreshing drinks lineup",
  },
  {
    src: "/assets/generated/gallery-ambience.dim_800x600.jpg",
    alt: "Restaurant Ambience",
    caption: "Perfect ambience for every occasion",
  },
  {
    src: "/assets/generated/hero-burger.dim_1400x800.jpg",
    alt: "Signature Burger",
    caption: "Our legendary burgers",
  },
  {
    src: "/assets/generated/hero-pasta.dim_1400x800.jpg",
    alt: "Signature Pasta",
    caption: "Pasta crafted with passion",
  },
  {
    src: "/assets/generated/hero-healthy.dim_1400x800.jpg",
    alt: "Healthy Platter",
    caption: "Eat right, not less",
  },
  {
    src: "/assets/generated/hero-snacks.dim_1400x800.jpg",
    alt: "Snacks Platter",
    caption: "Crispy, crunchy perfection",
  },
];

export default function GallerySection() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const closeLightbox = () => setLightboxIdx(null);
  const prevImage = () =>
    setLightboxIdx((i) =>
      i !== null
        ? (i - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length
        : null,
    );
  const nextImage = () =>
    setLightboxIdx((i) =>
      i !== null ? (i + 1) % GALLERY_IMAGES.length : null,
    );

  return (
    <section id="gallery" className="py-24 bg-[oklch(0.09_0_0)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-xs font-display font-semibold uppercase tracking-widest text-primary/80 mb-3 block">
            Visual Feast
          </span>
          <h2 className="section-heading-center font-display font-black text-4xl sm:text-5xl text-foreground mb-4">
            Gallery
          </h2>
          <p className="text-foreground/60 font-body text-base max-w-xl mx-auto">
            A glimpse into our world — food, ambience, and more. Click any image
            to explore.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="columns-2 md:columns-3 lg:columns-3 gap-4 space-y-4">
          {GALLERY_IMAGES.map(({ src, alt }, idx) => (
            <motion.div
              key={src}
              data-ocid={idx < 6 ? `gallery.item.${idx + 1}` : undefined}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: (idx % 3) * 0.1 }}
              onClick={() => setLightboxIdx(idx)}
              className="group relative overflow-hidden rounded-xl cursor-pointer bg-[oklch(0.13_0_0)] break-inside-avoid"
            >
              <img
                src={src}
                alt={alt}
                loading={idx > 2 ? "lazy" : "eager"}
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-3">
                <span className="text-xs text-white font-display font-medium">
                  {GALLERY_IMAGES[idx].caption}
                </span>
                <ZoomIn size={16} className="text-white" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 lightbox-backdrop p-4"
            onClick={closeLightbox}
          >
            {/* Image container */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-5xl max-h-[90vh] w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={GALLERY_IMAGES[lightboxIdx].src}
                alt={GALLERY_IMAGES[lightboxIdx].alt}
                className="w-full h-auto max-h-[80vh] object-contain rounded-xl"
              />
              <p className="text-center text-white/70 text-sm font-body mt-3">
                {GALLERY_IMAGES[lightboxIdx].caption}
              </p>

              {/* Controls */}
              <button
                type="button"
                onClick={closeLightbox}
                className="absolute top-3 right-3 w-9 h-9 bg-black/60 border border-white/20 text-white rounded-full flex items-center justify-center hover:bg-primary/80 transition-colors"
                aria-label="Close lightbox"
              >
                <X size={16} />
              </button>
              <button
                type="button"
                onClick={prevImage}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-black/60 border border-white/20 text-white rounded-full flex items-center justify-center hover:bg-primary/80 transition-colors"
                aria-label="Previous image"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={nextImage}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-black/60 border border-white/20 text-white rounded-full flex items-center justify-center hover:bg-primary/80 transition-colors"
                aria-label="Next image"
              >
                <ChevronRight size={18} />
              </button>

              {/* Counter */}
              <div className="absolute bottom-10 left-1/2 -translate-x-1/2 px-3 py-1 bg-black/60 text-white text-xs rounded-full font-body">
                {lightboxIdx + 1} / {GALLERY_IMAGES.length}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
