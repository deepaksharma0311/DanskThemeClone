import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  CheckCircle2, 
  Star, 
  Droplets, 
  Home as HomeIcon, 
  ShieldCheck, 
  ArrowRight, 
  Leaf, 
  Quote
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

      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Professionel fliserens" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
        </div>

        <div className="container relative z-10 px-4 pt-20">
          <div className="max-w-2xl text-white space-y-6 animate-in slide-in-from-left-10 duration-700 fade-in">
            <Badge className="bg-primary text-white border-none px-3 py-1 text-sm font-semibold mb-4">
              Årets Algebehandler 2021 + 2022 + 2023
            </Badge>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-tight tracking-tight">
              Danmarks <br />
              <span className="text-primary">gladeste</span> kunder
            </h1>
            
            <p className="text-lg md:text-xl text-slate-200 max-w-xl leading-relaxed">
              Vi er specialister i rens og imprægnering af fliser, tag og facader. 
              Grønne løsninger, exceptionel service og garanti for et flot resultat.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <div className="bg-white p-1 rounded-full flex-1 max-w-md shadow-xl flex">
                <Input 
                  placeholder="Indtast dit postnummer" 
                  className="border-none shadow-none bg-transparent h-12 px-6 text-black placeholder:text-gray-500 focus-visible:ring-0"
                />
                <Button size="lg" className="rounded-full px-8 font-bold h-12 text-base">
                  Beregn pris
                </Button>
              </div>
            </div>

            <div className="pt-8 flex items-center gap-6 text-sm font-medium text-slate-300">
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[1,2,3,4,5].map(i => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <span className="text-white">+1000 anmeldelser</span>
              </div>
              <div className="h-4 w-px bg-white/20" />
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-primary" />
                <span className="text-white">15 års garanti</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-primary py-12 text-white relative z-20 -mt-8 mx-4 md:mx-8 lg:mx-16 rounded-xl shadow-2xl">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-white/10">
            {[
              { label: "Glade kunder", value: "25.000+" },
              { label: "m² renset i 2024", value: "500.000+" },
              { label: "Års erfaring", value: "15+" },
              { label: "Garanti op til", value: "15 år" },
            ].map((stat) => (
              <div key={stat.label} className="p-2">
                <div className="text-3xl md:text-4xl font-display font-bold mb-1">{stat.value}</div>
                <div className="text-primary-foreground/80 text-sm font-medium uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-primary font-bold tracking-wide uppercase text-sm mb-3">Vores Expertise</h2>
            <h3 className="text-4xl font-display font-bold text-slate-900 mb-6">Vi forvandler dine udendørs arealer</h3>
            <p className="text-slate-600 text-lg">
              Vi er Danmarks største aktører indenfor feltet. Vi går ikke på kompromis med vores produkter, 
              og derfor får du et flot vedvarende resultat med garanti.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { 
                title: "Fliserens", 
                desc: "Vi fjerner mos, alger og flisepest effektivt og skånsomt.",
                icon: <HomeIcon className="w-8 h-8 text-primary" />,
                image: tilesImage
              },
              { 
                title: "Algebehandling", 
                desc: "Får effektivt vækst af mos og alger til at visne.",
                icon: <Leaf className="w-8 h-8 text-primary" />,
                image: algaeImage
              },
              { 
                title: "Tagrens", 
                desc: "Få et tag der ser ud som nyt igen med vores rens.",
                icon: <ShieldCheck className="w-8 h-8 text-primary" />,
                image: workerImage
              },
              { 
                title: "Facaderens", 
                desc: "Fjern snavs og belægninger fra din facade.",
                icon: <HomeIcon className="w-8 h-8 text-primary" />,
                image: heroImage
              },
              { 
                title: "Træterrasse", 
                desc: "Vi renser træet så det får sit naturlige udtryk tilbage.",
                icon: <Droplets className="w-8 h-8 text-primary" />,
                image: tilesImage
              },
              { 
                title: "Erhvervsservice", 
                desc: "Professionelle løsninger til virksomheder og foreninger.",
                icon: <CheckCircle2 className="w-8 h-8 text-primary" />,
                image: workerImage
              },
            ].map((service, idx) => (
              <Card key={idx} className="group overflow-hidden border-none shadow-lg hover:shadow-2xl transition-all duration-300">
                <div className="h-48 overflow-hidden relative">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors z-10" />
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute bottom-4 left-4 z-20 bg-white p-3 rounded-lg shadow-md">
                    {service.icon}
                  </div>
                </div>
                <CardContent className="p-6">
                  <h4 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{service.title}</h4>
                  <p className="text-slate-600 mb-4 line-clamp-2">{service.desc}</p>
                  <a href="#" className="inline-flex items-center text-primary font-bold text-sm group-hover:translate-x-2 transition-transform">
                    Læs mere <ArrowRight className="ml-2 w-4 h-4" />
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Guarantee Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 relative">
              <div className="absolute -top-10 -left-10 w-64 h-64 bg-secondary/10 rounded-full blur-3xl" />
              <div className="relative grid grid-cols-2 gap-4">
                <img src={workerImage} className="rounded-2xl shadow-lg w-full h-64 object-cover mt-12" alt="Worker" />
                <img src={heroImage} className="rounded-2xl shadow-lg w-full h-64 object-cover" alt="Cleaning" />
              </div>
              {/* Badge Overlay */}
              <div className="absolute bottom-12 -right-6 bg-white p-6 rounded-xl shadow-xl max-w-xs border-l-4 border-primary">
                <div className="flex gap-1 mb-2">
                  {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />)}
                </div>
                <p className="font-bold text-slate-900">"Fantastisk resultat! Mine fliser ligner nye igen."</p>
                <p className="text-sm text-slate-500 mt-2">- Jette Hansen, Vejle</p>
              </div>
            </div>

            <div className="lg:w-1/2 space-y-8">
              <h2 className="text-4xl font-display font-bold text-slate-900">
                Hvorfor vælge <span className="text-primary">Dansk Fliserens?</span>
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed">
                Vi kombinerer mange års erfaring med markedets bedste udstyr. Vores unikke behandlingsmetoder sikrer, 
                at dine fliser ikke bare bliver rene, men forbliver rene i mange år frem.
              </p>
              
              <div className="space-y-6">
                {[
                  { title: "Miljøvenlige produkter", text: "Vi bruger kun godkendte midler der skåner naturen." },
                  { title: "15 års garanti", text: "Vi står inde for vores arbejde med markedets bedste garanti." },
                  { title: "Landsdækkende service", text: "Vi har lokale teams i hele Danmark, klar til at hjælpe dig." },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="bg-primary/10 p-3 rounded-full h-fit">
                      <CheckCircle2 className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-slate-900">{item.title}</h4>
                      <p className="text-slate-600">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white px-8 mt-4">
                Læs mere om os
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-16">Sådan kommer du i gang</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-white/20 -z-0" />
            
            {[
              { step: "01", title: "Udfyld formular", text: "Beskriv din opgave og få et estimat." },
              { step: "02", title: "Modtag tilbud", text: "Vi sender et skræddersyet tilbud indenfor 24 timer." },
              { step: "03", title: "Udførelse", text: "Vi kommer og forvandler dine fliser når det passer dig." },
            ].map((item) => (
              <div key={item.step} className="relative z-10 flex flex-col items-center">
                <div className="w-24 h-24 rounded-full bg-slate-800 border-4 border-primary flex items-center justify-center text-3xl font-bold mb-6 shadow-[0_0_20px_rgba(34,197,94,0.3)]">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-slate-400 max-w-xs mx-auto">{item.text}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-16">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-white font-bold text-lg px-10 py-6 rounded-full shadow-lg shadow-accent/20 animate-pulse">
              Bestil et uforpligtende tilbud nu
            </Button>
          </div>
        </div>
      </section>
      
      {/* Testimonial/Trustpilot */}
      <section className="py-20 bg-secondary/5">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="bg-[#00b67a] p-2 px-3 rounded text-white font-bold flex items-center gap-1">
              <Star className="fill-white w-5 h-5" /> Trustpilot
            </div>
            <span className="font-bold text-slate-900 text-xl">4.8 / 5</span>
          </div>
          
          <h2 className="text-3xl font-display font-bold mb-12">Hvad siger vores kunder?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: "Michael Jensen", text: "Super professionelt arbejde. Mine fliser har aldrig set så flotte ud. Kan varmt anbefales!", city: "Odense" },
              { name: "Sarah Nielsen", text: "Vi fik renset taget og det pyntede gevaldigt på huset. Flinke medarbejdere og god pris.", city: "København" },
              { name: "Lars Pedersen", text: "Hurtig respons og flot resultat. Dejligt med et firma der holder hvad de lover.", city: "Aarhus" },
            ].map((review, i) => (
              <div key={i} className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 text-left">
                <div className="flex gap-1 mb-4">
                  {[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 text-[#00b67a] fill-[#00b67a]" />)}
                </div>
                <p className="text-slate-600 italic mb-6">"{review.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center font-bold text-slate-500">
                    {review.name[0]}
                  </div>
                  <div>
                    <p className="font-bold text-sm text-slate-900">{review.name}</p>
                    <p className="text-xs text-slate-500">{review.city}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
