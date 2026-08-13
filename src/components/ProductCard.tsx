import React from 'react';
import { Product } from '../types';
import { Star, Plus, Eye, Sparkles, Check } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onQuickAdd: (product: Product) => void;
  onSelect: (product: Product) => void;
  isAddedJustNow?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onQuickAdd,
  onSelect,
  isAddedJustNow,
}) => {
  return (
    <div className="group bg-white border border-[#E5DED4] hover:border-[#2D2926] transition-all duration-300 flex flex-col overflow-hidden">
      {/* Product Image Container */}
      <div
        className="relative aspect-[4/3] bg-[#F0EDE9] overflow-hidden cursor-pointer"
        onClick={() => onSelect(product)}
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />

        {/* Top Badges Overlay */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <div className="flex flex-wrap gap-1.5">
            {product.tags.includes('Bestseller') && (
              <span className="bg-[#2D2926] text-[#FCFAF7] text-[10px] font-bold px-2.5 py-1 tracking-[1.5px] uppercase">
                ★ Bestseller
              </span>
            )}
            {product.tags.includes('Chef\'s Signature') && (
              <span className="bg-[#D9B99B] text-[#2D2926] text-[10px] font-bold px-2.5 py-1 tracking-[1.5px] uppercase flex items-center gap-1">
                <Sparkles className="w-2.5 h-2.5" /> Chef's Pick
              </span>
            )}
            {product.dietary.includes('less-sweet') && (
              <span className="bg-[#FCFAF7] text-[#2D2926] text-[10px] font-bold px-2 py-0.5 border border-[#E5DED4] uppercase tracking-wider">
                🍃 Less Sweet
              </span>
            )}
          </div>

          {/* Baked Today Badge */}
          {product.bakedToday && (
            <span className="bg-white/90 text-[#2D2926] text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 border border-[#E5DED4]">
              🔥 Fresh Today
            </span>
          )}
        </div>

        {/* Hover Quick View Overlay Button */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
          <span className="bg-[#2D2926] text-white text-xs font-bold uppercase tracking-wider px-4 py-2 flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform">
            <Eye className="w-3.5 h-3.5" /> View Details & Box Options
          </span>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          {/* Rating & Category */}
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#D9B99B] capitalize font-bold text-[11px] uppercase tracking-[1.5px]">
              {product.category.replace('-', ' ')}
            </span>
            <div className="flex items-center gap-1 text-[#2D2926] font-bold">
              <Star className="w-3.5 h-3.5 fill-[#D9B99B] text-[#D9B99B]" />
              <span>{product.rating.toFixed(1)}</span>
              <span className="text-[#2D2926]/50 font-normal">({product.reviewsCount})</span>
            </div>
          </div>

          {/* Product Title */}
          <h3
            onClick={() => onSelect(product)}
            className="font-serif text-lg font-bold text-[#2D2926] hover:text-[#D9B99B] transition-colors cursor-pointer leading-snug line-clamp-1"
          >
            {product.name}
          </h3>

          {/* Short Description */}
          <p className="text-xs text-[#2D2926]/70 line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>

          {/* Flavor Notes Chips */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {product.flavorNotes.slice(0, 3).map((note, idx) => (
              <span
                key={idx}
                className="text-[10px] bg-[#FCFAF7] text-[#2D2926]/80 uppercase tracking-wider px-2 py-0.5 border border-[#E5DED4]"
              >
                {note}
              </span>
            ))}
          </div>
        </div>

        {/* Pricing & Add Action Bar */}
        <div className="pt-3 border-t border-[#E5DED4] flex items-center justify-between gap-2">
          <div>
            <span className="text-[10px] text-[#2D2926]/50 uppercase tracking-wider block font-bold">From</span>
            <span className="font-serif text-lg font-normal text-[#2D2926]">
              ${product.price.toFixed(2)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onSelect(product)}
              className="text-xs font-bold uppercase tracking-wider text-[#2D2926]/70 hover:text-[#2D2926] px-3 py-2 transition"
            >
              Details
            </button>

            <button
              onClick={() => onQuickAdd(product)}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition border ${
                isAddedJustNow
                  ? 'bg-emerald-700 text-white border-emerald-700'
                  : 'bg-[#2D2926] text-[#FCFAF7] border-[#2D2926] hover:bg-[#D9B99B] hover:text-[#2D2926] hover:border-[#D9B99B]'
              }`}
            >
              {isAddedJustNow ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Added!</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
