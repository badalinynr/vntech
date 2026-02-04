import { useParams } from "wouter";
import { usePost } from "@/hooks/use-content";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Loader2, Calendar, User } from "lucide-react";
import NotFound from "./not-found";
import { format } from "date-fns";

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const { data: post, isLoading } = usePost(slug);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!post) {
    return <NotFound />;
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />
      
      <article className="flex-1">
        {/* Header */}
        <div className="pt-32 pb-16 bg-slate-50 dark:bg-slate-900/50">
          <div className="container-width max-w-4xl">
            <div className="flex gap-4 text-sm text-muted-foreground mb-6">
               <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {format(new Date(post.createdAt || new Date()), "MMMM d, yyyy")}</span>
               <span className="flex items-center gap-1"><User className="w-4 h-4" /> {post.author}</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-bold leading-tight mb-8">
              {post.title}
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
               {post.summary}
            </p>
          </div>
        </div>

        {/* Cover Image */}
        <div className="container-width max-w-5xl -mt-8 mb-16 relative z-10">
           <div className="aspect-[21/9] rounded-2xl overflow-hidden shadow-xl">
              <img 
                 src={post.coverImageUrl} 
                 alt={post.title}
                 className="w-full h-full object-cover"
              />
           </div>
        </div>

        {/* Content */}
        <div className="container-width max-w-3xl mb-24">
          <div 
             className="prose prose-lg dark:prose-invert prose-slate max-w-none"
             dangerouslySetInnerHTML={{ __html: post.content }} // Assuming sanitized HTML content
          />
        </div>
      </article>

      <Footer />
    </div>
  );
}
