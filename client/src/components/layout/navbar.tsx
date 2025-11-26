import React from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Phone, Menu, X, ChevronDown } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Fliserens", href: "/fliserens" },
    { name: "Algebehandling", href: "/algebehandling" },
    { name: "Tagrens", href: "/tagrens" },
    { name: "Facaderens", href: "/facaderens" },
    { name: "Erhverv", href: "/erhverv" },
    { name: "Om os", href: "/om-os" },
    { name: "Kontakt", href: "/kontakt" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-md py-2"
          : "bg-transparent py-4 lg:py-6"
      )}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/">
          <a className="flex items-center gap-2 group">
            <div className="bg-primary h-10 w-10 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg group-hover:scale-105 transition-transform">
              DF
            </div>
            <span className={cn(
              "font-display font-bold text-xl tracking-tight",
              isScrolled ? "text-foreground" : "text-white drop-shadow-md"
            )}>
              Dansk Fliserens
            </span>
          </a>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.href}>
              <a className={cn(
                "px-4 py-2 rounded-md text-sm font-semibold transition-colors hover:bg-white/10",
                isScrolled ? "text-foreground hover:bg-black/5" : "text-white"
              )}>
                {link.name}
              </a>
            </Link>
          ))}
        </nav>

        {/* CTA & Mobile Toggle */}
        <div className="flex items-center gap-4">
          <div className="hidden md:flex flex-col items-end text-right mr-2">
            <span className={cn(
              "text-xs font-medium opacity-90",
              isScrolled ? "text-muted-foreground" : "text-white/90"
            )}>
              Ring til os alle dage
            </span>
            <a href="tel:50515157" className={cn(
              "font-display font-bold text-lg leading-none hover:text-accent transition-colors",
              isScrolled ? "text-primary" : "text-white"
            )}>
              50 51 51 57
            </a>
          </div>
          
          <Button size="lg" className="bg-accent hover:bg-accent/90 text-white font-bold shadow-lg hidden sm:flex rounded-full">
            Få et tilbud
          </Button>

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className={cn(
                "lg:hidden",
                isScrolled ? "text-foreground" : "text-white"
              )}>
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col gap-8 mt-8">
                <nav className="flex flex-col gap-2">
                  {navLinks.map((link) => (
                    <Link key={link.name} href={link.href}>
                      <a className="text-lg font-semibold py-3 border-b border-border hover:text-primary transition-colors">
                        {link.name}
                      </a>
                    </Link>
                  ))}
                </nav>
                <div className="bg-muted p-6 rounded-xl">
                  <h4 className="font-bold mb-2">Kundeservice</h4>
                  <p className="text-muted-foreground text-sm mb-4">Har du spørgsmål? Vi sidder klar ved telefonen.</p>
                  <Button className="w-full gap-2" size="lg">
                    <Phone className="h-4 w-4" /> 50 51 51 57
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
