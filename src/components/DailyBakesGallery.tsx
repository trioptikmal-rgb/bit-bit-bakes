import React, { useState, useEffect } from 'react';
import { DAILY_BAKES } from '../data/dailyBakes';
import { DailyBake, Product } from '../types';
import { Clock, Flame, Sparkles, CheckCircle2, ShoppingBag, Thermometer, ArrowRight } from 'lucide-react';

interface DailyBakesGalleryProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onQuickAddProduct: (product: Product) => void;
}

export const DailyBakesGallery: React.FC<DailyBakesGalleryProps> = ({
  products,
  onSelectProduct,
  onQuickAddProduct,
}) => {
  const [filterStatus, setFilterStatus] = useState<'all' | 'ready' | 'baking' | 'upcoming'>('all');
  const [currentTime, setCurrentTime] = useState<string>('10:45 AM');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  const filteredBakes = DAILY_BAKES.filter((bake) => {
    if (filterStatus === 'all') return true;
    return bake.status === filterStatus;
  });

  const getStatusBadge = (status: DailyBake['status']) => {
    switch (status) {
      case 'ready':
        return (
          <span className="bg-emerald-100 text-emerald-800 text-[11px] font-bold px-3 py-1 rounded-full flex items-center gap-1 border border-emerald-200">
            <CheckCircle2 className="w-3.5 h-3.5" /> Fresh Out of Oven
          </span>
        );
      case 'baking':
        return (
          <span className="bg-amber-100 text-amber-800 text-[11px] font-bold px-3 py-1 rounded-full flex items-center gap-1 border border-amber-200 animate-pulse">
            <Flame className="w-3.5 h-3.5 text-amber-600" /> Baking Now in Stone Oven
          </span>
        );
      case 'upcoming':
        return (
          <span className="bg-blue-50 text-blue-700 text-[11px] font-bold px-3 py-1 rounded-full flex items-center gap-1 border border-blue-200">
            <Clock className="w-3.5 h-3.5" /> Upcoming Batch
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <section id="daily-bakes" className="py-16 bg-[#F3EFEA] border-y border-[#E5DED4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 bg-[#2D2926] text-[#FCFAF7] text-[11px] font-bold px-3.5 py-1.5 uppercase tracking-[2px]">
              <Flame className="w-3.5 h-3.5 text-[#D9B99B]" />
              <span>Live Daily Oven Schedule</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#2D2926] tracking-tight">
              Interactive Daily Bakes Gallery
            </h2>
            <p className="text-xs sm:text-sm text-[#2D2926]/70 max-w-xl leading-relaxed">
              We bake in small artisanal batches throughout the day. Track live oven batches, check remaining box inventory, and reserve fresh warm bakes straight from the stone oven.
            </p>
          </div>

          {/* Oven Clock Widget */}
          <div className="bg-[#FCFAF7] p-4 border border-[#E5DED4] flex items-center gap-4">
            <div className="w-12 h-12 bg-[#2D2926] text-[#D9B99B] flex items-center justify-center font-bold">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[1.5px] text-[#2D2926]/60 font-bold">Local Bakery Oven Clock</p>
              <p className="font-serif text-2xl font-bold text-[#2D2926] leading-none mt-0.5">{currentTime}</p>
              <p className="text-[11px] text-emerald-800 font-bold uppercase tracking-wider mt-1">● Kitchen Active & Baking</p>
            </div>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex items-center gap-2 border-b border-[#E5DED4] pb-3 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setFilterStatus('all')}
            className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition whitespace-nowrap border ${
              filterStatus === 'all'
                ? 'bg-[#2D2926] text-white border-[#2D2926]'
                : 'bg-white text-[#2D2926]/80 hover:bg-[#E5DED4]/50 border-[#E5DED4]'
            }`}
          >
            All Oven Batches
          </button>
          <button
            onClick={() => setFilterStatus('ready')}
            className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition whitespace-nowrap flex items-center gap-1.5 border ${
              filterStatus === 'ready'
                ? 'bg-[#2D2926] text-[#D9B99B] border-[#2D2926]'
                : 'bg-white text-[#2D2926]/80 hover:bg-[#E5DED4]/50 border-[#E5DED4]'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-[#D9B99B]" />
            <span>Fresh Out (Warm Now)</span>
          </button>
          <button
            onClick={() => setFilterStatus('baking')}
            className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition whitespace-nowrap flex items-center gap-1.5 border ${
              filterStatus === 'baking'
                ? 'bg-[#2D2926] text-[#D9B99B] border-[#2D2926]'
                : 'bg-white text-[#2D2926]/80 hover:bg-[#E5DED4]/50 border-[#E5DED4]'
            }`}
          >
            <Flame className="w-3.5 h-3.5 text-[#D9B99B]" />
            <span>Baking Right Now</span>
          </button>
          <button
            onClick={() => setFilterStatus('upcoming')}
            className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition whitespace-nowrap flex items-center gap-1.5 border ${
              filterStatus === 'upcoming'
                ? 'bg-[#2D2926] text-[#FCFAF7] border-[#2D2926]'
                : 'bg-white text-[#2D2926]/80 hover:bg-[#E5DED4]/50 border-[#E5DED4]'
            }`}
          >
            <Clock className="w-3.5 h-3.5 text-[#D9B99B]" />
            <span>Upcoming Afternoon Batches</span>
          </button>
        </div>

        {/* Daily Bakes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBakes.map((bake) => {
            const product = products.find((p) => p.id === bake.productId);
            const percentLeft = Math.round((bake.remainingCount / bake.totalBatch) * 100);

            return (
              <div
                key={bake.id}
                className="bg-white p-5 border border-[#E5DED4] hover:border-[#2D2926] transition-all duration-300 flex flex-col justify-between space-y-4 group"
              >
                <div className="space-y-3">
                  {/* Image & Status Badge */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#F0EDE9] border border-[#E5DED4]">
                    <img
                      src={bake.image}
                      alt={bake.productName}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-3 left-3">
                      {getStatusBadge(bake.status)}
                    </div>

                    <div className="absolute bottom-3 right-3 bg-[#2D2926] text-white text-[10px] font-mono font-bold px-2.5 py-1 flex items-center gap-1 border border-[#E5DED4]">
                      <Thermometer className="w-3 h-3 text-[#D9B99B]" />
                      <span>{bake.temperature}</span>
                    </div>
                  </div>

                  {/* Batch Info */}
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-[#2D2926]/60 pt-1 font-bold">
                    <span>Slot: <strong className="text-[#2D2926]">{bake.batchTime}</strong></span>
                    <span>Category: <strong className="text-[#2D2926]">{bake.category}</strong></span>
                  </div>

                  {/* Title & Flavor Highlight */}
                  <div>
                    <h3
                      onClick={() => product && onSelectProduct(product)}
                      className="font-serif text-lg font-bold text-[#2D2926] hover:text-[#D9B99B] cursor-pointer transition leading-snug"
                    >
                      {bake.productName}
                    </h3>
                    <p className="text-xs text-[#D9B99B] font-bold uppercase tracking-wider mt-1">
                      ✨ {bake.flavorHighlight}
                    </p>
                    <p className="text-xs text-[#2D2926]/70 mt-1 line-clamp-2">
                      {bake.description}
                    </p>
                  </div>

                  {/* Remaining Inventory Progress Meter */}
                  <div className="bg-[#FCFAF7] p-3 border border-[#E5DED4] space-y-1.5">
                    <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[#2D2926]">
                      <span>Batch Availability</span>
                      <span className={bake.remainingCount <= 12 ? 'text-amber-800 font-bold' : 'text-emerald-800'}>
                        {bake.remainingCount} / {bake.totalBatch} Left Today
                      </span>
                    </div>
                    <div className="w-full bg-[#E5DED4] h-2 overflow-hidden">
                      <div
                        className={`h-full transition-all duration-500 ${
                          percentLeft < 30 ? 'bg-amber-700' : 'bg-[#2D2926]'
                        }`}
                        style={{ width: `${percentLeft}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Action Button */}
                <div className="pt-2">
                  <button
                    onClick={() => {
                      if (product) {
                        onQuickAddProduct(product);
                      }
                    }}
                    className="w-full py-3.5 bg-[#2D2926] text-[#FCFAF7] text-xs font-bold uppercase tracking-[1px] hover:bg-[#D9B99B] hover:text-[#2D2926] transition flex items-center justify-center gap-2 border border-[#2D2926]"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Reserve Fresh Batch (${product?.price.toFixed(2) || '5.50'})</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
