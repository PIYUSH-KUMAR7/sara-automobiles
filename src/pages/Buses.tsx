import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Users, Shield, Fuel, Bus } from "lucide-react";
import busImage from "@/assets/bus-school.jpg";

const busCategories = [
  {
    id: "school",
    title: "School Buses",
    description: "Designed for student safety and reliability, with strong chassis and comfortable seating. Features emergency exits, first-aid kits, and GPS tracking compatibility.",
    features: ["Safety-first design", "Comfortable seating", "Strong chassis", "Emergency features"],
  },
  {
    id: "staff",
    title: "Staff Buses",
    description: "Ideal for corporate staff transportation with comfort and low operating cost. Air-conditioned options available for premium comfort.",
    features: ["Comfortable interiors", "Low operating cost", "AC options available", "High passenger capacity"],
  },
  {
    id: "tourist",
    title: "Tourist & Intercity Buses",
    description: "Comfortable long-distance travel with modern features and strong performance. Push-back seats, entertainment systems, and luggage compartments.",
    features: ["Push-back seats", "Air conditioning", "Entertainment ready", "Large luggage space"],
  },
];

const Buses = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-16 md:py-24 hero-gradient text-primary-foreground">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <span className="text-secondary font-medium text-sm uppercase tracking-wider">Our Range</span>
                <h1 className="font-display font-bold text-4xl md:text-5xl mt-2 mb-6">
                  Eicher Buses – Safe, Comfortable & Efficient
                </h1>
                <p className="text-primary-foreground/80 text-lg leading-relaxed">
                  From school buses to staff and tourist buses, Sara Automobiles brings you Eicher's reliable and comfortable bus range tailored to your passenger needs.
                </p>
              </div>
              <div>
                <img src={busImage} alt="Eicher School Bus" className="rounded-2xl shadow-2xl" />
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-12 bg-background border-b border-border">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { icon: Shield, label: "Safety First" },
                { icon: Users, label: "Comfortable" },
                { icon: Fuel, label: "Fuel Efficient" },
                { icon: Bus, label: "Wide Range" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3 justify-center">
                  <item.icon className="w-6 h-6 text-secondary" />
                  <span className="font-display font-medium text-foreground">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bus Categories */}
        <section className="py-16 md:py-24 bg-muted">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-4">
                Bus Categories
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Choose the right Eicher bus for your passenger transport needs.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 md:gap-8">
              {busCategories.map((category) => (
                <div key={category.id} className="bg-card rounded-xl p-6 md:p-8 card-hover">
                  <h3 className="font-display font-bold text-xl text-foreground mb-4">
                    {category.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                    {category.description}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {category.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-foreground">
                        <span className="w-2 h-2 rounded-full bg-secondary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link to="/contact">
                    <Button variant="secondary" className="w-full gap-2">
                      Enquire Now
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 md:py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-display font-bold text-3xl md:text-4xl mb-4">
              Looking for School or Staff Bus?
            </h2>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8">
              Contact us for a detailed quote and customized bus solutions for your organization.
            </p>
            <Link to="/contact">
              <Button variant="hero" size="xl">
                Get a Quote
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Buses;
