import { Award, Users, Wrench, Clock } from "lucide-react";

const features = [
  {
    icon: Award,
    title: "Authorized Eicher Partner",
    description: "We are an official Eicher Trucks & Buses dealership, offering genuine vehicles, parts and after-sales support.",
  },
  {
    icon: Users,
    title: "End-to-End Solutions",
    description: "From vehicle selection and finance to registration and servicing – we support you at every step.",
  },
  {
    icon: Wrench,
    title: "Experienced Team",
    description: "Our trained sales and service team understand your business needs and suggest the right Eicher solution.",
  },
  {
    icon: Clock,
    title: "Quick Service Turnaround",
    description: "Minimal downtime and faster service help you keep your vehicles always on road.",
  },
];

export function WhyChooseSection() {
  return (
    <section className="py-16 md:py-24 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16">
          <span className="text-secondary font-medium text-sm uppercase tracking-wider">Our Commitment</span>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mt-2 mb-4">
            Why Choose Sara Automobiles?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Your trusted partner for Eicher commercial vehicles, backed by experience and dedication.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="bg-card rounded-xl p-6 md:p-8 card-hover group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-secondary/20 transition-colors">
                <feature.icon className="w-7 h-7 text-primary group-hover:text-secondary transition-colors" />
              </div>
              <h3 className="font-display font-semibold text-lg text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
