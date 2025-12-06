import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Sara Automobiles ne hamare transport business ke liye sahi Eicher models suggest kiye. Fuel efficiency aur service dono bahut acchi hai.",
    author: "Rahul Transport",
    role: "Fleet Owner",
  },
  {
    quote: "On-time delivery, smooth finance process aur supportive staff. Highly recommended dealership.",
    author: "Sharma Logistics",
    role: "Business Owner",
  },
  {
    quote: "Best service experience. Workshop team is very professional and parts are always genuine. Never had any issues.",
    author: "Gupta Traders",
    role: "Transport Business",
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-16 md:py-24 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16">
          <span className="text-secondary font-medium text-sm uppercase tracking-wider">Testimonials</span>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mt-2 mb-4">
            What Our Customers Say
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Trusted by transporters and fleet owners across the region.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.author}
              className="bg-card rounded-xl p-6 md:p-8 card-hover relative"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <Quote className="w-10 h-10 text-secondary/20 absolute top-6 right-6" />
              <p className="text-foreground/80 leading-relaxed mb-6 relative z-10">
                "{testimonial.quote}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="font-display font-bold text-primary">
                    {testimonial.author.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-display font-semibold text-foreground">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
