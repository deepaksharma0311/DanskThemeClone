import { Facebook, Instagram, Mail, MapPin, Phone, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-gray-400 py-16 font-sans">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="text-white font-display font-bold text-lg uppercase tracking-wider border-l-4 border-primary pl-3">Kontakt Os</h3>
            <ul className="space-y-4 text-sm">
              <li className="space-y-1">
                <strong className="text-white block">Email:</strong>
                <a href="mailto:info@danskfliserens.dk" className="hover:text-primary transition-colors">
                  info@danskfliserens.dk
                </a><br/>
                <a href="mailto:salg@danskfliserens.dk" className="hover:text-primary transition-colors">
                  salg@danskfliserens.dk
                </a>
              </li>
              <li className="space-y-1">
                <strong className="text-white block">Adresse:</strong>
                <span>
                  Helge Nielsens Alle 7b<br />
                  8723 Løsning
                </span>
              </li>
              <li className="space-y-1">
                <strong className="text-white block">CVR:</strong>
                <span>37875716</span>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-6">
             <h3 className="text-white font-display font-bold text-lg uppercase tracking-wider border-l-4 border-primary pl-3">Services</h3>
            <ul className="space-y-2 text-sm">
              {['Fliserens', 'Algebehandling', 'Facaderens', 'Træterrasse', 'Erhverv'].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-white transition-colors block py-1 border-b border-gray-800">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Information */}
          <div className="space-y-6">
             <h3 className="text-white font-display font-bold text-lg uppercase tracking-wider border-l-4 border-primary pl-3">Information</h3>
            <ul className="space-y-2 text-sm">
              {['Kontakt os', 'Åbningstider', 'Ofte stillede spørgsmål', 'Handelsbetingelser', 'Privatliv & Cookies'].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-white transition-colors block py-1 border-b border-gray-800">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Call to Action / Trust */}
          <div className="space-y-6">
            <h3 className="text-white font-display font-bold text-lg uppercase tracking-wider border-l-4 border-primary pl-3">Brug for hjælp?</h3>
            <p className="text-sm leading-relaxed">
              Få hurtigt svar på de mest almindelige spørgsmål i vores FAQ.
            </p>
            <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white w-full uppercase font-bold tracking-wider">
              Se FAQ
            </Button>
            
            <div className="pt-6">
                <img src="https://cdn.trustpilot.net/brand-assets/4.1.0/stars/stars-4.5.svg" alt="Trustpilot" className="h-6 mb-2" />
                <p className="text-xs text-white">Se vores anmeldelser på Trustpilot</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-16 pt-8 text-center text-xs">
          <p>
            Copyright © 2014-2025 Dansk Fliserens ApS. Alle rettigheder forbeholdt.
          </p>
        </div>
      </div>
    </footer>
  );
}
