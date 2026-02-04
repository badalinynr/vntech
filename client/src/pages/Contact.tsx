import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { SectionHeader } from "@/components/SectionHeader";
import { ContactForm } from "@/components/ContactForm";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />
      
      <section className="pt-40 pb-10 bg-slate-900 text-white">
        <div className="container-width text-center">
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">Get in Touch</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Ready to start your next project? We're here to help you navigate your digital transformation.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-width">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div>
              <SectionHeader 
                label="Contact Us"
                title="Let's Discuss Your Needs"
                description="Fill out the form, and our team will get back to you within 24 hours."
              />
              
              <div className="space-y-8 mt-8">
                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Visit Us</h4>
                    <p className="text-muted-foreground">
                      123 Tech Park Boulevard<br />
                      Innovation District, CA 94000
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Email Us</h4>
                    <p className="text-muted-foreground">
                      hello@vinishtech.com<br />
                      support@vinishtech.com
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Call Us</h4>
                    <p className="text-muted-foreground">
                      +1 (555) 123-4567<br />
                      Mon-Fri, 9am - 6pm PST
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="bg-white dark:bg-card p-8 rounded-3xl shadow-lg border border-border">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
      
      {/* Map Placeholder */}
      <section className="h-[400px] w-full bg-slate-200 grayscale relative">
         <div className="absolute inset-0 flex items-center justify-center text-muted-foreground font-semibold">
            Interactive Map Component
         </div>
      </section>

      <Footer />
    </div>
  );
}
