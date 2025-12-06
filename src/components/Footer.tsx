import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">

          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              {/* Updated Logo */}
              <img
                src="/logo.png"
                alt="Sara Automobiles Logo"
                className="w-12 h-12 object-contain rounded-lg"
              />

              <div>
                <h3 className="font-display font-bold text-lg">Sara Automobiles</h3>
                <p className="text-sm text-primary-foreground/70">Pvt. Ltd.</p>
              </div>
            </div>

            <p className="text-sm text-primary-foreground/80 leading-relaxed">
              Authorized Eicher Trucks & Buses Dealership. Delivering reliable, fuel-efficient
              vehicles for your business growth.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-display font-semibold text-lg">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { label: "Eicher Trucks", path: "/trucks" },
                { label: "Eicher Buses", path: "/buses" },
                { label: "Services", path: "/services" },
                { label: "Finance & Loans", path: "/finance" },
                { label: "Gallery", path: "/gallery" },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-primary-foreground/70 hover:text-secondary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-display font-semibold text-lg">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                <span className="text-sm text-primary-foreground/80">
                  Sara Automobiles Pvt. Ltd.<br />
                  H6JC+4HJ Tent City Mor, Tent City Rd, Paijawa, Patna, Bihar 800009
                </span>
              </li>

              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-secondary shrink-0" />
                <a
                  href="tel:+911234567890"
                  className="text-sm text-primary-foreground/80 hover:text-secondary transition-colors"
                >
                  +91 12345 67890
                </a>
              </li>

              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-secondary shrink-0" />
                <a
                  href="mailto:sales@saraautomobiles.com"
                  className="text-sm text-primary-foreground/80 hover:text-secondary transition-colors"
                >
                  sales@saraautomobiles.com
                </a>
              </li>
            </ul>
          </div>

          {/* Working Hours */}
          <div className="space-y-4">
            <h4 className="font-display font-semibold text-lg">Working Hours</h4>
            <ul className="space-y-2">
              <li className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-secondary shrink-0" />
                <div className="text-sm text-primary-foreground/80">
                  <p>Mon - Sat: 9:00 AM - 7:00 PM</p>
                  <p>Sunday: 10:00 AM - 4:00 PM</p>
                </div>
              </li>
            </ul>

            <div className="pt-4">
              <p className="text-xs text-primary-foreground/60">
                ✅ Authorized Eicher Dealership<br />
                ✅ Sales • Service • Genuine Parts
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/10 text-center">
          <p className="text-sm text-primary-foreground/60">
            © {new Date().getFullYear()} Sara Automobiles Pvt. Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
