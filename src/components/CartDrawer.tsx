import React, { useState } from 'react';
import { CartItem, CustomBoxOrder } from '../types';
import { X, Trash2, ShoppingBag, ArrowRight, Truck, Store, Gift, Calendar, Clock, Check, Sparkles, Tag } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  customBoxes: CustomBoxOrder[];
  onUpdateCartItemQuantity: (cartItemId: string, quantity: number) => void;
  onRemoveCartItem: (cartItemId: string) => void;
  onRemoveCustomBox: (cartItemId: string) => void;
  onProceedToCheckout: (fulfillmentDetails: {
    type: 'pickup' | 'delivery' | 'courier';
    dateSlot: string;
    timeSlot: string;
    discountCode: string;
    discountAmount: number;
    deliveryFee: number;
  }) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  customBoxes,
  onUpdateCartItemQuantity,
  onRemoveCartItem,
  onRemoveCustomBox,
  onProceedToCheckout,
}) => {
  if (!isOpen) return null;

  const [fulfillmentType, setFulfillmentType] = useState<'pickup' | 'delivery' | 'courier'>('delivery');
  const [dateSlot, setDateSlot] = useState<string>('Today');
  const [timeSlot, setTimeSlot] = useState<string>('2:00 PM - 4:00 PM');
  const [promoCode, setPromoCode] = useState<string>('');
  const [appliedDiscount, setAppliedDiscount] = useState<number>(0);
  const [discountError, setDiscountError] = useState<string>('');
  const [discountSuccess, setDiscountSuccess] = useState<string>('');

  // Calculate Subtotal
  const itemsSubtotal = cartItems.reduce((acc, item) => acc + item.itemPrice * item.quantity, 0);
  const boxesSubtotal = customBoxes.reduce((acc, box) => acc + box.price * box.quantity, 0);
  const rawSubtotal = itemsSubtotal + boxesSubtotal;

  // Delivery Fee
  const freeShippingThreshold = 50.00;
  let deliveryFee = 0;
  if (fulfillmentType === 'delivery') {
    deliveryFee = rawSubtotal >= freeShippingThreshold ? 0 : 6.00;
  } else if (fulfillmentType === 'courier') {
    deliveryFee = 8.00;
  } else {
    deliveryFee = 0; // pickup
  }

  const discountAmount = (rawSubtotal * appliedDiscount);
  const finalTotal = Math.max(0, rawSubtotal - discountAmount + deliveryFee);
  const amountToFreeShipping = Math.max(0, freeShippingThreshold - rawSubtotal);

  const handleApplyPromo = () => {
    setDiscountError('');
    setDiscountSuccess('');
    if (promoCode.trim().toUpperCase() === 'BITBIT10') {
      setAppliedDiscount(0.10);
      setDiscountSuccess('10% Welcome Discount applied!');
    } else if (promoCode.trim().toUpperCase() === 'FREESHIP') {
      setAppliedDiscount(0.05);
      setDiscountSuccess('5% Special Discount applied!');
    } else {
      setDiscountError('Invalid code. Try "BITBIT10" for 10% off');
    }
  };

  const handleCheckout = () => {
    onProceedToCheckout({
      type: fulfillmentType,
      dateSlot,
      timeSlot,
      discountCode: promoCode,
      discountAmount,
      deliveryFee,
    });
  };

  const hasItems = cartItems.length > 0 || customBoxes.length > 0;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FCFAF7] shadow-2xl border-l border-[#E5DED4] flex flex-col justify-between">
          
          {/* Header */}
          <div className="p-6 border-b border-[#E5DED4] bg-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 bg-[#2D2926] text-[#D9B99B] flex items-center justify-center font-bold text-sm">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-serif text-lg font-bold text-[#2D2926]">Your Bakery Cart</h2>
                <p className="text-[10px] text-[#2D2926]/60 uppercase tracking-wider font-bold">Freshly baked items reserved</p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 text-[#2D2926] hover:bg-[#E5DED4]/50 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Bar */}
          {fulfillmentType === 'delivery' && (
            <div className="bg-[#FCFAF7] px-6 py-2.5 border-b border-[#E5DED4] text-xs text-[#2D2926]">
              {amountToFreeShipping > 0 ? (
                <div className="space-y-1">
                  <p className="font-bold uppercase tracking-wider text-[11px] flex items-center gap-1">
                    <Truck className="w-3.5 h-3.5 text-[#D9B99B]" />
                    Add <strong>${amountToFreeShipping.toFixed(2)}</strong> more for FREE Delivery!
                  </p>
                  <div className="w-full bg-[#E5DED4] h-1.5 overflow-hidden">
                    <div
                      className="bg-[#2D2926] h-full transition-all duration-300"
                      style={{ width: `${Math.min(100, (rawSubtotal / freeShippingThreshold) * 100)}%` }}
                    />
                  </div>
                </div>
              ) : (
                <p className="font-bold uppercase tracking-wider text-[11px] flex items-center gap-1 text-emerald-800">
                  <Sparkles className="w-3.5 h-3.5" /> 🎉 You unlocked FREE Local Express Delivery!
                </p>
              )}
            </div>
          )}

          {/* Cart Body Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {!hasItems ? (
              <div className="py-16 text-center space-y-3">
                <div className="w-16 h-16 bg-[#E5DED4] text-[#2D2926] mx-auto flex items-center justify-center">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <p className="font-serif text-lg font-bold text-[#2D2926]">Your cart is empty</p>
                <p className="text-xs text-[#2D2926]/60 uppercase tracking-wider max-w-xs mx-auto">
                  Explore our fresh daily cupcakes, madeleines, cookies, and butter cakes to fill your box!
                </p>
              </div>
            ) : (
              <>
                {/* Standard Cart Items */}
                {cartItems.map((item) => (
                  <div
                    key={item.cartItemId}
                    className="bg-white p-3.5 border border-[#E5DED4] flex gap-3 relative"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-16 h-16 object-cover border border-[#E5DED4]"
                      referrerPolicy="no-referrer"
                    />

                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-start justify-between gap-1">
                        <p className="text-xs font-bold text-[#2D2926] truncate">{item.product.name}</p>
                        <button
                          onClick={() => onRemoveCartItem(item.cartItemId)}
                          className="text-[#2D2926]/50 hover:text-red-700 transition"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <p className="text-[11px] text-[#D9B99B] font-bold uppercase tracking-wider">
                        {item.selectedBoxSize.sizeLabel}
                      </p>

                      {item.customGiftNote && (
                        <p className="text-[10px] text-[#2D2926]/80 bg-[#FCFAF7] p-1.5 border border-[#E5DED4] italic">
                          💌 "{item.customGiftNote}"
                        </p>
                      )}

                      <div className="flex items-center justify-between pt-1">
                        <div className="flex items-center border border-[#E5DED4] bg-[#FCFAF7] px-2 py-0.5 gap-2">
                          <button
                            onClick={() =>
                              onUpdateCartItemQuantity(item.cartItemId, Math.max(1, item.quantity - 1))
                            }
                            className="text-xs font-bold text-[#2D2926]"
                          >
                            -
                          </button>
                          <span className="text-xs font-bold text-[#2D2926]">{item.quantity}</span>
                          <button
                            onClick={() =>
                              onUpdateCartItemQuantity(item.cartItemId, item.quantity + 1)
                            }
                            className="text-xs font-bold text-[#2D2926]"
                          >
                            +
                          </button>
                        </div>

                        <span className="font-serif font-bold text-sm text-[#2D2926]">
                          ${(item.itemPrice * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Custom Box Orders */}
                {customBoxes.map((box) => (
                  <div
                    key={box.cartItemId}
                    className="bg-[#FCFAF7] p-3.5 border border-[#E5DED4] flex gap-3 relative"
                  >
                    <div className="w-16 h-16 bg-[#2D2926] text-[#D9B99B] flex items-center justify-center font-bold text-xs p-1 text-center">
                      <Gift className="w-6 h-6" />
                    </div>

                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-start justify-between gap-1">
                        <p className="text-xs font-bold text-[#2D2926]">Custom {box.boxSize}-Piece Box</p>
                        <button
                          onClick={() => onRemoveCustomBox(box.cartItemId)}
                          className="text-[#2D2926]/50 hover:text-red-700 transition"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <p className="text-[10px] text-[#D9B99B] font-bold uppercase tracking-wider">
                        Ribbon: {box.ribbonColor}
                      </p>

                      <div className="text-[10px] text-[#2D2926]/80 space-y-0.5 bg-white p-1.5 border border-[#E5DED4]">
                        {box.items.map((it, i) => (
                          <div key={i} className="flex justify-between">
                            <span className="truncate">{it.product.name}</span>
                            <span className="font-bold">x{it.count}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <span className="text-[10px] text-[#2D2926]/60 uppercase tracking-wider font-bold">Qty: {box.quantity}</span>
                        <span className="font-serif font-bold text-sm text-[#2D2926]">
                          ${(box.price * box.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Fulfillment Method Selector */}
                <div className="bg-white p-4 border border-[#E5DED4] space-y-3">
                  <label className="text-xs font-bold text-[#2D2926] uppercase tracking-wider block">
                    Select Delivery / Pickup Option:
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => setFulfillmentType('delivery')}
                      className={`p-2.5 border text-center transition flex flex-col items-center justify-center gap-1 ${
                        fulfillmentType === 'delivery'
                          ? 'bg-[#2D2926] text-white border-[#2D2926]'
                          : 'bg-[#FCFAF7] text-[#2D2926] border-[#E5DED4]'
                      }`}
                    >
                      <Truck className="w-4 h-4 text-[#D9B99B]" />
                      <span className="text-[10px] font-bold uppercase tracking-wider">Local Express</span>
                      <span className="text-[9px] opacity-80">
                        {rawSubtotal >= freeShippingThreshold ? 'FREE' : '$6.00'}
                      </span>
                    </button>

                    <button
                      onClick={() => setFulfillmentType('pickup')}
                      className={`p-2.5 border text-center transition flex flex-col items-center justify-center gap-1 ${
                        fulfillmentType === 'pickup'
                          ? 'bg-[#2D2926] text-white border-[#2D2926]'
                          : 'bg-[#FCFAF7] text-[#2D2926] border-[#E5DED4]'
                      }`}
                    >
                      <Store className="w-4 h-4 text-[#D9B99B]" />
                      <span className="text-[10px] font-bold uppercase tracking-wider">Store Pickup</span>
                      <span className="text-[9px] opacity-80">Free</span>
                    </button>

                    <button
                      onClick={() => setFulfillmentType('courier')}
                      className={`p-2.5 border text-center transition flex flex-col items-center justify-center gap-1 ${
                        fulfillmentType === 'courier'
                          ? 'bg-[#2D2926] text-white border-[#2D2926]'
                          : 'bg-[#FCFAF7] text-[#2D2926] border-[#E5DED4]'
                      }`}
                    >
                      <ShoppingBag className="w-4 h-4 text-[#D9B99B]" />
                      <span className="text-[10px] font-bold uppercase tracking-wider">Courier</span>
                      <span className="text-[9px] opacity-80">$8.00</span>
                    </button>
                  </div>

                  {/* Date & Time Slot Picker */}
                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#E5DED4]">
                    <div>
                      <span className="text-[10px] text-[#2D2926]/60 font-bold uppercase tracking-wider block mb-1">Date Slot</span>
                      <select
                        value={dateSlot}
                        onChange={(e) => setDateSlot(e.target.value)}
                        className="w-full bg-[#FCFAF7] border border-[#E5DED4] p-2 text-xs font-bold uppercase text-[#2D2926] outline-none"
                      >
                        <option value="Today">Today (Same-Day)</option>
                        <option value="Tomorrow">Tomorrow</option>
                        <option value="Saturday">Saturday</option>
                        <option value="Sunday">Sunday</option>
                      </select>
                    </div>

                    <div>
                      <span className="text-[10px] text-[#2D2926]/60 font-bold uppercase tracking-wider block mb-1">Time Window</span>
                      <select
                        value={timeSlot}
                        onChange={(e) => setTimeSlot(e.target.value)}
                        className="w-full bg-[#FCFAF7] border border-[#E5DED4] p-2 text-xs font-bold uppercase text-[#2D2926] outline-none"
                      >
                        <option value="10:00 AM - 12:00 PM">10:00 AM - 12:00 PM</option>
                        <option value="2:00 PM - 4:00 PM">2:00 PM - 4:00 PM</option>
                        <option value="5:00 PM - 7:00 PM">5:00 PM - 7:00 PM</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Promo Code Entry */}
                <div className="bg-white p-3.5 border border-[#E5DED4] space-y-2">
                  <div className="flex items-center gap-2">
                    <Tag className="w-4 h-4 text-[#D9B99B]" />
                    <input
                      type="text"
                      placeholder="Promo Code (BITBIT10)"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="flex-1 bg-[#FCFAF7] border border-[#E5DED4] px-3 py-2 text-xs text-[#2D2926] uppercase font-bold outline-none"
                    />
                    <button
                      onClick={handleApplyPromo}
                      className="bg-[#2D2926] text-white px-4 py-2 text-xs font-bold uppercase tracking-wider hover:bg-[#D9B99B] hover:text-[#2D2926] transition border border-[#2D2926]"
                    >
                      Apply
                    </button>
                  </div>
                  {discountSuccess && <p className="text-[11px] text-emerald-800 font-bold uppercase tracking-wider">{discountSuccess}</p>}
                  {discountError && <p className="text-[11px] text-red-700 font-bold uppercase tracking-wider">{discountError}</p>}
                </div>
              </>
            )}
          </div>

          {/* Footer Summary & Checkout */}
          {hasItems && (
            <div className="p-6 border-t border-[#E5DED4] bg-white space-y-3">
              <div className="space-y-1.5 text-xs text-[#2D2926]">
                <div className="flex justify-between uppercase tracking-wider font-bold">
                  <span>Subtotal</span>
                  <span>${rawSubtotal.toFixed(2)}</span>
                </div>

                {appliedDiscount > 0 && (
                  <div className="flex justify-between text-emerald-800 uppercase tracking-wider font-bold">
                    <span>Discount ({(appliedDiscount * 100).toFixed(0)}%)</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}

                <div className="flex justify-between uppercase tracking-wider font-bold">
                  <span>Fulfillment</span>
                  <span>
                    {deliveryFee === 0 ? 'FREE' : `$${deliveryFee.toFixed(2)}`}
                  </span>
                </div>

                <div className="flex justify-between text-base font-serif font-bold text-[#2D2926] pt-2 border-t border-[#E5DED4]">
                  <span>Total</span>
                  <span>${finalTotal.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full py-4 bg-[#2D2926] text-[#FCFAF7] font-bold text-xs uppercase tracking-[1px] hover:bg-[#D9B99B] hover:text-[#2D2926] transition flex items-center justify-center gap-2 border border-[#2D2926]"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
