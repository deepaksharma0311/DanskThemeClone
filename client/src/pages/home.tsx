import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Check,
  Star, 
  ArrowRight, 
  CheckCircle2,
  Phone
} from "lucide-react";

// Assets
import heroImage from "@assets/generated_images/hero_background_of_a_clean_patio_with_pressure_washer.png";
import workerImage from "@assets/generated_images/worker_cleaning_tiles.png";
import tilesImage from "@assets/generated_images/clean_treated_tiles_close_up.png";
import algaeImage from "@assets/generated_images/algae_treatment_spray.png";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background font-sans">
      <Navbar />

      {/* Hero Section - Matching Exact Layout */}
      <section className="relative h-[80vh] min-h-[700px] flex items-center">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Professionel fliserens" 
            className="w-full h-full object-cover"
          />
          {/* Overlay to darken image for text readability */}
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="container relative z-10 px-4 mx-auto">
          <div className="max-w-3xl">
            <div className="inline-block bg-primary text-white px-4 py-2 font-bold uppercase tracking-wider text-sm mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
              Årets Algebehandler 2021 + 2022
            </div>
            
            <h1 className="text-5xl md:text-7xl font-display font-black text-white leading-[1.1] mb-6 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
              Danmarks <br/>
              gladeste kunder
            </h1>
            
            <p className="text-xl md:text-2xl text-white/90 font-light mb-10 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
              Grønne løsninger, exceptionel service. <br/>
              <span className="font-bold">Over +1000 gode anmeldelser</span>
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white text-lg font-bold px-8 py-7 uppercase tracking-wide rounded-sm">
                Beregn din pris
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 border-white text-white text-lg font-bold px-8 py-7 uppercase tracking-wide rounded-sm backdrop-blur-sm">
                Se Vores Services
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Intro / Stats Section - "Hvorfor vælge Dansk Fliserens?" */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-3">Din sikkerhed for kvalitet</h2>
            <h3 className="text-4xl font-display font-black text-slate-900 mb-6">Hvorfor skal du vælge Dansk Fliserens?</h3>
            <p className="text-slate-600 text-lg">
              Vi er Danmarks største aktører indenfor fliserens og imprægnering.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { number: "0", title: "proaktive ansatte", desc: "Vi er en fleksibel, passioneret og konkurrencedygtig organisation i vækst. Hos os er dine fliser, facader eller tage i de bedste hænder." },
              { number: "0", title: "m2 fliserens i 2025", desc: "Vi er Danmarks største aktører indenfor feltet. Vi går ikke på kompromis med vores produkter, og derfor får du et flot vedvarende resultat med garanti." },
              { number: "0", title: "tage i 2025", desc: "Vi går ind for miljøet, og derfor er vi nogen af de første på markedet, der tilbyder miljørigtig tagbehandlinger til vores kunder." },
            ].map((stat, i) => (
              <div key={i} className="bg-slate-50 p-10 border-b-4 border-primary text-center group hover:-translate-y-2 transition-transform duration-300">
                 {/* Use a placeholder number effect or just the 0 as in the original text */}
                <div className="text-5xl font-black text-primary mb-4 font-display group-hover:scale-110 transition-transform">{stat.number}</div>
                <h4 className="text-xl font-bold uppercase mb-4 text-slate-900">{stat.title}</h4>
                <p className="text-slate-600 leading-relaxed">{stat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid - "Vi er enormt dygtige til:" */}
      <section className="py-24 bg-[#f8f9fa]">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div className="max-w-2xl">
              <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-3">Services hos Dansk Fliserens</h2>
              <h3 className="text-4xl font-display font-black text-slate-900 mb-4">Vi er enormt dygtige til:</h3>
              <p className="text-slate-600 text-lg">Vi er Danmarks største aktører indenfor fliserens og algebehandlinger – som har de gladeste kunder.</p>
            </div>
            <Button variant="link" className="text-primary font-bold uppercase tracking-widest hidden md:block">
              Se alle services <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Fliser", desc: "Fliserens og afrensning af belægninger. Vi fjerner mos, alger og flisepest.", img: tilesImage },
              { title: "Algebehandling", desc: "Får effektivt vækst af mos og alger til at visne – og holder dit hjem flot længere.", img: algaeImage },
              { title: "Træterrasse", desc: "Vi fjerner alger, snavs og belægninger, så træet får sit naturlige udtryk tilbage.", img: heroImage }, // Using hero as placeholder for wood
              { title: "Tag", desc: "Tagrens og algebehandling, der fjerner mos og alger og giver taget et flot, rent udtryk.", img: workerImage },
              { title: "Tagrende", desc: "Vi fjerner blade, snavs og skidt. Vi sikrer fri afløb og forhindrer fugt- og vandskader.", img: heroImage },
              { title: "Facader", desc: "Vi fjerner snavs, mos og belægninger, så facaden fremstår pæn og velholdt.", img: tilesImage },
              { title: "Ukrudt", desc: "Miljøvenlig bekæmpelse af ukrudt, som fjerner ukrudt og holder det væk.", img: algaeImage },
              { title: "Tagmaling", desc: "Vi renser og maler dit tag, så det fremstår som nyt og holder i mange flere år.", img: workerImage },
            ].map((service, idx) => (
              <div key={idx} className="bg-white group cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src={service.img} 
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-bold text-slate-900 mb-2">{service.title}</h4>
                  <p className="text-slate-600 text-sm mb-4">{service.desc}</p>
                  <span className="text-primary font-bold text-xs uppercase tracking-wider flex items-center group-hover:translate-x-2 transition-transform">
                    Læs mere <ArrowRight className="ml-2 h-3 w-3" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detail Section 1: Fliserens */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <span className="text-primary font-bold uppercase tracking-widest text-sm">Bedst anmeldte til fliserens i Danmark</span>
              <h2 className="text-4xl font-display font-black text-slate-900">Fliserens og imprægnering</h2>
              <div className="prose text-slate-600 leading-relaxed">
                <p>
                  Hos Dansk Fliserens ApS tilbyder vi rens og imprægnering af fliser. En fliserens kan gøre underværker for din terrasse, indkørsel m.m. Udover at fjerne alger, mos og flisepest, forlænger det også flisernes levetid.
                </p>
                <p className="mt-4">
                  Med en efterfølgende imprægnering opnår du den bedste beskyttelse. Imprægneringen fungerer som en hinde, der gør fliserne lettere at vedligeholde. Det begrænser algevækst og mos, og i vintermånederne mindsker det risikoen for frostsprængninger.
                </p>
              </div>
              <div className="flex gap-4 pt-4">
                <Button className="bg-primary text-white font-bold uppercase tracking-wide rounded-none px-8 py-6">
                  Læs Mere
                </Button>
                <Button variant="outline" className="border-slate-300 text-slate-900 font-bold uppercase tracking-wide rounded-none px-8 py-6 hover:bg-slate-50">
                  Kontakt Os
                </Button>
              </div>
            </div>
            <div className="relative">
               <div className="grid grid-cols-2 gap-4">
                  <img src={heroImage} className="w-full h-64 object-cover rounded-sm shadow-lg" alt="Before" />
                  <img src={tilesImage} className="w-full h-64 object-cover rounded-sm shadow-lg translate-y-8" alt="After" />
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detail Section 2: Tagrens (Inverted) */}
      <section className="py-20 bg-[#f8f9fa]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative order-2 lg:order-1">
               <div className="grid grid-cols-2 gap-4">
                  <img src={workerImage} className="w-full h-64 object-cover rounded-sm shadow-lg translate-y-8" alt="Roof cleaning" />
                  <img src={heroImage} className="w-full h-64 object-cover rounded-sm shadow-lg" alt="Roof result" />
               </div>
            </div>
            <div className="space-y-6 order-1 lg:order-2">
              <span className="text-primary font-bold uppercase tracking-widest text-sm">Vinder af årets algebehandler 2021 + 2022</span>
              <h2 className="text-4xl font-display font-black text-slate-900">Tagrens og algebehandling af tag</h2>
              <div className="prose text-slate-600 leading-relaxed">
                <p>
                  Vi tilbyder tagrens i to løsninger. Den mest effektive er mekanisk tagrens. Her renses taget grundigt med professionelt udstyr, så det bliver fri for mos og alger, hvorefter det desinficeres.
                </p>
                <p className="mt-4">
                  Vi tilbyder også algebehandling af tag – en mere prisvenlig løsning. Her sprøjtes taget med algemiddel fra jorden, hvorefter vind og vejr gradvist fjerner mos og alger.
                </p>
              </div>
              <div className="flex gap-4 pt-4">
                <Button className="bg-primary text-white font-bold uppercase tracking-wide rounded-none px-8 py-6">
                  Læs Mere
                </Button>
                <Button variant="outline" className="border-slate-300 text-slate-900 font-bold uppercase tracking-wide rounded-none px-8 py-6 hover:bg-slate-50">
                  Kontakt Os
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Steps - "Hvordan kommer vi i gang?" */}
      <section className="py-24 bg-primary text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
             <span className="opacity-80 font-bold uppercase tracking-widest text-sm">Se trin-for-trin-processen</span>
             <h2 className="text-4xl font-display font-black mt-2">Hvordan kommer vi i gang?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { num: "1", title: "Udfyld formular", desc: "Udfyld kontaktformularen med så mange oplysninger som muligt." },
              { num: "2", title: "Modtag tilbud", desc: "Vi kontakter dig og giver et uforpligtende tilbud indenfor 24 timer i hverdagen." },
              { num: "3", title: "Udførelse", desc: "Er du tilfreds med tilbuddet, kommer vi forbi og renser arealet, når det passer dig" },
            ].map((step, i) => (
              <div key={i} className="text-center relative group">
                <div className="w-20 h-20 mx-auto bg-white text-primary rounded-full flex items-center justify-center text-3xl font-black mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  {step.num}
                </div>
                <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                <p className="text-white/80 max-w-xs mx-auto leading-relaxed">{step.desc}</p>
                
                {/* Arrow for decoration (hidden on mobile/last item) */}
                {i < 2 && (
                   <div className="hidden md:block absolute top-10 left-[60%] w-[80%] h-[2px] bg-white/20" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="py-20 bg-white">
         <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-display font-black text-slate-900 mb-12">Vi har hjulpet en lang række glade og tilfredse kunder</h2>
            
            {/* Placeholders for Logos */}
            <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale mb-16">
                {[1,2,3,4,5,6].map(i => (
                    <div key={i} className="h-12 w-32 bg-slate-200 rounded animate-pulse"></div>
                ))}
            </div>

            <div className="bg-slate-50 max-w-4xl mx-auto p-10 rounded-xl border border-slate-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-8">
               <div className="text-left">
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">Klar til et flot resultat?</h3>
                  <p className="text-slate-600">Kontakt os i dag for et uforpligtende tilbud på din opgave.</p>
               </div>
               <div className="flex flex-col sm:flex-row gap-4">
                  <Button className="bg-primary text-white font-bold uppercase px-8 py-6 text-lg">
                     <Phone className="mr-2 h-5 w-5" /> 50 51 51 57
                  </Button>
               </div>
            </div>
         </div>
      </section>

      <Footer />
    </div>
  );
}
