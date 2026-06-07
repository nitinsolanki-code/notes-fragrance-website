import React from 'react';
import { Sparkles, Sliders, Music, Plus, Check, Info } from 'lucide-react';
import { ScentNote, Product } from '../types';
import { MASTER_NOTES } from '../data';

interface ScentComposerProps {
  onAddCustomProduct: (customProduct: Product) => void;
  onNavigateToCart: () => void;
}

export default function ScentComposer({ onAddCustomProduct, onNavigateToCart }: ScentComposerProps) {
  // Selections
  const [selectedTop, setSelectedTop] = React.useState<ScentNote>(MASTER_NOTES.find(n => n.category === 'top')!);
  const [selectedHeart, setSelectedHeart] = React.useState<ScentNote>(MASTER_NOTES.find(n => n.category === 'heart')!);
  const [selectedBase, setSelectedBase] = React.useState<ScentNote>(MASTER_NOTES.find(n => n.category === 'base')!);

  // Parameters
  const [intensity, setIntensity] = React.useState<number>(75); // 0-100
  const [pulseFrequency, setPulseFrequency] = React.useState<number>(50); // 0-100
  const [customName, setCustomName] = React.useState<string>('Rhythmic Cadence No. 9');

  // Success state
  const [composedProduct, setComposedProduct] = React.useState<Product | null>(null);

  // Filter notes by category
  const topNotes = MASTER_NOTES.filter((n) => n.category === 'top');
  const heartNotes = MASTER_NOTES.filter((n) => n.category === 'heart');
  const baseNotes = MASTER_NOTES.filter((n) => n.category === 'base');

  // Compute live waveform path based on chosen notes' intensity & sliders
  const generateWavePath = () => {
    const points: string[] = [];
    const width = 600;
    const height = 120;
    const amplitude = (intensity / 100) * 45; // Based on intensity
    const freq = (pulseFrequency / 100) * 0.08 + 0.01; // Based on frequency slider

    for (let x = 0; x <= width; x += 5) {
      // Scent profiles alter waves recursively
      const scentMultiplier = (selectedTop.intensity + selectedHeart.intensity + selectedBase.intensity) / 3;
      const wave1 = Math.sin(x * freq + Date.now() * 0.003) * amplitude;
      const wave2 = Math.cos(x * freq * 0.5 - Date.now() * 0.002) * (amplitude * 0.4);
      const waveSum = height / 2 + (wave1 + wave2) * (scentMultiplier / 7);
      points.push(`${x === 0 ? 'M' : 'L'} ${x} ${waveSum}`);
    }
    return points.join(' ');
  };

  const [wavePath, setWavePath] = React.useState('');

  React.useEffect(() => {
    const interval = setInterval(() => {
      setWavePath(generateWavePath());
    }, 40);
    return () => clearInterval(interval);
  }, [intensity, pulseFrequency, selectedTop, selectedHeart, selectedBase]);

  const handleCompose = () => {
    const uniqueId = `custom-composition-${Date.now()}`;
    const customProduct: Product = {
      id: uniqueId,
      name: customName || 'Custom Olfactory Accord',
      tagline: `Composed Atmosphere: ${selectedTop.name} & ${selectedHeart.name}`,
      price: 95.00,
      description: `A custom fragrance blend hand-crafted with top notes of ${selectedTop.name}, heart notes of ${selectedHeart.name}, and standard base notes of ${selectedBase.name}. Formulated with a designed intensity parameter of ${intensity}% and pulse frequency of ${pulseFrequency}Hz.`,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBiAfCLeyEWDjGtlJj_p8mBPHTQbEEib4aOYLkeYdVvgeFnk_pf7ZqSsm7jHrZKuC3YMmK6w15kLZcoxQVSlYUVKtJMpIQjNdpGdvJQ7pkGSu7Igz_y9-0Uu1rcQYYbhnCBZXyTLWEvf_VvIiwvFD_r-62a0ahrLm8GiS0AlUkWth5VvWDEB8MTjNBLliODZOCCT0vpcNcxnV_r7e38Bk7fe5BbKeBGszHOeGwDan8SQnIk1I2RcT2MzmM7nS5L_eZK99LJiQUZmQ', // Transparent blue cologne bottle representing a custom masterpiece
      scentProfile: {
        tags: [selectedTop.name.toUpperCase(), selectedHeart.name.toUpperCase(), 'CUSTOM COMPOSITION'],
        top: [selectedTop.name],
        heart: [selectedHeart.name],
        base: [selectedBase.name]
      },
      type: 'custom'
    };

    onAddCustomProduct(customProduct);
    setComposedProduct(customProduct);
  };

  return (
    <section className="py-12 bg-surface">
      <div className="container mx-auto max-w-7xl px-4 md:px-8">
        
        {/* Intro */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span className="font-mono text-xs text-secondary tracking-[0.25em] uppercase block mb-3">The Sensory Laboratory</span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-primary mb-4">Compose Your Atmosphere</h2>
          <p className="font-sans text-on-surface-variant text-base md:text-lg">
            Fragrance, like fine music, is structured around harmonious chords. Unleash your inner composer and blend top, heart, and base notes to create your signature olfactory rhythm.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Scent Ingredient Selector Columns - Left (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* 1. TOP NOTES */}
            <div className="glass-card p-6 rounded-lg">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-primary/10 text-primary font-mono text-xs flex items-center justify-center font-bold">1</span>
                  <h3 className="font-serif text-lg font-bold text-primary">Top Notes</h3>
                </div>
                <span className="font-mono text-[10px] text-outline uppercase tracking-wider">Initial Scent Impact (15m - 30m)</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {topNotes.map((note) => (
                  <div
                    key={note.name}
                    onClick={() => setSelectedTop(note)}
                    className={`p-4 rounded-md border text-left cursor-pointer transition-all duration-300 ${
                      selectedTop.name === note.name
                        ? 'border-primary bg-primary/5 text-primary shadow-sm'
                        : 'border-outline-variant/50 bg-white hover:border-outline text-on-surface'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-mono text-[10px] uppercase font-bold tracking-wider text-secondary">
                        {note.name}
                      </span>
                      {selectedTop.name === note.name ? (
                        <Check className="w-4 h-4 text-primary" />
                      ) : (
                        <span className="w-4 h-4 rounded-full border border-outline-variant" />
                      )}
                    </div>
                    <p className="text-xs text-on-surface-variant line-clamp-2 leading-relaxed">{note.description}</p>
                    <div className="mt-3 flex items-center gap-1.5 font-mono text-[9px] text-outline">
                      <span>Refractive Vitality:</span>
                      <span className="font-semibold text-primary">{note.intensity}/10</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. HEART NOTES */}
            <div className="glass-card p-6 rounded-lg">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-primary/10 text-primary font-mono text-xs flex items-center justify-center font-bold">2</span>
                  <h3 className="font-serif text-lg font-bold text-primary">Heart Notes</h3>
                </div>
                <span className="font-mono text-[10px] text-outline uppercase tracking-wider">The Sensory Core (2h - 4h)</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {heartNotes.map((note) => (
                  <div
                    key={note.name}
                    onClick={() => setSelectedHeart(note)}
                    className={`p-4 rounded-md border text-left cursor-pointer transition-all duration-300 ${
                      selectedHeart.name === note.name
                        ? 'border-primary bg-primary/5 text-primary shadow-sm'
                        : 'border-outline-variant/50 bg-white hover:border-outline text-on-surface'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-mono text-[10px] uppercase font-bold tracking-wider text-secondary">
                        {note.name}
                      </span>
                      {selectedHeart.name === note.name ? (
                        <Check className="w-4 h-4 text-primary" />
                      ) : (
                        <span className="w-4 h-4 rounded-full border border-outline-variant" />
                      )}
                    </div>
                    <p className="text-xs text-on-surface-variant line-clamp-2 leading-relaxed">{note.description}</p>
                    <div className="mt-3 flex items-center gap-1.5 font-mono text-[9px] text-outline">
                      <span>Atmospheric warmth:</span>
                      <span className="font-semibold text-primary">{note.intensity}/10</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. BASE NOTES */}
            <div className="glass-card p-6 rounded-lg">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-primary/10 text-primary font-mono text-xs flex items-center justify-center font-bold">3</span>
                  <h3 className="font-serif text-lg font-bold text-primary">Base Notes</h3>
                </div>
                <span className="font-mono text-[10px] text-outline uppercase tracking-wider">Deep Longevity (24h+)</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {baseNotes.map((note) => (
                  <div
                    key={note.name}
                    onClick={() => setSelectedBase(note)}
                    className={`p-4 rounded-md border text-left cursor-pointer transition-all duration-300 ${
                      selectedBase.name === note.name
                        ? 'border-primary bg-primary/5 text-primary shadow-sm'
                        : 'border-outline-variant/50 bg-white hover:border-outline text-on-surface'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-mono text-[10px] uppercase font-bold tracking-wider text-secondary">
                        {note.name}
                      </span>
                      {selectedBase.name === note.name ? (
                        <Check className="w-4 h-4 text-primary" />
                      ) : (
                        <span className="w-4 h-4 rounded-full border border-outline-variant" />
                      )}
                    </div>
                    <p className="text-xs text-on-surface-variant line-clamp-2 leading-relaxed">{note.description}</p>
                    <div className="mt-3 flex items-center gap-1.5 font-mono text-[9px] text-outline">
                      <span>Structural Anchorage:</span>
                      <span className="font-semibold text-primary">{note.intensity}/10</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Visualizing Laboratory Panel - Right (4 cols) */}
          <div className="lg:col-span-4 sticky top-28 space-y-6">
            
            {/* Live Interactive Waveform Visualization & Tactile Sliders */}
            <div className="glass-card p-6 rounded-lg text-center space-y-6">
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-primary" />
                  <span className="font-mono text-[11px] font-bold tracking-wider text-primary uppercase">Rhythm Parameters</span>
                </div>
                <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-ping" />
              </div>

              {/* Olfactory wave container */}
              <div className="w-full bg-primary/5 rounded-md p-4 flex flex-col justify-center items-center border border-primary/10">
                <span className="font-mono text-[9px] text-outline uppercase tracking-widest mb-1">Interactive Resonance Waveform</span>
                <svg className="w-full h-24 overflow-hidden" viewBox="0 0 600 120">
                  <path
                    d={wavePath}
                    fill="none"
                    stroke="url(#gradient-aroma)"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <defs>
                    <linearGradient id="gradient-aroma" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#000666" />
                      <stop offset="50%" stopColor="#5c4dbe" />
                      <stop offset="100%" stopColor="#bdc2ff" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="flex justify-between w-full mt-2 font-mono text-[9px] text-outline px-1">
                  <span>TOP: {selectedTop.name.split(' ')[0]}</span>
                  <span>HEART: {selectedHeart.name.split(' ')[0]}</span>
                  <span>BASE: {selectedBase.name.split(' ')[0]}</span>
                </div>
              </div>

              {/* Dials controls */}
              <div className="space-y-4 text-left">
                {/* 1. Scent Intensity Slider */}
                <div>
                  <div className="flex justify-between items-center mb-1 text-xs">
                    <span className="font-mono font-bold text-on-surface uppercase tracking-wide">Aromatic Intensity</span>
                    <span className="font-mono text-secondary font-bold">{intensity}%</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={intensity}
                    onChange={(e) => setIntensity(Number(e.target.value))}
                    className="w-full h-1 bg-outline-variant rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <span className="font-mono text-[9px] text-outline block mt-0.5">Controls the concentration ratio of oils within raw extract state.</span>
                </div>

                {/* 2. Rhythm Dial (Pulse frequency) */}
                <div>
                  <div className="flex justify-between items-center mb-1 text-xs">
                    <span className="font-mono font-bold text-on-surface uppercase tracking-wide">Diffusion Pulse Rhythm</span>
                    <span className="font-mono text-secondary font-bold">{pulseFrequency}Hz</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={pulseFrequency}
                    onChange={(e) => setPulseFrequency(Number(e.target.value))}
                    className="w-full h-1 bg-outline-variant rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                  <span className="font-mono text-[9px] text-outline block mt-0.5">Manages the intervals and micro-vibrations for air release.</span>
                </div>
              </div>

              {/* Scent naming */}
              <div className="text-left space-y-1.5">
                <label className="font-mono text-[10px] font-bold text-on-surface uppercase block">Label Your Creation</label>
                <input
                  type="text"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  className="w-full bg-white border border-outline-variant rounded-md px-3 py-2 text-sm text-on-surface font-serif outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all"
                  placeholder="e.g., Celestial Rhythm No. 7"
                />
              </div>

              {/* Submit panel */}
              <div className="pt-2">
                {composedProduct ? (
                  <div className="space-y-3">
                    <div className="p-3 bg-green-50 text-green-800 border border-green-200 text-xs rounded-md text-left flex gap-2 items-start">
                      <Sparkles className="w-5 h-5 text-green-600 shrink-0" />
                      <div>
                        <p className="font-bold">Composition Added Successfully!</p>
                        <p className="text-[11px] mt-0.5 text-green-700">Your custom formulation "{composedProduct.name}" has been calculated and added to your bag.</p>
                      </div>
                    </div>
                    <button
                      onClick={onNavigateToCart}
                      className="w-full py-4 bg-secondary text-white font-mono text-xs uppercase tracking-widest text-center block hover:opacity-95 transition-opacity"
                    >
                      Open Cart & Checkout
                    </button>
                    <button
                      onClick={() => setComposedProduct(null)}
                      className="w-full py-2.5 text-outline hover:text-primary font-mono text-[10px] uppercase tracking-wider text-center"
                    >
                      Compose Another Blend
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={handleCompose}
                    className="w-full py-4 bg-primary text-on-primary font-mono text-xs uppercase tracking-widest hover:bg-primary-container transition-all active:scale-95 shadow-md flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4 text-inverse-primary" />
                    Compose & Add to Bag — $95.00
                  </button>
                )}
              </div>

            </div>

            {/* Educational Accord Card */}
            <div className="bg-surface-container-low p-4 rounded bg-opacity-70 text-left border border-outline-variant/30 flex gap-3 text-xs text-on-surface-variant leading-relaxed">
              <Info className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="font-bold text-primary text-xs font-serif block">Formulating Olfactory Chords</span>
                <p>When our experts formulate a customized release, we match top ingredients with stabilizing heavy core bases. Higher intensity levels dictate increased oil weight, optimal for large residential salons or open-frame vehicle circulation.</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
