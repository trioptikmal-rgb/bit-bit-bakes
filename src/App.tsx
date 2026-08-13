import React, { useState } from 'react';
import { PRODUCTS } from './data/products';
import { Product, CategoryId, DietaryTag, CartItem, CustomBoxOrder, CustomBoxItem, OrderDetails, BoxSizeOption } from './types';

// Components
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CategoryFilter } from './components/CategoryFilter';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { DailyBakesGallery } from './components/DailyBakesGallery';
import { CustomBoxBuilder } from './components/CustomBoxBuilder';
import { InstagramSection } from './components/InstagramSection';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderTrackerModal } from './components/OrderTrackerModal';
import { Footer } from './components/Footer';

export default function App() {
  // State
  const [products] = useState<Product[]>(PRODUCTS);
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [activeDietary, setActiveDietary] = useState<DietaryTag | 'all'>('all');
  const [sortBy, setSortBy] = useState<'popular' | 'price-low' | 'price-high' | 'rating'>('popular');

  // Modals & Drawers
  const [selectedProductModal, setSelectedProductModal] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [isOrderTrackerOpen, setIsOrderTrackerOpen] = useState<boolean>(false);

  // Cart State
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [customBoxes, setCustomBoxes] = useState<CustomBoxOrder[]>([]);
  const [recentOrders, setRecentOrders] = useState<OrderDetails[]>([]);

  // Feedback State
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  // Checkout Fulfillment Specs
  const [fulfillmentSpecs, setFulfillmentSpecs] = useState<{
    type: 'pickup' | 'delivery' | 'courier';
    dateSlot: string;
    timeSlot: string;
    discountCode: string;
    discountAmount: number;
    deliveryFee: number;
  }>({
    type: 'delivery',
    dateSlot: 'Today',
    timeSlot: '2:00 PM - 4:00 PM',
    discountCode: '',
    discountAmount: 0,
    deliveryFee: 6.00,
  });

  // Calculate Cart Counts & Totals
  const totalCartItemCount =
    cartItems.reduce((acc, item) => acc + item.quantity, 0) +
    customBoxes.reduce((acc, box) => acc + box.quantity, 0);

  const cartItemsTotal = cartItems.reduce((acc, item) => acc + item.itemPrice * item.quantity, 0);
  const customBoxesTotal = customBoxes.reduce((acc, box) => acc + box.price * box.quantity, 0);
  const totalCartPrice = cartItemsTotal + customBoxesTotal;

  // Filter & Sort Products
  const filteredProducts = products.filter((prod) => {
    if (activeCategory !== 'all' && prod.category !== activeCategory) {
      return false;
    }
    if (activeDietary !== 'all' && !prod.dietary.includes(activeDietary as DietaryTag)) {
      return false;
    }
    return true;
  }).sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    // default 'popular'
    return b.reviewsCount - a.reviewsCount;
  });

  // Cart Handlers
  const handleAddToCart = (
    product: Product,
    selectedBoxSize: BoxSizeOption,
    quantity: number = 1,
    customGiftNote?: string
  ) => {
    const cartItemId = `${product.id}-${selectedBoxSize.sizeLabel}-${customGiftNote || 'none'}`;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.cartItemId === cartItemId);
      if (existing) {
        return prev.map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          cartItemId,
          product,
          selectedBoxSize,
          quantity,
          customGiftNote,
          itemPrice: selectedBoxSize.price,
        },
      ];
    });

    setJustAddedId(product.id);
    setTimeout(() => setJustAddedId(null), 1500);
  };

  const handleQuickAdd = (product: Product) => {
    const defaultBox = product.boxSizes.find((b) => b.popular) || product.boxSizes[0];
    handleAddToCart(product, defaultBox, 1);
  };

  const handleUpdateCartItemQuantity = (cartItemId: string, quantity: number) => {
    setCartItems((prev) =>
      prev.map((item) => (item.cartItemId === cartItemId ? { ...item, quantity } : item))
    );
  };

  const handleRemoveCartItem = (cartItemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  // Custom Box Add Handler
  const handleAddCustomBoxToCart = (
    boxSize: 6 | 12,
    items: CustomBoxItem[],
    ribbonColor: string,
    customNote: string,
    price: number
  ) => {
    const boxId = `box-${boxSize}-${Date.now()}`;
    const newBox: CustomBoxOrder = {
      cartItemId: boxId,
      boxSize,
      items,
      ribbonColor,
      boxName: `Custom ${boxSize}-Piece Gift Assortment`,
      customNote,
      price,
      quantity: 1,
    };

    setCustomBoxes((prev) => [...prev, newBox]);
    setIsCartOpen(true);
  };

  const handleRemoveCustomBox = (cartItemId: string) => {
    setCustomBoxes((prev) => prev.filter((box) => box.cartItemId !== cartItemId));
  };

  // Checkout Handlers
  const handleProceedToCheckout = (fulfillment: {
    type: 'pickup' | 'delivery' | 'courier';
    dateSlot: string;
    timeSlot: string;
    discountCode: string;
    discountAmount: number;
    deliveryFee: number;
  }) => {
    setFulfillmentSpecs(fulfillment);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleOrderCompleted = (order: OrderDetails) => {
    setRecentOrders((prev) => [...prev, order]);
    // Clear Cart
    setCartItems([]);
    setCustomBoxes([]);
  };

  return (
    <div className="min-h-screen bg-[#FBF8F5] text-[#1F1A17] flex flex-col font-sans selection:bg-[#FEF3C7] selection:text-[#92400E]">
      
      {/* Top Navigation Bar */}
      <Navbar
        cartItemCount={totalCartItemCount}
        cartTotal={totalCartPrice}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenCustomBox={() => {
          document.getElementById('custom-box-builder')?.scrollIntoView({ behavior: 'smooth' });
        }}
        onOpenOrderTracker={() => setIsOrderTrackerOpen(true)}
        products={products}
        onSelectProduct={(product) => setSelectedProductModal(product)}
        activeCategory={activeCategory}
        onSelectCategory={(cat) => setActiveCategory(cat as CategoryId)}
      />

      <main className="flex-1 space-y-4">
        
        {/* Hero Section */}
        <Hero
          onExploreClick={() => {
            document.getElementById('product-catalog')?.scrollIntoView({ behavior: 'smooth' });
          }}
          onCustomBoxClick={() => {
            document.getElementById('custom-box-builder')?.scrollIntoView({ behavior: 'smooth' });
          }}
          onDailyBakesClick={() => {
            document.getElementById('daily-bakes')?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* Product Catalog Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <CategoryFilter
            activeCategory={activeCategory}
            onSelectCategory={(cat) => setActiveCategory(cat)}
            activeDietary={activeDietary}
            onSelectDietary={(diet) => setActiveDietary(diet)}
            sortBy={sortBy}
            onSortChange={(s) => setSortBy(s)}
            totalResults={filteredProducts.length}
          />

          {/* Product Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-12">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickAdd={handleQuickAdd}
                onSelect={(p) => setSelectedProductModal(p)}
                isAddedJustNow={justAddedId === product.id}
              />
            ))}
          </div>
        </div>

        {/* Live Daily Bakes Schedule Section */}
        <DailyBakesGallery
          products={products}
          onSelectProduct={(p) => setSelectedProductModal(p)}
          onQuickAddProduct={handleQuickAdd}
        />

        {/* Interactive Custom Assorted Box Builder Section */}
        <CustomBoxBuilder
          products={products}
          onAddCustomBoxToCart={handleAddCustomBoxToCart}
        />

        {/* Instagram Feed & Reviews Section (#BitBitBakery) */}
        <InstagramSection
          products={products}
          onSelectProduct={(p) => setSelectedProductModal(p)}
          onQuickAddProduct={handleQuickAdd}
        />

      </main>

      {/* Footer */}
      <Footer />

      {/* Modals & Slide-over Drawers */}
      <ProductDetailModal
        product={selectedProductModal}
        onClose={() => setSelectedProductModal(null)}
        onAddToCart={(product, boxSize, qty, giftNote) => {
          handleAddToCart(product, boxSize, qty, giftNote);
        }}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        customBoxes={customBoxes}
        onUpdateCartItemQuantity={handleUpdateCartItemQuantity}
        onRemoveCartItem={handleRemoveCartItem}
        onRemoveCustomBox={handleRemoveCustomBox}
        onProceedToCheckout={handleProceedToCheckout}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        customBoxes={customBoxes}
        fulfillmentDetails={fulfillmentSpecs}
        onOrderCompleted={handleOrderCompleted}
      />

      <OrderTrackerModal
        isOpen={isOrderTrackerOpen}
        onClose={() => setIsOrderTrackerOpen(false)}
        recentOrders={recentOrders}
      />

    </div>
  );
}
