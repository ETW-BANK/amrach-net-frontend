import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { SupplierShowcase } from "@/components/home/SupplierShowcase";
import { TradeServices } from "@/components/home/TradeServices";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <FeaturedProducts />
        <SupplierShowcase />
        <TradeServices />
      </main>
      <Footer />
    </div>
  );
};

export default Index;