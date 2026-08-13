import React from 'react';
import { CategoryId, DietaryTag } from '../types';
import { Sparkles, SlidersHorizontal, Check } from 'lucide-react';

interface CategoryFilterProps {
  activeCategory: CategoryId;
  onSelectCategory: (cat: CategoryId) => void;
  activeDietary: DietaryTag | 'all';
  onSelectDietary: (tag: DietaryTag | 'all') => void;
  sortBy: 'popular' | 'price-low' | 'price-high' | 'rating';
  onSortChange: (sort: 'popular' | 'price-low' | 'price-high' | 'rating') => void;
  totalResults: number;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  activeCategory,
  onSelectCategory,
  activeDietary,
  onSelectDietary,
  sortBy,
  onSortChange,
  totalResults,
}) => {
  const categories: { id: CategoryId; label: string; icon: string; countText: string }[] = [
    { id: 'all', label: 'All Signature Bakes', icon: '✨', countText: '18 items' },
    { id: 'cupcakes', label: 'Cupcakes', icon: '🧁', countText: 'Cloud Frosting' },
    { id: 'madeleines', label: 'Madeleines', icon: '🐚', countText: 'French Shells' },
    { id: 'cookies', label: 'NYC Cookies', icon: '🍪', countText: '120g Chunky' },
    { id: 'butter-cakes', label: 'Butter Cakes', icon: '🧈', countText: 'AOP Butter' },
  ];

  const dietaryOptions: { id: DietaryTag | 'all'; label: string }[] = [
    { id: 'all', label: 'All Diets' },
    { id: 'less-sweet', label: '🍃 Less Sweet' },
    { id: 'nut-free', label: '🛡️ Nut-Free' },
    { id: 'gluten-free', label: '🌾 Gluten-Free Option' },
  ];

  return (
    <div id="product-catalog" className="space-y-6 pt-8 pb-4">
      {/* Category Tabs Bar */}
      <div className="flex items-center justify-between gap-4 border-b border-[#E5DED4] pb-4 overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-2 sm:gap-3">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`flex items-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-[1px] transition whitespace-nowrap border ${
                  isActive
                    ? 'bg-[#2D2926] text-white border-[#2D2926]'
                    : 'bg-[#FCFAF7] text-[#2D2926] hover:bg-[#E5DED4]/50 border-[#E5DED4]'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Total Count */}
        <div className="hidden md:flex items-center gap-1.5 text-xs text-[#2D2926]/70 whitespace-nowrap uppercase tracking-wider font-bold">
          <Sparkles className="w-3.5 h-3.5 text-[#D9B99B]" />
          <span>Showing {totalResults} Bakes</span>
        </div>
      </div>

      {/* Dietary Filters & Sort Row */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-[#FCFAF7] p-4 border border-[#E5DED4]">
        {/* Dietary Pills */}
        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto no-scrollbar">
          <span className="text-xs font-bold uppercase tracking-wider text-[#2D2926] flex items-center gap-1 mr-1">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#D9B99B]" /> Filter:
          </span>
          {dietaryOptions.map((opt) => (
            <button
              key={opt.id}
              onClick={() => onSelectDietary(opt.id)}
              className={`text-[11px] font-bold uppercase tracking-wider px-3.5 py-1.5 border transition whitespace-nowrap flex items-center gap-1 ${
                activeDietary === opt.id
                  ? 'bg-[#D9B99B] text-[#2D2926] border-[#D9B99B]'
                  : 'bg-white text-[#2D2926]/80 hover:bg-[#E5DED4]/40 border-[#E5DED4]'
              }`}
            >
              {activeDietary === opt.id && <Check className="w-3 h-3" />}
              <span>{opt.label}</span>
            </button>
          ))}
        </div>

        {/* Sort Selector */}
        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          <span className="text-xs uppercase tracking-wider text-[#2D2926]/60 font-bold">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as any)}
            className="bg-white border border-[#E5DED4] text-xs font-bold uppercase tracking-wider text-[#2D2926] py-2 px-3 outline-none cursor-pointer focus:border-[#2D2926]"
          >
            <option value="popular">Bestsellers & Featured</option>
            <option value="rating">Highest Rated (★ 5.0)</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>
      </div>
    </div>
  );
};
