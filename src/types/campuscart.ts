export type ProductCategory =
  | 'Snacks'
  | 'Food'
  | 'Stationery'
  | 'Daily Essentials';

export type StockStatus = 'In Stock' | 'Low Stock' | 'Out of Stock';

export type VisualKind =
  | 'noodles'
  | 'makhana'
  | 'chips'
  | 'chocolate'
  | 'sandwich'
  | 'chai'
  | 'coffee'
  | 'bun'
  | 'notebook'
  | 'pens'
  | 'highlighter'
  | 'sheets'
  | 'facewash'
  | 'dental'
  | 'tissues'
  | 'detergent';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  unitLabel: string;
  description: string;
  status: StockStatus;
  visual: VisualKind;
}

export interface CategoryMeta {
  id: ProductCategory;
  title: ProductCategory;
  tagline: string;
  image: string;
  imageAlt: string;
}

export type DeliveryWindowId =
  | 'between-classes'
  | 'evening-break'
  | 'late-evening';

export interface DeliveryWindow {
  id: DeliveryWindowId;
  label: string;
  timeRange: string;
  fee: number;
  dropNote: string;
}

export type OrderStatus =
  | 'Order Placed'
  | 'Packing'
  | 'Out for Hostel Delivery';

export type PaymentMethod = 'UPI on Delivery' | 'Cash on Delivery';

export interface UserProfile {
  fullName: string;
  email: string;
  hostelBlock: string;
  roomNumber: string;
  passwordHash: string;
  createdAt: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface OrderLineItem {
  productId: string;
  name: string;
  category: ProductCategory;
  unitLabel: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

export interface StatusTimestampMap {
  'Order Placed': string;
  Packing?: string;
  'Out for Hostel Delivery'?: string;
}

export interface OrderRecord {
  id: string;
  customerEmail: string;
  customerName: string;
  hostelBlock: string;
  roomNumber: string;
  deliveryWindowId: DeliveryWindowId;
  deliveryWindowLabel: string;
  deliveryTimeRange: string;
  deliveryNote: string;
  paymentMethod: PaymentMethod;
  paymentStatus: 'Paid';
  items: OrderLineItem[];
  subtotal: number;
  convenienceFee: number;
  totalPayable: number;
  estimatedTimeSavedMins: number;
  estimatedMoneySaved: number;
  status: OrderStatus;
  statusHistory: StatusTimestampMap;
  createdAt: string;
}

export type AppTab = 'catalogue' | 'orders' | 'metrics';

export interface AppSession {
  email: string;
  loggedInAt: string;
  activeTab: AppTab;
  selectedCategory: 'All' | ProductCategory;
  selectedWindowId: DeliveryWindowId;
  paymentMethod: PaymentMethod;
  deliveryNote: string;
  welcomeDismissed: boolean;
  cart: CartItem[];
}
