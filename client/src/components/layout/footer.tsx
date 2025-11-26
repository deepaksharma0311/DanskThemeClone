import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-200 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Column 1: Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-primary h-10 w-10 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                DF
              </div>
              <span className="font-display font-bold text-xl text-white">
                Dansk Fliserens
              </span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Vi er Danmarks største aktører indenfor fliserens og algebehandling. Vi går ikke på kompromis med kvaliteten og leverer altid et resultat, vi kan stå inde for.
            </p>
            <div className="flex gap-4">
              <Button variant="ghost" size="icon" className="hover:bg-white/10 hover:text-white rounded-full">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:bg-white/10 hover:text-white rounded-full">
                <Instagram className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Column 2: Services */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Vores Services</h3>
            <ul className="space-y-3">
              {['Fliserens', 'Algebehandling', 'Tagrens', 'Facaderens', 'Træterrasse', 'Erhvervsservice'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-slate-400 hover:text-primary transition-colors flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary/50"></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Kontakt Os</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-1" />
                <span className="text-slate-400">
                  Helge Nielsens Alle 7b<br />
                  8723 Løsning
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <a href="tel:50515157" className="text-slate-400 hover:text-white transition-colors">
                  50 51 51 57
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <a href="mailto:info@danskfliserens.dk" className="text-slate-400 hover:text-white transition-colors">
                  info@danskfliserens.dk
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Få et tilbud</h3>
            <p className="text-slate-400 mb-4">
              Tilmeld dig vores nyhedsbrev og få gode råd til vedligeholdelse.
            </p>
            <div className="flex gap-2">
              <Input 
                placeholder="Din email" 
                className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus-visible:ring-primary"
              />
              <Button size="icon" className="bg-primary hover:bg-primary/90 shrink-0">
                <Mail className="h-4 w-4" />
              </Button>
            </div>
            <div className="mt-6 text-sm text-slate-500">
              CVR: 37875716
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            © 2014-2025 Dansk Fliserens ApS. Alle rettigheder forbeholdt.
          </p>
          <div className="flex gap-6 text-sm text-slate-500">
            <a href="#" className="hover:text-white transition-colors">Privatlivspolitik</a>
            <a href="#" className="hover:text-white transition-colors">Handelsbetingelser</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
