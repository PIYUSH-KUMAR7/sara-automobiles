import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CheckCircle, Truck, Bus, TestTube2 } from "lucide-react";
import heroImage from "@/assets/dealership-store.png";

export function HeroSection() {
  return (
    <section className="relative flex flex-col overflow-hidden">
      {/* Background Image - Full Width Container */}
      <div className="relative w-full">
        <img
          src={heroImage}
          alt="Sara Automobiles Pvt. Ltd. - Authorized Eicher Dealership"
          className="w-full h-auto object-contain"
        />
        {/* Subtle overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />
      </div>

      {/* Content Overlay - Positioned at bottom of image */}
      <div className="absolute bottom-0 left-0 right-0 pb-8 md:pb-12">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl animate-fade-in">
            <span className="inline-block px-4 py-1.5 bg-secondary/90 text-primary rounded-full text-sm font-medium mb-4 backdrop-blur-sm">
              Authorized Eicher Dealership
            </span>
            
            <h1 className="font-display font-bold text-2xl md:text-4xl lg:text-5xl text-primary-foreground leading-tight mb-4 drop-shadow-lg">
              Sara Automobiles
              <span className="block text-xl md:text-2xl lg:text-3xl font-semibold mt-1 text-primary-foreground/90">
                Pvt. Ltd.
              </span>
            </h1>
            
            <p className="text-base md:text-lg text-primary-foreground/90 mb-6 max-w-2xl leading-relaxed drop-shadow-md">
              Delivering reliable, fuel-efficient and high-performance Eicher commercial vehicles.
              <span className="block mt-1 text-secondary font-medium italic">
                "Har Safar, Har Supply – Eicher ke Saath"
              </span>
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3 mb-6">
              <Link to="/trucks">
                <Button variant="hero" size="lg" className="gap-2">
                  <Truck className="w-4 h-4" />
                  Explore Trucks
                </Button>
              </Link>
              <Link to="/buses">
                <Button variant="heroOutline" size="lg" className="gap-2">
                  <Bus className="w-4 h-4" />
                  Explore Buses
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="heroOutline" size="lg" className="gap-2">
                  <TestTube2 className="w-4 h-4" />
                  Book a Test Drive
                </Button>
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-4 text-primary-foreground/90 text-xs md:text-sm">
              <div className="flex items-center gap-2 bg-primary/50 backdrop-blur-sm px-3 py-1.5 rounded-full">
                <CheckCircle className="w-4 h-4 text-secondary" />
                <span>Authorized Dealer</span>
              </div>
              <div className="flex items-center gap-2 bg-primary/50 backdrop-blur-sm px-3 py-1.5 rounded-full">
                <CheckCircle className="w-4 h-4 text-secondary" />
                <span>Sales • Service • Parts</span>
              </div>
              <div className="flex items-center gap-2 bg-primary/50 backdrop-blur-sm px-3 py-1.5 rounded-full">
                <CheckCircle className="w-4 h-4 text-secondary" />
                <span>Fleet & Finance</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
