import heroHostelImg from '../assets/images/campuscart_hero_hostel_1796063203429.jpg';
import categoryFoodImg from '../assets/images/category_campus_food_1796063205146.jpg';
import categorySnacksImg from '../assets/images/category_campus_snacks_1796063203107.jpg';
import categoryStationeryImg from '../assets/images/category_campus_stationery_1796063205415.jpg';
import categoryEssentialsImg from '../assets/images/category_daily_essentials_1796063205887.jpg';
import {
  CategoryMeta,
  DeliveryWindow,
  OrderRecord,
  Product,
  UserProfile,
} from '../types/campuscart';

export const HERO_IMAGE_PATH = heroHostelImg;

export const HOSTEL_BLOCKS = [
  'Hostel Block A (Boys)',
  'Hostel Block B (Boys)',
  'Hostel Block C (Senior Wing)',
  'Girls Hostel North',
  'Girls Hostel South',
  'PG Scholars Residence',
] as const;

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'Snacks',
    title: 'Snacks',
    tagline: 'Late-night crunch & quick desk fuel',
    image: categorySnacksImg,
    imageAlt:
      'Roasted spiced makhana, crispy potato chips, dark chocolate bar, and instant noodles cup on a desk',
  },
  {
    id: 'Food',
    title: 'Food',
    tagline: 'Fresh campus sandwiches, chai & cold coffee',
    image: categoryFoodImg,
    imageAlt:
      'Toasted paneer grilled sandwich, kulhad masala chai, and chilled cold coffee on a study desk',
  },
  {
    id: 'Stationery',
    title: 'Stationery',
    tagline: 'Notebooks, gel pens & last-minute exam supplies',
    image: categoryStationeryImg,
    imageAlt:
      'Spiral ruled notebook, blue and black gel pens, pastel highlighters, sticky notes, and clear ruler',
  },
  {
    id: 'Daily Essentials',
    title: 'Daily Essentials',
    tagline: 'Toiletries, laundry sachets & room basics',
    image: categoryEssentialsImg,
    imageAlt:
      'Botanical face wash tube, toothbrush in tumbler, folded white cotton towel, tissues, and lip balm',
  },
];

