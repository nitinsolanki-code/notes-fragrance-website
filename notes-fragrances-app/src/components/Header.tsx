import React from 'react';
import { ShoppingBag, Sparkles, Menu, Disc, HelpCircle } from 'lucide-react';

interface HeaderProps {
  activeSection: 'shop' | 'story' | 'senza' | 'composer';
  setActiveSection: (sec: 'shop' | 'story' | 'senza' | 'composer') => void;
  cartCount: number;
  toggleCart: () => void;
}

export default function Header({
  activeSection,
  setActiveSection,
  cartCount,
  toggleCart
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <header className="fixed top-0 w-full z-40 bg-surface/85 backdrop-blur-xl border-b border-outline-variant/30 transition-all duration-300">
      <div className="container mx-auto max-w-7xl px-4 md:px-8 py-4 flex justify-between items-center">
        
        {/* Brand Identity */}
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => setActiveSection('shop')}
        >
          {/* Decorative Logo Symbol */}
          <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-on-primary shadow-sm transition-transform duration-500 group-hover:rotate-180">
            <Disc className="w-5 h-5 text-inverse-primary" />
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-xl font-bold tracking-tight text-primary">Notes</span>
            <span className="font-mono text-[9px] text-secondary tracking-[0.2em] uppercase leading-none">Fragrances</span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {[
            { id: 'shop', label: 'Our Collection' },
            { id: 'story', label: 'The Rhythm' },
            { id: 'senza', label: 'Senza Smart Diffuser' },
            { id: 'composer', label: 'Composer Lab' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveSection(item.id as any);
                setMobileMenuOpen(false);
              }}
              className={`font-mono text-xs uppercase tracking-widest py-1 border-b-2 transition-all duration-300 ${
                activeSection === item.id
                  ? 'border-primary text-primary font-semibold'
                  : 'border-transparent text-on-surface-variant hover:text-primary hover:border-outline-variant'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-4">
          <button 
            onClick={toggleCart}
            className="relative p-2.5 rounded-full hover:bg-surface-container transition-colors group cursor-pointer"
            aria-label="Toggle Shopping Bag"
            id="cart-toggle-btn"
          >
            <ShoppingBag className="w-5 h-5 text-on-surface group-hover:text-primary transition-colors" />
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 w-5 h-5 bg-secondary text-white text-[10px] font-mono leading-none rounded-full flex items-center justify-center animate-pulse">
                {cartCount}
              </span>
            )}
          </button>

          {/* Scent Composer Invitation Quick Action */}
          <button
            onClick={() => setActiveSection('composer')}
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-primary-fixed text-on-primary-fixed-variant font-mono text-[10px] tracking-wide rounded-full hover:bg-primary-fixed-dim transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            COMPOSE BLEND
          </button>

          {/* Mobile Drawer Trigger */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-full hover:bg-surface-container transition-colors"
            placeholder="Mobile Navigation Menu"
          >
            <Menu className="w-5 h-5 text-on-surface" />
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-outline-variant/30 bg-surface-container-lowest px-4 py-6 space-y-4 animate-fade-in">
          {[
            { id: 'shop', label: 'Our Collection' },
            { id: 'story', label: 'The Rhythm Narrative' },
            { id: 'senza', label: 'Senza Smart Diffuser' },
            { id: 'composer', label: 'Interactive Composer Lab' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveSection(item.id as any);
                setMobileMenuOpen(false);
              }}
              className={`block w-full text-left font-mono text-xs uppercase tracking-widest py-2 px-3 rounded ${
                activeSection === item.id
                  ? 'bg-primary text-on-primary font-semibold'
                  : 'text-on-surface-variant hover:bg-surface-container'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
