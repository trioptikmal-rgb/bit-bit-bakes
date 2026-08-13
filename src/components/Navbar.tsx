import React, { useState } from 'react';
import { ShoppingBag, Search, Gift, Clock, Sparkles, X, ChevronRight, Cake } from 'lucide-react';
import { Product } from '../types';

interface NavbarProps {
  cartItemCount: number;
  cartTotal: number;
  onOpenCart: () => void;
  onOpenCustomBox: () => void;
  onOpenOrderTracker: () => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
  activeCategory: string;
  onSelectCategory: (cat: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartItemCount,
  cartTotal,
  onOpenCart,
  onOpenCustomBox,
  onOpenOrderTracker,
  products,
  onSelectProduct,
  activeCategory,
  onSelectCategory,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const filteredProducts = searchQuery.trim()
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.flavorNotes.some((n) => n.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : [];

  const handleSelectSearchResult = (product: Product) => {
    onSelectProduct(product);
    setSearchQuery('');
    setIsSearchOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FCFAF7]/95 backdrop-blur-md border-b border-[#E5DED4]">
      {/* Top Announcement Bar */}
      <div className="bg-[#2D2926] text-[#FCFAF7] text-xs py-2 px-4 text-center font-medium tracking-wider uppercase flex items-center justify-center gap-3">
        <span className="flex items-center gap-1 text-[#D9B99B] font-bold">
          <Sparkles className="w-3.5 h-3.5 text-[#D9B99B]" />
          Fresh Batch Ready
        </span>
        <span className="hidden sm:inline text-[#E5DED4]/40">|</span>
        <span className="hidden sm:inline tracking-normal text-[11px] normal-case opacity-90">
          Order by 2:00 PM for Same-Day Local Express Delivery
        </span>
        <span className="text-[#E5DED4]/40">•</span>
        <span className="underline decoration-[#D9B99B] cursor-pointer hover:text-[#D9B99B] transition tracking-wider text-[11px]" onClick={onOpenCustomBox}>
          Build Assorted 6 or 12 Gift Box
        </span>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => onSelectCategory('all')}>
          <div className="w-10 h-10 bg-[#2D2926] text-[#FCFAF7] flex items-center justify-center font-serif text-lg font-bold group-hover:bg-[#D9B99B] transition-colors">
            B
          </div>
          <div>
            <h1 className="font-serif text-2xl font-bold tracking-[2px] uppercase text-[#2D2926] group-hover:text-[#D9B99B] transition-colors leading-none">
              Bit Bit Bakery
            </h1>
            <p className="text-[10px] tracking-[0.2em] uppercase text-[#2D2926]/60 font-sans mt-0.5 font-bold">
              Artisanal Handcrafted Bakes
            </p>
          </div>
        </div>

        {/* Desktop Category Links */}
        <nav className="hidden lg:flex items-center gap-8 text-xs font-bold uppercase tracking-[1px] text-[#2D2926]">
          <button
            onClick={() => {
              onSelectCategory('all');
              document.getElementById('product-catalog')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className={`transition hover:text-[#D9B99B] ${activeCategory === 'all' ? 'text-[#2D2926] font-extrabold border-b-2 border-[#2D2926] pb-1' : 'opacity-70'}`}
          >
            All Bakes
          </button>
          <button
            onClick={() => {
              onSelectCategory('cupcakes');
              document.getElementById('product-catalog')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className={`transition hover:text-[#D9B99B] ${activeCategory === 'cupcakes' ? 'text-[#2D2926] font-extrabold border-b-2 border-[#2D2926] pb-1' : 'opacity-70'}`}
          >
            Cupcakes
          </button>
          <button
            onClick={() => {
              onSelectCategory('madeleines');
              document.getElementById('product-catalog')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className={`transition hover:text-[#D9B99B] ${activeCategory === 'madeleines' ? 'text-[#2D2926] font-extrabold border-b-2 border-[#2D2926] pb-1' : 'opacity-70'}`}
          >
            Madeleines
          </button>
          <button
            onClick={() => {
              onSelectCategory('cookies');
              document.getElementById('product-catalog')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className={`transition hover:text-[#D9B99B] ${activeCategory === 'cookies' ? 'text-[#2D2926] font-extrabold border-b-2 border-[#2D2926] pb-1' : 'opacity-70'}`}
          >
            Cookies
          </button>
          <button
            onClick={() => {
              onSelectCategory('butter-cakes');
              document.getElementById('product-catalog')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className={`transition hover:text-[#D9B99B] ${activeCategory === 'butter-cakes' ? 'text-[#2D2926] font-extrabold border-b-2 border-[#2D2926] pb-1' : 'opacity-70'}`}
          >
            Butter Cakes
          </button>
          <button
            onClick={() => {
              document.getElementById('daily-bakes')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="text-[#2D2926] hover:text-[#D9B99B] transition font-bold flex items-center gap-1.5 opacity-80"
          >
            <Clock className="w-3.5 h-3.5 text-[#D9B99B]" />
            Daily Bakes
          </button>
          <button
            onClick={() => {
              document.getElementById('instagram-feed')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="hover:text-[#D9B99B] transition text-[#2D2926]/70 opacity-70"
          >
            #BitBitMoments
          </button>
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          {/* Quick Search */}
          <div className="relative">
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-2 text-[#2D2926] hover:bg-[#E5DED4]/50 border border-[#E5DED4] transition"
              title="Search Bakes"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Instant Search Popover */}
            {isSearchOpen && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-[#FCFAF7] shadow-xl border border-[#E5DED4] p-4 z-50">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E5DED4]">
                  <div className="flex items-center gap-2 flex-1 bg-white px-3 py-1.5 border border-[#E5DED4]">
                    <Search className="w-4 h-4 text-[#2D2926]/50" />
                    <input
                      type="text"
                      placeholder="Search flavor, e.g. Earl Grey, Miso..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      autoFocus
                      className="w-full text-sm outline-none text-[#2D2926] placeholder:text-[#2D2926]/40"
                    />
                  </div>
                  <button onClick={() => setIsSearchOpen(false)} className="text-[#2D2926]/60 hover:text-[#2D2926]">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="max-h-72 overflow-y-auto mt-2 divide-y divide-[#E5DED4]">
                  {searchQuery.trim() === '' ? (
                    <div className="py-4 text-center text-xs text-[#2D2926]/60">
                      Try searching <span className="font-semibold text-[#2D2926]">"Madeleine"</span>, <span className="font-semibold text-[#2D2926]">"Lavender"</span>, or <span className="font-semibold text-[#2D2926]">"Pecan"</span>
                    </div>
                  ) : filteredProducts.length === 0 ? (
                    <div className="py-6 text-center text-xs text-[#2D2926]/60">
                      No bakes matched "{searchQuery}"
                    </div>
                  ) : (
                    filteredProducts.map((product) => (
                      <button
                        key={product.id}
                        onClick={() => handleSelectSearchResult(product)}
                        className="w-full py-2.5 px-2 flex items-center gap-3 text-left hover:bg-[#E5DED4]/40 transition"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-10 h-10 object-cover border border-[#E5DED4]"
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-bold text-[#2D2926] truncate">{product.name}</p>
                          <p className="text-[11px] text-[#2D2926]/60 capitalize">{product.category} • ${product.price.toFixed(2)}</p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-[#2D2926]/50" />
                      </button>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Build a Box Quick Action */}
          <button
            onClick={onOpenCustomBox}
            className="hidden sm:flex items-center gap-2 text-xs font-bold uppercase tracking-wider bg-[#E5DED4]/60 text-[#2D2926] px-4 py-2.5 border border-[#E5DED4] hover:bg-[#2D2926] hover:text-white transition"
          >
            <Gift className="w-3.5 h-3.5 text-[#D9B99B]" />
            <span>Build Box</span>
          </button>

          {/* Track Order Button */}
          <button
            onClick={onOpenOrderTracker}
            className="hidden md:flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2D2926]/70 hover:text-[#2D2926] px-3 py-2 border border-transparent hover:border-[#E5DED4] transition"
            title="Track Order"
          >
            <Cake className="w-3.5 h-3.5 text-[#D9B99B]" />
            <span>Track Order</span>
          </button>

          {/* Cart Button */}
          <button
            onClick={onOpenCart}
            className="relative bg-[#2D2926] text-[#FCFAF7] px-5 py-2.5 flex items-center gap-2 hover:bg-[#D9B99B] hover:text-[#2D2926] transition tracking-wider text-xs font-bold uppercase"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Cart</span>
            {cartItemCount > 0 && (
              <span className="bg-[#D9B99B] text-[#2D2926] text-[10px] font-bold px-1.5 py-0.5 ml-0.5">
                {cartItemCount}
              </span>
            )}
            {cartTotal > 0 && (
              <span className="hidden sm:inline text-xs opacity-90 border-l border-white/20 pl-2">
                ${cartTotal.toFixed(2)}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Sub category ticker bar on mobile */}
      <div className="lg:hidden flex items-center overflow-x-auto gap-2 px-4 py-2 bg-[#FCFAF7] border-t border-[#E5DED4] text-xs font-bold uppercase tracking-wider no-scrollbar">
        <button
          onClick={() => {
            onSelectCategory('all');
            document.getElementById('product-catalog')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className={`px-3 py-1 border whitespace-nowrap ${activeCategory === 'all' ? 'bg-[#2D2926] text-white border-[#2D2926]' : 'bg-white text-[#2D2926] border-[#E5DED4]'}`}
        >
          All Bakes
        </button>
        <button
          onClick={() => {
            onSelectCategory('cupcakes');
            document.getElementById('product-catalog')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className={`px-3 py-1 border whitespace-nowrap ${activeCategory === 'cupcakes' ? 'bg-[#2D2926] text-white border-[#2D2926]' : 'bg-white text-[#2D2926] border-[#E5DED4]'}`}
        >
          🧁 Cupcakes
        </button>
        <button
          onClick={() => {
            onSelectCategory('madeleines');
            document.getElementById('product-catalog')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className={`px-3 py-1 border whitespace-nowrap ${activeCategory === 'madeleines' ? 'bg-[#2D2926] text-white border-[#2D2926]' : 'bg-white text-[#2D2926] border-[#E5DED4]'}`}
        >
          🐚 Madeleines
        </button>
        <button
          onClick={() => {
            onSelectCategory('cookies');
            document.getElementById('product-catalog')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className={`px-3 py-1 border whitespace-nowrap ${activeCategory === 'cookies' ? 'bg-[#2D2926] text-white border-[#2D2926]' : 'bg-white text-[#2D2926] border-[#E5DED4]'}`}
        >
          🍪 Cookies
        </button>
        <button
          onClick={() => {
            onSelectCategory('butter-cakes');
            document.getElementById('product-catalog')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className={`px-3 py-1 border whitespace-nowrap ${activeCategory === 'butter-cakes' ? 'bg-[#2D2926] text-white border-[#2D2926]' : 'bg-white text-[#2D2926] border-[#E5DED4]'}`}
        >
          🧈 Butter Cakes
        </button>
      </div>
    </header>
  );
};