export const PRODUCTS: Product[] = [
  // Snacks
  {
    id: 'snk-01',
    name: 'Classic Masala Cup Noodles',
    category: 'Snacks',
    price: 35,
    unitLabel: '70g · Ready in 3 min',
    description: 'Just add hot kettle water. Fork included inside cup.',
    status: 'In Stock',
    visual: 'noodles',
  },
  {
    id: 'snk-02',
    name: 'Roasted Peri-Peri Makhana',
    category: 'Snacks',
    price: 45,
    unitLabel: '40g · Crunchy foxnuts',
    description: 'Light, non-greasy study snack roasted in olive oil & spice.',
    status: 'In Stock',
    visual: 'makhana',
  },
  {
    id: 'snk-03',
    name: 'Salted Kettle Potato Chips',
    category: 'Snacks',
    price: 20,
    unitLabel: '52g · Classic sea salt',
    description: 'Crisp hostel-favourite pack for study groups and breaks.',
    status: 'In Stock',
    visual: 'chips',
  },
  {
    id: 'snk-04',
    name: '55% Dark Chocolate Study Bar',
    category: 'Snacks',
    price: 50,
    unitLabel: '45g · Cocoa boost',
    description: 'Rich dark chocolate squares for late-evening exam prep.',
    status: 'Low Stock',
    visual: 'chocolate',
  },

  // Food
  {
    id: 'fod-01',
    name: 'Paneer Tikka Grilled Sandwich',
    category: 'Food',
    price: 75,
    unitLabel: '2 halves · Mint chutney',
    description: 'Golden toasted sandwich packed fresh from Campus Canteen.',
    status: 'In Stock',
    visual: 'sandwich',
  },
  {
    id: 'fod-02',
    name: 'Kulhad Masala Chai Flask',
    category: 'Food',
    price: 30,
    unitLabel: '200 ml · Freshly brewed',
    description: 'Cardamom & ginger campus chai in spill-proof insulated cup.',
    status: 'In Stock',
    visual: 'chai',
  },
  {
    id: 'fod-03',
    name: 'Classic Campus Cold Coffee',
    category: 'Food',
    price: 55,
    unitLabel: '300 ml · Chilled bottle',
    description: 'Thick blended iced coffee brewed with dark roast & milk.',
    status: 'In Stock',
    visual: 'coffee',
  },
  {
    id: 'fod-04',
    name: 'Warm Butter Bun Maska',
    category: 'Food',
    price: 40,
    unitLabel: '1 bakery bun · Amul butter',
    description: 'Soft toasted bun with whipped butter — restocking at 5 PM.',
    status: 'Out of Stock',
    visual: 'bun',
  },

  // Stationery
  {
    id: 'stn-01',
    name: 'Spiral Ruled College Notebook',
    category: 'Stationery',
    price: 65,
    unitLabel: '200 pages · A4 70 GSM',
    description: 'Smooth bleed-resistant pages with durable kraft cover.',
    status: 'In Stock',
    visual: 'notebook',
  },
  {
    id: 'stn-02',
    name: 'Smooth Gel Pen Trio (0.5mm)',
    category: 'Stationery',
    price: 45,
    unitLabel: '2 Blue + 1 Black',
    description: 'Quick-dry waterproof ink for crisp exam and lab notes.',
    status: 'In Stock',
    visual: 'pens',
  },
  {
    id: 'stn-03',
    name: 'Pastel Exam Highlighter Duo',
    category: 'Stationery',
    price: 60,
    unitLabel: 'Sage & Blush · Chisel tip',
    description: 'No-smudge translucent ink ideal for textbooks and printouts.',
    status: 'In Stock',
    visual: 'highlighter',
  },
  {
    id: 'stn-04',
    name: 'A4 Assignment Pack + Sticky Tabs',
    category: 'Stationery',
    price: 55,
    unitLabel: '50 sheets + 100 tabs',
    description: 'Unruled submission sheets bundled with colour page flags.',
    status: 'Low Stock',
    visual: 'sheets',
  },

  // Daily Essentials
  {
    id: 'ess-01',
    name: 'Gentle Botanical Face Wash',
    category: 'Daily Essentials',
    price: 110,
    unitLabel: '100 ml · Daily cleanser',
    description: 'Soap-free hostel-sized tube suitable for all skin types.',
    status: 'In Stock',
    visual: 'facewash',
  },
  {
    id: 'ess-02',
    name: 'Mint Toothpaste & Soft Brush Kit',
    category: 'Daily Essentials',
    price: 70,
    unitLabel: '50g paste + 1 toothbrush',
    description: 'Essential hostel bathroom restock combo at MRP.',
    status: 'In Stock',
    visual: 'dental',
  },
  {
    id: 'ess-03',
    name: 'Pocket Facial Tissues (3-Pack)',
    category: 'Daily Essentials',
    price: 40,
    unitLabel: '3 × 10 pulls · 3-ply',
    description: 'Soft fragrance-free packs for backpack and hostel desk.',
    status: 'In Stock',
    visual: 'tissues',
  },
  {
    id: 'ess-04',
    name: 'Laundry Detergent Quick Sachets',
    category: 'Daily Essentials',
    price: 35,
    unitLabel: '6 sachets · Bucket wash',
    description: 'Single-wash stain removal sachets for hostel laundry days.',
    status: 'In Stock',
    visual: 'detergent',
  },
];

export const DELIVERY_WINDOWS: DeliveryWindow[] = [
  {
    id: 'between-classes',
    label: 'Between Classes',
    timeRange: '1:00 PM – 2:30 PM',
    fee: 10,
    dropNote: 'Drop at hostel lobby or academic wing gate',
  },
  {
    id: 'evening-break',
    label: 'Evening Study Break',
    timeRange: '5:30 PM – 7:00 PM',
    fee: 10,
    dropNote: 'Direct drop to your hostel room doorstep',
  },
  {
    id: 'late-evening',
    label: 'Late Evening Hostel Run',
    timeRange: '9:30 PM – 11:30 PM',
    fee: 15,
    dropNote: 'Curfew-safe inside-hostel runner delivery',
  },
];

