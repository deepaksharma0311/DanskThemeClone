import React from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, Phone, Mail, Facebook, Instagram } from "lucide-react";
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
    { name: "Priser", href: "/priser" },
    { name: "Kontakt", href: "/kontakt" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex flex-col w-full">
      {/* Top Bar - Hidden on scroll or keep if needed, usually hides on mobile */}
      <div className="bg-primary text-white py-2 px-4 text-xs md:text-sm font-medium hidden md:block">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex gap-6">
             <span className="flex items-center gap-2"><Phone className="w-3 h-3" /> 50 51 51 57</span>
             <span className="flex items-center gap-2"><Mail className="w-3 h-3" /> info@danskfliserens.dk</span>
          </div>
          <div className="flex gap-4">
            <span>Alle hverdage: 08:00 - 16:00</span>
            <div className="flex gap-2">
                <Facebook className="w-4 h-4 cursor-pointer hover:opacity-80"/>
                <Instagram className="w-4 h-4 cursor-pointer hover:opacity-80"/>
            </div>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className={cn(
        "w-full transition-all duration-300 border-b border-white/10",
        isScrolled ? "bg-white shadow-md py-2" : "bg-transparent py-4"
      )}>
        <div className="container mx-auto px-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <a className="flex items-center gap-2">
              {/* Placeholder for actual logo from site */}
              <div className={cn(
                  "font-display font-black text-2xl tracking-tighter uppercase border-2 p-1 px-2",
                  isScrolled ? "text-primary border-primary" : "text-white border-white"
              )}>
                Dansk<span className={isScrolled ? "text-black" : "text-white"}>Fliserens</span>
              </div>
            </a>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href}>
                <a className={cn(
                  "px-3 py-2 text-sm font-bold uppercase tracking-wide transition-colors hover:text-primary",
                  isScrolled ? "text-slate-800" : "text-white"
                )}>
                  {link.name}
                </a>
              </Link>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:flex">
             <Button className={cn(
                 "rounded-none font-bold uppercase tracking-wider px-6",
                 isScrolled ? "bg-primary text-white hover:bg-primary/90" : "bg-white text-primary hover:bg-gray-100"
             )}>
                 Beregn Pris
             </Button>
          </div>

          {/* Mobile Toggle */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className={cn(
                "lg:hidden",
                isScrolled ? "text-slate-900" : "text-white"
              )}>
                <Menu className="h-8 w-8" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px]">
              <div className="flex flex-col gap-6 mt-8">
                <nav className="flex flex-col gap-1">
                  {navLinks.map((link) => (
                    <Link key={link.name} href={link.href}>
                      <a className="text-lg font-bold uppercase py-3 border-b border-slate-100 hover:text-primary transition-colors">
                        {link.name}
                      </a>
                    </Link>
                  ))}
                </nav>
                <Button className="w-full font-bold uppercase">Beregn Pris</Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
