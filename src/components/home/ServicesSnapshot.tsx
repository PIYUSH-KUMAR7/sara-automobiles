import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CheckCircle, ArrowRight } from "lucide-react";

const services = [
  "Periodic maintenance & repairs",
  "Genuine Eicher parts",
  "Roadside assistance",
  "Fleet maintenance support",
];

export function ServicesSnapshot() {
  return (
    <section className="py-16 md:py-24 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-secondary font-medium text-sm uppercase tracking-wider">Complete Support</span>
            <h2 className="font-display font-bold text-3xl md:text-4xl mt-2 mb-6">
              Sales, Service & Support – All Under One Roof
            </h2>
            <p className="text-primary-foreground/80 leading-relaxed mb-8">
              At Sara Automobiles, we don't just sell trucks and buses – we build long-term partnerships. Our fully-equipped workshop, trained technicians and genuine spare parts ensure your Eicher vehicles perform at their best, always.
            </p>
            
            <ul className="space-y-3 mb-8">
              {services.map((service) => (
                <li key={service} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-secondary shrink-0" />
                  <span className="text-primary-foreground/90">{service}</span>
                </li>
              ))}
            </ul>

            <Link to="/services">
              <Button variant="hero" size="lg" className="gap-2">
                Explore Our Services
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="relative">
            <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-8 border border-primary-foreground/20">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-4">
                  <span className="font-display font-bold text-4xl text-secondary">15+</span>
                  <p className="text-sm text-primary-foreground/70 mt-1">Years Experience</p>
                </div>
                <div className="text-center p-4">
                  <span className="font-display font-bold text-4xl text-secondary">500+</span>
                  <p className="text-sm text-primary-foreground/70 mt-1">Vehicles Delivered</p>
                </div>
                <div className="text-center p-4">
                  <span className="font-display font-bold text-4xl text-secondary">24/7</span>
                  <p className="text-sm text-primary-foreground/70 mt-1">Support Available</p>
                </div>
                <div className="text-center p-4">
                  <span className="font-display font-bold text-4xl text-secondary">98%</span>
                  <p className="text-sm text-primary-foreground/70 mt-1">Customer Satisfaction</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
