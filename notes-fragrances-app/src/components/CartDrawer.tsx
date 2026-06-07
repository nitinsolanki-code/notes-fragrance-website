import React from 'react';
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight, CreditCard, Sparkles, Receipt } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}: CartDrawerProps) {
  const [checkoutStep, setCheckoutStep] = React.useState<'cart' | 'placed'>('cart');
  const [invoiceId, setInvoiceId] = React.useState<string>('');

  const subtotal = cartItems.reduce((acc, item) => {
    return acc + item.product.price * item.quantity;
  }, 0);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    const randomInvoice = 'NT-' + Math.floor(Math.random() * 900000 + 100000);
    setInvoiceId(randomInvoice);
    setCheckoutStep('placed');
  };

  const handleReset = () => {
    onClearCart();
    setCheckoutStep('cart');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" aria-labelledby="slide-over-title" role="dialog" aria-modal="true">
      <div className="absolute inset-0 overflow-hidden">
        {/* Backdrop glass blur */}
        <div 
          onClick={onClose}
          className="absolute inset-0 bg-primary/20 backdrop-blur-md transition-opacity duration-500 ease-in-out" 
        />

        <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
          <div className="pointer-events-auto w-screen max-w-md transform bg-surface shadow-2xl transition-all duration-500 ease-in-out border-l border-outline-variant/30">
            
            {/* Header */}
            <div className="flex flex-col h-full bg-surface">
              <div className="px-6 py-6 border-b border-outline-variant/30 flex justify-between items-center bg-white">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-primary" />
                  <h2 className="font-serif text-lg font-bold text-primary">Your Olfactory Bag</h2>
                </div>
                <button
                  onClick={onClose}
                  className="p-1 rounded-full text-on-surface-variant hover:bg-surface-container transition-colors"
                  aria-label="Close panel"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Steps views */}
              {checkoutStep === 'placed' ? (
                /* 2. SUCCESS PURCHASE PLACE STATE */
                <div className="flex-1 flex flex-col justify-center items-center p-8 text-center space-y-6 overflow-y-auto animate-fade-in">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-green-700 mx-auto">
                    <Receipt className="w-8 h-8" />
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="font-serif text-2xl font-bold text-primary">Atmosphere Ordered</h3>
                    <p className="font-sans text-sm text-on-surface-variant max-w-xs">
                      Your master formulation order is certified in our registries. Preparation of raw accords begins immediately.
                    </p>
                  </div>

                  {/* Receipt block */}
                  <div className="w-full bg-[#f2f3ff] p-5 rounded-md border border-primary/10 text-left space-y-3 font-mono text-xs text-on-surface">
                    <div className="flex justify-between border-b border-outline-variant/20 pb-2">
                      <span className="font-semibold text-outline">TRANSACTION ID:</span>
                      <span className="font-bold text-primary">{invoiceId}</span>
                    </div>

                    <div className="space-y-1">
                      <span className="font-semibold text-outline text-[10px] block">SHIPPED ACCORDS:</span>
                      {cartItems.map((item) => (
                        <div key={item.product.id} className="flex justify-between text-[11px]">
                          <span className="line-clamp-1 flex-1 pr-4">{item.product.name} (x{item.quantity})</span>
                          <span>${(item.product.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-between border-t border-outline-variant/20 pt-2 font-bold text-primary text-sm">
                      <span>Accords Value:</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="space-y-4 w-full">
                    <button
                      onClick={handleReset}
                      className="w-full py-4 bg-primary text-on-primary font-mono text-xs uppercase tracking-widest hover:bg-primary-container transition-transform active:scale-95"
                    >
                      Continue Customizing
                    </button>
                    <p className="text-[10px] font-mono text-outline">A dispatch statement with cargo routes tracking was released to your registered account.</p>
                  </div>

                </div>
              ) : (
                /* 1. SHOPPING CART LIST VIEW */
                <div className="flex-1 flex flex-col justify-between overflow-y-auto">
                  
                  {cartItems.length === 0 ? (
                    /* EMPTY VIEW */
                    <div className="flex-1 flex flex-col justify-center items-center p-8 text-center space-y-4">
                      <ShoppingBag className="w-12 h-12 text-outline-variant/80 stroke-1" />
                      <div className="space-y-1">
                        <p className="font-serif text-lg font-bold text-primary">Your bag is empty</p>
                        <p className="text-sm text-on-surface-variant">Explore our custom collection of olfactory rhythm diffusers and colognes.</p>
                      </div>
                      <button
                        onClick={onClose}
                        className="py-2.5 px-6 border border-primary text-primary font-mono text-xs uppercase tracking-wider hover:bg-primary hover:text-white transition-colors"
                      >
                        Browse Accords
                      </button>
                    </div>
                  ) : (
                    /* FILL ITEMS VIEW */
                    <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
                      {cartItems.map((item) => (
                        <div 
                          key={item.product.id} 
                          className="p-4 bg-white rounded border border-outline-variant/20 flex gap-4 items-start"
                        >
                          {/* Image */}
                          <div className="w-16 h-16 rounded overflow-hidden bg-surface-container-low shrink-0 flex items-center justify-center p-1">
                            <img 
                              src={item.product.image} 
                              alt={item.product.name} 
                              className="max-h-full max-w-full object-contain mix-blend-multiply"
                            />
                          </div>

                          {/* Info */}
                          <div className="flex-1 space-y-1">
                            <div className="flex justify-between items-start">
                              <h4 className="font-serif text-sm font-bold text-primary leading-tight">{item.product.name}</h4>
                              <span className="font-mono text-xs font-bold text-primary-fixed-dim">${(item.product.price * item.quantity).toFixed(2)}</span>
                            </div>
                            
                            <p className="text-[11px] text-on-surface-variant font-mono uppercase tracking-wide leading-none">{item.product.tagline}</p>
                            
                            {/* Product specifics note tags */}
                            <div className="flex flex-wrap gap-1 pt-1.5">
                              {item.product.scentProfile.tags.slice(0, 2).map((tag, tIdx) => (
                                <span key={tIdx} className="px-1.5 py-0.5 bg-outline-variant/20 text-outline text-[8px] font-mono rounded">
                                  {tag}
                                </span>
                              ))}
                            </div>

                            {/* Quantity modifer tool */}
                            <div className="flex justify-between items-center pt-2">
                              <div className="flex items-center border border-outline-variant/50 rounded-sm">
                                <button
                                  onClick={() => onUpdateQuantity(item.product.id, -1)}
                                  className="px-2 py-1 hover:bg-surface-container-low transition-colors"
                                  aria-label="Decrease quantity"
                                >
                                  <Minus className="w-3.5 h-3.5 text-on-surface" />
                                </button>
                                <span className="px-3 text-xs font-mono font-bold text-primary">{item.quantity}</span>
                                <button
                                  onClick={() => onUpdateQuantity(item.product.id, 1)}
                                  className="px-2 py-1 hover:bg-surface-container-low transition-colors"
                                  aria-label="Increase quantity"
                                >
                                  <Plus className="w-3.5 h-3.5 text-on-surface" />
                                </button>
                              </div>

                              <button
                                onClick={() => onRemoveItem(item.product.id)}
                                className="text-[#888] hover:text-red-500 p-1.5 transition-colors"
                                aria-label="Remove item"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>

                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Summary & Checkout Footer triggers */}
                  {cartItems.length > 0 && (
                    <div className="border-t border-outline-variant/30 bg-white px-6 py-6 space-y-4">
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-xs text-on-surface-variant font-mono">
                          <span>Fragrance Subtotal:</span>
                          <span>${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-xs text-on-surface-variant font-mono">
                          <span>Master Accords Packaging:</span>
                          <span className="text-green-600 font-bold">COMPLIMENTARY</span>
                        </div>
                        <div className="flex justify-between text-sm font-bold text-primary pt-2 border-t border-outline-variant/20 font-serif">
                          <span>Total Accord Value:</span>
                          <span>${subtotal.toFixed(2)}</span>
                        </div>
                      </div>

                      {/* Secured checkout button */}
                      <button
                        onClick={handleCheckout}
                        className="w-full py-4 bg-primary text-on-primary font-mono text-xs uppercase tracking-widest hover:bg-primary-container transition-all active:scale-95 shadow-md flex items-center justify-center gap-2"
                      >
                        <CreditCard className="w-4 h-4 text-inverse-primary" />
                        Complete Secure Order
                        <ArrowRight className="w-4 h-4" />
                      </button>

                      <p className="text-[10px] text-center text-outline font-mono">Complimentary express dispatch & trial fragrance samples included.</p>
                    </div>
                  )}

                </div>
              )}

            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
