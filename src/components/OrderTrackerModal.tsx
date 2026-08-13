import React, { useState } from 'react';
import { OrderDetails } from '../types';
import { X, Search, Clock, CheckCircle2, Flame, Sparkles, Package, MapPin, Cake } from 'lucide-react';

interface OrderTrackerModalProps {
  isOpen: boolean;
  onClose: () => void;
  recentOrders: OrderDetails[];
}

export const OrderTrackerModal: React.FC<OrderTrackerModalProps> = ({
  isOpen,
  onClose,
  recentOrders,
}) => {
  if (!isOpen) return null;

  const [searchCode, setSearchCode] = useState<string>('');
  const [selectedOrder, setSelectedOrder] = useState<OrderDetails | null>(
    recentOrders.length > 0 ? recentOrders[recentOrders.length - 1] : null
  );

  const handleSearch = () => {
    const found = recentOrders.find(
      (o) => o.orderId.toLowerCase() === searchCode.trim().toLowerCase()
    );
    if (found) {
      setSelectedOrder(found);
    } else if (searchCode.trim()) {
      alert(`No active order found with code "${searchCode}". Try creating a quick test order!`);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-xl bg-[#FCFAF7] border border-[#E5DED4] overflow-hidden p-6 sm:p-8 my-8">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 bg-[#2D2926] text-white flex items-center justify-center border border-[#E5DED4]"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-6">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-[#FCFAF7] border border-[#E5DED4] text-[#D9B99B] text-[11px] font-bold px-3 py-1 uppercase tracking-[2px]">
              <Cake className="w-3.5 h-3.5 text-[#D9B99B]" />
              <span>Bit Bit Kitchen Tracker</span>
            </div>
            <h2 className="font-serif text-2xl font-normal text-[#2D2926] mt-2">
              Track Your Bakery Order
            </h2>
            <p className="text-xs text-[#2D2926]/75">
              Enter your 7-character order code (e.g. BIT-8392) to view live stone oven status.
            </p>
          </div>

          {/* Search bar */}
          <div className="flex gap-2 bg-white p-2 border border-[#E5DED4]">
            <input
              type="text"
              placeholder="Order Code (e.g. BIT-8392)"
              value={searchCode}
              onChange={(e) => setSearchCode(e.target.value)}
              className="flex-1 bg-transparent text-xs font-bold uppercase px-2 outline-none text-[#2D2926]"
            />
            <button
              onClick={handleSearch}
              className="bg-[#2D2926] text-white text-xs font-bold uppercase tracking-wider px-4 py-2 hover:bg-[#D9B99B] hover:text-[#2D2926] transition border border-[#2D2926]"
            >
              Search Status
            </button>
          </div>

          {/* Order Details Display */}
          {selectedOrder ? (
            <div className="bg-white p-5 border border-[#E5DED4] space-y-4 text-xs text-[#2D2926]">
              <div className="flex items-center justify-between border-b border-[#E5DED4] pb-3">
                <div>
                  <span className="font-bold text-[#2D2926] text-sm">Order #{selectedOrder.orderId}</span>
                  <p className="text-[10px] text-[#2D2926]/60 uppercase tracking-wider">{selectedOrder.customerName} • {selectedOrder.createdAt}</p>
                </div>
                <span className="bg-[#2D2926] text-[#D9B99B] text-[10px] font-bold px-3 py-1 uppercase tracking-wider">
                  {selectedOrder.status.toUpperCase()}
                </span>
              </div>

              {/* Live Timeline */}
              <div className="space-y-2">
                <p className="font-bold uppercase tracking-wider text-[#2D2926] text-[11px]">Live Kitchen Progress:</p>
                <div className="grid grid-cols-4 gap-1 text-[10px] text-center font-bold uppercase tracking-wider">
                  <div className="bg-[#2D2926] text-white p-1.5 flex items-center justify-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-[#D9B99B]" /> Received
                  </div>
                  <div className="bg-[#E5DED4] text-[#2D2926] p-1.5 flex items-center justify-center gap-1 animate-pulse">
                    <Flame className="w-3 h-3 text-[#2D2926]" /> Baking
                  </div>
                  <div className="bg-[#FCFAF7] text-[#2D2926]/50 p-1.5 border border-[#E5DED4]">Decorating</div>
                  <div className="bg-[#FCFAF7] text-[#2D2926]/50 p-1.5 border border-[#E5DED4]">Ready</div>
                </div>
              </div>

              {/* Slot & Items */}
              <div className="pt-2 border-t border-[#E5DED4] space-y-1">
                <p className="flex items-center gap-1 font-bold uppercase tracking-wider text-[#2D2926]">
                  <Clock className="w-3.5 h-3.5 text-[#D9B99B]" /> Slot: {selectedOrder.dateSlot} • {selectedOrder.timeSlot}
                </p>
                <p className="flex items-center gap-1 text-[#2D2926]/70">
                  <MapPin className="w-3.5 h-3.5 text-[#D9B99B]" /> {selectedOrder.address}
                </p>
              </div>

              <div className="pt-2 border-t border-[#E5DED4] flex justify-between items-center font-serif font-bold text-sm text-[#2D2926]">
                <span>Total Paid</span>
                <span>${selectedOrder.total.toFixed(2)}</span>
              </div>
            </div>
          ) : (
            <div className="py-8 text-center text-xs text-[#2D2926]/70 bg-white border border-[#E5DED4] p-4">
              <p>No recent orders found on this browser session yet.</p>
              <p className="mt-1 font-bold uppercase tracking-wider text-[#2D2926]">Place an order above to test live tracking!</p>
            </div>
          )}

          <button
            onClick={onClose}
            className="w-full py-3 bg-[#2D2926] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#D9B99B] hover:text-[#2D2926] transition border border-[#2D2926]"
          >
            Close Tracker
          </button>
        </div>

      </div>
    </div>
  );
};
