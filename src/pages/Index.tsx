import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { ProductCategories } from "@/components/home/ProductCategories";
import { ServicesSnapshot } from "@/components/home/ServicesSnapshot";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { LocationSection } from "@/components/home/LocationSection";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <WhyChooseSection />
        <ProductCategories />
        <ServicesSnapshot />
        <TestimonialsSection />
        <LocationSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
