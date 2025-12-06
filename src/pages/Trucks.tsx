import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Fuel, Gauge, Shield, Truck } from "lucide-react";
import heavyTruckImage from "@/assets/heavy-truck.jpg";
import lightTruckImage from "@/assets/light-truck.jpg";
import tipperTruckImage from "@/assets/tipper-truck.jpg";

const truckCategories = [
  {
    id: "light",
    title: "Light & Medium Duty Trucks",
    description: "Ideal for city distribution, FMCG, e-commerce, small cargo and regional transport.",
    image: lightTruckImage,
    features: ["High fuel efficiency", "Comfortable cabin for driver", "Suitable for intra-city & short haul routes"],
    models: ["Eicher Pro 2049", "Eicher Pro 2059", "Eicher Pro 3015"],
  },
  {
    id: "heavy",
    title: "Heavy Duty & Long Haul Trucks",
    description: "Designed for heavy loads, long routes and demanding road conditions. Perfect for cement, steel, containers and more.",
    image: heavyTruckImage,
    features: ["Powerful engine with high torque", "Long-distance reliability", "Lower cost per ton-km"],
    models: ["Eicher Pro 6000", "Eicher Pro 8000", "Eicher Pro 6049"],
  },
  {
    id: "tipper",
    title: "Tippers & Construction Vehicles",
    description: "Built for mining, construction and tough terrain. Rugged and dependable for infrastructure projects.",
    image: tipperTruckImage,
    features: ["Robust build quality", "High ground clearance", "Heavy-duty suspension"],
    models: ["Eicher Pro 6025T", "Eicher Pro 6031T"],
  },
];

const Trucks = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-16 md:py-24 hero-gradient text-primary-foreground">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <span className="text-secondary font-medium text-sm uppercase tracking-wider">Our Range</span>
              <h1 className="font-display font-bold text-4xl md:text-5xl mt-2 mb-6">
                Eicher Trucks – Built for Performance & Profitability
              </h1>
              <p className="text-primary-foreground/80 text-lg leading-relaxed">
                We offer the complete range of Eicher trucks suitable for city distribution, regional transport, construction, and long haul applications. Our team helps you choose the right model based on payload, body type, routes and business segment.
              </p>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-12 bg-background border-b border-border">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { icon: Fuel, label: "Fuel Efficient" },
                { icon: Gauge, label: "High Performance" },
                { icon: Shield, label: "Reliable & Durable" },
                { icon: Truck, label: "Wide Range" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3 justify-center">
                  <item.icon className="w-6 h-6 text-secondary" />
                  <span className="font-display font-medium text-foreground">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Truck Categories */}
        {truckCategories.map((category, index) => (
          <section
            key={category.id}
            className={`py-16 md:py-24 ${index % 2 === 0 ? "bg-muted" : "bg-background"}`}
          >
            <div className="container mx-auto px-4">
              <div className={`grid md:grid-cols-2 gap-8 md:gap-12 items-center ${index % 2 === 1 ? "md:flex-row-reverse" : ""}`}>
                <div className={index % 2 === 1 ? "md:order-2" : ""}>
                  <img
                    src={category.image}
                    alt={category.title}
                    className="w-full rounded-2xl shadow-lg"
                  />
                </div>
                <div className={index % 2 === 1 ? "md:order-1" : ""}>
                  <h2 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-4">
                    {category.title}
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {category.description}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {category.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-foreground">
                        <span className="w-2 h-2 rounded-full bg-secondary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="mb-6">
                    <p className="text-sm text-muted-foreground mb-2">Popular Models:</p>
                    <div className="flex flex-wrap gap-2">
                      {category.models.map((model) => (
                        <span key={model} className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full font-medium">
                          {model}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-4">
                    <Link to="/contact">
                      <Button variant="secondary" size="lg" className="gap-2">
                        Enquire Now
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </Link>
                    <Link to="/contact">
                      <Button variant="outline" size="lg">
                        Request Brochure
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        ))}

        {/* CTA */}
        <section className="py-16 md:py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-display font-bold text-3xl md:text-4xl mb-4">
              Need Help Choosing the Right Truck?
            </h2>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8">
              Our team will help you find the perfect Eicher truck based on your load requirements, routes and budget.
            </p>
            <Link to="/contact">
              <Button variant="hero" size="xl">
                Talk to Our Experts
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Trucks;
