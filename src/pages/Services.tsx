import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Wrench, Cog, Package, AlertTriangle, Users } from "lucide-react";

const services = [
  {
    icon: Cog,
    title: "Scheduled Maintenance",
    description: "Periodic services as per Eicher schedule to ensure higher uptime and better fuel efficiency. Our trained technicians follow manufacturer guidelines.",
  },
  {
    icon: Wrench,
    title: "Mechanical & Electrical Repairs",
    description: "Our workshop is equipped to handle all kinds of repairs by trained technicians. From engine work to electrical diagnostics, we have it covered.",
  },
  {
    icon: Package,
    title: "Genuine Eicher Parts",
    description: "We stock genuine Eicher spare parts to guarantee performance, safety and long life of your vehicles. Only authentic parts, no compromises.",
  },
  {
    icon: AlertTriangle,
    title: "Breakdown Assistance",
    description: "In case of unexpected breakdown, our team supports you with quick response and help, minimizing downtime for your business.",
  },
  {
    icon: Users,
    title: "Fleet Maintenance Support",
    description: "We offer customized service plans and periodic check-ups for fleet customers to keep their vehicles in prime condition. Special rates for fleet owners.",
  },
];

const Services = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-16 md:py-24 hero-gradient text-primary-foreground">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <span className="text-secondary font-medium text-sm uppercase tracking-wider">Our Services</span>
              <h1 className="font-display font-bold text-4xl md:text-5xl mt-2 mb-6">
                Services & Support
              </h1>
              <p className="text-primary-foreground/80 text-lg leading-relaxed">
                At Sara Automobiles, our relationship with you continues long after the vehicle delivery. Our dedicated service team ensures your Eicher vehicles get the best care.
              </p>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-16 md:py-24 bg-muted">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {services.map((service, index) => (
                <div
                  key={service.title}
                  className="bg-card rounded-xl p-6 md:p-8 card-hover"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-5">
                    <service.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-display font-semibold text-xl text-foreground mb-3">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Workshop Info */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-6">
                Fully-Equipped Workshop
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Our state-of-the-art workshop is equipped with modern diagnostic tools, genuine parts inventory, and trained technicians who understand Eicher vehicles inside out.
              </p>
              <div className="grid sm:grid-cols-3 gap-6">
                {[
                  { value: "24hrs", label: "Quick Turnaround" },
                  { value: "100%", label: "Genuine Parts" },
                  { value: "10+", label: "Trained Technicians" },
                ].map((stat) => (
                  <div key={stat.label} className="bg-muted rounded-xl p-6">
                    <span className="font-display font-bold text-3xl text-secondary">{stat.value}</span>
                    <p className="text-muted-foreground mt-2">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 md:py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-display font-bold text-3xl md:text-4xl mb-4">
              Book a Service Appointment
            </h2>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8">
              Schedule your vehicle service today and experience professional care for your Eicher vehicles.
            </p>
            <Link to="/contact">
              <Button variant="hero" size="xl">
                Book Service
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Services;
