import React, { useState } from 'react';
import { Product, BoxSizeOption } from '../types';
import { X, Star, Sparkles, Check, Heart, ShieldAlert, Gift, MessageSquare, ShoppingBag } from 'lucide-react';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (
    product: Product,
    selectedBoxSize: BoxSizeOption,
    quantity: number,
    giftNote?: string
  ) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
}) => {
  if (!product) return null;

  const [selectedBox, setSelectedBox] = useState<BoxSizeOption>(
    product.boxSizes.find((b) => b.popular) || product.boxSizes[0]
  );
  const [selectedImage, setSelectedImage] = useState<string>(product.image);
  const [quantity, setQuantity] = useState<number>(1);
  const [giftNote, setGiftNote] = useState<string>('');
  const [showGiftInput, setShowGiftInput] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'ingredients' | 'reviews'>('overview');
  const [isAdded, setIsAdded] = useState<boolean>(false);

  const totalPrice = selectedBox.price * quantity;

  const handleAdd = () => {
    onAddToCart(product, selectedBox, quantity, giftNote.trim() ? giftNote : undefined);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-4xl bg-[#FCFAF7] border border-[#E5DED4] overflow-hidden my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 bg-[#2D2926] text-white flex items-center justify-center border border-[#E5DED4] transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
          
          {/* Left Column: Image Gallery */}
          <div className="md:col-span-6 bg-[#F0EDE9] p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#E5DED4]">
            <div className="space-y-4">
              <div className="aspect-square overflow-hidden bg-white border border-[#E5DED4]">
                <img
                  src={selectedImage}
                  alt={product.name}
                  className="w-full h-full object-cover transition-all duration-300"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Thumbnails */}
              {product.secondaryImage && (
                <div className="flex gap-3">
                  <button
                    onClick={() => setSelectedImage(product.image)}
                    className={`w-16 h-16 overflow-hidden border transition ${
                      selectedImage === product.image ? 'border-[#2D2926]' : 'border-[#E5DED4] opacity-70'
                    }`}
                  >
                    <img src={product.image} alt="Thumbnail 1" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </button>
                  <button
                    onClick={() => setSelectedImage(product.secondaryImage!)}
                    className={`w-16 h-16 overflow-hidden border transition ${
                      selectedImage === product.secondaryImage ? 'border-[#2D2926]' : 'border-[#E5DED4] opacity-70'
                    }`}
                  >
                    <img src={product.secondaryImage} alt="Thumbnail 2" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </button>
                </div>
              )}
            </div>

            {/* Serving Suggestion Note */}
            <div className="mt-6 bg-white p-3.5 border border-[#E5DED4] text-xs text-[#2D2926]">
              <span className="font-bold uppercase tracking-wider text-[#2D2926] block mb-0.5">Chef's Serving Tip ☕</span>
              {product.servingSuggestion}
            </div>
          </div>

          {/* Right Column: Details & Customization Options */}
          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              
              {/* Category & Tags */}
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs uppercase font-bold tracking-[2px] text-[#2D2926] bg-[#FCFAF7] px-3 py-1 border border-[#E5DED4]">
                  {product.category.replace('-', ' ')}
                </span>
                <div className="flex items-center gap-1 text-[#2D2926] text-xs font-bold bg-white px-2.5 py-1 border border-[#E5DED4]">
                  <Star className="w-3.5 h-3.5 fill-[#D9B99B] text-[#D9B99B]" />
                  <span>{product.rating.toFixed(1)}</span>
                  <span className="text-[#2D2926]/60 font-normal">({product.reviewsCount} reviews)</span>
                </div>
              </div>

              {/* Title & Description */}
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#2D2926] leading-tight">
                  {product.name}
                </h2>
                <p className="text-xs sm:text-sm text-[#2D2926]/75 mt-2 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Sweetness Indicator & Flavor Profile */}
              <div className="bg-white p-3.5 border border-[#E5DED4] space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold uppercase tracking-wider text-[#2D2926]">Sweetness Level</span>
                  <span className="text-[#2D2926]/60 font-bold">{product.sweetnessLevel} / 5</span>
                </div>
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4, 5].map((lvl) => (
                    <div
                      key={lvl}
                      className={`h-2 flex-1 ${
                        lvl <= product.sweetnessLevel ? 'bg-[#2D2926]' : 'bg-[#E5DED4]'
                      }`}
                    />
                  ))}
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {product.flavorNotes.map((note, i) => (
                    <span key={i} className="text-[10px] bg-[#FCFAF7] text-[#2D2926] font-bold uppercase tracking-wider px-2.5 py-0.5 border border-[#E5DED4]">
                      {note}
                    </span>
                  ))}
                </div>
              </div>

              {/* Box Size Option Selector */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-[#2D2926] block uppercase tracking-wider">
                  Choose Portion / Gift Box Size:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {product.boxSizes.map((box, idx) => {
                    const isSelected = selectedBox.sizeLabel === box.sizeLabel;
                    return (
                      <button
                        key={idx}
                        onClick={() => setSelectedBox(box)}
                        className={`p-3 border text-left transition relative ${
                          isSelected
                            ? 'border-[#2D2926] bg-[#2D2926] text-white'
                            : 'border-[#E5DED4] bg-white text-[#2D2926] hover:border-[#2D2926]'
                        }`}
                      >
                        {box.popular && (
                          <span className="absolute -top-2 right-2 bg-[#D9B99B] text-[#2D2926] text-[9px] font-bold px-1.5 py-0.2 uppercase tracking-wider">
                            Popular
                          </span>
                        )}
                        <p className="text-xs font-bold uppercase tracking-wider">{box.sizeLabel}</p>
                        <p className={`text-sm font-serif font-bold mt-1 ${isSelected ? 'text-[#D9B99B]' : 'text-[#2D2926]'}`}>
                          ${box.price.toFixed(2)}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Complimentary Gift Card Note Toggle */}
              <div className="border-t border-[#E5DED4] pt-3">
                <button
                  onClick={() => setShowGiftInput(!showGiftInput)}
                  className="flex items-center gap-1.5 text-xs text-[#2D2926] font-bold uppercase tracking-wider hover:text-[#D9B99B] transition"
                >
                  <Gift className="w-3.5 h-3.5 text-[#D9B99B]" />
                  <span>{showGiftInput ? 'Hide Gift Note' : '+ Add Complimentary Gift Note'}</span>
                </button>

                {showGiftInput && (
                  <div className="mt-2 space-y-1">
                    <textarea
                      placeholder="Write your custom gift message here (e.g. Happy Birthday Sarah!)..."
                      value={giftNote}
                      onChange={(e) => setGiftNote(e.target.value)}
                      maxLength={150}
                      rows={2}
                      className="w-full bg-white border border-[#E5DED4] p-2.5 text-xs text-[#2D2926] placeholder:text-[#2D2926]/40 outline-none focus:border-[#2D2926]"
                    />
                    <p className="text-[10px] text-[#2D2926]/50 text-right">{giftNote.length}/150 characters</p>
                  </div>
                )}
              </div>

              {/* Ingredients & Allergens Disclosure */}
              <div className="text-xs text-[#2D2926]/70 space-y-1">
                <p className="flex items-center gap-1 font-bold uppercase tracking-wider text-[10px]">
                  <ShieldAlert className="w-3.5 h-3.5 text-[#D9B99B]" />
                  <span><strong>Allergens:</strong> {product.allergens.join(', ')}</span>
                </p>
              </div>

            </div>

            {/* Bottom Action Footer */}
            <div className="pt-4 border-t border-[#E5DED4] space-y-3">
              <div className="flex items-center justify-between gap-4">
                
                {/* Quantity Control */}
                <div className="flex items-center border border-[#E5DED4] bg-white p-1">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 flex items-center justify-center font-bold text-[#2D2926] hover:bg-[#E5DED4]/50 transition"
                  >
                    -
                  </button>
                  <span className="w-10 text-center font-serif font-bold text-sm text-[#2D2926]">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-8 h-8 flex items-center justify-center font-bold text-[#2D2926] hover:bg-[#E5DED4]/50 transition"
                  >
                    +
                  </button>
                </div>

                {/* Total Price Display */}
                <div className="text-right">
                  <span className="text-[10px] text-[#2D2926]/60 block font-bold uppercase tracking-wider">Total</span>
                  <span className="font-serif text-2xl font-bold text-[#2D2926]">
                    ${totalPrice.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Add to Cart CTA */}
              <button
                onClick={handleAdd}
                disabled={isAdded}
                className={`w-full py-4 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition border border-[#2D2926] ${
                  isAdded
                    ? 'bg-emerald-800 text-white border-emerald-800'
                    : 'bg-[#2D2926] text-white hover:bg-[#D9B99B] hover:text-[#2D2926]'
                }`}
              >
                {isAdded ? (
                  <>
                    <Check className="w-5 h-5" />
                    <span>Added to Your Cart!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-5 h-5" />
                    <span>Add {selectedBox.sizeLabel} to Cart (${totalPrice.toFixed(2)})</span>
                  </>
                )}
              </button>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};
