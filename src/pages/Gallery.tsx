import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import heavyTruckImage from "@/assets/heavy-truck.jpg";
import lightTruckImage from "@/assets/light-truck.jpg";
import tipperTruckImage from "@/assets/tipper-truck.jpg";
import busImage from "@/assets/bus-school.jpg";
import heroImage from "@/assets/hero-truck.jpg";

const galleryImages = [
  { src: heroImage, caption: "Eicher Pro Series Truck - Ready for Delivery" },
  { src: heavyTruckImage, caption: "Heavy Duty Long Haul Truck on Highway" },
  { src: lightTruckImage, caption: "Light Duty Truck for City Distribution" },
  { src: tipperTruckImage, caption: "Tipper Truck at Construction Site" },
  { src: busImage, caption: "Eicher School Bus - Safety First" },
];

const Gallery = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-16 md:py-24 hero-gradient text-primary-foreground">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <span className="text-secondary font-medium text-sm uppercase tracking-wider">Our Gallery</span>
              <h1 className="font-display font-bold text-4xl md:text-5xl mt-2 mb-6">
                Our Gallery
              </h1>
              <p className="text-primary-foreground/80 text-lg leading-relaxed">
                Take a look at our showroom, workshop, vehicle deliveries and customer moments.
              </p>
            </div>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-16 md:py-24 bg-muted">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {galleryImages.map((image, index) => (
                <div
                  key={index}
                  className="group relative overflow-hidden rounded-xl bg-card card-hover"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={image.src}
                      alt={image.caption}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-primary-foreground text-sm font-medium">
                      {image.caption}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <p className="text-muted-foreground">
                More photos coming soon! Follow us on social media for latest updates.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Gallery;
