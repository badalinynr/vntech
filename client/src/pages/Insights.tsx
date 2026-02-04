import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { SectionHeader } from "@/components/SectionHeader";
import { usePosts } from "@/hooks/use-content";
import { Loader2, ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function Insights() {
  const { data: posts, isLoading } = usePosts();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />
      
      <section className="pt-40 pb-20 bg-slate-50 dark:bg-slate-900/50">
        <div className="container-width">
          <SectionHeader 
            label="Insights & News"
            title="Thoughts on Technology & Business"
            description="Expert perspectives on the latest trends in software development, AI, and digital transformation."
          />
        </div>
      </section>

      <section className="section-padding">
        <div className="container-width">
          {isLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : posts && posts.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <Link key={post.slug} href={`/insights/${post.slug}`} className="group block">
                  <div className="bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg transition-all h-full flex flex-col">
                    <div className="aspect-video bg-slate-200 overflow-hidden relative">
                        {/* Placeholder for dynamic image if coverImageUrl is missing or invalid, though schema says notNull */}
                        <img 
                            src={post.coverImageUrl || "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80"} 
                            alt={post.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="text-xs font-bold text-primary mb-3 uppercase tracking-wider">
                         Article
                      </div>
                      <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-muted-foreground text-sm line-clamp-3 mb-6 flex-1">
                        {post.summary}
                      </p>
                      <div className="flex items-center text-sm font-medium text-foreground mt-auto">
                        Read Article <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 text-muted-foreground">
              No articles published yet.
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
