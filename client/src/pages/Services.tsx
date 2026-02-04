import { useParams } from "wouter";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { SectionHeader } from "@/components/SectionHeader";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import NotFound from "./not-found";

const servicesData = {
  "software-dev": {
    title: "Custom Software Development",
    heroDescription: "Scalable, secure, and high-performance software solutions tailored to your unique business requirements.",
    benefits: [
      "Microservices Architecture", 
      "Cloud-Native Development", 
      "Legacy System Modernization", 
      "API Integration & Development"
    ],
    tech: ["Java", ".NET Core", "Python", "Node.js", "PostgreSQL", "Docker", "Kubernetes"],
    color: "bg-blue-600"
  },
  "web-apps": {
    title: "Web Application Development",
    heroDescription: "Responsive, engaging, and robust web applications that deliver exceptional user experiences across all devices.",
    benefits: [
      "Single Page Applications (SPA)",
      "Progressive Web Apps (PWA)",
      "E-commerce Solutions",
      "SaaS Platform Development"
    ],
    tech: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vue.js", "GraphQL"],
    color: "bg-indigo-600"
  },
  "mobile": {
    title: "Mobile App Development",
    heroDescription: "Native and cross-platform mobile solutions that connect you with your customers wherever they are.",
    benefits: [
      "iOS & Android Native Apps",
      "Cross-Platform (React Native/Flutter)",
      "Enterprise Mobility Solutions",
      "Mobile UI/UX Design"
    ],
    tech: ["Swift", "Kotlin", "React Native", "Flutter", "Firebase"],
    color: "bg-purple-600"
  },
  "ai-data": {
    title: "AI & Data Analytics",
    heroDescription: "Unlock the power of your data with advanced analytics, machine learning, and artificial intelligence solutions.",
    benefits: [
      "Predictive Analytics",
      "Machine Learning Models",
      "Business Intelligence Dashboards",
      "Data Warehousing & ETL"
    ],
    tech: ["Python", "TensorFlow", "PyTorch", "Snowflake", "PowerBI", "Tableau"],
    color: "bg-teal-600"
  }
};

export default function Services() {
  const { slug } = useParams<{ slug: string }>();
  
  // Handle consulting/cloud generic fallback or specific
  const service = servicesData[slug as keyof typeof servicesData];

  if (!service) {
    if (slug === "consulting" || slug === "cloud") {
        // Fallback for demo purposes
        return (
            <div className="min-h-screen flex flex-col">
                <Navigation />
                <div className="flex-1 flex items-center justify-center">
                    <div className="text-center">
                        <h1 className="text-4xl font-bold mb-4">Coming Soon</h1>
                        <p className="text-muted-foreground mb-8">This service page is under construction.</p>
                        <Link href="/"><Button>Back Home</Button></Link>
                    </div>
                </div>
                <Footer />
            </div>
        );
    }
    return <NotFound />;
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />
      
      {/* Hero */}
      <section className="bg-slate-950 text-white pt-40 pb-24 relative overflow-hidden">
         <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center" />
         <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
         
         <div className="container-width relative z-10">
            <span className="inline-block px-3 py-1 rounded-full bg-primary/20 text-primary-foreground text-sm font-semibold mb-6 border border-primary/30">
               Premium Service
            </span>
            <h1 className="font-display text-5xl md:text-7xl font-bold mb-6 max-w-4xl">
               {service.title}
            </h1>
            <p className="text-xl text-slate-300 max-w-2xl leading-relaxed mb-10">
               {service.heroDescription}
            </p>
            <div className="flex gap-4">
               <Link href="/contact">
                  <Button size="lg" className="h-14 px-8 text-lg rounded-full">
                     Discuss Your Project
                  </Button>
               </Link>
            </div>
         </div>
      </section>

      {/* Main Content */}
      <section className="section-padding">
         <div className="container-width">
            <div className="grid lg:grid-cols-2 gap-16">
               {/* Left Column: Benefits */}
               <div>
                  <SectionHeader 
                     label="Deliverables"
                     title="What We Deliver"
                     description="Our comprehensive approach ensures every aspect of your project is handled with precision and care."
                  />
                  
                  <div className="grid sm:grid-cols-2 gap-6 mt-8">
                     {service.benefits.map((benefit, i) => (
                        <div key={i} className="flex gap-3 items-start p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-border">
                           <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                           <span className="font-semibold text-foreground">{benefit}</span>
                        </div>
                     ))}
                  </div>
               </div>

               {/* Right Column: Process/Tech */}
               <div>
                  <div className="bg-slate-50 dark:bg-slate-900 rounded-2xl p-8 md:p-10 border border-border shadow-sm">
                     <h3 className="text-2xl font-bold mb-6">Technologies We Use</h3>
                     <p className="text-muted-foreground mb-8">
                        We leverage the latest frameworks and tools to ensure your solution is future-proof, secure, and scalable.
                     </p>
                     
                     <div className="flex flex-wrap gap-3">
                        {service.tech.map((tech) => (
                           <span key={tech} className="px-4 py-2 rounded-full bg-white dark:bg-slate-800 border border-border font-medium text-sm text-foreground shadow-sm">
                              {tech}
                           </span>
                        ))}
                     </div>

                     <div className="mt-10 pt-10 border-t border-border">
                        <h4 className="font-bold text-lg mb-4">Ready to start?</h4>
                        <Link href="/contact" className="flex items-center text-primary font-semibold hover:gap-2 transition-all">
                           Book a free technical consultation <ArrowRight className="ml-2 w-5 h-5" />
                        </Link>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary/5">
         <div className="container-width text-center">
            <h2 className="text-3xl font-bold mb-6">Need a custom solution?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
               Our team specializes in solving complex engineering challenges. If you don't see exactly what you're looking for, let's talk.
            </p>
            <Link href="/contact">
               <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                  Get in Touch
               </Button>
            </Link>
         </div>
      </section>

      <Footer />
    </div>
  );
}
