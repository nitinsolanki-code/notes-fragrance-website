import React from 'react';
import { 
  Heart, 
  ShoppingBag, 
  Sparkles, 
  Sliders, 
  HelpCircle, 
  Play, 
  Volume2, 
  VolumeX, 
  ArrowRight, 
  Compass, 
  HelpCircle as InfoIcon,
  CheckCircle2,
  Calendar,
  Layers,
  Search,
  Check,
  Disc
} from 'lucide-react';
import { Product, CartItem } from './types';
import { PRODUCTS } from './data';

import Header from './components/Header';
import ProductCard from './components/ProductCard';
import ScentComposer from './components/ScentComposer';
import SenzaSimulator from './components/SenzaSimulator';
import CartDrawer from './components/CartDrawer';

export default function App() {
  // Navigation & section views
  const [activeSection, setActiveSection] = React.useState<'shop' | 'story' | 'senza' | 'composer'>('shop');
  
  // Shopping Cart & Scent Wishlist States
  const [cartItems, setCartItems] = React.useState<CartItem[]>([]);
  const [favorites, setFavorites] = React.useState<string[]>(() => {
    const saved = localStorage.getItem('notes-wishlist');
    return saved ? JSON.parse(saved) : [];
  });
  const [isCartOpen, setIsCartOpen] = React.useState<boolean>(false);

  // Dynamic custom crafted scent profiles list inserted by user
  const [customProducts, setCustomProducts] = React.useState<Product[]>([]);

  // Sound backdrop generator (Tactile Audio feedback)
  const [audioAmbient, setAudioAmbient] = React.useState<boolean>(false);
  const audioRef = React.useRef<AudioContext | null>(null);
  const synthOscillator = React.useRef<OscillatorNode | null>(null);
  const synthGain = React.useRef<GainNode | null>(null);

  // Search & Filter state for catalog
  const [filterType, setFilterType] = React.useState<'all' | 'cologne' | 'diffuser' | 'custom'>('all');
  const [searchQuery, setSearchQuery] = React.useState<string>('');

  // Scent newsletter sign-up
  const [emailValue, setEmailValue] = React.useState<string>('');
  const [emailSubmitted, setEmailValueSubmitted] = React.useState<boolean>(false);

  // Save Favorites to storage
  React.useEffect(() => {
    localStorage.setItem('notes-wishlist', JSON.stringify(favorites));
  }, [favorites]);

  // Combine default catalog with user's customized scent formulas
  const allProductsList = React.useMemo(() => {
    return [...PRODUCTS, ...customProducts];
  }, [customProducts]);

  // Filtered catalog products list
  const filteredProducts = React.useMemo(() => {
    return allProductsList.filter(prod => {
      const matchesType = filterType === 'all' || prod.type === filterType;
      const matchesSearch = prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            prod.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            prod.scentProfile.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesType && matchesSearch;
    });
  }, [allProductsList, filterType, searchQuery]);

  // Cart operations
  const handleAddToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    // Open bag for luxury sensory feedback
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.product.id === productId) {
        const nextQty = item.quantity + delta;
        return { ...item, quantity: nextQty < 1 ? 1 : nextQty };
      }
      return item;
    }));
  };

  const handleRemoveCartItem = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.product.id !== productId));
  };

  const handleAddCustomProduct = (customProduct: Product) => {
    setCustomProducts(prev => [customProduct, ...prev]);
    handleAddToCart(customProduct);
  };

  // Toggle wishlist favorite
  const handleToggleFavorite = (id: string) => {
    setFavorites(prev => {
      if (prev.includes(id)) {
        return prev.filter(fId => fId !== id);
      }
      return [...prev, id];
    });
  };

  // Autoplay or simulation of olfactory ambient hum
  const toggleAmbientSound = () => {
    if (audioAmbient) {
      // Turn off synth oscillator hum
      if (synthOscillator.current) {
        try {
          synthOscillator.current.stop();
        } catch(e){}
        synthOscillator.current.disconnect();
        synthOscillator.current = null;
      }
      setAudioAmbient(false);
    } else {
      // Start elegant 432Hz "Olfactory Harmony" resonance tone
      try {
        if (!audioRef.current) {
          audioRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
        }
        
        const ctx = audioRef.current;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        // 432Hz natural musical note
        osc.type = 'sine';
        osc.frequency.setValueAtTime(432, ctx.currentTime);

        // Low volume to act as ambient, high-end showroom vibration
        gain.gain.setValueAtTime(0.0001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.02, ctx.currentTime + 1.5);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();

        synthOscillator.current = osc;
        synthGain.current = gain;
        setAudioAmbient(true);
      } catch (err) {
        console.warn('Audio context was blocked or unsupported on initial tap.', err);
      }
    }
  };

  return (
    <div className="bg-[#faf8ff] min-h-screen text-[#131b2e] font-sans relative flex flex-col justify-between overflow-hidden">
      
      {/* Dynamic Background aura blur */}
      <div className="ambient-glow -top-32 -left-32 opacity-80 pointer-events-none" />
      <div className="ambient-glow top-[40%] right-[-100px] opacity-60 pointer-events-none" />
      <div className="ambient-glow bottom-[-50px] left-[20%] opacity-70 pointer-events-none" />

      {/* Floating navigation header bar */}
      <Header 
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)}
        toggleCart={() => setIsCartOpen(true)}
      />

      {/* Main Sensory Content */}
      <main className="flex-1 pt-16 pb-20">

        {/* 1. SHOP SECTION (MASTER eCOMMERCE & IMAGE SCREENS) */}
        {activeSection === 'shop' && (
          <div className="animate-fade-in space-y-20">
            
            {/* HERO CAROUSEL NARRATIVE - Elegant Royal Blue image screen */}
            <section className="relative h-[90vh] min-h-[660px] flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 z-0">
                <img 
                  alt="Notes Royal Premium Blue Glass Reed Diffuser with Smoky Trails" 
                  className="w-full h-full object-cover select-none filter brightness-95" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBiAfCLeyEWDjGtlJj_p8mBPHTQbEEib4aOYLkeYdVvgeFnk_pf7ZqSsm7jHrZKuC3YMmK6w15kLZcoxQVSlYUVKtJMpIQjNdpGdvJQ7pkGSu7Igz_y9-0Uu1rcQYYbhnCBZXyTLWEvf_VvIiwvFD_r-62a0ahrLm8GiS0AlUkWth5VvWDEB8MTjNBLliODZOCCT0vpcNcxnV_r7e38Bk7fe5BbKeBGszHOeGwDan8SQnIk1I2RcT2MzmM7nS5L_eZK99LJiQUZmQ"
                />
                {/* Indigo ambient gradient overlay representing fragrance shadows */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#faf8ff]/85 via-[#faf8ff]/30 to-black/35 pointer-events-none" />
              </div>

              <div className="relative z-10 container mx-auto px-4 md:px-8 max-w-7xl flex flex-col items-start text-left">
                <div className="max-w-2xl space-y-6">
                  
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary-fixed rounded-full text-on-primary-fixed-variant font-mono text-[10px] tracking-wider uppercase font-bold">
                    <Sparkles className="w-3 h-3 text-secondary" />
                    First Drop: Limited Orchestrated Units
                  </div>

                  <h1 className="font-serif text-4xl md:text-6xl font-bold text-primary leading-tight tracking-tight">
                    Fragrance That Hits the <span className="text-[#5c4dbe] italic font-semibold block sm:inline">Right Notes</span>
                  </h1>

                  <p className="font-sans text-base md:text-lg text-on-surface-variant max-w-lg leading-relaxed">
                    Introducing Notes — a modern scent brand blending music, memory, and fragrance into everyday products for your body, car, and space.
                  </p>

                  <div className="flex flex-wrap gap-4 pt-4">
                    <button 
                      onClick={() => {
                        const target = document.getElementById('catalog-catalog');
                        if (target) target.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="px-8 py-4 bg-primary text-on-primary font-mono text-xs uppercase tracking-widest hover:bg-primary-container transition-all active:scale-95 shadow-md"
                    >
                      Shop the Collection
                    </button>
                    
                    <button 
                      onClick={() => setActiveSection('senza')}
                      className="px-8 py-4 border border-primary/40 bg-white/50 backdrop-blur text-primary font-mono text-xs uppercase tracking-widest hover:bg-white hover:border-primary transition-all active:scale-95"
                    >
                      Discover Senza Instrument
                    </button>
                  </div>

                </div>
              </div>

              {/* Olfactory sound wave indicator trigger */}
              <div className="absolute bottom-6 left-6 md:left-12 z-20 flex items-center gap-3">
                <button
                  onClick={toggleAmbientSound}
                  className={`p-3 rounded-full flex items-center justify-center transition-all ${
                    audioAmbient 
                      ? 'bg-secondary text-white ring-4 ring-secondary/20 animate-pulse' 
                      : 'bg-white text-primary border border-outline-variant hover:bg-surface-container'
                  }`}
                  aria-label="Toggle Olfactory Frequency Audio"
                >
                  {audioAmbient ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                </button>
                <div className="hidden sm:block text-left">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-[#555] block leading-none font-bold">Ambient Harmony</span>
                  <span className="font-serif text-[11px] text-primary italic">
                    {audioAmbient ? 'Active: 432Hz Clean Accord' : 'Tap to play fragrance background hum'}
                  </span>
                </div>
              </div>
            </section>

            {/* Staff Musical Line Divider */}
            <div className="px-4 md:px-8 max-w-7xl mx-auto w-full">
              <div className="staff-divider opacity-60"></div>
            </div>

            {/* SECOND SLOGAN HIGHLIGHT SECTION FROM SCREEN 1 */}
            <section className="container mx-auto max-w-7xl px-4 md:px-8 py-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                
                <div className="text-left space-y-6">
                  <span className="font-mono text-xs text-secondary tracking-widest uppercase block">Atmospheric Master class</span>
                  <h2 className="font-serif text-3xl md:text-5xl font-bold text-primary font-serif leading-tight">
                    Compose Your <span className="italic font-semibold block sm:inline">Atmosphere</span>
                  </h2>
                  <p className="font-sans text-on-surface-variant text-base leading-relaxed">
                    High-performance fragrance notes designed specifically for the modern intellectual. Discover our rhythmic compositions prepared to interact dynamically with atmosphere, memory, and personal workspace.
                  </p>
                  
                  <div className="flex gap-4 pt-2">
                    <button 
                      onClick={() => setActiveSection('composer')}
                      className="px-6 py-3.5 bg-secondary text-white font-mono text-[10px] uppercase font-bold tracking-widest hover:bg-secondary/90 transition-all flex items-center gap-2 rounded"
                    >
                      <Sparkles className="w-4 h-4 text-inverse-primary" />
                      Experiment in Scent Lab
                    </button>
                  </div>
                </div>

                <div className="bg-gradient-to-tr from-primary/10 via-[#c7bfff]/10 to-transparent p-6 rounded-xl flex items-center justify-center border border-outline-variant/20">
                  <blockquote className="font-serif text-lg italic text-[#222] text-left leading-relaxed py-6 pl-6 border-l-4 border-primary">
                    "Every scent tells a story. Notes was created around the idea that fragrance, like music, has rhythm, emotion, and memory. Each product is designed to leave a lasting impression — whether worn on the skin or released into your space."
                  </blockquote>
                </div>

              </div>
            </section>

            {/* Dynamic Interactive Product catalog list with Filtering & Searching */}
            <section id="catalog-catalog" className="container mx-auto max-w-7xl px-4 md:px-8 py-12 scroll-mt-24 space-y-12">
              
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-outline-variant/30 pb-6">
                <div>
                  <span className="font-mono text-xs text-secondary tracking-widest uppercase block">Our Catalog Resonance</span>
                  <h2 className="font-serif text-3xl font-bold text-primary">Inspired Compositions</h2>
                </div>

                {/* Filter and search buttons */}
                <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                  
                  {/* Search query box */}
                  <div className="relative w-full sm:w-56">
                    <input
                      type="text"
                      placeholder="Search scent tags..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 bg-white border border-outline-variant/50 rounded-md text-xs text-on-surface outline-none focus:border-primary transition-all font-mono"
                    />
                    <Search className="w-3.5 h-3.5 text-outline absolute left-3 top-3" />
                  </div>

                  {/* Scent filter pills */}
                  <div className="flex p-0.5 bg-surface-container rounded-lg border border-outline-variant/20 overflow-x-auto">
                    {[
                      { id: 'all', label: 'All' },
                      { id: 'cologne', label: 'Colognes' },
                      { id: 'diffuser', label: 'Instruments' },
                      { id: 'custom', label: 'Custom Blends' }
                    ].map((typeOption) => (
                      <button
                        key={typeOption.id}
                        onClick={() => setFilterType(typeOption.id as any)}
                        className={`px-4 py-1.5 rounded-md font-mono text-[10px] uppercase font-bold tracking-wider whitespace-nowrap transition-all ${
                          filterType === typeOption.id
                            ? 'bg-primary text-on-primary shadow-sm'
                            : 'text-on-surface-variant hover:text-primary'
                        }`}
                      >
                        {typeOption.label}
                      </button>
                    ))}
                  </div>

                </div>
              </div>

              {/* Grid block displaying filtered products */}
              {filteredProducts.length === 0 ? (
                <div className="p-16 border rounded bg-white text-center text-on-surface-variant space-y-4 max-w-xl mx-auto">
                  <Compass className="w-12 h-12 text-outline mx-auto stroke-1 animate-pulse" />
                  <div>
                    <p className="font-bold text-lg text-primary font-serif">No Olfactory matches found</p>
                    <p className="text-xs text-outline mt-1 font-mono">No elements correspond to "{searchQuery}". Try formulating a fresh custom scent in the composer lab!</p>
                  </div>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setFilterType('all');
                    }}
                    className="py-2.5 px-6 border border-primary text-primary font-mono text-[10px] uppercase tracking-wider font-bold hover:bg-primary hover:text-white"
                  >
                    Reset filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredProducts.map((p) => (
                    <ProductCard
                      key={p.id}
                      product={p}
                      onAddToCart={handleAddToCart}
                      onAddToFavorites={handleToggleFavorite}
                      isFavorite={favorites.includes(p.id)}
                    />
                  ))}
                </div>
              )}

            </section>

            {/* THE INSTRUMENT SPECIFICATIONS ADVERTISEMENT CARD */}
            <section className="bg-primary text-on-primary py-24 relative overflow-hidden">
              <div className="ambient-glow top-0 right-[-100px] opacity-20 pointer-events-none" />
              <div className="container mx-auto px-4 md:px-8 max-w-7xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                  
                  {/* Left Column: Image with soft gradient glowing background */}
                  <div className="flex justify-center">
                    <div className="relative group max-w-md w-full aspect-square bg-white/5 rounded-xl border border-white/10 flex items-center justify-center p-12 overflow-hidden shadow-2xl">
                      <div className="absolute inset-0 bg-gradient-to-b from-[#bdc2ff]/10 to-transparent pointer-events-none" />
                      <img 
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuA85J0TxL6TvgU7z4ldJ1RounYv8LyaEdDwEhmcy17GiaUY3Rs8-8lnnDsnaEB-nOtKI85wJqv_kxuCANjH0JLsoewBsg58l-wrREkoDIAw-uDUYhtOgYzunXKXXEQOk6ELV-NF3WNfO9QVf8WS7MGx-yytQcDBhJlAm1Tc1lvB2kJea7s01-0_2NnUUiB9rgANoxwcY1QjkiCfNKOWSNhOoUjHTch2-xxNBstYS4FleIraUzzyTG_2RvlQZu4z_BLmqM4Ru61XdA" 
                        alt="Senza Smart Diffuser Machine representation" 
                        className="max-h-full max-w-full object-contain filter brightness-110 group-hover:scale-103 transition-transform duration-700" 
                      />
                    </div>
                  </div>

                  {/* Right Column: Spec checklist */}
                  <div className="text-left space-y-8">
                    <div>
                      <span className="font-mono text-xs text-inverse-primary tracking-[0.25em] uppercase block mb-3">THE INSTRUMENT</span>
                      <h2 className="font-serif text-3xl md:text-5xl font-bold font-serif leading-tight">
                        Senza Smart Diffuser
                      </h2>
                    </div>

                    <p className="font-sans text-sm md:text-base text-primary-fixed-dim max-w-lg leading-relaxed">
                      Senza is designed for spaces where traditional colognes would be too intense. Its balanced micro-nebulization formula creates a smooth, lasting scent experience for your car, residential spaces, or personal workspace.
                    </p>

                    <ul className="space-y-4 font-mono text-xs text-[#dae2fd] tracking-wide">
                      <li className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-inverse-primary" />
                        CUSTOM AUTO-SCHEDULE CALENDARS
                      </li>
                      <li className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-inverse-primary" />
                        PRECISE DUAL-SLOT INTENSITY DIALS
                      </li>
                      <li className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-inverse-primary" />
                        SECURED BLUETOOTH CONNECTIVITY
                      </li>
                    </ul>

                    <div className="pt-4 flex flex-wrap gap-4">
                      <button 
                        onClick={() => setActiveSection('senza')}
                        className="px-8 py-4 bg-white text-primary font-mono text-xs uppercase tracking-widest hover:bg-surface-dim transition-all active:scale-95 shadow-md flex items-center gap-2"
                      >
                        Launch App Simulator
                        <ArrowRight className="w-4 h-4 text-primary" />
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            </section>

          </div>
        )}

        {/* 2. THE RHYTHM STORY NARRATIVE VIEW */}
        {activeSection === 'story' && (
          <div className="container mx-auto max-w-5xl px-4 md:px-8 py-12 animate-fade-in text-left space-y-12">
            
            <div className="max-w-2xl">
              <span className="font-mono text-xs text-secondary tracking-widest uppercase block mb-2">Our Philosophy</span>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-4">The Rhythm of Scent</h2>
              <p className="font-sans text-on-surface-variant text-base leading-relaxed">
                We believe that every fragrance, much like a beautiful orchestral composition, possesses structure, duration, and cadence. Here is how we break down our threefold creative path.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              <div className="p-6 bg-white border border-outline-variant/30 rounded-lg space-y-4">
                <span className="font-serif text-secondary text-2xl font-bold italic font-serif">01.</span>
                <h3 className="font-serif text-xl font-bold text-primary">Musical Notes</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  Vibrations that stir the soul, captured in liquid form. We treat notes as a sequence of dynamic frequencies responding to ambient heat and air draft.
                </p>
              </div>

              <div className="p-6 bg-white border border-outline-variant/30 rounded-lg space-y-4">
                <span className="font-serif text-secondary text-2xl font-bold italic font-serif">02.</span>
                <h3 className="font-serif text-xl font-bold text-primary">Written Notes</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  The literature, memory logs, and evocative storytelling of our lives, recorded through our chosen vessels, notebooks, and perfume tables.
                </p>
              </div>

              <div className="p-6 bg-white border border-outline-variant/30 rounded-lg space-y-4">
                <span className="font-serif text-secondary text-2xl font-bold italic font-serif">03.</span>
                <h3 className="font-serif text-xl font-bold text-primary">Fragrance Notes</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  The pure raw extract layers — Top notes, Heart notes, and Base foundations. Calculated and calibrated for exquisite, clean spatial performance.
                </p>
              </div>

            </div>

            {/* Custom interactive perfume process summary details and illustration */}
            <div className="bg-surface-container-low p-8 rounded-lg flex flex-col md:row items-center gap-8 border border-outline-variant/20">
              <div className="flex-1 space-y-4">
                <span className="font-mono text-[10px] font-bold text-secondary uppercase tracking-widest">Handcrafted in our labs</span>
                <h4 className="font-serif text-2xl font-bold text-primary">Artisanal Scent Synthesis</h4>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Every extraction cycle respects the natural longevity patterns of the botanical ingredients. We import lemon verbena leaves from Southern France, Moroccan jasmine, and authentic ambergris to guarantee notes that hold their melody for more than 24 hours.
                </p>
                <div className="pt-2">
                  <button 
                    onClick={() => setActiveSection('shop')}
                    className="font-mono text-xs uppercase text-primary font-bold hover:underline flex items-center gap-1"
                  >
                    Browse Our Formulations <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Graphic element symbolizing extraction flasks */}
              <div className="w-56 h-48 bg-white border border-outline-variant/30 rounded flex justify-center items-center shadow-inner relative p-4 shrink-0">
                <div className="absolute top-4 right-4 w-3.5 h-3.5 rounded-full bg-primary/20 animate-ping" />
                <div className="flex flex-col items-center">
                  <Disc className="w-16 h-16 text-primary stroke-1 animate-spin" style={{ animationDuration: '8s' }} />
                  <span className="font-mono text-[8px] text-outline mt-3">CO2 EXTRACTION SYSTEM</span>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* 3. SENZA CONNECTED SMART DIFFUSER SIMULATOR */}
        {activeSection === 'senza' && (
          <SenzaSimulator colognesList={allProductsList.filter(p => p.type === 'cologne')} />
        )}

        {/* 4. SCENT COMPOSER LAB VIEW */}
        {activeSection === 'composer' && (
          <ScentComposer 
            onAddCustomProduct={handleAddCustomProduct}
            onNavigateToCart={() => setIsCartOpen(true)}
          />
        )}

      </main>

      {/* CALL TO ACTION SECTION: "Start with the First Drop" */}
      <section className="bg-primary text-on-primary py-16 text-center relative overflow-hidden border-t border-white/10 shrink-0">
        <div className="ambient-glow bottom-[-50px] right-0 opacity-10 pointer-events-none" />
        <div className="container mx-auto px-4 max-w-2xl relative z-10 space-y-6">
          <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-tight">Start with the First Drop</h2>
          <p className="font-sans text-sm md:text-base text-inverse-primary leading-relaxed">
            Standard batches are carefully calibrated in our workshop to maintain pristine olfactory quality. Order standalones or our Smart Diffuser starter bundle today.
          </p>
          <div className="pt-2">
            <button
              onClick={() => {
                setActiveSection('shop');
                setTimeout(() => {
                  const target = document.getElementById('catalog-catalog');
                  if (target) target.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className="px-10 py-4 bg-white text-primary font-mono text-xs uppercase tracking-widest font-bold hover:bg-[#faf8ff] transition-transform active:scale-95 shadow-md inline-flex items-center gap-2"
            >
              Order Initial Batch
              <ArrowRight className="w-4 h-4 text-primary" />
            </button>
          </div>
        </div>
      </section>

      {/* Foot banner */}
      <footer className="w-full bg-[#131b2e] text-[#dae2fd] py-16 border-t border-[#1c2942] z-30 shrink-0">
        <div className="container mx-auto max-w-7xl px-4 md:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            
            {/* Logo and signature */}
            <div className="md:col-span-2 space-y-4 text-left">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-white">
                  <Disc className="w-4 h-4 text-white" />
                </div>
                <span className="font-serif text-lg font-bold text-white tracking-wide">Notes Fragrances</span>
              </div>
              <p className="text-xs text-[#a2aebd] max-w-sm leading-relaxed font-sans">
                Curating olfactory rhythms that synchronize seamlessly with human memory, fine living environments, and smart spatial instruments.
              </p>
              
              {/* Audio and sensory indicators bottom */}
              <div className="flex gap-2">
                <span className="px-2 py-0.5 bg-white/5 border border-white/10 rounded font-mono text-[8px] text-[#8fa8be] tracking-wider uppercase">CRAFTSMANSHIP PARING</span>
                <span className="px-2 py-0.5 bg-white/5 border border-white/10 rounded font-mono text-[8px] text-[#8fa8be] tracking-wider uppercase">432Hz HARMONY</span>
              </div>
            </div>

            {/* Links */}
            <div className="text-left space-y-4">
              <span className="font-mono text-[10px] font-bold text-[#8ba3c0] uppercase tracking-widest">Resonance Links</span>
              <ul className="space-y-2.5 text-xs text-[#a2aebd]">
                <li><button onClick={() => { setActiveSection('shop'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-white transition-colors">Our Catalog</button></li>
                <li><button onClick={() => setActiveSection('story')} className="hover:text-white transition-colors">Our Rhythm Narrative</button></li>
                <li><button onClick={() => setActiveSection('composer')} className="hover:text-white transition-colors">Olfactory Composer Lab</button></li>
                <li><button onClick={() => setActiveSection('senza')} className="hover:text-white transition-colors">Senza Connected Diffuser</button></li>
              </ul>
            </div>

            {/* Newsletter update */}
            <div className="text-left space-y-4">
              <span className="font-mono text-[10px] font-bold text-[#8ba3c0] uppercase tracking-widest">Olfactory Letters</span>
              <p className="text-xs text-[#a2aebd] leading-relaxed">
                Join our premium dispatch list to receive exclusive scent notifications, raw extract arrivals, and technical briefs.
              </p>

              {emailSubmitted ? (
                <div className="p-2 border border-green-500/20 bg-green-950/20 text-green-400 text-[11px] rounded font-mono flex items-center gap-1.5 animate-fade-in">
                  <Check className="w-3.5 h-3.5" />
                  Synced: dispatch subscription active
                </div>
              ) : (
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (emailValue.trim()) setEmailValueSubmitted(true);
                  }}
                  className="flex border-b border-[#a2aebd]/45 pb-1.5 items-center gap-1.5"
                >
                  <input
                    type="email"
                    required
                    value={emailValue}
                    onChange={(e) => setEmailValue(e.target.value)}
                    placeholder="Enter email address"
                    className="bg-transparent border-none text-xs text-white placeholder-[#788596] outline-none flex-1 focus:ring-0"
                  />
                  <button type="submit" className="text-[#a2aebd] hover:text-white transition-colors p-1" aria-label="Submit newsletter form">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>

          </div>

          <div className="border-t border-[#1c2942] pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-[#788a9c] font-mono leading-none">
            <p>© 2024 Notes Fragrances. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition-colors">Privacy Statement</a>
              <span>•</span>
              <a href="#" className="hover:text-white transition-colors">Scent Dispatch Policy</a>
            </div>
          </div>

        </div>
      </footer>

      {/* Sticky Mobile Bottom Bar (From Screen 1) */}
      <div className="fixed bottom-0 left-0 w-full bg-surface/90 backdrop-blur-md z-30 md:hidden flex gap-3 border-t border-outline-variant/15 p-4 shadow-xl">
        <button 
          onClick={() => {
            setActiveSection('composer');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex-1 flex items-center justify-center gap-2 border border-primary text-primary font-mono text-[10px] py-3.5 active:bg-surface-container transition-all font-bold"
        >
          <Sparkles className="w-4 h-4" />
          SCENT LAB
        </button>
        
        <button 
          onClick={() => {
            setActiveSection('shop');
            const target = document.getElementById('catalog-catalog');
            if (target) {
              target.scrollIntoView({ behavior: 'smooth' });
            } else {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          className="flex-2 bg-primary text-on-primary font-mono text-[10px] py-3.5 tracking-widest active:bg-primary-container transition-all font-bold"
        >
          SHOP NOW
        </button>
      </div>

      {/* Sliding shopping bag drawer panel overlay component */}
      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={() => setCartItems([])}
      />

    </div>
  );
}
