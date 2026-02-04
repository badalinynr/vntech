import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { SectionHeader } from "@/components/SectionHeader";
import { Button } from "@/components/ui/button";
import { useJobs } from "@/hooks/use-content";
import { Briefcase, MapPin, Clock, Loader2 } from "lucide-react";
import { Link } from "wouter";

export default function Careers() {
  const { data: jobs, isLoading } = useJobs();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />
      
      <section className="bg-primary text-primary-foreground pt-40 pb-24">
        <div className="container-width text-center">
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">Join Our Team</h1>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-10">
            Build the future with us. We're looking for passionate problem solvers.
          </p>
          <Button size="lg" variant="secondary" className="font-bold">
            View Open Roles
          </Button>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-width">
          <SectionHeader 
            label="Open Positions"
            title="Find Your Next Role"
            centered
          />

          <div className="max-w-4xl mx-auto mt-12">
            {isLoading ? (
              <div className="flex justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
              </div>
            ) : jobs && jobs.length > 0 ? (
              <div className="space-y-4">
                {jobs.map((job) => (
                  <div key={job.id} className="group p-6 rounded-xl border border-border bg-card hover:border-primary/50 transition-all flex flex-col sm:flex-row gap-6 justify-between items-start sm:items-center">
                    <div>
                      <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{job.title}</h3>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1"><Briefcase className="w-4 h-4" /> {job.department}</span>
                        <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {job.location}</span>
                        <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {job.type}</span>
                      </div>
                    </div>
                    <Button>Apply Now</Button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 p-8 border border-dashed rounded-xl bg-slate-50">
                <p className="text-muted-foreground">No open positions at the moment. Check back soon!</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
