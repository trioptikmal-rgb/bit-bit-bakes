import React, { useState } from 'react';
import { INSTAGRAM_POSTS } from '../data/instagramFeed';
import { InstagramPost, Product } from '../types';
import { Heart, MessageCircle, Star, ShoppingBag, ExternalLink, X, Check, Instagram, Sparkles } from 'lucide-react';

interface InstagramSectionProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onQuickAddProduct: (product: Product) => void;
}

export const InstagramSection: React.FC<InstagramSectionProps> = ({
  products,
  onSelectProduct,
  onQuickAddProduct,
}) => {
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const [activePost, setActivePost] = useState<InstagramPost | null>(null);

  const tags = ['All', 'Cafe Vibe', 'Unboxing', 'Gift Boxes', 'Celebrations'];

  const filteredPosts = selectedTag === 'All'
    ? INSTAGRAM_POSTS
    : INSTAGRAM_POSTS.filter((p) => p.tag === selectedTag);

  return (
    <section id="instagram-feed" className="py-16 bg-[#FCFAF7] border-b border-[#E5DED4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 bg-[#FCFAF7] text-[#D9B99B] text-[11px] font-bold px-3.5 py-1.5 border border-[#E5DED4] uppercase tracking-[2px]">
              <Instagram className="w-3.5 h-3.5 text-[#D9B99B]" />
              <span>Community Reviews • #BitBitBakery</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#2D2926] tracking-tight">
              Spotted on Instagram
            </h2>
            <p className="text-xs sm:text-sm text-[#2D2926]/75 max-w-xl leading-relaxed">
              Real moments, unboxing photos, and verified reviews from pastry lovers. Click any post to inspect the photo and directly order the featured bake!
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
            {tags.map((t) => (
              <button
                key={t}
                onClick={() => setSelectedTag(t)}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition whitespace-nowrap border ${
                  selectedTag === t
                    ? 'bg-[#2D2926] text-white border-[#2D2926]'
                    : 'bg-white text-[#2D2926]/80 hover:bg-[#E5DED4]/50 border-[#E5DED4]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Instagram Posts Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((post) => {
            const featuredProduct = products.find((p) => p.id === post.featuredProductId);

            return (
              <div
                key={post.id}
                onClick={() => setActivePost(post)}
                className="group relative bg-white overflow-hidden border border-[#E5DED4] hover:border-[#2D2926] transition-all duration-300 cursor-pointer flex flex-col justify-between"
              >
                {/* Image Container */}
                <div className="relative aspect-square overflow-hidden bg-[#F0EDE9]">
                  <img
                    src={post.image}
                    alt={post.featuredProductName}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />

                  {/* Dark Hover Overlay */}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-6 text-white font-bold text-xs uppercase tracking-wider">
                    <div className="flex items-center gap-1.5">
                      <Heart className="w-5 h-5 fill-white" />
                      <span>{post.likes}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MessageCircle className="w-5 h-5 fill-white" />
                      <span>{post.commentsCount}</span>
                    </div>
                  </div>

                  {/* Rating Tag */}
                  <div className="absolute top-3 left-3 bg-[#FCFAF7] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#2D2926] flex items-center gap-1 border border-[#E5DED4]">
                    <Star className="w-3.5 h-3.5 fill-[#D9B99B] text-[#D9B99B]" />
                    <span>5.0 Verified Review</span>
                  </div>
                </div>

                {/* Footer Info */}
                <div className="p-4 space-y-2 bg-white flex-1 flex flex-col justify-between border-t border-[#E5DED4]">
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <img
                          src={post.userAvatar}
                          alt={post.username}
                          className="w-6 h-6 object-cover border border-[#E5DED4]"
                          referrerPolicy="no-referrer"
                        />
                        <span className="font-bold text-[#2D2926]">@{post.username}</span>
                      </div>
                      <span className="text-[10px] text-[#2D2926]/60 font-bold uppercase tracking-wider">{post.date}</span>
                    </div>

                    <p className="text-xs text-[#2D2926]/70 mt-2 line-clamp-2 leading-relaxed italic">
                      "{post.caption}"
                    </p>
                  </div>

                  {/* Featured Product Tag Footer */}
                  <div className="pt-2 border-t border-[#E5DED4] flex items-center justify-between text-xs">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#D9B99B] truncate">
                      🛍️ {post.featuredProductName}
                    </span>
                    <span className="text-[10px] font-bold text-[#2D2926] uppercase tracking-wider group-hover:text-[#D9B99B] transition whitespace-nowrap">
                      Shop Post →
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal Inspection for Instagram Post */}
        {activePost && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
            <div className="relative w-full max-w-2xl bg-[#FCFAF7] border border-[#E5DED4] overflow-hidden my-8">
              
              <button
                onClick={() => setActivePost(null)}
                className="absolute top-4 right-4 z-10 w-9 h-9 bg-[#2D2926] text-white flex items-center justify-center border border-[#E5DED4]"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-2">
                {/* Photo */}
                <div className="aspect-square bg-[#F0EDE9]">
                  <img
                    src={activePost.image}
                    alt={activePost.featuredProductName}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Details */}
                <div className="p-6 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <img
                        src={activePost.userAvatar}
                        alt={activePost.username}
                        className="w-8 h-8 object-cover border border-[#E5DED4]"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <p className="text-xs font-bold text-[#2D2926]">@{activePost.username}</p>
                        <p className="text-[10px] text-[#2D2926]/60 uppercase tracking-wider">{activePost.date} • Verified Buyer</p>
                      </div>
                    </div>

                    <div className="flex gap-1 text-[#D9B99B]">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <Star key={i} className="w-4 h-4 fill-[#D9B99B]" />
                      ))}
                    </div>

                    <p className="text-xs text-[#2D2926] leading-relaxed italic bg-white p-3 border border-[#E5DED4]">
                      "{activePost.caption}"
                    </p>
                  </div>

                  {/* Shop Featured Item Action */}
                  <div className="bg-white p-4 border border-[#E5DED4] space-y-2">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#2D2926]/60">Featured Item in this Post</p>
                    <p className="text-xs font-bold text-[#2D2926]">{activePost.featuredProductName}</p>

                    <button
                      onClick={() => {
                        const prod = products.find((p) => p.id === activePost.featuredProductId);
                        if (prod) {
                          onQuickAddProduct(prod);
                          setActivePost(null);
                        }
                      }}
                      className="w-full py-3 bg-[#2D2926] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#D9B99B] hover:text-[#2D2926] transition flex items-center justify-center gap-2 border border-[#2D2926]"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Add Featured Bake to Cart</span>
                    </button>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
