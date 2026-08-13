import React, { useState } from 'react';
import { Product, CustomBoxItem } from '../types';
import { Gift, Plus, Minus, Trash2, Check, Sparkles, MessageSquare, Heart } from 'lucide-react';
import boxBannerImg from '../assets/images/assorted_bakery_box_1786607652004.jpg';

interface CustomBoxBuilderProps {
  products: Product[];
  onAddCustomBoxToCart: (
    boxSize: 6 | 12,
    items: CustomBoxItem[],
    ribbonColor: string,
    customNote: string,
    price: number
  ) => void;
  onClose?: () => void;
}

export const CustomBoxBuilder: React.FC<CustomBoxBuilderProps> = ({
  products,
  onAddCustomBoxToCart,
  onClose,
}) => {
  const [boxSize, setBoxSize] = useState<6 | 12>(6);
  const [selectedItemsMap, setSelectedItemsMap] = useState<{ [productId: string]: number }>({});
  const [ribbonColor, setRibbonColor] = useState<string>('Champagne Gold');
  const [customNote, setCustomNote] = useState<string>('');
  const [isAdded, setIsAdded] = useState<boolean>(false);

  const price = boxSize === 6 ? 28.00 : 52.00;

  // Calculate total items chosen in box
  const currentTotalCount = (Object.values(selectedItemsMap) as number[]).reduce((acc, curr) => acc + curr, 0);
  const isBoxFull = currentTotalCount >= boxSize;

  const ribbonOptions = [
    { name: 'Champagne Gold', hex: '#D97706', bg: 'bg-[#D97706]' },
    { name: 'Rose Gold', hex: '#E09F90', bg: 'bg-[#E09F90]' },
    { name: 'Silk Cream', hex: '#F3EAD8', bg: 'bg-[#F3EAD8]' },
    { name: 'Charcoal Slate', hex: '#1F1A17', bg: 'bg-[#1F1A17]' },
  ];

  const handleAddItem = (productId: string) => {
    if (currentTotalCount >= boxSize) return;
    setSelectedItemsMap((prev) => ({
      ...prev,
      [productId]: (prev[productId] || 0) + 1,
    }));
  };

  const handleRemoveItem = (productId: string) => {
    setSelectedItemsMap((prev) => {
      const updated = { ...prev };
      if (updated[productId] > 1) {
        updated[productId] -= 1;
      } else {
        delete updated[productId];
      }
      return updated;
    });
  };

  const handleClear = () => {
    setSelectedItemsMap({});
  };

  const handleAddToCart = () => {
    if (currentTotalCount !== boxSize) return;

    const items: CustomBoxItem[] = Object.entries(selectedItemsMap).map(([id, count]) => ({
      product: products.find((p) => p.id === id)!,
      count: Number(count),
    }));

    onAddCustomBoxToCart(boxSize, items, ribbonColor, customNote, price);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
      if (onClose) onClose();
    }, 1000);
  };

  return (
    <section id="custom-box-builder" className="py-16 bg-[#FCFAF7] border-b border-[#E5DED4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 bg-[#FCFAF7] text-[#D9B99B] text-[11px] font-bold px-3.5 py-1.5 border border-[#E5DED4] uppercase tracking-[2px]">
            <Gift className="w-3.5 h-3.5 text-[#D9B99B]" />
            <span>Interactive Assorted Gift Box</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#2D2926] tracking-tight">
            Build Your Custom Assorted Bakery Box
          </h2>
          <p className="text-xs sm:text-sm text-[#2D2926]/75">
            Mix & match your favorite cupcakes, madeleines, cookies, and butter cake slices into a signature gift box tied with your choice of silk ribbon.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Visual Box Slots & Controls */}
          <div className="lg:col-span-5 bg-white p-6 border border-[#E5DED4] space-y-6 sticky top-24">
            
            {/* Box Size Toggle */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#2D2926] uppercase tracking-wider block">
                1. Choose Box Size:
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => {
                    setBoxSize(6);
                    handleClear();
                  }}
                  className={`p-3.5 border text-center transition ${
                    boxSize === 6
                      ? 'bg-[#2D2926] text-white border-[#2D2926]'
                      : 'bg-[#FCFAF7] text-[#2D2926] border-[#E5DED4] hover:border-[#2D2926]'
                  }`}
                >
                  <p className="text-xs font-bold uppercase tracking-wider">6-Piece Box</p>
                  <p className="font-serif text-lg font-normal text-[#D9B99B] mt-0.5">$28.00</p>
                </button>

                <button
                  onClick={() => {
                    setBoxSize(12);
                    handleClear();
                  }}
                  className={`p-3.5 border text-center transition ${
                    boxSize === 12
                      ? 'bg-[#2D2926] text-white border-[#2D2926]'
                      : 'bg-[#FCFAF7] text-[#2D2926] border-[#E5DED4] hover:border-[#2D2926]'
                  }`}
                >
                  <p className="text-xs font-bold uppercase tracking-wider">12-Piece Party Box</p>
                  <p className="font-serif text-lg font-normal text-[#D9B99B] mt-0.5">$52.00</p>
                </button>
              </div>
            </div>

            {/* Visual Box Slots Grid */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#2D2926] uppercase tracking-wider">
                  2. Box Slots ({currentTotalCount} / {boxSize})
                </span>
                {currentTotalCount > 0 && (
                  <button
                    onClick={handleClear}
                    className="text-[11px] uppercase tracking-wider text-[#2D2926]/60 hover:text-red-700 flex items-center gap-1 transition font-bold"
                  >
                    <Trash2 className="w-3 h-3" /> Reset Slots
                  </button>
                )}
              </div>

              {/* Slots Visual Display */}
              <div
                className={`grid gap-2 p-4 border border-[#E5DED4] bg-[#FCFAF7] ${
                  boxSize === 6 ? 'grid-cols-3' : 'grid-cols-4'
                }`}
              >
                {Array.from({ length: boxSize }).map((_, idx) => {
                  // Find which item fills this index slot
                  let accumulated = 0;
                  let filledProduct: Product | null = null;

                  for (const [id, count] of Object.entries(selectedItemsMap)) {
                    const itemCount = Number(count);
                    if (idx < accumulated + itemCount && idx >= accumulated) {
                      filledProduct = products.find((p) => p.id === id) || null;
                      break;
                    }
                    accumulated += itemCount;
                  }

                  return (
                    <div
                      key={idx}
                      className={`aspect-square border flex flex-col items-center justify-center text-center p-1 relative overflow-hidden transition ${
                        filledProduct
                          ? 'border-[#2D2926] bg-white'
                          : 'border-dashed border-[#E5DED4] bg-[#F0EDE9] text-[#2D2926]/60'
                      }`}
                    >
                      {filledProduct ? (
                        <>
                          <img
                            src={filledProduct.image}
                            alt={filledProduct.name}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                          <button
                            onClick={() => handleRemoveItem(filledProduct!.id)}
                            className="absolute -top-1 -right-1 bg-[#2D2926] text-white border border-[#E5DED4] w-4 h-4 flex items-center justify-center text-[10px]"
                          >
                            ×
                          </button>
                        </>
                      ) : (
                        <span className="text-[10px] font-mono font-bold text-[#2D2926]/50">
                          {idx + 1}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Ribbon Color Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#2D2926] uppercase tracking-wider block">
                3. Select Silk Gift Ribbon:
              </label>
              <div className="flex gap-2">
                {ribbonOptions.map((rib) => (
                  <button
                    key={rib.name}
                    onClick={() => setRibbonColor(rib.name)}
                    className={`flex-1 p-2 border text-[10px] uppercase tracking-wider font-bold flex items-center justify-center gap-1 transition ${
                      ribbonColor === rib.name
                        ? 'border-[#2D2926] bg-[#2D2926] text-white'
                        : 'border-[#E5DED4] bg-white text-[#2D2926]'
                    }`}
                  >
                    <span className={`w-2.5 h-2.5 ${rib.bg} border border-black/10`} />
                    <span className="truncate">{rib.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Gift Note */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-[#2D2926] uppercase tracking-wider block">
                4. Gift Card Note (Optional):
              </label>
              <input
                type="text"
                placeholder="e.g. Wishing you sweet moments! Love, Alex"
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                maxLength={100}
                className="w-full bg-[#FCFAF7] border border-[#E5DED4] p-2.5 text-xs text-[#2D2926] outline-none focus:border-[#2D2926]"
              />
            </div>

            {/* Price & Add to Cart Button */}
            <div className="pt-2 border-t border-[#E5DED4] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#2D2926]/70 uppercase tracking-wider font-bold">Assorted Box Total</span>
                <span className="font-serif text-2xl font-bold text-[#2D2926]">${price.toFixed(2)}</span>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={!isBoxFull || isAdded}
                className={`w-full py-4 text-xs font-bold uppercase tracking-[1px] transition flex items-center justify-center gap-2 border ${
                  isAdded
                    ? 'bg-emerald-700 text-white border-emerald-700'
                    : isBoxFull
                    ? 'bg-[#2D2926] text-[#FCFAF7] border-[#2D2926] hover:bg-[#D9B99B] hover:text-[#2D2926]'
                    : 'bg-[#E5DED4] text-[#2D2926]/50 border-[#E5DED4] cursor-not-allowed'
                }`}
              >
                {isAdded ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Custom Box Added to Cart!</span>
                  </>
                ) : isBoxFull ? (
                  <>
                    <Gift className="w-4 h-4" />
                    <span>Add Complete Box to Cart (${price.toFixed(2)})</span>
                  </>
                ) : (
                  <span>Select {boxSize - currentTotalCount} More Item(s) to Fill Box</span>
                )}
              </button>
            </div>

          </div>

          {/* Right Column: Bakery Item Chooser Grid */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between bg-white p-4 border border-[#E5DED4]">
              <span className="text-xs font-bold text-[#2D2926] uppercase tracking-wider">
                Tap Any Bake Below to Add to Box:
              </span>
              <span className="text-xs uppercase tracking-wider font-bold text-[#2D2926]/60">
                {boxSize - currentTotalCount} slots remaining
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[600px] overflow-y-auto pr-1">
              {products.map((product) => {
                const countInBox = selectedItemsMap[product.id] || 0;
                return (
                  <div
                    key={product.id}
                    className="bg-white p-3.5 border border-[#E5DED4] flex items-center gap-3 hover:border-[#2D2926] transition group"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-16 h-16 object-cover border border-[#E5DED4]"
                      referrerPolicy="no-referrer"
                    />

                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-[#2D2926] truncate">{product.name}</p>
                      <p className="text-[10px] text-[#2D2926]/60 uppercase tracking-wider mt-0.5">{product.category}</p>
                      
                      {/* Plus / Minus Counter */}
                      <div className="flex items-center gap-2 mt-2">
                        {countInBox > 0 ? (
                          <div className="flex items-center bg-[#FCFAF7] border border-[#E5DED4] px-2 py-0.5 gap-2">
                            <button
                              onClick={() => handleRemoveItem(product.id)}
                              className="text-xs font-bold text-[#2D2926] hover:text-[#D9B99B]"
                            >
                              -
                            </button>
                            <span className="text-xs font-bold text-[#2D2926]">{countInBox}</span>
                            <button
                              onClick={() => handleAddItem(product.id)}
                              disabled={isBoxFull}
                              className="text-xs font-bold text-[#2D2926] hover:text-[#D9B99B] disabled:opacity-30"
                            >
                              +
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => handleAddItem(product.id)}
                            disabled={isBoxFull}
                            className="bg-[#2D2926] text-white hover:bg-[#D9B99B] hover:text-[#2D2926] text-[10px] font-bold uppercase tracking-wider px-3 py-1 transition flex items-center gap-1 disabled:opacity-30"
                          >
                            <Plus className="w-3 h-3" />
                            <span>Add to Box</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
