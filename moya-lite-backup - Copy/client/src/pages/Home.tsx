import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { About } from "@/components/About";
import { SocialGallery } from "@/components/SocialGallery";
import { OrderForm } from "@/components/OrderForm";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-body selection:bg-primary/30">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Features />
        <SocialGallery />
        <OrderForm />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
