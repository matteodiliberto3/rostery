import { motion } from "motion/react";
import { 
  Utensils, 
  Coffee, 
  Wine, 
  ArrowRight, 
  Star, 
  Tag, 
  Bookmark, 
  User, 
  Home, 
  Search 
} from "lucide-react";

const NAV_LINKS = [
  { name: "Dashboard", href: "#" },
  { name: "Discover", href: "#", active: true },
  { name: "Exclusives", href: "#" },
];

export default function App() {
  return (
    <div className="min-h-screen">
      {/* Desktop Navigation */}
      <header className="fixed top-0 z-50 w-full glass">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-5 flex items-center justify-between">
          <div className="text-2xl font-black italic tracking-tighter text-on-surface">
            The Editorial Roast
          </div>
          
          <nav className="hidden md:flex items-center space-x-12">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-bold tracking-wide transition-colors ${
                  link.active 
                    ? "text-primary border-b-2 border-primary pb-1" 
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="flex items-center space-x-6">
            <button className="hidden md:block text-xs font-black uppercase tracking-widest text-on-surface-variant hover:text-on-surface">
              Sign In
            </button>
            <button className="bg-on-surface text-surface text-sm font-bold px-8 py-3 rounded-full hover:opacity-90 active:scale-95 transition-all">
              Reserve Now
            </button>
          </div>
        </div>
      </header>

      <main className="pt-32 pb-32 md:pt-48 md:pb-40">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Left Content */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="lg:col-span-5 order-2 lg:order-1"
            >
              <div className="flex items-center space-x-3 text-primary font-black tracking-[0.2em] uppercase text-[10px] mb-6">
                <Utensils size={14} className="text-primary" />
                <span>Cura Gastronomica</span>
              </div>
              
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-black text-on-surface leading-[0.95] tracking-tighter mb-8">
                Mangia bene, <br/>
                <span className="text-primary italic italic-shadow">spendi la metà.</span>
              </h1>
              
              <p className="text-lg md:text-xl text-on-surface-variant max-w-md leading-relaxed mb-10 font-medium font-sans">
                Scopri l'eccellenza culinaria locale con un approccio editoriale. 
                Deal esclusivi nei migliori caffè e ristoranti.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-16">
                <button className="bg-gradient-to-br from-primary to-[#c64f00] text-surface font-black text-lg px-10 py-5 rounded-full shadow-2xl shadow-primary/20 hover:scale-105 transition-all active:scale-95">
                  Esplora i Deal
                </button>
                <button className="bg-on-surface text-surface font-black text-lg px-10 py-5 rounded-full hover:bg-opacity-90 transition-all active:scale-95">
                  I ristoranti
                </button>
              </div>

              <div className="flex items-center space-x-8">
                <div>
                  <div className="text-3xl font-black text-on-surface">4.9/5</div>
                  <div className="text-[10px] uppercase font-bold tracking-widest text-on-surface-variant">Voto Critico</div>
                </div>
                <div className="h-10 w-px bg-surface-container-highest" />
                <div className="flex -space-x-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-12 h-12 rounded-full border-4 border-surface overflow-hidden bg-surface-container">
                      <img 
                        src={`https://picsum.photos/seed/person${i}/100/100`} 
                        alt="User" 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  ))}
                  <div className="w-12 h-12 rounded-full border-4 border-surface bg-primary text-surface flex items-center justify-center text-[10px] font-black">
                    +12k
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Images (Asymmetrical Layout) */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="lg:col-span-7 relative order-1 lg:order-2"
            >
              <div className="relative aspect-square md:aspect-auto md:h-[600px] w-full">
                {/* Main Image */}
                <div className="absolute top-0 right-0 w-4/5 h-[85%] rounded-2xl overflow-hidden shadow-2xl rotate-2">
                  <img 
                    src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=1000" 
                    alt="Gourmet Food" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                {/* Overlapping Bottom Image */}
                <motion.div 
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="absolute bottom-0 left-0 w-3/5 h-3/5 rounded-2xl overflow-hidden shadow-2xl -rotate-3 z-10 border-8 border-surface"
                >
                  <img 
                    src="https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=1000" 
                    alt="Espresso" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>

                {/* Floating Tags */}
                <div className="absolute top-[15%] left-0 z-20 glass p-5 rounded-xl shadow-xl -translate-x-8">
                  <div className="flex items-center space-x-4">
                    <div className="bg-primary-container p-3 rounded-full text-primary">
                      <Star size={20} fill="currentColor" />
                    </div>
                    <div>
                      <div className="font-black text-on-surface">Top Rated</div>
                      <div className="text-xs text-on-surface-variant font-bold">120+ Ristoranti</div>
                    </div>
                  </div>
                </div>

                <div className="absolute top-1/2 right-0 z-20 bg-on-surface text-surface p-6 rounded-xl shadow-2xl translate-x-12 rotate-6">
                  <div className="text-center">
                    <div className="text-primary text-4xl font-black italic mb-1">-50%</div>
                    <div className="text-[10px] uppercase font-black tracking-widest opacity-70">Esclusiva Soci</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Discovery Section - Bento Grid */}
        <section className="bg-surface-container-low py-32 mt-20">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
              <div>
                <span className="text-primary font-black tracking-widest uppercase text-[10px] mb-4 block">I Più Cercati</span>
                <h2 className="text-5xl md:text-6xl font-black text-on-surface tracking-tighter leading-none">
                  I classici <br/> della città.
                </h2>
              </div>
              <button className="group flex items-center space-x-3 text-lg font-black text-on-surface">
                <span>Vedi tutta la lista</span>
                <ArrowRight className="group-hover:translate-x-2 transition-transform" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Feature Card */}
              <motion.div 
                whileHover={{ y: -10 }}
                className="lg:col-span-2 relative h-[500px] rounded-2xl overflow-hidden group cursor-pointer"
              >
                <img 
                  src="https://images.unsplash.com/photo-1550966842-28c4600e6255?auto=format&fit=crop&q=80&w=1000" 
                  alt="Bistrò San Lorenzo" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-on-surface/90 via-on-surface/20 to-transparent p-10 flex flex-col justify-end">
                  <div className="w-fit bg-primary text-surface px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-4">
                    Popolare
                  </div>
                  <h3 className="text-4xl font-black text-surface mb-2">Bistrò San Lorenzo</h3>
                  <p className="text-surface/80 font-medium max-w-sm">
                    La cucina romana rivisitata in chiave moderna. Un'esperienza sensoriale indimenticabile.
                  </p>
                </div>
              </motion.div>

              {/* Smaller Cards */}
              <div className="flex flex-col gap-8">
                <motion.div 
                  whileHover={{ y: -10 }}
                  className="flex-1 bg-surface-container-lowest p-8 rounded-2xl flex flex-col justify-between group cursor-pointer shadow-sm hover:shadow-xl transition-all"
                >
                  <div className="flex justify-between items-start">
                    <div className="bg-primary-container p-4 rounded-xl text-primary">
                      <Coffee size={28} />
                    </div>
                    <span className="bg-surface-container text-on-surface-variant px-3 py-1 rounded-full text-[10px] font-black italic">Top Pick</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-on-surface mb-1">Caffè Letterario</h3>
                    <p className="text-on-surface-variant font-medium">Torrefazione artigianale.</p>
                  </div>
                </motion.div>

                <motion.div 
                  whileHover={{ y: -10 }}
                  className="flex-1 bg-on-surface p-8 rounded-2xl flex flex-col justify-between group cursor-pointer shadow-xl hover:shadow-2xl transition-all"
                >
                  <div className="flex justify-between items-start text-primary">
                    <Wine size={28} />
                    <span className="bg-white/10 text-surface/60 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">New Entry</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-surface mb-1">Enoteca Divina</h3>
                    <p className="text-surface/60 font-medium">Oltre 500 etichette selezionate.</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-6 left-6 right-6 h-20 glass rounded-full flex items-center justify-around px-4 shadow-2xl z-50">
        <button className="flex flex-col items-center justify-center p-3 text-primary">
          <Home size={24} />
          <span className="text-[10px] font-black uppercase tracking-widest mt-1">Home</span>
        </button>
        <button className="flex flex-col items-center justify-center p-3 text-on-surface-variant">
          <Tag size={24} />
          <span className="text-[10px] font-black uppercase tracking-widest mt-1">Deals</span>
        </button>
        <button className="flex flex-col items-center justify-center p-3 text-on-surface-variant">
          <Bookmark size={24} />
          <span className="text-[10px] font-black uppercase tracking-widest mt-1">Saved</span>
        </button>
        <button className="flex flex-col items-center justify-center p-3 text-on-surface-variant">
          <User size={24} />
          <span className="text-[10px] font-black uppercase tracking-widest mt-1">Profile</span>
        </button>
      </nav>
    </div>
  );
}
