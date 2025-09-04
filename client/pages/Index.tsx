import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ChevronDown, Mail, Facebook, Instagram, Star, Home, Store, Users, BookOpen, Zap, Menu, Truck, Shield, Clock, MapPin, Phone, ArrowRight, Play, Award, CheckCircle, Globe, Wrench, BarChart3, HeadphonesIcon, X, ChevronUp } from 'lucide-react';

export default function Index() {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedService, setSelectedService] = useState<number | null>(null);
  const [showPrivacyPolicy, setShowPrivacyPolicy] = useState(false);
  const [showTermsOfUse, setShowTermsOfUse] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Back to top functionality
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const galleryImages = [
    {
      url: "https://images.pexels.com/photos/13961751/pexels-photo-13961751.jpeg",
      title: "Organizacija parking prostora",
      description: "Profesionalna organizacija i upravljanje parking mestima sa naprednim sistemima nadzora"
    },
    {
      url: "https://images.pexels.com/photos/2800121/pexels-photo-2800121.jpeg",
      title: "Bezbednosni sistemi",
      description: "Napredni bezbednosni i nadzorni sistemi za maksimalnu sigurnost vozila"
    },
    {
      url: "https://images.pexels.com/photos/6169056/pexels-photo-6169056.jpeg",
      title: "Dodatne usluge",
      description: "Profesionalne dodatne usluge sa sertifikovanim specijalistima"
    },
    {
      url: "https://images.pexels.com/photos/1600757/pexels-photo-1600757.jpeg",
      title: "24/7 rad",
      description: "Neprekidne parking usluge i korisnička podrška tokom celog dana"
    },
    {
      url: "https://images.pexels.com/photos/93398/pexels-photo-93398.jpeg",
      title: "Dugotrajno parkiranje",
      description: "Dugoročne parking usluge sa GPS praćenjem i sigurnošću"
    },
    {
      url: "https://images.pexels.com/photos/7756838/pexels-photo-7756838.jpeg",
      title: "Profesionalno osoblje",
      description: "Iskusno i sertifikovano osoblje sa izvrsnim bezbednosnim rekordom"
    }
  ];

  const services = [
    {
      icon: <Shield className="h-8 w-8 text-white" />,
      title: "Bezbedni parking",
      description: "Potpuno siguran parking za kamione sa video nadzorom 24/7 i profesionalnim obezbeđenjem.",
      features: ["Video nadzor 24/7", "Ograđen prostor", "Kontrola pristupa", "Osvetljenje tokom noći"],
      gradient: "from-blue-500 to-cyan-500",
      detailedDescription: `
        Naš bezbedni parking za kamione predstavlja vrhunac moderne sigurnosti u transportnoj industriji.
        Kompletan sistem video nadzora pokriva svaki ugao našeg objekta, sa infracrvenim kamerama za noćni vid
        i HD rezolucijom za jasnu identifikaciju. Profesionalno osoblje za obezbeđenje radi u smenama 24/7,
        obezbeđujući konstantnu kontrolu i monitoring.

        Parking je u potpunosti ograđen sa dvostrukim sigurnosnim ogradom, kontrolisanim pristupnim kapijama
        i elektronskim sistemom pristupa. Svako vozilo se registruje pri ulasku i izlasku,
        a vozači dobijaju jedinstvene pristupne kodove. LED osvetljenje osigurava odličnu vidljivost tokom noći.

        Naš sigurnosni protokol uključuje redovne obhode, alarmne sisteme povezane sa lokalnom policijom,
        i hitnu intervenciju u slučaju bilo kakvih nepravilnosti. Pružamo potpunu sigurnost za vaš kamion i teret.
      `
    },
    {
      icon: <Truck className="h-8 w-8 text-white" />,
      title: "Parking za sve tipove vozila",
      description: "Prostrani parking sa mestima prilagođenim za sve tipove kamiona i prikolica.",
      features: ["Velika parking mesta", "Manevarski prostor", "Prikolice dozvoljene", "Lako parkiranje"],
      gradient: "from-green-500 to-emerald-500",
      detailedDescription: `
        Naš parking kompleks je dizajniran da zadovolji potrebe svih tipova komercijalnih vozila.
        Parking mesta su dimenzionisana prema evropskim standardima za teška vozila,
        sa dodatnim prostom za manevriranje i bezbednost.

        Prihvatamo sve tipove kamiona: solo kamione, kamione sa prikolicama, mega trailere,
        autodizalice, specijalna vozila i kombinovani transport. Svako parking mesto je
        označeno sa jasnim granicama i numeracijom za laku navigaciju.

        Naše pristupne rute su optimizovane za teška vozila, sa širokim ulazima,
        bez ostrih krivina i sa dovoljno prostora za razvrtanje. Asfaltni parking
        sa drenažnim sistemom osigurava stabilnost vozila u svim vremenskim uslovima.

        Specijalna mesta su rezervisana za vozila sa opasnm materijama, sa dodatnim
        sigurnosnim merama i povećanim rastojanjem između vozila.
      `
    },
    {
      icon: <Clock className="h-8 w-8 text-white" />,
      title: "24/7 dostupnost",
      description: "Parking je dostupan 24 sata dnevno, 7 dana u nedelji za maksimalnu fleksibilnost.",
      features: ["Non-stop pristup", "Noćni parking", "Vikend usluge", "Brza rezervacija"],
      gradient: "from-purple-500 to-pink-500",
      detailedDescription: `
        Razumemo da transportna industrija ne poznaje radne sate, zato smo otvoreni
        24 sata dnevno, 365 dana u godini. Naš automatizovani sistem pristupa omogućava
        vozačima da uđu i izađu sa parkinga u bilo koje doba dana ili noći.

        Tokom noćnih sati, naš parking je u potpunosti osvetljen LED sistemom,
        sa pojačanim bezbednosnim merama i redovnim obhodima. Noćni parking uključuje
        dodatne usluge kao što su grijanje tokom zime i klimatizovani prostori za odmor.

        Vikendima i praznicima radimo u punom kapacitetu, pružajući iste usluge kao
        i radnim danima. Naš online sistem rezervacija dostupan je 24/7, omogućavajući
        vozačima da rezervišu mesto unapred iz bilo koje lokacije.

        Hitne situacije se rešavaju trenutno, sa dostupnim kontakt telefonom 24/7
        i brzim odzivom našeg tima za podr��ku.
      `
    },
    {
      icon: <MapPin className="h-8 w-8 text-white" />,
      title: "Idealna lokacija",
      description: "Strategijski pozicioniran u centru Kragujevca sa lakim pristupom glavnim putevima.",
      features: ["Blizu autoput", "Centar grada", "Lak pristup", "GPS koordinate"],
      gradient: "from-orange-500 to-red-500",
      detailedDescription: `
        Naš parking kompleks se nalazi na izuzetno strategijskoj lokaciji u Kragujevcu,
        na Kraljevačkog Bataljona 40, koja omogućava brz i direktan pristup svim
        glavnim saobraćajnicama i autoputa.

        Udaljenost od autoputului E-75 (Beograd-Niš) je samo 5 minuta vožnje,
        što čini našu lokaciju idealnom za međunarodni transport. Blizina centra
        grada omogućava vozačima lak pristup restoranima, prodavnicama, bankama i
        drugim potrebnim uslugama.

        GPS koordinate: 44.0156° S, 20.9097° I - lako se pronalazi u svim navigacionim
        sistemima. Jasno označena saobraćajna signalizacija vodi direktno do našeg ulaza.

        Parking je dostupan iz više pravaca, sa širokim pristupnim putevima koji
        omogućavaju lako manevriranje i velikim vozilima. Blizina železničke stanice
        i autobusoke stanice pruža dodatne opcije za kombinovani transport.
      `
    },
    {
      icon: <Wrench className="h-8 w-8 text-white" />,
      title: "Dodatne usluge",
      description: "Kompletne dodatne usluge za kamione uključujući osnovni servis i snabdevanje.",
      features: ["Osnovno održavanje", "Punjenje goriva", "Pranje vozila", "Tehnička pomoć"],
      gradient: "from-indigo-500 to-purple-500",
      detailedDescription: `
        Pored osnovnog parkinga, nudimo širok spektar dodatnih usluga koje čine
        boravak vaših vozila kompletnim i produktivnim. Naš servisni centar je
        opremljen najsavremenijom opremom za osnovno održavanje kamiona.

        Usluge osnovnog održavanja uključuju: izmenu ulja i filtera, kontrolu pneumatika,
        proveru kočnica, dopunu tečnosti, testiranje baterije i osnovnu dijagnostiku.
        Kvalifikovani mehaničari rade sa svim tipovima vozila i proizvođača.

        Pumpa za gorivo sa diesel gorivom Euro 6 standarda dostupna je 24/7,
        sa mogućnošću plaćanja karticama ili gotovinom. Vozila za pranje kamiona
        uključuju višefazno pranje, vosak i unutrašnje čišćenje kabine.

        Tehnička pomoć je dostupna za hitne popravke, dijagnostiku kvarova,
        vuču vozila i hitno snabdevanje rezervnim delovima. Naš tim ima iskustvo
        sa svim evropskim i američkim kamionima.

        Dodatno nudimo: punjenje klima uređaja, geometriju, balansiranje točkova,
        i servis ABS sistema.
      `
    },
    {
      icon: <HeadphonesIcon className="h-8 w-8 text-white" />,
      title: "Korisnička podrška",
      description: "Profesionalna podrška i pomoć vozačima u svakom trenutku tokom boravka.",
      features: ["24/7 podrška", "Brza pomoć", "Informacije", "Rezervacije"],
      gradient: "from-teal-500 to-cyan-500",
      detailedDescription: `
        Naš tim korisničke podrške je srce našeg servisa, posvećen pružanju
        izuzetnog iskustva svakom vozaču koji koristi naše usluge. Tim se sastoji
        od iskusnih profesionalaca koji govore multiple jezike i razumeju specifične
        potrebe međunarodnog transporta.

        24/7 podrška je dostupna preko telefona, email-a, live chat-a na našem website-u
        i mobile aplikacije. Naši operateri mogu da pomognu sa rezervacijama,
        izmenom termina, specijalnim zahtevima i hitnim situacijama.

        Brza pomoć uključuje tehničku podršku, informacije o saobraćaju, preporuke
        za rute, vremenske prognoze, i koordinaciju sa drugim servisima u regionu.
        Naš informacioni centar se redovno ažurira sa najnovijim informacijama
        relevantnim za vozače.

        Personalizovana usluga uključuje specijalne aranžmane za stalne klijente,
        fleksibilne opcije plaćanja, i prilagođavanje usluga specifičnim potrebama
        transport kompanija. Naš cilj je da budemo vaš pouzdan partner na svakom putovanju.
      `
    }
  ];

  return (
    <>
      {/* Optimized Background */}
      <div className="fixed inset-0 -z-50 overflow-hidden">
        {/* Base gradient with logo colors */}
        <div className="absolute inset-0 bg-gradient-to-br from-red-900/40 via-black/80 to-gray-900/60"></div>

        {/* Subtle accent */}
        <div className="absolute inset-0 bg-gradient-to-tr from-red-600/10 via-transparent to-red-800/20 animate-gradient-shift"></div>

        {/* Simplified floating elements for mobile performance */}
        <div className="absolute top-0 left-0 w-full h-full hidden md:block">
          <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-gradient-to-r from-red-500/10 to-transparent rounded-full blur-2xl animate-background-flow"></div>
          <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-gradient-to-l from-white/5 to-transparent rounded-full blur-2xl animate-background-flow"></div>
        </div>
      </div>

    <div className="min-h-screen relative">
      {/* Hero Section */}
      <section className="min-h-screen relative overflow-hidden border-0 outline-0">
        
        {/* Content */}
        <div className="relative z-10 min-h-screen">
          {/* Navigation */}
          <nav className="flex items-center justify-between px-4 md:px-8 py-4 md:py-6 backdrop-blur-sm bg-black/10">
            <div className="flex items-center">
              <div className="flex items-center gap-2 md:gap-3">
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2F1e003002430c41b6a3d7e9cd6636f1d6%2F4769d6dc073d4384b59b8dd65482333f?format=webp&width=800"
                  alt="TRUCKSHOP034 Logo"
                  className="w-10 h-10 md:w-12 md:h-12 object-contain drop-shadow-lg rounded-full border-2 border-white/20"
                />
                <div className="text-white text-lg md:text-2xl font-bold tracking-wide drop-shadow-lg">
                  TRUCKSHOP034
                </div>
              </div>
              <div className="hidden lg:flex items-center space-x-6 ml-8 text-white/90 text-base">
                <a href="#hero" className="flex items-center gap-2 hover:text-white transition-all duration-300 py-2 px-3 rounded-lg hover:bg-white/10">
                  <Home className="w-4 h-4" />
                  Početna
                </a>
                <a href="#services" className="flex items-center gap-2 hover:text-white transition-all duration-300 py-2 px-3 rounded-lg hover:bg-white/10">
                  <Store className="w-4 h-4" />
                  Usluge
                </a>
                <a href="#gallery" className="flex items-center gap-2 hover:text-white transition-all duration-300 py-2 px-3 rounded-lg hover:bg-white/10">
                  <Users className="w-4 h-4" />
                  Galerija
                </a>
                <a href="#about" className="flex items-center gap-2 hover:text-white transition-all duration-300 py-2 px-3 rounded-lg hover:bg-white/10">
                  <Truck className="w-4 h-4" />
                  O Nama
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button className="lg:hidden text-white backdrop-blur-sm bg-white/10 p-3 rounded-lg hover:bg-white/20 transition-colors">
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </nav>

          {/* Hero Main Content */}
          <div className="px-4 md:px-8 pt-8 md:pt-12 pb-16 md:pb-20" id="hero">
            <div className="max-w-7xl mx-auto relative">
              {/* Main Content */}
              <div className="max-w-4xl">

                {/* Main Heading */}
                <div className="mb-8 md:mb-12 text-center lg:text-left">
                  <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-4 md:mb-6 drop-shadow-2xl">
                    Siguran<br />
                    <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                      Parking Kamiona
                    </span>
                  </h1>
                  <p className="text-white/90 text-base md:text-lg lg:text-xl max-w-2xl mx-auto lg:mx-0 leading-relaxed drop-shadow-lg mb-6 md:mb-8">
                    Obezbedite svom vozilu sigurno mesto za parkiranje uz najmoderniju opremu i 24/7 nadzor u Kragujevcu.
                  </p>
                </div>

              </div>

              {/* Desktop Cards */}
              <div className="absolute top-0 right-0 w-80 space-y-6 hidden xl:block">
                {/* Secure Parking Card */}
                <div className="bg-white/95 backdrop-blur-lg rounded-3xl p-6 shadow-2xl border border-white/20">
                  <div className="text-xs text-blue-600 uppercase tracking-wide mb-3 font-semibold">
                    Bezbednost 24/7
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 leading-tight mb-4">
                    Siguran parking za kamione sa kompletnim nadzorem
                  </h3>
                  <Button className="w-full bg-gradient-to-r from-gray-900 to-gray-700 hover:from-black hover:to-gray-800 text-white rounded-full h-12 font-medium transition-all duration-300 hover:scale-105 shadow-lg text-sm">
                    <Play className="w-4 h-4 mr-2" />
                    Rezerviši mesto
                  </Button>
                </div>

                {/* Testimonial */}
                <div className="flex items-center gap-3 text-white backdrop-blur-sm bg-white/10 p-4 rounded-2xl">
                  <div className="flex -space-x-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400 border-2 border-white shadow-lg"></div>
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-green-400 to-emerald-400 border-2 border-white shadow-lg"></div>
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 border-2 border-white shadow-lg"></div>
                  </div>
                  <span className="text-xs font-medium drop-shadow-lg">2000+ vozača...</span>
                </div>

                {/* Monthly Parking Card */}
                <div className="bg-white/95 backdrop-blur-lg rounded-3xl p-6 shadow-2xl border border-white/20">
                  <h3 className="text-lg font-bold text-gray-900 mb-3">Mesečni parking</h3>
                  <div className="mb-4">
                    <div className="text-xs text-blue-600 uppercase tracking-wide mb-2 font-semibold">Mesečno</div>
                    <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                      5.000 <span className="text-sm font-normal text-gray-500">din</span>
                    </div>
                  </div>
                  <ul className="space-y-2 text-xs text-gray-700">
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500"></div>
                      24/7 video nadzor
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500"></div>
                      Obezbeđen parking
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500"></div>
                      Dodatne usluge
                    </li>
                  </ul>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="relative py-16 md:py-24 lg:py-32 overflow-hidden border-0 outline-0">
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
          {/* Header */}
          <div className="text-center mb-12 md:mb-16 lg:mb-24">

            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold bg-gradient-to-r from-white via-blue-200 to-cyan-300 bg-clip-text text-transparent mb-4 md:mb-6 lg:mb-8 leading-tight">
              Naše<br className="md:hidden" /> <span className="md:inline">Profesionalne</span><br />
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">Usluge</span>
            </h2>

            <p className="text-base md:text-lg lg:text-xl xl:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed mb-6 md:mb-8">
              Profesionalne parking usluge za kamione sa naprednom tehnologijom,
              stručnim osobljem i maksimalnom bezbednošću u Kragujevcu.
            </p>

          </div>
          
          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12 md:mb-16 lg:mb-20">
            {services.map((service, index) => (
              <div key={index} className="group relative">
                {/* Animated Border - Hidden on mobile for performance */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl md:rounded-3xl blur opacity-0 md:group-hover:opacity-100 transition duration-1000 group-hover:duration-200 hidden md:block"></div>

                <div className="relative bg-gradient-to-br from-white/15 to-white/5 backdrop-blur-xl p-6 md:p-8 lg:p-10 rounded-2xl md:rounded-3xl border border-white/20 hover:border-white/40 transition-all duration-300 md:duration-500 md:hover:-translate-y-2 hover:shadow-xl md:hover:shadow-2xl">
                  {/* Service Header */}
                  <div className="flex items-start justify-between mb-6 md:mb-8">
                    <div className={`w-16 h-16 md:w-18 md:h-18 lg:w-20 lg:h-20 bg-gradient-to-r ${service.gradient} rounded-xl md:rounded-2xl flex items-center justify-center md:group-hover:scale-110 md:group-hover:rotate-6 transition-all duration-300 md:duration-500`}>
                      {service.icon}
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-blue-400 font-semibold uppercase tracking-wider">Premium</div>
                      <div className="text-xl md:text-2xl font-bold text-white">#{index + 1}</div>
                    </div>
                  </div>

                  {/* Service Content */}
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-3 md:mb-4 group-hover:text-blue-200 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed mb-6 md:mb-8 text-sm md:text-base lg:text-lg">
                    {service.description}
                  </p>

                  {/* Features List */}
                  <div className="space-y-3 md:space-y-4 mb-6 md:mb-8">
                    <h4 className="text-white font-semibold flex items-center gap-2 text-sm md:text-base">
                      <Zap className="w-4 h-4 text-yellow-400" />
                      Ključne karakteristike:
                    </h4>
                    <ul className="space-y-2 md:space-y-3">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center gap-3 text-gray-300 group-hover:text-white transition-colors">
                          <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full flex-shrink-0"></div>
                          <span className="text-xs md:text-sm font-medium">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Service Status */}
                  <div className="flex items-center justify-between text-xs md:text-sm">
                    <div className="flex items-center gap-2 text-gray-400">
                      <MapPin className="w-3 h-3 md:w-4 md:h-4" />
                      <span>Dostupno:</span>
                    </div>
                    <div className="flex items-center gap-2 text-green-400">
                      <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-green-400 rounded-full animate-pulse"></div>
                      <span className="font-medium">24/7</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Statistics Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
            <div className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-2xl">
              <div className="text-4xl font-bold text-white mb-2">200+</div>
              <div className="text-gray-300">Parking mesta</div>
            </div>
            <div className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-2xl">
              <div className="text-4xl font-bold text-white mb-2">5000+</div>
              <div className="text-gray-300">Zadovoljnih vozača</div>
            </div>
            <div className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-2xl">
              <div className="text-4xl font-bold text-white mb-2">15+</div>
              <div className="text-gray-300">Godina iskustva</div>
            </div>
            <div className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-2xl">
              <div className="text-4xl font-bold text-white mb-2">24/7</div>
              <div className="text-gray-300">Podrška voza��ima</div>
            </div>
          </div>
        </div>
      </section>

      {/* Ultra-Modern Interactive Gallery Section */}
      <section id="gallery" className="relative py-16 md:py-24 overflow-hidden border-0 outline-0">

        <div className="relative z-10 max-w-7xl mx-auto px-8">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold bg-gradient-to-r from-white via-blue-200 to-cyan-300 bg-clip-text text-transparent mb-6 -mt-24">
              <p>Interaktivna galerija parking centra</p>
              <p>
                <br />
              </p>
            </h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed mb-6">
              Impresivan prikaz našeg profesionalnog parking centra, savremenih objekata i stru��nog tima u Kragujevcu. Istražite naše najsavremenije parking objekte, bezbednosne sisteme i svetske standarde koji čine nas liderima u oblasti.
            </p>
            <p className="text-lg text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Od naših naprednih parking prostora do specijalizovanih usluga, vidite kako TRUCKSHOP034 kombinuje tradicionalnu stručnost sa inovativnom tehnologijom da pruži izuzetne rezultate. Naša galerija prikazuje suštinu profesionalnih parking usluga u akciji.
            </p>
          </div>

          {/* Enhanced Gallery Layout */}
          <div className="space-y-12">
            {/* Main Featured Image with Advanced Controls */}
            <div className="relative">
              <div className="relative group overflow-hidden rounded-3xl shadow-2xl h-[500px] border border-white/20">
                <img
                  src={galleryImages[selectedImage].url}
                  alt={galleryImages[selectedImage].title}
                  className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20"></div>

                {/* Image Navigation Arrows */}
                <button
                  onClick={() => setSelectedImage(selectedImage > 0 ? selectedImage - 1 : galleryImages.length - 1)}
                  className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300 group/btn"
                >
                  <ChevronDown className="w-6 h-6 rotate-90 group-hover/btn:scale-110 transition-transform" />
                </button>
                <button
                  onClick={() => setSelectedImage(selectedImage < galleryImages.length - 1 ? selectedImage + 1 : 0)}
                  className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300 group/btn"
                >
                  <ChevronDown className="w-6 h-6 -rotate-90 group-hover/btn:scale-110 transition-transform" />
                </button>

                {/* Enhanced Image Info */}
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <div className="bg-black/50 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-3xl font-bold text-white">{galleryImages[selectedImage].title}</h3>
                      <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-white text-sm font-medium">
                        {selectedImage + 1} of {galleryImages.length}
                      </div>
                    </div>
                    <p className="text-gray-200 text-lg leading-relaxed">{galleryImages[selectedImage].description}</p>
                  </div>
                </div>

                {/* Zoom Indicator */}
                <div className="absolute top-6 left-6 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-white text-xs flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  Hover to zoom
                </div>
              </div>
            </div>


            {/* Interactive Progress Bar */}
            <div className="flex justify-center">
              <div className="bg-white/10 backdrop-blur-sm rounded-full p-2">
                <div className="flex gap-2">
                  {galleryImages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        selectedImage === index
                          ? 'bg-blue-400 w-8'
                          : 'bg-white/30 hover:bg-white/50'
                      }`}
                    ></button>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Enhanced About Section */}
      <section id="about" className="relative py-24 overflow-hidden border-0 outline-0">
        
        <div className="relative z-10 max-w-7xl mx-auto px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-5xl font-bold bg-gradient-to-r from-white via-blue-200 to-cyan-300 bg-clip-text text-transparent mb-8">
                O TRUCKSHOP034
              </h2>
              <p className="text-lg text-gray-200 mb-6 leading-relaxed">
                Sa preko 15 godina iskustva u transportnoj industriji, TRUCKSHOP034 se ustanovio kao vodeća logistička kompanija u regionu Balkana, pružajući izuzetnu kvalitetu usluge i pouzdanost. Naš put je počeo 2009. godine sa vizijom da revolucionišemo transportne usluge u jugoistočnoj Evropi.
              </p>
              <p className="text-lg text-gray-200 mb-6 leading-relaxed">
                Naša posvećenost izvrsnosti, bezbednosti i zadovoljstvu kupaca učinila nas je preferiranim izborom za preduzeća širom Evrope. Radimo iz našeg najsavremenijeg sedišta u Kragujevcu, Srbija, upravljajući modernom flotom od preko 40 vozila i profesionalnim timom sertifikovanih vozača i logističkih eksperata.
              </p>
              <p className="text-lg text-gray-200 mb-8 leading-relaxed">
                Danas, TRUCKSHOP034 služi klijente širom 15 evropskih zemalja, rukuje svim od hitnih ekspresnih isporuka do složenih međunarodnih teretnih operacija. Naša ISO 9001:2015 sertifikacija i EU transportne licence osiguravaju najviše standarde kvaliteta i usklađenosti u svim našim operacijama.
              </p>


              <div className="grid grid-cols-2 gap-8">
                <div className="text-center p-6 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 backdrop-blur-lg rounded-2xl border border-blue-400/30">
                  <div className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">500+</div>
                  <div className="text-gray-200 font-medium">Successful Deliveries</div>
                </div>
                <div className="text-center p-6 bg-gradient-to-br from-green-500/20 to-emerald-500/20 backdrop-blur-lg rounded-2xl border border-green-400/30">
                  <div className="text-4xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent mb-2">50+</div>
                  <div className="text-gray-200 font-medium">Professional Drivers</div>
                </div>
              </div>
            </div>
            <div className="lg:order-first">
              <div className="relative group">
                <img 
                  src="https://images.pexels.com/photos/7756838/pexels-photo-7756838.jpeg" 
                  alt="About TOP DRIVE" 
                  className="rounded-3xl shadow-2xl w-full h-96 object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent rounded-3xl"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <h4 className="text-xl font-bold mb-1">Profesionalna Izvrsnost</h4>
                  <p className="text-gray-200 text-sm">Pružamo kvalitet od 2009. godine</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps Location Section */}
      <section className="relative h-[600px] md:h-[700px] bg-gray-900 overflow-hidden">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2896.8!2d20.911212!3d44.009793!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDTCsDAwJzM1LjMiTiAyMMKwNTQnNDAuNCJF!5e0!3m2!1sen!2srs!4v1644234567890!5m2!1sen!2srs&markers=color:red%7Clabel:T%7C44.009793,20.911212&zoom=17"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Parking za kamione TRUCK STOP 034 - Kraljevačkog Bataljona 40, Kragujevac 34113"
        ></iframe>

        {/* Location Info Card */}
        <div className="absolute top-6 left-4 md:left-6 bg-gradient-to-br from-white/95 to-white/90 backdrop-blur-xl p-6 md:p-8 rounded-3xl shadow-2xl border border-white/30 max-w-sm md:max-w-md z-20">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 md:w-14 md:h-14 bg-gradient-to-r from-red-500 to-red-600 rounded-xl flex items-center justify-center">
              <MapPin className="h-6 w-6 md:h-7 md:w-7 text-white" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 text-lg md:text-xl">TRUCK STOP 034</h4>
              <div className="flex items-center gap-2 text-green-600 text-sm">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                Otvoreno 24/7
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-gray-600 mt-0.5 flex-shrink-0" />
              <span className="text-gray-800 text-sm md:text-base font-medium">
                Kraljevačkog Bataljona 40<br />
                Kragujevac 34113, Srbija
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-gray-600 flex-shrink-0" />
              <a
                href="tel:+38134123456"
                className="text-gray-800 text-sm md:text-base hover:text-blue-600 transition-colors"
              >
                +381 34 123 456
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="w-4 h-4 text-gray-600 flex-shrink-0" />
              <span className="text-gray-800 text-sm md:text-base">24/7 Parking za kamione</span>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-gray-200">
            <p className="text-xs md:text-sm text-gray-600">
              Siguran parking sa video nadzorom
            </p>
          </div>
        </div>

        {/* Mobile-friendly directions button */}
        <div className="absolute bottom-6 right-4 md:right-6 z-20">
          <a
            href="https://www.google.com/maps/dir/?api=1&destination=Kraljevačkog+Bataljona+40,+Kragujevac+34113,+Serbia"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 md:px-6 md:py-4 rounded-full font-medium text-sm md:text-base transition-all duration-300 hover:scale-105 shadow-lg flex items-center gap-2"
          >
            <MapPin className="w-4 h-4 md:w-5 md:h-5" />
            <span className="hidden sm:inline">Dojdite do nas</span>
            <span className="sm:hidden">Ruta</span>
          </a>
        </div>

        {/* Map overlay info */}
        <div className="absolute top-6 right-4 md:right-6 bg-black/20 backdrop-blur-sm text-white p-3 md:p-4 rounded-2xl text-sm z-20">
          <p className="font-medium">Parking za kamione</p>
          <p className="text-xs text-gray-300">Kliknite i prevucite za istraživanje</p>
        </div>
      </section>

      {/* Professional Footer */}
      <footer className="bg-gray-900/50 backdrop-blur-sm border-0 outline-0">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
          {/* Main Footer Content */}
          <div className="grid md:grid-cols-4 gap-8 md:gap-12 mb-8 md:mb-12">
            {/* Company Info */}
            <div className="md:col-span-2">
              <div className="text-2xl font-bold text-white mb-4">TRUCKSHOP034</div>
              <p className="text-gray-400 leading-relaxed mb-6 max-w-md">
                Profesionalne parking usluge za kamione u Kragujevcu sa 24/7 nadzorom i bezbednošću.
              </p>

              {/* Clickable Social Links */}
              <div className="flex gap-4 mb-6">
                <a
                  href="https://www.facebook.com/share/1Lz6iQHMm8/?mibextid=wwXIfr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center hover:bg-blue-700 transition-colors"
                >
                  <Facebook className="w-5 h-5 text-white" />
                </a>
                <a
                  href="https://www.instagram.com/truckstop034?igsh=MTQ4cWkxejA5N3NkeA%3D%3D&utm_source=qr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center hover:bg-purple-700 transition-colors"
                >
                  <Instagram className="w-5 h-5 text-white" />
                </a>
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=info@truckshop034.rs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-600 rounded-lg flex items-center justify-center hover:bg-gray-700 transition-colors"
                >
                  <Mail className="w-5 h-5 text-white" />
                </a>
              </div>

            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-semibold mb-6">Brzi Linkovi</h4>
              <ul className="space-y-3">
                <li><a href="#services" className="text-gray-400 hover:text-white transition-colors"><p>Cenovnik</p></a></li>
                <li><a href="#gallery" className="text-gray-400 hover:text-white transition-colors">Galerija</a></li>
                <li><a href="#fleet" className="text-gray-400 hover:text-white transition-colors"><p>O nama</p></a></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-white font-semibold mb-6">Kontakt</h4>
              <div className="space-y-3 text-gray-400">
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  <span className="text-sm">+381 34 123 456</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=info@truckshop034.rs"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm hover:text-white transition-colors"
                  >
                    info@truckshop034.rs
                  </a>
                </div>
                <div className="pt-3 mt-4">
                  <div className="flex items-center gap-3 mb-2">
                    <Facebook className="w-4 h-4" />
                    <span className="text-sm">TRUCKSHOP034 Kragujevac</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Instagram className="w-4 h-4" />
                    <span className="text-sm">@truckstop034</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-gray-400 text-sm">
                &copy; 2024 TRUCKSHOP034. Sva prava zadržana.
              </p>
              <div className="flex items-center gap-6 text-sm">
                <button
                  onClick={() => setShowPrivacyPolicy(true)}
                  className="text-gray-400 hover:text-white transition-colors cursor-pointer"
                >
                  Politika Privatnosti
                </button>
                <button
                  onClick={() => setShowTermsOfUse(true)}
                  className="text-gray-400 hover:text-white transition-colors cursor-pointer"
                >
                  Uslovi Korišćenja
                </button>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Service Details Modal */}
      <Dialog open={selectedService !== null} onOpenChange={() => setSelectedService(null)}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto bg-gradient-to-br from-slate-900 to-slate-800 border-slate-700">
          {selectedService !== null && (
            <>
              <DialogHeader className="border-b border-slate-700 pb-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`w-16 h-16 bg-gradient-to-r ${services[selectedService].gradient} rounded-2xl flex items-center justify-center`}>
                      {services[selectedService].icon}
                    </div>
                    <div>
                      <DialogTitle className="text-3xl font-bold text-white">
                        {services[selectedService].title}
                      </DialogTitle>
                      <p className="text-blue-400 font-medium">Premium Parking Usluga</p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setSelectedService(null)}
                    className="text-gray-400 hover:text-white"
                  >
                    <X className="w-6 h-6" />
                  </Button>
                </div>
              </DialogHeader>

              <div className="py-6 space-y-8">
                {/* Service Overview */}
                <div>
                  <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-400" />
                    Pregled Usluge
                  </h3>
                  <p className="text-gray-300 text-lg leading-relaxed">
                    {services[selectedService].description}
                  </p>
                </div>

                {/* Key Features */}
                <div>
                  <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                    <Zap className="w-5 h-5 text-yellow-400" />
                    Ključne Karakteristike
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {services[selectedService].features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-3 p-3 bg-white/5 rounded-lg border border-white/10">
                        <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full"></div>
                        <span className="text-gray-300 font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Detailed Description */}
                <div>
                  <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-purple-400" />
                    Detaljni Opis
                  </h3>
                  <div className="prose prose-invert max-w-none">
                    <div className="text-gray-300 leading-relaxed whitespace-pre-line">
                      {services[selectedService].detailedDescription}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-slate-700">
                  <Button className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-4 rounded-xl transition-all duration-300 hover:scale-105">
                    <Phone className="w-5 h-5 mr-2" />
                    Pozovite za Rezervaciju
                  </Button>
                  <Button variant="outline" className="flex-1 border-2 border-white/30 text-white hover:bg-white/10 font-semibold py-4 rounded-xl transition-all duration-300 hover:scale-105">
                    <Mail className="w-5 h-5 mr-2" />
                    Pošaljite Upit
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Privacy Policy Modal */}
      <Dialog open={showPrivacyPolicy} onOpenChange={setShowPrivacyPolicy}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto bg-gradient-to-br from-slate-900 to-slate-800 border-slate-700">
          <DialogHeader className="border-b border-slate-700 pb-6">
            <div className="flex items-center justify-between">
              <DialogTitle className="text-3xl font-bold text-white">
                Politika Privatnosti
              </DialogTitle>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowPrivacyPolicy(false)}
                className="text-gray-400 hover:text-white"
              >
                <X className="w-6 h-6" />
              </Button>
            </div>
          </DialogHeader>
          <div className="py-6 space-y-6 text-gray-300 leading-relaxed">
            <div>
              <h3 className="text-xl font-semibold text-white mb-3">1. Prikupljanje informacija</h3>
              <p>TRUCKSHOP034 prikuplja sledeće vrste informacija: lične podatke koje dobrovoljno delite sa nama (ime, email, telefon), podatke o korišćenju sajta putem kolačića i analitike, informacije o vozilu i parking rezervacijama.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-white mb-3">2. Korišćenje informacija</h3>
              <p>Vaše informacije koristimo za: pružanje parking usluga, poboljšanje korisničkog iskustva, komunikaciju o rezervacijama i uslugama, analizu saobraćaja na sajtu i sigurnosne svrhe.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-white mb-3">3. Deljenje informacija</h3>
              <p>Nećemo prodati, iznajmiti ili podeliti vaše lične podatke sa trećim stranama bez vašeg pristanka, osim u slučajevima zakonskih obaveza ili kada je potrebno za pružanje naših usluga.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-white mb-3">4. Sigurnost podataka</h3>
              <p>Koristimo napredne bezbednosne mere za zaštitu vaših podataka, uključujući SSL enkripciju, sigurne servere i redovne bezbednosne provere. Pristup podacima imaju samo ovlašćeni zaposleni.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-white mb-3">5. Kolačići</h3>
              <p>Koristimo kolačiće za poboljšanje funkcionalnosti sajta, analizu saobraćaja i personalizaciju sadržaja. Možete podesiti browser da blokira kolačiće, ali to može uticati na funkcionalnost sajta.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-white mb-3">6. Vaša prava</h3>
              <p>Imate pravo da zatražite pristup, ispravku ili brisanje svojih podataka. Za sve zahteve kontaktirajte nas na info@truckshop034.rs ili pozovite +381 34 123 456.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-white mb-3">7. Kontakt</h3>
              <p>Za pitanja o privatnosti kontaktirajte nas: Email: info@truckshop034.rs, Telefon: +381 34 123 456, Adresa: Kraljevačkog Bataljona 40, Kragujevac 34113</p>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Terms of Use Modal */}
      <Dialog open={showTermsOfUse} onOpenChange={setShowTermsOfUse}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto bg-gradient-to-br from-slate-900 to-slate-800 border-slate-700">
          <DialogHeader className="border-b border-slate-700 pb-6">
            <div className="flex items-center justify-between">
              <DialogTitle className="text-3xl font-bold text-white">
                Uslovi Korišćenja
              </DialogTitle>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowTermsOfUse(false)}
                className="text-gray-400 hover:text-white"
              >
                <X className="w-6 h-6" />
              </Button>
            </div>
          </DialogHeader>
          <div className="py-6 space-y-6 text-gray-300 leading-relaxed">
            <div>
              <h3 className="text-xl font-semibold text-white mb-3">1. Opšti uslovi</h3>
              <p>Korišćenjem usluga TRUCKSHOP034 prihvatate sledeće uslove korišćenja. Zadržavamo pravo da promenimo ove uslove u bilo kom trenutku sa obaveštenjem na našem sajtu.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-white mb-3">2. Parking usluge</h3>
              <p>Nudimo sigurne parking usluge za kamione 24/7. Rezervacije se mogu otkazati do 2 sata pre planiranog dolaska. Parking mesta se dodeljuju prema redosledu rezervacije.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-white mb-3">3. Odgovornost</h3>
              <p>TRUCKSHOP034 nije odgovoran za krađu, štetu ili gubitak vozila ili tereta, osim u slučaju dokazane zanemarnosti naše strane. Preporučujemo dodatno osiguranje.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-white mb-3">4. Plaćanje</h3>
              <p>Prihvatamo gotovinu, kartice i bankovne transfere. Mesečni parking se naplaćuje unapred. Dnevni parking se može platiti pri dolasku ili unapred putem sajta.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-white mb-3">5. Ponašanje na parkingu</h3>
              <p>Vozači su dužni da se pridržavaju saobraćajnih propisa, poštuju druga vozila i opremu, ne prave buku i prate instrukcije osoblja. Zabranjeno je ostavljanje smeća.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-white mb-3">6. Bezbednost</h3>
              <p>Parking je pod video nadzorom 24/7. Pristup je kontrolisan i ograničen na registrovane korisnike. Svi vozači moraju da se identifikuju pri ulasku.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-white mb-3">7. Otkazivanje usluga</h3>
              <p>Zadržavamo pravo da uskratimo usluge korisnicima koji krše ove uslove, ne plaćaju na vreme ili se ponašaju neprimerno prema osoblju ili drugim korisnicima.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-white mb-3">8. Kontakt</h3>
              <p>Za sve informacije kontaktirajte nas: Email: info@truckshop034.rs, Telefon: +381 34 123 456, Radno vreme: 24/7</p>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-50 w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
        >
          <ChevronUp className="w-6 h-6" />
        </button>
      )}
    </div>
    </>
  );
}
