export type CategoryId = 'all' | 'cupcakes' | 'madeleines' | 'cookies' | 'butter-cakes';

export type DietaryTag = 'less-sweet' | 'gluten-free' | 'nut-free' | 'vegan-friendly';

export interface BoxSizeOption {
  sizeLabel: string;
  count: number;
  price: number;
  popular?: boolean;
}

export interface Product {
  id: string;
  name: string;
  category: 'cupcakes' | 'madeleines' | 'cookies' | 'butter-cakes';
  price: number; // base price for single item or standard box
  image: string;
  secondaryImage?: string;
  description: string;
  shortDescription: string;
  flavorNotes: string[];
  sweetnessLevel: number; // 1 to 5
  tags: string[]; // e.g., ["Bestseller", "New", "Chef's Pick"]
  dietary: DietaryTag[];
  ingredients: string[];
  allergens: string[];
  boxSizes: BoxSizeOption[];
  bakedToday: boolean;
  stock: number;
  rating: number;
  reviewsCount: number;
  servingSuggestion: string;
}

export interface CartItem {
  cartItemId: string;
  product: Product;
  selectedBoxSize: BoxSizeOption;
  quantity: number;
  customGiftNote?: string;
  itemPrice: number;
}

export interface CustomBoxItem {
  product: Product;
  count: number;
}

export interface CustomBoxOrder {
  cartItemId: string;
  boxSize: 6 | 12;
  items: CustomBoxItem[];
  ribbonColor: string;
  boxName: string;
  customNote: string;
  price: number;
  quantity: number;
}

export interface DailyBake {
  id: string;
  productName: string;
  productId: string;
  category: 'cupcakes' | 'madeleines' | 'cookies' | 'butter-cakes';
  image: string;
  batchTime: string;
  status: 'ready' | 'baking' | 'upcoming' | 'sold-out';
  temperature: string;
  remainingCount: number;
  totalBatch: number;
  description: string;
  flavorHighlight: string;
}

export interface InstagramPost {
  id: string;
  username: string;
  userAvatar: string;
  image: string;
  likes: number;
  commentsCount: number;
  caption: string;
  rating: number;
  featuredProductId: string;
  featuredProductName: string;
  date: string;
  tag: 'Unboxing' | 'Cafe Vibe' | 'Gift Boxes' | 'Celebrations';
}

export interface OrderDetails {
  orderId: string;
  customerName: string;
  email: string;
  phone: string;
  fulfillmentType: 'pickup' | 'delivery' | 'courier';
  address?: string;
  dateSlot: string;
  timeSlot: string;
  items: CartItem[];
  customBoxes: CustomBoxOrder[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  paymentMethod: string;
  giftNote?: string;
  status: 'received' | 'baking' | 'decorating' | 'ready';
  createdAt: string;
}