export const EXTERNAL_APP_TYPICAL_FEE = 55;
export const PILOT_REPEAT_CUSTOMER_TARGET = 25;

// Simple deterministic local hash for prototype credential persistence
export function encodeLocalCredential(raw: string): string {
  let hash = 5381;
  for (let i = 0; i < raw.length; i += 1) {
    hash = (hash * 33) ^ raw.charCodeAt(i);
  }
  return `cc_${(hash >>> 0).toString(16)}`;
}

export const DEMO_STUDENT_EMAIL = 'aarav.sharma@dgu.ac.in';
export const DEMO_STUDENT_PASSWORD = 'dgu2026';

export const SEED_USERS: UserProfile[] = [
  {
    fullName: 'Aarav Sharma',
    email: DEMO_STUDENT_EMAIL,
    hostelBlock: 'Hostel Block B (Boys)',
    roomNumber: 'B-304',
    passwordHash: encodeLocalCredential(DEMO_STUDENT_PASSWORD),
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 12).toISOString(),
  },
];

function daysAgo(days: number, hoursOffset = 0): string {
  return new Date(
    Date.now() - days * 24 * 60 * 60 * 1000 - hoursOffset * 60 * 60 * 1000,
  ).toISOString();
}

function buildSeedOrder(params: {
  id: string;
  customerEmail: string;
  customerName: string;
  hostelBlock: string;
  roomNumber: string;
  windowId: DeliveryWindow['id'];
  items: { productId: string; quantity: number }[];
  daysBack: number;
  hoursOffset?: number;
  status?: OrderRecord['status'];
}): OrderRecord {
  const win =
    DELIVERY_WINDOWS.find((w) => w.id === params.windowId) ??
    DELIVERY_WINDOWS[0];
  const lineItems = params.items.map(({ productId, quantity }) => {
    const prod = PRODUCTS.find((p) => p.id === productId) ?? PRODUCTS[0];
    return {
      productId: prod.id,
      name: prod.name,
      category: prod.category,
      unitLabel: prod.unitLabel,
      unitPrice: prod.price,
      quantity,
      lineTotal: prod.price * quantity,
    };
  });
  const subtotal = lineItems.reduce((sum, item) => sum + item.lineTotal, 0);
  const uniqueCategories = new Set(lineItems.map((i) => i.category)).size;
  const estimatedTimeSavedMins = Math.min(45, 25 + uniqueCategories * 4);
  const createdAt = daysAgo(params.daysBack, params.hoursOffset ?? 0);
  const packedAt = new Date(
    new Date(createdAt).getTime() + 1000 * 60 * 9,
  ).toISOString();
  const outAt = new Date(
    new Date(createdAt).getTime() + 1000 * 60 * 18,
  ).toISOString();
  const finalStatus = params.status ?? 'Out for Hostel Delivery';

  return {
    id: params.id,
    customerEmail: params.customerEmail,
    customerName: params.customerName,
    hostelBlock: params.hostelBlock,
    roomNumber: params.roomNumber,
    deliveryWindowId: win.id,
    deliveryWindowLabel: win.label,
    deliveryTimeRange: win.timeRange,
    deliveryNote: 'Deliver at room door',
    paymentMethod: 'UPI on Delivery',
    paymentStatus: 'Paid',
    items: lineItems,
    subtotal,
    convenienceFee: win.fee,
    totalPayable: subtotal + win.fee,
    estimatedTimeSavedMins,
    estimatedMoneySaved: Math.max(0, EXTERNAL_APP_TYPICAL_FEE - win.fee),
    status: finalStatus,
    statusHistory: {
      'Order Placed': createdAt,
      ...(finalStatus === 'Packing' || finalStatus === 'Out for Hostel Delivery'
        ? { Packing: packedAt }
        : {}),
      ...(finalStatus === 'Out for Hostel Delivery'
        ? { 'Out for Hostel Delivery': outAt }
        : {}),
    },
    createdAt,
  };
}

