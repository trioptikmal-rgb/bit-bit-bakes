import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { CartItem, CustomBoxOrder, OrderDetails } from '../types';
import { X, Check, CreditCard, ShieldCheck, Truck, Store, Sparkles, Clock, Copy, Download, ArrowRight, CheckCircle2 } from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  customBoxes: CustomBoxOrder[];
  fulfillmentDetails: {
    type: 'pickup' | 'delivery' | 'courier';
    dateSlot: string;
    timeSlot: string;
    discountCode: string;
    discountAmount: number;
    deliveryFee: number;
  };
  onOrderCompleted: (order: OrderDetails) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  customBoxes,
  fulfillmentDetails,
  onOrderCompleted,
}) => {
  if (!isOpen) return null;

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [customerName, setCustomerName] = useState('Chloe Tan');
  const [email, setEmail] = useState('chloe.tan@example.com');
  const [phone, setPhone] = useState('+1 (555) 234-5678');
  const [address, setAddress] = useState('128 Orchard Boulevard, #04-12');
  const [specialInstructions, setSpecialInstructions] = useState('Please leave box with concierge if not home.');
  const [paymentMethod, setPaymentMethod] = useState<'apple_pay' | 'card' | 'cash'>('apple_pay');
  const [isProcessing, setIsProcessing] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<OrderDetails | null>(null);

  // Subtotal calculations
  const itemsSubtotal = cartItems.reduce((acc, item) => acc + item.itemPrice * item.quantity, 0);
  const boxesSubtotal = customBoxes.reduce((acc, box) => acc + box.price * box.quantity, 0);
  const rawSubtotal = itemsSubtotal + boxesSubtotal;
  const total = Math.max(0, rawSubtotal - fulfillmentDetails.discountAmount + fulfillmentDetails.deliveryFee);

  const handlePayAndComplete = () => {
    setIsProcessing(true);

    setTimeout(() => {
      const newOrderCode = `BIT-${Math.floor(1000 + Math.random() * 9000)}`;
      const newOrder: OrderDetails = {
        orderId: newOrderCode,
        customerName,
        email,
        phone,
        fulfillmentType: fulfillmentDetails.type,
        address: fulfillmentDetails.type !== 'pickup' ? address : 'Store Pickup at Bit Bit Bakery Flagship',
        dateSlot: fulfillmentDetails.dateSlot,
        timeSlot: fulfillmentDetails.timeSlot,
        items: cartItems,
        customBoxes,
        subtotal: rawSubtotal,
        deliveryFee: fulfillmentDetails.deliveryFee,
        discount: fulfillmentDetails.discountAmount,
        total,
        paymentMethod: paymentMethod === 'apple_pay' ? 'Apple Pay' : paymentMethod === 'card' ? 'Credit Card' : 'Cash on Pickup',
        status: 'received',
        createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setCompletedOrder(newOrder);
      setIsProcessing(false);
      setStep(3);

      // Trigger Confetti Celebration!
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch (e) {
        // fallback
      }

      onOrderCompleted(newOrder);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-[#FCFAF7] border border-[#E5DED4] overflow-hidden my-8 p-6 sm:p-8">
        
        {/* Close button */}
        {step !== 3 && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 bg-[#2D2926] text-white flex items-center justify-center border border-[#E5DED4]"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        {/* Step Indicator */}
        <div className="flex items-center justify-between pb-6 border-b border-[#E5DED4]">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#D9B99B]">
              Bit Bit Bakery Checkout
            </span>
            <h2 className="font-serif text-2xl font-normal text-[#2D2926]">
              {step === 1 && '1. Delivery & Pickup Info'}
              {step === 2 && '2. Choose Payment Method'}
              {step === 3 && '3. Order Confirmed!'}
            </h2>
          </div>

          <div className="flex items-center gap-1.5 text-xs font-bold text-[#2D2926]">
            <span className={`w-6 h-6 flex items-center justify-center ${step >= 1 ? 'bg-[#2D2926] text-white' : 'bg-[#E5DED4]'}`}>1</span>
            <span className="text-[#2D2926]/40">•</span>
            <span className={`w-6 h-6 flex items-center justify-center ${step >= 2 ? 'bg-[#2D2926] text-white' : 'bg-[#E5DED4]'}`}>2</span>
            <span className="text-[#2D2926]/40">•</span>
            <span className={`w-6 h-6 flex items-center justify-center ${step === 3 ? 'bg-emerald-800 text-white' : 'bg-[#E5DED4]'}`}>3</span>
          </div>
        </div>

        {/* STEP 1: Contact & Address */}
        {step === 1 && (
          <div className="py-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-bold uppercase tracking-wider text-[#2D2926] block mb-1">Full Name</label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full bg-white border border-[#E5DED4] p-2.5 text-xs text-[#2D2926] outline-none focus:border-[#2D2926]"
                  required
                />
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase tracking-wider text-[#2D2926] block mb-1">Phone Number</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-white border border-[#E5DED4] p-2.5 text-xs text-[#2D2926] outline-none focus:border-[#2D2926]"
                  required
                />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-bold uppercase tracking-wider text-[#2D2926] block mb-1">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white border border-[#E5DED4] p-2.5 text-xs text-[#2D2926] outline-none focus:border-[#2D2926]"
                required
              />
            </div>

            {fulfillmentDetails.type !== 'pickup' && (
              <div>
                <label className="text-[11px] font-bold uppercase tracking-wider text-[#2D2926] block mb-1">Delivery Address</label>
                <textarea
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  rows={2}
                  className="w-full bg-white border border-[#E5DED4] p-2.5 text-xs text-[#2D2926] outline-none focus:border-[#2D2926]"
                  required
                />
              </div>
            )}

            <div>
              <label className="text-[11px] font-bold uppercase tracking-wider text-[#2D2926] block mb-1">Baking / Delivery Notes (Optional)</label>
              <input
                type="text"
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
                placeholder="e.g. Please ring bell twice, extra napkins..."
                className="w-full bg-white border border-[#E5DED4] p-2.5 text-xs text-[#2D2926] outline-none focus:border-[#2D2926]"
              />
            </div>

            {/* Summary Box */}
            <div className="bg-white p-4 border border-[#E5DED4] flex justify-between items-center text-xs text-[#2D2926]">
              <div>
                <p className="font-bold uppercase tracking-wider text-[#2D2926]">
                  {fulfillmentDetails.type === 'pickup' ? '🏬 Store Pickup Slot' : '🚚 Express Local Delivery'}
                </p>
                <p className="text-[11px] text-[#2D2926]/60">
                  {fulfillmentDetails.dateSlot} • {fulfillmentDetails.timeSlot}
                </p>
              </div>
              <span className="font-serif font-bold text-base text-[#2D2926]">
                ${total.toFixed(2)}
              </span>
            </div>

            <button
              onClick={() => setStep(2)}
              className="w-full py-3.5 bg-[#2D2926] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#D9B99B] hover:text-[#2D2926] transition flex items-center justify-center gap-2 border border-[#2D2926]"
            >
              <span>Continue to Payment (${total.toFixed(2)})</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* STEP 2: Payment Simulator */}
        {step === 2 && (
          <div className="py-6 space-y-5">
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#2D2926] uppercase tracking-wider block">
                Select Express Payment Option:
              </label>

              <div className="space-y-2">
                <button
                  onClick={() => setPaymentMethod('apple_pay')}
                  className={`w-full p-3.5 border text-left flex items-center justify-between transition ${
                    paymentMethod === 'apple_pay'
                      ? 'border-[#2D2926] bg-[#2D2926] text-white'
                      : 'border-[#E5DED4] bg-white text-[#2D2926]'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="font-bold text-sm"> Pay</span>
                    <span className="text-xs font-medium opacity-80">(1-Tap Apple Pay Express)</span>
                  </div>
                  {paymentMethod === 'apple_pay' && <Check className="w-4 h-4" />}
                </button>

                <button
                  onClick={() => setPaymentMethod('card')}
                  className={`w-full p-3.5 border text-left flex items-center justify-between transition ${
                    paymentMethod === 'card'
                      ? 'border-[#2D2926] bg-[#2D2926] text-white'
                      : 'border-[#E5DED4] bg-white text-[#2D2926]'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <CreditCard className="w-4 h-4 text-[#D9B99B]" />
                    <span className="text-xs font-bold uppercase tracking-wider">Credit / Debit Card</span>
                    <span className="text-[10px] opacity-70">Visa, Mastercard, Amex</span>
                  </div>
                  {paymentMethod === 'card' && <Check className="w-4 h-4" />}
                </button>

                <button
                  onClick={() => setPaymentMethod('cash')}
                  className={`w-full p-3.5 border text-left flex items-center justify-between transition ${
                    paymentMethod === 'cash'
                      ? 'border-[#2D2926] bg-[#2D2926] text-white'
                      : 'border-[#E5DED4] bg-white text-[#2D2926]'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Store className="w-4 h-4 text-[#D9B99B]" />
                    <span className="text-xs font-bold uppercase tracking-wider">Pay on Pickup / Delivery</span>
                    <span className="text-[10px] opacity-70">Cash or PayNow</span>
                  </div>
                  {paymentMethod === 'cash' && <Check className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Total Price Summary */}
            <div className="bg-white p-4 border border-[#E5DED4] space-y-2 text-xs text-[#2D2926]">
              <div className="flex justify-between uppercase tracking-wider font-bold">
                <span>Subtotal</span>
                <span>${rawSubtotal.toFixed(2)}</span>
              </div>
              {fulfillmentDetails.discountAmount > 0 && (
                <div className="flex justify-between text-emerald-800 font-bold uppercase tracking-wider">
                  <span>Discount</span>
                  <span>-${fulfillmentDetails.discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between uppercase tracking-wider font-bold">
                <span>Fulfillment Fee</span>
                <span>{fulfillmentDetails.deliveryFee === 0 ? 'FREE' : `$${fulfillmentDetails.deliveryFee.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between font-serif font-bold text-base text-[#2D2926] pt-2 border-t border-[#E5DED4]">
                <span>Total Due</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-[11px] text-[#2D2926]/70 justify-center font-bold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-emerald-800" />
              <span>256-bit Encrypted Checkout</span>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStep(1)}
                className="px-5 py-3 border border-[#E5DED4] text-xs font-bold uppercase tracking-wider text-[#2D2926] hover:bg-[#E5DED4]/50 transition"
              >
                Back
              </button>

              <button
                onClick={handlePayAndComplete}
                disabled={isProcessing}
                className="flex-1 py-3.5 bg-[#2D2926] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#D9B99B] hover:text-[#2D2926] transition flex items-center justify-center gap-2 border border-[#2D2926] disabled:opacity-50"
              >
                {isProcessing ? (
                  <span className="animate-pulse">Processing Payment & Sending Order...</span>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-[#D9B99B]" />
                    <span>Confirm Order & Pay (${total.toFixed(2)})</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Order Confirmation Receipt */}
        {step === 3 && completedOrder && (
          <div className="py-6 space-y-6 text-center">
            
            <div className="w-16 h-16 bg-[#2D2926] text-[#D9B99B] mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-1">
              <span className="bg-[#FCFAF7] border border-[#E5DED4] text-[#2D2926] text-[11px] font-bold px-3 py-1 uppercase tracking-wider">
                Order Code: {completedOrder.orderId}
              </span>
              <h3 className="font-serif text-2xl font-normal text-[#2D2926] pt-2">
                Thank You, {completedOrder.customerName}!
              </h3>
              <p className="text-xs text-[#2D2926]/75 max-w-sm mx-auto">
                Your order has been sent to the Bit Bit Bakery stone oven kitchen. We will start prepping your fresh bakes shortly!
              </p>
            </div>

            {/* Live Order Tracker Status Progress */}
            <div className="bg-white p-4 border border-[#E5DED4] text-left space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-[#2D2926]">
                <span>Oven Kitchen Status:</span>
                <span className="text-[#D9B99B]">Order Received ●</span>
              </div>

              <div className="grid grid-cols-4 gap-1 text-[10px] text-center font-bold uppercase tracking-wider">
                <div className="bg-[#2D2926] text-white p-1">Received</div>
                <div className="bg-[#E5DED4] text-[#2D2926]/60 p-1">Baking</div>
                <div className="bg-[#E5DED4] text-[#2D2926]/60 p-1">Decorating</div>
                <div className="bg-[#E5DED4] text-[#2D2926]/60 p-1">Ready</div>
              </div>

              <div className="text-[11px] text-[#2D2926]/80 pt-1">
                <p><strong>Fulfillment Slot:</strong> {completedOrder.dateSlot} • {completedOrder.timeSlot}</p>
                <p className="truncate"><strong>Destination:</strong> {completedOrder.address}</p>
              </div>
            </div>

            <div className="flex gap-3 justify-center">
              <button
                onClick={onClose}
                className="px-6 py-3 bg-[#2D2926] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#D9B99B] hover:text-[#2D2926] transition border border-[#2D2926]"
              >
                Back to Bakery Shop
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
