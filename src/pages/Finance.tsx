import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Landmark, FileText, CheckCircle, Clock } from "lucide-react";

const benefits = [
  "Quick processing",
  "Flexible tenure options",
  "Attractive interest rates",
  "Minimum documentation",
  "Multiple finance partners",
  "Doorstep service",
];

const documents = [
  "KYC documents (Aadhaar, PAN)",
  "Business proof / GST registration",
  "Bank statements (6 months)",
  "Income proof (if required)",
  "Address proof",
  "Photographs",
];

const Finance = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-16 md:py-24 hero-gradient text-primary-foreground">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <span className="text-secondary font-medium text-sm uppercase tracking-wider">Easy Finance</span>
              <h1 className="font-display font-bold text-4xl md:text-5xl mt-2 mb-6">
                Finance & Loan Assistance
              </h1>
              <p className="text-primary-foreground/80 text-lg leading-relaxed">
                Buying a new Eicher truck or bus is easier with our finance and loan assistance. We work with multiple leading finance partners to offer flexible EMI options.
              </p>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-16 md:py-24 bg-muted">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-6">
                  Why Choose Our Finance Solutions?
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  We are associated with leading banks and NBFCs to help you get quick loan approvals. Our finance team guides you through the entire process.
                </p>
                <ul className="grid grid-cols-2 gap-4">
                  {benefits.map((benefit) => (
                    <li key={benefit} className="flex items-center gap-2 text-foreground">
                      <CheckCircle className="w-5 h-5 text-secondary shrink-0" />
                      <span className="text-sm">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-card rounded-xl p-8 card-hover">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-lg bg-secondary/10 flex items-center justify-center">
                    <Landmark className="w-7 h-7 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-xl text-foreground">Finance Partners</h3>
                    <p className="text-muted-foreground text-sm">Leading Banks & NBFCs</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between py-3 border-b border-border">
                    <span className="text-muted-foreground">Loan Amount</span>
                    <span className="font-semibold text-foreground">Up to 90% on-road price</span>
                  </div>
                  <div className="flex items-center justify-between py-3 border-b border-border">
                    <span className="text-muted-foreground">Tenure</span>
                    <span className="font-semibold text-foreground">12 to 60 months</span>
                  </div>
                  <div className="flex items-center justify-between py-3 border-b border-border">
                    <span className="text-muted-foreground">Processing</span>
                    <span className="font-semibold text-foreground">24-48 hours</span>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <span className="text-muted-foreground">Interest Rate</span>
                    <span className="font-semibold text-foreground">As per partner</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Documents Required */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <FileText className="w-12 h-12 text-secondary mx-auto mb-4" />
                <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-4">
                  Documents Required
                </h2>
                <p className="text-muted-foreground">
                  Keep these documents ready for a smooth finance process.
                </p>
              </div>
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                {documents.map((doc) => (
                  <div key={doc} className="bg-muted rounded-lg p-4 flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-secondary shrink-0" />
                    <span className="text-foreground text-sm">{doc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 md:py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <Clock className="w-12 h-12 text-secondary mx-auto mb-4" />
            <h2 className="font-display font-bold text-3xl md:text-4xl mb-4">
              Talk to Our Finance Expert
            </h2>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8">
              Get personalized finance advice and find the best EMI plan for your new Eicher vehicle.
            </p>
            <Link to="/contact">
              <Button variant="hero" size="xl">
                Get Finance Assistance
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Finance;
