import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

const services = [
  {
    title: "Software Development",
    href: "/services/software-dev",
    description: "Custom enterprise software built for scale and security.",
  },
  {
    title: "Web Applications",
    href: "/services/web-apps",
    description: "Responsive, modern web apps using the latest frameworks.",
  },
  {
    title: "Mobile Solutions",
    href: "/services/mobile",
    description: "Native and cross-platform mobile experiences.",
  },
  {
    title: "AI & Data Analytics",
    href: "/services/ai-data",
    description: "Transform your raw data into actionable business intelligence.",
  },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300 border-b",
        isScrolled
          ? "bg-background/95 backdrop-blur-md border-border py-3 shadow-sm"
          : "bg-transparent border-transparent py-5"
      )}
    >
      <div className="container-width flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 z-50">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold text-xl font-display">
            V
          </div>
          <span className="text-xl font-bold font-display tracking-tight text-foreground hidden sm:block">
            Vinish Tech
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-6">
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <Link href="/" className={navigationMenuTriggerStyle()}>
                  Home
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuTrigger>Services</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                    {services.map((service) => (
                      <li key={service.title}>
                        <NavigationMenuLink asChild>
                          <Link
                            href={service.href}
                            className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent/10 hover:text-accent-foreground focus:bg-accent/10 focus:text-accent-foreground"
                          >
                            <div className="text-sm font-medium leading-none mb-2 text-foreground">
                              {service.title}
                            </div>
                            <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                              {service.description}
                            </p>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="/industries" className={navigationMenuTriggerStyle()}>
                  Industries
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="/about" className={navigationMenuTriggerStyle()}>
                  About Us
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="/insights" className={navigationMenuTriggerStyle()}>
                  Insights
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link href="/careers" className={navigationMenuTriggerStyle()}>
                  Careers
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* CTA Button */}
        <div className="hidden lg:block">
          <Link href="/contact">
            <Button className="font-semibold px-6">
              Contact Us <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>

        {/* Mobile Menu */}
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <Button variant="ghost" size="icon">
              <Menu className="w-6 h-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] sm:w-[400px] flex flex-col pt-12">
            <nav className="flex flex-col gap-6">
              <Link href="/" onClick={() => setMobileOpen(false)} className="text-lg font-medium hover:text-primary">
                Home
              </Link>
              
              <div className="flex flex-col gap-3">
                <span className="text-lg font-medium text-muted-foreground">Services</span>
                {services.map(s => (
                  <Link 
                    key={s.href} 
                    href={s.href} 
                    onClick={() => setMobileOpen(false)}
                    className="pl-4 text-base text-foreground/80 hover:text-primary border-l-2 border-border hover:border-primary transition-colors"
                  >
                    {s.title}
                  </Link>
                ))}
              </div>

              <Link href="/industries" onClick={() => setMobileOpen(false)} className="text-lg font-medium hover:text-primary">
                Industries
              </Link>
              <Link href="/about" onClick={() => setMobileOpen(false)} className="text-lg font-medium hover:text-primary">
                About Us
              </Link>
              <Link href="/insights" onClick={() => setMobileOpen(false)} className="text-lg font-medium hover:text-primary">
                Insights
              </Link>
              <Link href="/careers" onClick={() => setMobileOpen(false)} className="text-lg font-medium hover:text-primary">
                Careers
              </Link>
              
              <div className="mt-8">
                <Link href="/contact" onClick={() => setMobileOpen(false)}>
                  <Button className="w-full text-lg h-12">Get in Touch</Button>
                </Link>
              </div>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
