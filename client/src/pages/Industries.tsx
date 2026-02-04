import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { SectionHeader } from "@/components/SectionHeader";
import { Building2, HeartPulse, ShoppingCart, Banknote, Car, Factory } from "lucide-react";

export default function Industries() {
  const industries = [
    {
      icon: <Banknote className="w-8 h-8" />,
      title: "Finance & Banking",
      desc: "Secure fintech solutions, payment gateways, and blockchain integrations for modern banking."
    },
    {
      icon: <HeartPulse className="w-8 h-8" />,
      title: "Healthcare",
      desc: "HIPAA-compliant telemedicine platforms, EMR systems, and patient engagement apps."
    },
    {
      icon: <ShoppingCart className="w-8 h-8" />,
      title: "Retail & E-commerce",
      desc: "Omnichannel retail experiences, inventory management, and personalized shopping AI."
    },
    {
      icon: <Car className="w-8 h-8" />,
      title: "Automotive",
      desc: "Connected car software, fleet management systems, and smart mobility solutions."
    },
    {
      icon: <Factory className="w-8 h-8" />,
      title: "Manufacturing",
      desc: "IoT implementation, supply chain automation, and predictive maintenance systems."
    },
    {
      icon: <Building2 className="w-8 h-8" />,
      title: "Real Estate",
      desc: "Property management software, virtual tours, and smart building integration."
    }
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />
      
      <section className="bg-slate-900 text-white pt-40 pb-20">
        <div className="container-width text-center">
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">Industries We Serve</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Specialized domain expertise across key sectors to drive targeted innovation.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-width">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((ind) => (
              <div key={ind.title} className="p-8 rounded-2xl border border-border bg-card hover:shadow-lg transition-all duration-300">
                <div className="w-16 h-16 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                  {ind.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3">{ind.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{ind.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
