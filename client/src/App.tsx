import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

// Pages
import Home from "@/pages/Home";
import Services from "@/pages/Services";
import Industries from "@/pages/Industries";
import About from "@/pages/About";
import Careers from "@/pages/Careers";
import Insights from "@/pages/Insights";
import BlogPost from "@/pages/BlogPost";
import Contact from "@/pages/Contact";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      
      {/* Services Dynamic Route */}
      <Route path="/services/:slug" component={Services} />
      
      <Route path="/industries" component={Industries} />
      <Route path="/about" component={About} />
      <Route path="/careers" component={Careers} />
      
      {/* Blog Routes */}
      <Route path="/insights" component={Insights} />
      <Route path="/insights/:slug" component={BlogPost} />
      
      <Route path="/contact" component={Contact} />
      
      {/* Fallback */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
