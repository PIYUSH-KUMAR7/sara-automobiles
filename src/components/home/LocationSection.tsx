import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, ExternalLink } from "lucide-react";

export function LocationSection() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div>
            <span className="text-secondary font-medium text-sm uppercase tracking-wider">Visit Us</span>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mt-2 mb-6">
              Showroom & Workshop
            </h2>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-foreground">Address</h4>
                  <p className="text-muted-foreground">
                    Sara Automobiles Pvt. Ltd.<br />
                    H6JC+4HJ Tent City Mor, Tent City Rd, Paijawa, Patna, Bihar 800009
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-foreground">Phone / WhatsApp</h4>
                  <a href="tel:+911234567890" className="text-muted-foreground hover:text-secondary transition-colors">
                    +91 12345 67890
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-foreground">Email</h4>
                  <a href="mailto:sales@saraautomobiles.com" className="text-muted-foreground hover:text-secondary transition-colors">
                    sales@saraautomobiles.com
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="secondary" size="lg" className="gap-2">
                  <ExternalLink className="w-4 h-4" />
                  Open in Google Maps
                </Button>
              </a>
              <Link to="/contact">
                <Button variant="outline" size="lg">
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>

          <div className="bg-muted rounded-2xl overflow-hidden h-80 md:h-96">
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
      </div>
    </section>
  );
}
