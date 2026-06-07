import React from 'react';
import { Sparkles, ShoppingBag, Eye, Heart, Disc, Info } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
  onAddToFavorites: (id: string) => void;
  isFavorite: boolean;
  key?: string | number;
}

export default function ProductCard({
  product,
  onAddToCart,
  onAddToFavorites,
  isFavorite
}: ProductCardProps) {
  const [showDetails, setShowDetails] = React.useState<boolean>(false);

  return (
    <div className="bg-white rounded-lg border border-outline-variant/30 hover:border-primary/30 transition-all duration-500 overflow-hidden flex flex-col justify-between group hover:shadow-lg relative">
      
      {/* Scent category Tag banner / Fav marker */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
        <span className="bg-primary/95 text-on-primary font-mono text-[9px] uppercase tracking-widest px-2.5 py-1 rounded shadow-sm">
          {product.type === 'diffuser' ? 'E-Instrument' : 'Active Accord'}
        </span>
      </div>

      <button
        onClick={() => onAddToFavorites(product.id)}
        className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/85 shadow-sm text-outline hover:text-red-500 hover:scale-110 active:scale-95 transition-all"
        aria-label="Add to Wishlist"
      >
        <Heart className={`w-4 h-4 ${isFavorite ? 'text-red-500 fill-red-500' : ''}`} />
      </button>

      {/* Main product display thumbnail */}
      <div className="w-full aspect-square bg-[#f2f3ff] p-6 flex items-center justify-center relative overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          className="max-h-full max-w-full object-contain mix-blend-multiply group-hover:scale-104 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-primary/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      </div>

      {/* Item summary credentials */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        
        <div className="space-y-1">
          {/* Scent notes micro chips */}
          <div className="flex flex-wrap gap-1.5 mb-2">
            {product.scentProfile.tags.map((tag) => (
              <span 
                key={tag}
                className="px-2.5 py-0.5 bg-surface-container text-on-surface-variant font-mono text-[9px] tracking-wider rounded-full uppercase"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex justify-between items-baseline gap-2">
            <h3 className="font-serif text-lg md:text-xl font-bold text-primary group-hover:text-secondary transition-colors leading-tight">
              {product.name}
            </h3>
            <span className="font-mono text-sm font-bold text-primary shrink-0">
              ${product.price.toFixed(2)}
            </span>
          </div>
          <p className="font-sans text-xs text-on-surface-variant italic">{product.tagline}</p>
        </div>

        <p className="font-sans text-xs text-[#555] line-clamp-3 leading-relaxed">
          {product.description}
        </p>

        {/* Expandable scent details panel (Fulfills tactile layout requirements) */}
        {showDetails && (
          <div className="p-3 bg-surface rounded-md border border-outline-variant/30 text-[11px] space-y-3 font-mono text-on-surface-variant animate-fade-in text-left">
            <div className="pb-1 border-b border-outline-variant/20 flex gap-2 items-center">
              <Disc className="w-3.5 h-3.5 text-primary animate-spin" style={{ animationDuration: '6s' }} />
              <span className="font-bold text-primary text-[10px] uppercase tracking-wider">Aromatic Structure:</span>
            </div>
            
            <div className="grid grid-cols-1 gap-2">
              <div>
                <span className="font-bold text-secondary uppercase block text-[9px] tracking-widest">TOP INFUSIONS</span>
                <p className="text-on-surface text-[10px]">{product.scentProfile.top.join(', ')}</p>
              </div>
              <div>
                <span className="font-bold text-secondary uppercase block text-[9px] tracking-widest">HEART RESONANCE</span>
                <p className="text-on-surface text-[10px]">{product.scentProfile.heart.join(', ')}</p>
              </div>
              <div>
                <span className="font-bold text-secondary uppercase block text-[9px] tracking-widest">BASE STABILIZERS</span>
                <p className="text-on-surface text-[10px]">{product.scentProfile.base.join(', ')}</p>
              </div>
            </div>
          </div>
        )}

        {/* CTA buttons */}
        <div className="flex gap-2 pt-2">
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="flex-1 py-3 border border-outline-variant/60 rounded text-label-caps font-mono text-[10px] tracking-wider text-on-surface hover:bg-surface-container active:scale-95 transition-all text-center flex items-center justify-center gap-1.5"
          >
            <Info className="w-3.5 h-3.5 text-[#666]" />
            {showDetails ? 'Hide Structure' : 'View Accords'}
          </button>
          
          <button
            onClick={() => onAddToCart(product)}
            className="px-4 py-3 bg-primary text-on-primary rounded hover:bg-primary-container active:scale-95 transition-all flex items-center justify-center shrink-0 shadow-sm"
            aria-label="Add current accord to bag"
          >
            <ShoppingBag className="w-4 h-4" />
          </button>
        </div>

      </div>

    </div>
  );
}
