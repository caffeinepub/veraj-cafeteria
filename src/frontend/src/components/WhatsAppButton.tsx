import { motion } from "motion/react";

export default function WhatsAppButton() {
  return (
    <motion.a
      data-ocid="whatsapp.button"
      href="https://wa.me/919151557999?text=Hi%2C%20I%27d%20like%20to%20order"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order via WhatsApp"
      className="fixed bottom-6 right-5 z-[90] w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-xl shadow-black/40 hover:scale-110 active:scale-95 transition-transform"
      initial={{ opacity: 0, scale: 0, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.5, duration: 0.4, type: "spring" }}
      whileHover={{ scale: 1.12 }}
      whileTap={{ scale: 0.93 }}
    >
      {/* WhatsApp SVG icon */}
      <svg
        role="img"
        aria-label="WhatsApp"
        viewBox="0 0 32 32"
        width="28"
        height="28"
        fill="white"
        xmlns="http://www.w3.org/2000/svg"
      >
        <title>WhatsApp</title>
        <path d="M16 2C8.28 2 2 8.28 2 16c0 2.46.65 4.76 1.78 6.77L2 30l7.43-1.75A13.93 13.93 0 0016 30c7.72 0 14-6.28 14-14S23.72 2 16 2zm7.54 19.4c-.32.9-1.87 1.73-2.57 1.84-.65.1-1.48.14-2.39-.15a22.5 22.5 0 01-2.16-.8c-3.8-1.64-6.28-5.5-6.47-5.75-.19-.25-1.54-2.05-1.54-3.9 0-1.86.97-2.77 1.31-3.15.34-.38.74-.47 1-.47l.7.01c.23 0 .54-.09.84.64.31.75 1.07 2.6 1.17 2.79.1.19.16.42.03.67-.13.25-.2.41-.38.63-.18.22-.38.49-.54.66-.18.18-.36.38-.16.74.2.36.92 1.52 1.97 2.46 1.35 1.2 2.49 1.57 2.85 1.74.36.17.57.14.78-.08.22-.22.92-1.08 1.16-1.45.24-.36.48-.3.81-.18.34.12 2.15 1.01 2.52 1.2.37.18.61.27.7.42.1.15.1.88-.22 1.78z" />
      </svg>

      {/* Pulse ring */}
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
    </motion.a>
  );
}
