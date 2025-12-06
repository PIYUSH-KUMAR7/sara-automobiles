import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heavyTruckImage from "@/assets/heavy-truck.jpg";
import lightTruckImage from "@/assets/light-truck.jpg";
import tipperTruckImage from "@/assets/tipper-truck.jpg";
import busImage from "@/assets/bus-school.jpg";

const categories = [
  {
    title: "Heavy Duty Trucks",
    description: "For long haul, construction, and heavy cargo requirements.",
    image: heavyTruckImage,
    link: "/trucks",
  },
  {
    title: "Light & Medium Duty Trucks",
    description: "Ideal for city distribution and regional transport.",
    image: lightTruckImage,
    link: "/trucks",
  },
  {
    title: "Tippers & Construction",
    description: "Built for mining, construction and tough terrain.",
    image: tipperTruckImage,
    link: "/trucks",
  },
  {
    title: "Eicher Buses",
    description: "School, staff, and intercity buses for safe and comfortable travel.",
    image: busImage,
    link: "/buses",
  },
];

export function ProductCategories() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16">
          <span className="text-secondary font-medium text-sm uppercase tracking-wider">Our Range</span>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mt-2 mb-4">
            Our Eicher Vehicle Range
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our complete range of Eicher trucks and buses, designed for every business need.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {categories.map((category, index) => (
            <Link
              key={category.title}
              to={category.link}
              className="group relative overflow-hidden rounded-2xl bg-card card-hover"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <h3 className="font-display font-bold text-xl md:text-2xl text-primary-foreground mb-2">
                  {category.title}
                </h3>
                <p className="text-primary-foreground/80 text-sm mb-4">
                  {category.description}
                </p>
                <Button variant="hero" size="sm" className="gap-2 group-hover:gap-3 transition-all">
                  View Details
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
