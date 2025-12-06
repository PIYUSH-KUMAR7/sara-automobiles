import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CheckCircle, Target, Eye, Award } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-16 md:py-24 hero-gradient text-primary-foreground">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <span className="text-secondary font-medium text-sm uppercase tracking-wider">About Us</span>
              <h1 className="font-display font-bold text-4xl md:text-5xl mt-2 mb-6">
                About Sara Automobiles Pvt. Ltd.
              </h1>
              <p className="text-primary-foreground/80 text-lg leading-relaxed">
                Sara Automobiles Pvt. Ltd. is an authorized dealership of Eicher Trucks and Buses, committed to delivering reliable and high-performance commercial vehicle solutions. Based in Gaya, Bihar, we serve transporters, fleet owners, contractors, schools and businesses across the region.
              </p>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12">
              <div className="bg-card rounded-xl p-8 card-hover">
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-5">
                  <Target className="w-7 h-7 text-primary" />
                </div>
                <h2 className="font-display font-bold text-2xl text-foreground mb-4">Our Mission</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Our mission is to support our customers with the right Eicher vehicle for every application, along with strong after-sales support that keeps their business moving non-stop.
                </p>
              </div>

              <div className="bg-card rounded-xl p-8 card-hover">
                <div className="w-14 h-14 rounded-lg bg-secondary/10 flex items-center justify-center mb-5">
                  <Eye className="w-7 h-7 text-secondary" />
                </div>
                <h2 className="font-display font-bold text-2xl text-foreground mb-4">Our Vision</h2>
                <p className="text-muted-foreground leading-relaxed">
                  To be the most trusted Eicher commercial vehicle dealership in our region, known for transparency, service quality and long-term customer relationships.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Why Eicher + Sara */}
        <section className="py-16 md:py-24 bg-muted">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <Award className="w-16 h-16 text-secondary mx-auto mb-6" />
              <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-6">
                Why Eicher + Sara Automobiles
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Eicher is known for fuel-efficient, durable and modern commercial vehicles. As an authorized Eicher partner, Sara Automobiles ensures that every customer gets genuine vehicles, transparent pricing and the right guidance based on their load, route and business type.
              </p>
              <div className="grid sm:grid-cols-3 gap-6 mt-12">
                {[
                  { value: "15+", label: "Years of Experience" },
                  { value: "500+", label: "Vehicles Delivered" },
                  { value: "1000+", label: "Happy Customers" },
                ].map((stat) => (
                  <div key={stat.label} className="bg-card rounded-xl p-6">
                    <span className="font-display font-bold text-4xl text-secondary">{stat.value}</span>
                    <p className="text-muted-foreground mt-2">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-6">
                Leadership & Team
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Sara Automobiles is led by an experienced leadership team with deep knowledge of the commercial vehicle industry and customer needs in the region. Our sales and service teams are trained to provide the best support to every customer.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
