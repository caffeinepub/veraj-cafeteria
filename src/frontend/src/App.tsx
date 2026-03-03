import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import GallerySection from "@/components/GallerySection";
import HeroSlider from "@/components/HeroSlider";
import MenuSection from "@/components/MenuSection";
import Navbar from "@/components/Navbar";
import ReviewsSection from "@/components/ReviewsSection";
import SeedInitializer from "@/components/SeedInitializer";
import WhatsAppButton from "@/components/WhatsAppButton";
import WhyChooseUs from "@/components/WhyChooseUs";
import { Toaster } from "@/components/ui/sonner";

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground font-body antialiased">
      <SeedInitializer />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "oklch(0.15 0 0)",
            border: "1px solid oklch(0.22 0 0)",
            color: "oklch(0.96 0 0)",
          },
        }}
      />

      {/* Sticky navbar */}
      <Navbar />

      {/* Main content */}
      <main>
        <HeroSlider />
        <AboutSection />
        <MenuSection />
        <WhyChooseUs />
        <ReviewsSection />
        <GallerySection />
        <ContactSection />
      </main>

      <Footer />

      {/* Floating WhatsApp button */}
      <WhatsAppButton />
    </div>
  );
}