// Realistic 14-day DGU Venture Quest pilot log: 18 paid orders across 11 students (8 repeat customers so far vs. 25-customer 30-day target)
export const SEED_PILOT_ORDERS: OrderRecord[] = [
  buildSeedOrder({
    id: 'CC-1018',
    customerEmail: 'meera.iyer@dgu.ac.in',
    customerName: 'Meera Iyer',
    hostelBlock: 'Girls Hostel North',
    roomNumber: 'N-212',
    windowId: 'late-evening',
    items: [
      { productId: 'snk-01', quantity: 2 },
      { productId: 'fod-02', quantity: 1 },
    ],
    daysBack: 0,
    hoursOffset: 2,
    status: 'Packing',
  }),
  buildSeedOrder({
    id: 'CC-1017',
    customerEmail: DEMO_STUDENT_EMAIL,
    customerName: 'Aarav Sharma',
    hostelBlock: 'Hostel Block B (Boys)',
    roomNumber: 'B-304',
    windowId: 'between-classes',
    items: [
      { productId: 'fod-01', quantity: 1 },
      { productId: 'stn-02', quantity: 1 },
    ],
    daysBack: 1,
    hoursOffset: 3,
    status: 'Out for Hostel Delivery',
  }),
  buildSeedOrder({
    id: 'CC-1016',
    customerEmail: 'rohan.verma@dgu.ac.in',
    customerName: 'Rohan Verma',
    hostelBlock: 'Hostel Block A (Boys)',
    roomNumber: 'A-109',
    windowId: 'late-evening',
    items: [
      { productId: 'snk-02', quantity: 1 },
      { productId: 'fod-03', quantity: 1 },
    ],
    daysBack: 1,
    hoursOffset: 6,
  }),
  buildSeedOrder({
    id: 'CC-1015',
    customerEmail: 'ananya.nair@dgu.ac.in',
    customerName: 'Ananya Nair',
    hostelBlock: 'Girls Hostel South',
    roomNumber: 'S-405',
    windowId: 'evening-break',
    items: [
      { productId: 'stn-01', quantity: 1 },
      { productId: 'stn-03', quantity: 1 },
    ],
    daysBack: 2,
  }),
  buildSeedOrder({
    id: 'CC-1014',
    customerEmail: 'kabir.malhotra@dgu.ac.in',
    customerName: 'Kabir Malhotra',
    hostelBlock: 'Hostel Block C (Senior Wing)',
    roomNumber: 'C-208',
    windowId: 'late-evening',
    items: [
      { productId: 'snk-01', quantity: 2 },
      { productId: 'snk-04', quantity: 1 },
    ],
    daysBack: 2,
    hoursOffset: 5,
  }),
  buildSeedOrder({
    id: 'CC-1013',
    customerEmail: 'meera.iyer@dgu.ac.in',
    customerName: 'Meera Iyer',
    hostelBlock: 'Girls Hostel North',
    roomNumber: 'N-212',
    windowId: 'between-classes',
    items: [
      { productId: 'ess-03', quantity: 1 },
      { productId: 'fod-01', quantity: 1 },
    ],
    daysBack: 3,
  }),
  buildSeedOrder({
    id: 'CC-1012',
    customerEmail: 'priya.kulkarni@dgu.ac.in',
    customerName: 'Priya Kulkarni',
    hostelBlock: 'PG Scholars Residence',
    roomNumber: 'PG-114',
    windowId: 'evening-break',
    items: [
      { productId: 'ess-01', quantity: 1 },
      { productId: 'ess-04', quantity: 1 },
    ],
    daysBack: 4,
  }),
  buildSeedOrder({
    id: 'CC-1011',
    customerEmail: 'dev.patel@dgu.ac.in',
    customerName: 'Dev Patel',
    hostelBlock: 'Hostel Block B (Boys)',
    roomNumber: 'B-118',
    windowId: 'late-evening',
    items: [
      { productId: 'fod-01', quantity: 2 },
      { productId: 'snk-03', quantity: 2 },
    ],
    daysBack: 4,
    hoursOffset: 4,
  }),
  buildSeedOrder({
    id: 'CC-1010',
    customerEmail: 'rohan.verma@dgu.ac.in',
    customerName: 'Rohan Verma',
    hostelBlock: 'Hostel Block A (Boys)',
    roomNumber: 'A-109',
    windowId: 'between-classes',
    items: [
      { productId: 'stn-04', quantity: 1 },
      { productId: 'fod-02', quantity: 1 },
    ],
    daysBack: 5,
  }),
  buildSeedOrder({
    id: 'CC-1009',
    customerEmail: 'ishaan.rao@dgu.ac.in',
    customerName: 'Ishaan Rao',
    hostelBlock: 'Hostel Block A (Boys)',
    roomNumber: 'A-402',
    windowId: 'evening-break',
    items: [
      { productId: 'ess-02', quantity: 1 },
      { productId: 'snk-02', quantity: 1 },
    ],
    daysBack: 6,
  }),
  buildSeedOrder({
    id: 'CC-1008',
    customerEmail: 'ananya.nair@dgu.ac.in',
    customerName: 'Ananya Nair',
    hostelBlock: 'Girls Hostel South',
    roomNumber: 'S-405',
    windowId: 'late-evening',
    items: [
      { productId: 'snk-01', quantity: 1 },
      { productId: 'fod-03', quantity: 1 },
    ],
    daysBack: 7,
  }),
  buildSeedOrder({
    id: 'CC-1007',
    customerEmail: 'sanya.kapoor@dgu.ac.in',
    customerName: 'Sanya Kapoor',
    hostelBlock: 'Girls Hostel North',
    roomNumber: 'N-310',
    windowId: 'between-classes',
    items: [
      { productId: 'stn-01', quantity: 2 },
      { productId: 'stn-02', quantity: 1 },
    ],
    daysBack: 8,
  }),
  buildSeedOrder({
    id: 'CC-1006',
    customerEmail: 'kabir.malhotra@dgu.ac.in',
    customerName: 'Kabir Malhotra',
    hostelBlock: 'Hostel Block C (Senior Wing)',
    roomNumber: 'C-208',
    windowId: 'evening-break',
    items: [
      { productId: 'fod-01', quantity: 1 },
      { productId: 'fod-02', quantity: 2 },
    ],
    daysBack: 9,
  }),
  buildSeedOrder({
    id: 'CC-1005',
    customerEmail: 'priya.kulkarni@dgu.ac.in',
    customerName: 'Priya Kulkarni',
    hostelBlock: 'PG Scholars Residence',
    roomNumber: 'PG-114',
    windowId: 'between-classes',
    items: [
      { productId: 'stn-03', quantity: 1 },
      { productId: 'snk-04', quantity: 1 },
    ],
    daysBack: 10,
  }),
  buildSeedOrder({
    id: 'CC-1004',
    customerEmail: 'dev.patel@dgu.ac.in',
    customerName: 'Dev Patel',
    hostelBlock: 'Hostel Block B (Boys)',
    roomNumber: 'B-118',
    windowId: 'late-evening',
    items: [
      { productId: 'snk-01', quantity: 2 },
      { productId: 'fod-03', quantity: 1 },
    ],
    daysBack: 11,
  }),
  buildSeedOrder({
    id: 'CC-1003',
    customerEmail: 'ishaan.rao@dgu.ac.in',
    customerName: 'Ishaan Rao',
    hostelBlock: 'Hostel Block A (Boys)',
    roomNumber: 'A-402',
    windowId: 'late-evening',
    items: [
      { productId: 'fod-01', quantity: 1 },
      { productId: 'snk-03', quantity: 2 },
    ],
    daysBack: 12,
  }),
  buildSeedOrder({
    id: 'CC-1002',
    customerEmail: 'sanya.kapoor@dgu.ac.in',
    customerName: 'Sanya Kapoor',
    hostelBlock: 'Girls Hostel North',
    roomNumber: 'N-310',
    windowId: 'evening-break',
    items: [
      { productId: 'ess-03', quantity: 2 },
      { productId: 'snk-02', quantity: 1 },
    ],
    daysBack: 13,
  }),
  buildSeedOrder({
    id: 'CC-1001',
    customerEmail: 'aditya.menon@dgu.ac.in',
    customerName: 'Aditya Menon',
    hostelBlock: 'Hostel Block C (Senior Wing)',
    roomNumber: 'C-105',
    windowId: 'between-classes',
    items: [
      { productId: 'stn-01', quantity: 1 },
      { productId: 'fod-02', quantity: 1 },
    ],
    daysBack: 14,
  }),
];
