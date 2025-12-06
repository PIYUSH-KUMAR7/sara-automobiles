import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";

const Contact = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    toast({
      title: "Enquiry Submitted!",
      description: "Our team will contact you within 24 hours.",
    });
    
    setIsSubmitting(false);
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-16 md:py-24 hero-gradient text-primary-foreground">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <span className="text-secondary font-medium text-sm uppercase tracking-wider">Get in Touch</span>
              <h1 className="font-display font-bold text-4xl md:text-5xl mt-2 mb-6">
                Contact Sara Automobiles Pvt. Ltd.
              </h1>
              <p className="text-primary-foreground/80 text-lg leading-relaxed">
                Reach out to us for sales, service, finance or any support related to Eicher Trucks and Buses.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Info + Form */}
        <section className="py-16 md:py-24 bg-muted">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Information */}
              <div>
                <h2 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-8">
                  Contact Information
                </h2>
                
                <div className="space-y-6 mb-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-foreground mb-1">Showroom Address</h4>
                      <p className="text-muted-foreground">
                        Sara Automobiles Pvt. Ltd.<br />
                        Main Highway Road,<br />
                        Gaya, Bihar - 823001, India
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-foreground mb-1">Phone / WhatsApp</h4>
                      <p className="text-muted-foreground">
                        Sales: <a href="tel:+911234567890" className="hover:text-secondary transition-colors">+91 12345 67890</a><br />
                        Service: <a href="tel:+911234567891" className="hover:text-secondary transition-colors">+91 12345 67891</a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Mail className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-foreground mb-1">Email</h4>
                      <p className="text-muted-foreground">
                        <a href="mailto:sales@saraautomobiles.com" className="hover:text-secondary transition-colors">
                          sales@saraautomobiles.com
                        </a><br />
                        <a href="mailto:info@saraautomobiles.com" className="hover:text-secondary transition-colors">
                          info@saraautomobiles.com
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Clock className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-foreground mb-1">Working Hours</h4>
                      <p className="text-muted-foreground">
                        Mon - Sat: 9:00 AM - 7:00 PM<br />
                        Sunday: 10:00 AM - 4:00 PM
                      </p>
                    </div>
                  </div>
                </div>

                {/* Map */}
                <div className="bg-card rounded-xl overflow-hidden h-64">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d116249.67099258067!2d85.01315275!3d24.7667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f32bd9d45c5f73%3A0xdab6a13ba3beeb38!2sGaya%2C%20Bihar!5e0!3m2!1sen!2sin!4v1700000000000"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Sara Automobiles Location"
                  />
                </div>
              </div>

              {/* Contact Form */}
              <div className="bg-card rounded-xl p-6 md:p-8">
                <h2 className="font-display font-bold text-2xl text-foreground mb-6">
                  Send Us an Enquiry
                </h2>
                
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Your Name *</Label>
                      <Input id="name" name="name" placeholder="Enter your name" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="mobile">Mobile Number *</Label>
                      <Input id="mobile" name="mobile" type="tel" placeholder="+91 XXXXX XXXXX" required />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email (Optional)</Label>
                      <Input id="email" name="email" type="email" placeholder="your@email.com" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="city">City / Location *</Label>
                      <Input id="city" name="city" placeholder="Your city" required />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="interest">Interested In *</Label>
                    <Select name="interest" required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your interest" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="truck">Eicher Truck</SelectItem>
                        <SelectItem value="bus">Eicher Bus</SelectItem>
                        <SelectItem value="service">Vehicle Service</SelectItem>
                        <SelectItem value="finance">Finance Assistance</SelectItem>
                        <SelectItem value="parts">Spare Parts</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Your Message</Label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Tell us about your requirements..."
                      rows={4}
                    />
                  </div>

                  <Button type="submit" variant="secondary" size="lg" className="w-full gap-2" disabled={isSubmitting}>
                    {isSubmitting ? "Submitting..." : "Submit Enquiry"}
                    <Send className="w-4 h-4" />
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
