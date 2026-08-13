import React, { useState } from 'react';
import { Mail, MapPin, Phone, Instagram, Facebook, Heart, Sparkles, ChevronDown, ChevronUp, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
    }
  };

  const faqs = [
    {
      q: 'How long do your bakes stay fresh?',
      a: 'All our bakes are made with 100% French AOP butter without preservatives. Madeleines & cupcakes are best enjoyed within 2 days at room temperature. Butter cakes & cookies stay fresh for up to 5 days in an airtight box.'
    },
    {
      q: 'Can I select same-day local express delivery?',
      a: 'Yes! Place your order before 2:00 PM for same-day local express delivery or store pickup.'
    },
    {
      q: 'Do you offer gluten-free or less-sweet options?',
      a: 'Yes! All our Earl Grey Lavender cupcakes and black sesame madeleines are crafted with a "Less Sweet" reduced-sugar formula using organic raw cane sugar.'
    },
    {
      q: 'How does the custom 6 or 12 Assorted Gift Box work?',
      a: 'Our custom box builder lets you pick and mix any combination of cupcakes, madeleines, cookies, and butter cake slices with custom silk ribbon choices and handwritten gift cards!'
    }
  ];

  return (
    <footer className="bg-[#2D2926] text-[#FCFAF7] pt-16 pb-12 border-t border-[#2D2926]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Top Newsletter & Story Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pb-12 border-b border-[#3E3834]">
          
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-2 bg-[#3E3834] text-[#D9B99B] text-[11px] font-bold px-3.5 py-1.5 uppercase tracking-[2px]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Bit Bit Bakery Newsletter</span>
            </div>
            <h3 className="font-serif text-3xl font-normal tracking-tight text-white">
              Get 10% Off Your First Assorted Box
            </h3>
            <p className="text-xs text-[#FCFAF7]/70 leading-relaxed max-w-md">
              Subscribe to receive weekly secret oven batch releases, seasonal holiday flavors, and instant order perks.
            </p>

            <form onSubmit={handleSubscribe} className="flex gap-2 max-w-md pt-2">
              <input
                type="email"
                placeholder="Enter your email address..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 bg-[#23201D] border border-[#3E3834] px-4 py-3 text-xs text-white placeholder:text-[#FCFAF7]/40 outline-none focus:border-[#D9B99B]"
              />
              <button
                type="submit"
                className="bg-[#D9B99B] text-[#2D2926] px-6 py-3 text-xs font-bold uppercase tracking-wider hover:bg-white transition whitespace-nowrap"
              >
                {subscribed ? 'Joined! 🎉' : 'Claim 10% Code'}
              </button>
            </form>
          </div>

          {/* Quality Commitment Cards */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="bg-[#23201D] p-4 border border-[#3E3834] space-y-1">
              <p className="text-xs font-bold uppercase tracking-wider text-[#D9B99B]">🧈 100% French AOP Butter</p>
              <p className="text-[11px] text-[#FCFAF7]/70">Slow-cultured Normandy butter for ultra delicate crumb.</p>
            </div>
            <div className="bg-[#23201D] p-4 border border-[#3E3834] space-y-1">
              <p className="text-xs font-bold uppercase tracking-wider text-[#D9B99B]">🌿 Natural Ingredients</p>
              <p className="text-[11px] text-[#FCFAF7]/70">Valrhona cocoa, Uji matcha, real Madagascar vanilla pods.</p>
            </div>
            <div className="bg-[#23201D] p-4 border border-[#3E3834] space-y-1">
              <p className="text-xs font-bold uppercase tracking-wider text-[#D9B99B]">🔥 Daily Stone Oven</p>
              <p className="text-[11px] text-[#FCFAF7]/70">Baked in small batches every morning at 8:30 AM.</p>
            </div>
            <div className="bg-[#23201D] p-4 border border-[#3E3834] space-y-1">
              <p className="text-xs font-bold uppercase tracking-wider text-[#D9B99B]">🎁 Luxury Gift Boxes</p>
              <p className="text-[11px] text-[#FCFAF7]/70">Hand-tied silk ribbons & custom printed gift note cards.</p>
            </div>
          </div>

        </div>

        {/* FAQs Accordion */}
        <div className="space-y-4">
          <h4 className="font-serif text-xl font-normal text-white text-center">
            Frequently Asked Questions
          </h4>

          <div className="max-w-3xl mx-auto space-y-2">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-[#23201D] border border-[#3E3834] overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full p-4 text-left font-bold uppercase tracking-wider text-xs text-white flex justify-between items-center"
                >
                  <span>{faq.q}</span>
                  {openFaq === idx ? <ChevronUp className="w-4 h-4 text-[#D9B99B]" /> : <ChevronDown className="w-4 h-4 text-[#FCFAF7]/50" />}
                </button>
                {openFaq === idx && (
                  <div className="p-4 pt-0 text-xs text-[#FCFAF7]/70 border-t border-[#3E3834] leading-relaxed font-sans">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Store Location & Copyright */}
        <div className="pt-8 border-t border-[#3E3834] flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-[#FCFAF7]/50">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-[#D9B99B] text-[#2D2926] flex items-center justify-center font-serif font-bold text-xs">
              B
            </div>
            <span className="font-serif text-sm font-normal text-white">Bit Bit Bakery Flagship Studio</span>
            <span>• 128 Orchard Boulevard, Singapore</span>
          </div>

          <p>© {new Date().getFullYear()} Bit Bit Bakery. All rights reserved. Handcrafted with love.</p>
        </div>

      </div>
    </footer>
  );
};
