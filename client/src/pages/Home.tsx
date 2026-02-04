import { Button } from "@/components/ui/button";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { SectionHeader } from "@/components/SectionHeader";
import { ArrowRight, Code, Layout, Smartphone, Database, Globe, Shield } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Background Abstract Shapes */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-primary/5 blur-[100px]" />
          <div className="absolute top-[40%] -left-[10%] w-[40%] h-[40%] rounded-full bg-accent/5 blur-[80px]" />
        </div>

        <div className="container-width relative z-10">
          <div className="max-w-4xl">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="font-display font-extrabold text-5xl md:text-7xl tracking-tight text-foreground mb-6"
            >
              Building the <span className="text-gradient">Digital Future</span> for Enterprise
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl md:text-2xl text-muted-foreground mb-10 leading-relaxed max-w-2xl"
            >
              We transform complex business challenges into elegant, scalable technology solutions. 
              Partner with Vinish Tech to accelerate your digital evolution.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link href="/contact">
                <Button size="lg" className="text-lg px-8 h-14 rounded-full">
                  Start a Project <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/services/software-dev">
                <Button size="lg" variant="outline" className="text-lg px-8 h-14 rounded-full border-2">
                  Explore Services
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-slate-50 dark:bg-slate-900/50">
        <div className="container-width">
          <SectionHeader 
            label="Our Expertise"
            title="Comprehensive Technology Solutions"
            description="End-to-end development services tailored to your specific industry needs."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceCard 
              icon={<Code className="w-8 h-8 text-primary" />}
              title="Custom Software"
              description="Enterprise-grade software architecture built for scale, security, and performance."
              href="/services/software-dev"
            />
            <ServiceCard 
              icon={<Layout className="w-8 h-8 text-primary" />}
              title="Web Applications"
              description="Modern, responsive web applications using React, Next.js, and cloud-native technologies."
              href="/services/web-apps"
            />
            <ServiceCard 
              icon={<Smartphone className="w-8 h-8 text-primary" />}
              title="Mobile Development"
              description="Native iOS/Android and cross-platform solutions that deliver exceptional user experiences."
              href="/services/mobile"
            />
            <ServiceCard 
              icon={<Database className="w-8 h-8 text-primary" />}
              title="Data & AI"
              description="Transform raw data into actionable insights with advanced analytics and machine learning."
              href="/services/ai-data"
            />
            <ServiceCard 
              icon={<Globe className="w-8 h-8 text-primary" />}
              title="Digital Transformation"
              description="Strategic consulting to modernize legacy systems and optimize business processes."
              href="/services/consulting"
            />
            <ServiceCard 
              icon={<Shield className="w-8 h-8 text-primary" />}
              title="Cloud & Security"
              description="Secure cloud infrastructure design, migration, and DevOps automation."
              href="/services/cloud"
            />
          </div>
        </div>
      </section>

      {/* Stats/Trust Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container-width">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <Stat number="10+" label="Years Experience" />
            <Stat number="500+" label="Projects Delivered" />
            <Stat number="50+" label="Enterprise Clients" />
            <Stat number="98%" label="Client Retention" />
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding">
        <div className="container-width">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeader 
                label="Why Vinish Tech"
                title="Engineering Excellence Meets Business Strategy"
                description="We don't just write code; we solve business problems. Our team integrates seamlessly with yours to deliver value from day one."
                className="mb-8"
              />
              
              <div className="space-y-6">
                <FeatureRow title="Agile Methodology" description="Rapid iteration and continuous delivery ensure you see progress immediately." />
                <FeatureRow title="Top 1% Talent" description="Our engineers are vetted experts with deep domain knowledge." />
                <FeatureRow title="Scalable Architecture" description="Systems built to grow with your business, not hold it back." />
              </div>
            </div>
            
            <div className="relative">
              {/* Abstract visual representation of tech */}
              <div className="aspect-square rounded-2xl overflow-hidden bg-slate-100 relative">
                 {/* Unsplash image: Technology / Code / Abstract */}
                 {/* <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1000&auto=format&fit=crop" alt="Team collaborating" className="object-cover w-full h-full" /> */}
                 <div className="absolute inset-0 bg-gradient-to-br from-slate-200 to-slate-100 dark:from-slate-800 dark:to-slate-900 flex items-center justify-center">
                    <div className="grid grid-cols-2 gap-4 p-8 w-full h-full">
                       <div className="bg-white/50 dark:bg-white/5 rounded-xl shadow-sm backdrop-blur-sm animate-pulse" />
                       <div className="bg-primary/10 rounded-xl shadow-sm backdrop-blur-sm mt-8" />
                       <div className="bg-accent/10 rounded-xl shadow-sm backdrop-blur-sm mb-8" />
                       <div className="bg-white/50 dark:bg-white/5 rounded-xl shadow-sm backdrop-blur-sm animate-pulse delay-75" />
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center opacity-10" />
        <div className="container-width relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-6">Ready to Innovate?</h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-10">
            Let's discuss how our technology solutions can drive your business forward.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100 text-lg px-8 h-14 rounded-full">
              Schedule a Consultation
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function ServiceCard({ icon, title, description, href }: { icon: React.ReactNode, title: string, description: string, href: string }) {
  return (
    <Link href={href} className="group block h-full">
      <div className="h-full p-8 rounded-2xl bg-white dark:bg-slate-900 border border-border shadow-sm hover:shadow-xl hover:border-primary/20 transition-all duration-300 hover:-translate-y-1">
        <div className="mb-6 p-3 bg-primary/5 rounded-xl inline-block group-hover:bg-primary/10 transition-colors">
          {icon}
        </div>
        <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">
          {description}
        </p>
        <div className="mt-6 flex items-center text-primary font-medium text-sm group-hover:translate-x-1 transition-transform">
          Learn more <ArrowRight className="ml-1 w-4 h-4" />
        </div>
      </div>
    </Link>
  );
}

function Stat({ number, label }: { number: string, label: string }) {
  return (
    <div className="p-4">
      <div className="text-4xl md:text-5xl font-bold mb-2">{number}</div>
      <div className="text-primary-foreground/80 font-medium">{label}</div>
    </div>
  );
}

function FeatureRow({ title, description }: { title: string, description: string }) {
  return (
    <div className="flex gap-4">
      <div className="mt-1">
        <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
          <div className="w-2.5 h-2.5 rounded-full bg-primary" />
        </div>
      </div>
      <div>
        <h4 className="text-lg font-bold mb-1">{title}</h4>
        <p className="text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}
