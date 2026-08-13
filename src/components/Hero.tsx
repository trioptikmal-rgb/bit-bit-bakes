import React from 'react';
import { ArrowRight, Star, Clock, ShieldCheck, Heart, Sparkles, Gift } from 'lucide-react';
import heroDisplayImg from '../assets/images/hero_bakery_display_1786607638482.jpg';

interface HeroProps {
  onExploreClick: () => void;
  onCustomBoxClick: () => void;
  onDailyBakesClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreClick,
  onCustomBoxClick,
  onDailyBakesClick,
}) => {
  return (
    <section className="relative overflow-hidden bg-[#FCFAF7] pt-8 pb-16 lg:py-20 border-b border-[#E5DED4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Typography & CTAs */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 bg-[#FCFAF7] text-[#D9B99B] px-3.5 py-1.5 border border-[#E5DED4] text-[11px] font-bold tracking-[2px] uppercase">
              <span className="w-2 h-2 bg-[#D9B99B] animate-pulse"></span>
              <span>Daily Oven Batch • 100% French AOP Butter</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#2D2926] tracking-tight leading-[1.1]">
              Handcrafted Bakes,<br />
              <span className="italic text-[#D9B99B]">Made Bit by Bit.</span>
            </h1>

            <p className="text-sm sm:text-base text-[#2D2926]/75 font-sans max-w-xl leading-relaxed">
              Artisanal Earl Grey cupcakes, shell-shaped French madeleines, gooey 120g NYC chocolate cookies, and velvety golden butter cakes — baked in small batches every morning.
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                onClick={onExploreClick}
                className="bg-[#2D2926] text-[#FCFAF7] px-8 py-4 text-xs font-bold uppercase tracking-[1px] hover:bg-[#D9B99B] hover:text-[#2D2926] transition flex items-center justify-center gap-2 group border border-[#2D2926]"
              >
                <span>Explore Daily Bakes</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onCustomBoxClick}
                className="bg-white text-[#2D2926] border border-[#2D2926] px-8 py-4 text-xs font-bold uppercase tracking-[1px] hover:bg-[#2D2926] hover:text-white transition flex items-center justify-center gap-2"
              >
                <Gift className="w-4 h-4 text-[#D9B99B]" />
                <span>Build Assorted Gift Box</span>
              </button>
            </div>

            {/* Feature Badges / Trust Markers */}
            <div className="pt-6 border-t border-[#E5DED4] grid grid-cols-3 gap-4">
              <div>
                <div className="flex items-center gap-1 text-[#D9B99B]">
                  <Star className="w-4 h-4 fill-[#D9B99B]" />
                  <span className="text-sm font-serif font-bold text-[#2D2926]">4.9 / 5.0</span>
                </div>
                <p className="text-[11px] uppercase tracking-wider text-[#2D2926]/60 mt-0.5">1,200+ Reviews</p>
              </div>

              <div>
                <div className="flex items-center gap-1 text-[#2D2926]">
                  <Clock className="w-4 h-4 text-[#D9B99B]" />
                  <span className="text-sm font-serif font-bold text-[#2D2926]">Baked Fresh</span>
                </div>
                <p className="text-[11px] uppercase tracking-wider text-[#2D2926]/60 mt-0.5">Every Morning</p>
              </div>

              <div>
                <div className="flex items-center gap-1 text-[#2D2926]">
                  <ShieldCheck className="w-4 h-4 text-[#D9B99B]" />
                  <span className="text-sm font-serif font-bold text-[#2D2926]">Zero Preservatives</span>
                </div>
                <p className="text-[11px] uppercase tracking-wider text-[#2D2926]/60 mt-0.5">Pure Ingredients</p>
              </div>
            </div>
          </div>

          {/* Right Column: High Quality Product Photography Frame */}
          <div className="lg:col-span-6 relative">
            <div className="relative overflow-hidden border border-[#E5DED4] aspect-[4/3] bg-[#F0EDE9]">
              <img
                src={heroDisplayImg}
                alt="Bit Bit Bakery Display"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2D2926]/80 via-transparent to-transparent"></div>

              {/* Overlay Badge */}
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                <div className="text-white space-y-1">
                  <span className="inline-flex items-center gap-1 bg-[#D9B99B] text-[#2D2926] text-[10px] font-bold px-2.5 py-1 uppercase tracking-[2px]">
                    <Sparkles className="w-3 h-3" /> Today's Oven Special
                  </span>
                  <p className="font-serif text-2xl font-normal text-white">
                    Featured Assorted Box
                  </p>
                  <p className="text-xs text-white/80">
                    Cupcakes, Madeleines, Cookies & Butter Cake
                  </p>
                </div>

                <button
                  onClick={onDailyBakesClick}
                  className="bg-[#FCFAF7] text-[#2D2926] text-xs font-bold uppercase tracking-wider px-4 py-2.5 hover:bg-[#D9B99B] transition flex items-center gap-1 shadow-md"
                >
                  <span>Oven Schedule</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Floating Heart / Customer Love Tag */}
            <div className="absolute -bottom-4 -left-4 bg-[#FCFAF7] p-3 shadow-lg border border-[#E5DED4] hidden sm:flex items-center gap-3">
              <div className="w-9 h-9 bg-[#2D2926] text-[#D9B99B] flex items-center justify-center font-bold">
                <Heart className="w-4 h-4 fill-[#D9B99B]" />
              </div>
              <div className="text-left pr-2">
                <p className="text-xs font-bold text-[#2D2926]">"Best madeleines in town!"</p>
                <p className="text-[10px] uppercase tracking-wider text-[#2D2926]/60">Verified Buyer @pastry_notes_sg</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
