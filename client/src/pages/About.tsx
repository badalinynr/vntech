import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { SectionHeader } from "@/components/SectionHeader";
import { Check } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />
      
      {/* Hero */}
      <section className="pt-40 pb-20 bg-slate-50 dark:bg-slate-900/50">
        <div className="container-width">
          <SectionHeader 
            label="About Us"
            title="We Are Vinish Technology Services"
            description="A global team of engineers, designers, and strategists dedicated to building the future of enterprise technology."
          />
        </div>
      </section>

      {/* Mission */}
      <section className="section-padding">
        <div className="container-width">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-slate-200 relative">
                 {/* Abstract team image */}
                 <div className="absolute inset-0 bg-gradient-to-br from-primary/80 to-accent/80 mix-blend-multiply" />
                 <img 
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop" 
                    alt="Team meeting" 
                    className="w-full h-full object-cover mix-blend-overlay opacity-80"
                 />
              </div>
            </div>
            <div className="order-1 md:order-2">
              <h3 className="text-3xl font-bold mb-6">Our Mission</h3>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                To empower organizations with transformative technology solutions that drive efficiency, growth, and competitive advantage in a digital-first world.
              </p>
              
              <div className="space-y-4">
                <ValueRow title="Innovation First" desc="We constantly explore new technologies to keep our clients ahead." />
                <ValueRow title="Client Partnership" desc="We work as an extension of your team, not just a vendor." />
                <ValueRow title="Integrity & Transparency" desc="Honest communication and ethical practices in everything we do." />
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}

function ValueRow({ title, desc }: { title: string, desc: string }) {
  return (
    <div className="flex gap-4">
      <div className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0 mt-1">
        <Check className="w-4 h-4" />
      </div>
      <div>
        <h4 className="font-bold text-foreground">{title}</h4>
        <p className="text-muted-foreground text-sm">{desc}</p>
      </div>
    </div>
  );
}
