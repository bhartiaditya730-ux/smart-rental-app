import { Tool, ToolImage, Specification, Shop } from '@/types';
import { MOCK_SHOPS } from './mock-shops';
import { MOCK_TOOL_CATEGORIES } from './mock-categories';

// Helper to create tool images
const createToolImages = (toolName: string): ToolImage[] => {
  return [
    {
      id: 'img-1',
      toolId: '',
      url: `https://images.unsplash.com/photo-1580909885899-4c9601cd2e66?w=400&q=80`,
      altText: `${toolName} front view`,
      order: 1,
    },
    {
      id: 'img-2',
      toolId: '',
      url: `https://images.unsplash.com/photo-1581090949615-1bf2f3aa1a14?w=400&q=80`,
      altText: `${toolName} side view`,
      order: 2,
    },
    {
      id: 'img-3',
      toolId: '',
      url: `https://images.unsplash.com/photo-1580909897832-7c400996bd1e?w=400&q=80`,
      altText: `${toolName} detail view`,
      order: 3,
    },
  ];
};

// Helper to create specifications
const createSpecifications = (specs: { name: string; value: string }[]): Specification[] => {
  return specs.map((spec, index) => ({
    id: `spec-${index + 1}`,
    name: spec.name,
    value: spec.value,
  }));
};

// Mock tools inventory
export const MOCK_TOOLS: Tool[] = [
  {
    id: 'tool-1',
    name: 'DEWALT DCD791B 20V Brushless Drill',
    description: 'Professional 20V brushless cordless drill/driver with high performance motor. Perfect for construction, renovation, and DIY projects.',
    categoryId: 'cat-6', // Drilling Tools
    category: MOCK_TOOL_CATEGORIES.find(c => c.id === 'cat-6')!,
    shopId: 'shop-1',
    shop: MOCK_SHOPS.find(s => s.id === 'shop-1')!,
    images: createToolImages('DEWALT DCD791B Drill'),
    specifications: createSpecifications([
      { name: 'Voltage', 'value': '20V' },
      { name: 'Motor Type', 'value': 'Brushless' },
      { name: 'Max Torque', 'value': '460 in-lbs' },
      { name: 'Speed', 'value': '0-550 / 0-2000 RPM' },
      { name: 'Chuck Size', 'value': '1/2 inch' },
      { name: 'Weight', 'value': '3.6 lbs' },
      { name: 'Battery', 'value': 'Li-ion' },
    ]),
    hourlyRate: 150,
    dailyRate: 800,
    multiDayRate: 600,
    securityDeposit: 1500,
    rating: 4.8,
    reviewCount: 42,
    isActive: true,
    minRentalHours: 1,
    maxRentalHours: 24,
    deliveryAvailable: true,
    deliveryCharge: 50,
    stockQuantity: 5,
  },
  {
    id: 'tool-2',
    name: 'Bosch GSB 18V-28 Professional Hammer Drill',
    description: 'Powerful 18V hammer drill for drilling into concrete, brick, and stone. Includes 2 batteries and charger.',
    categoryId: 'cat-6', // Drilling Tools
    category: MOCK_TOOL_CATEGORIES.find(c => c.id === 'cat-6')!,
    shopId: 'shop-2',
    shop: MOCK_SHOPS.find(s => s.id === 'shop-2')!,
    images: createToolImages('Bosch Hammer Drill'),
    specifications: createSpecifications([
      { name: 'Voltage', 'value': '18V' },
      { name: 'Impact Energy', 'value': '1.7 J' },
      { name: 'Max Torque', 'value': '55 Nm' },
      { name: 'No Load Speed', 'value': '0-1,300 / 0-2,800 RPM' },
      { name: 'Chuck Capacity', 'value': '13 mm' },
      { name: 'Weight', 'value': '1.8 kg' },
    ]),
    hourlyRate: 120,
    dailyRate: 650,
    multiDayRate: 500,
    securityDeposit: 1200,
    rating: 4.6,
    reviewCount: 38,
    isActive: true,
    minRentalHours: 1,
    maxRentalHours: 24,
    deliveryAvailable: true,
    deliveryCharge: 50,
    stockQuantity: 3,
  },
  {
    id: 'tool-3',
    name: 'Makita GA4030 100mm Angle Grinder',
    description: '100mm (4 inch) angle grinder for cutting, grinding, and polishing metal and stone. Lightweight and powerful.',
    categoryId: 'cat-1', // Power Tools
    category: MOCK_TOOL_CATEGORIES.find(c => c.id === 'cat-1')!,
    shopId: 'shop-1',
    shop: MOCK_SHOPS.find(s => s.id === 'shop-1')!,
    images: createToolImages('Makita Angle Grinder'),
    specifications: createSpecifications([
      { name: 'Disc Diameter', 'value': '100mm' },
      { name: 'Input Power', 'value': '840W' },
      { name: 'No Load Speed', 'value': '11,000 RPM' },
      { name: 'Spindle Thread', 'value': 'M10 x 1.5' },
      { name: 'Weight', 'value': '1.8 kg' },
      { name: 'Voltage', 'value': '230V' },
    ]),
    hourlyRate: 100,
    dailyRate: 550,
    multiDayRate: 400,
    securityDeposit: 800,
    rating: 4.5,
    reviewCount: 56,
    isActive: true,
    minRentalHours: 1,
    maxRentalHours: 24,
    deliveryAvailable: true,
    deliveryCharge: 40,
    stockQuantity: 7,
  },
  {
    id: 'tool-4',
    name: 'STIHL HL 94 C-E Long Reach Hedge Trimmer',
    description: 'Professional long-reach hedge trimmer for tall hedges and shrubs. Features ErgoStart technology for easy starting.',
    categoryId: 'cat-4', // Gardening Tools
    category: MOCK_TOOL_CATEGORIES.find(c => c.id === 'cat-4')!,
    shopId: 'shop-3',
    shop: MOCK_SHOPS.find(s => s.id === 'shop-3')!,
    images: createToolImages('STIHL Hedge Trimmer'),
    specifications: createSpecifications([
      { name: 'Engine Power', 'value': '0.8 kW' },
      { name: 'Blade Length', 'value': '60 cm' },
      { name: 'Total Length', 'value': '240 cm' },
      { name: 'Weight', 'value': '5.2 kg' },
      { name: 'Fuel Tank', 'value': '0.36 L' },
    ]),
    hourlyRate: 180,
    dailyRate: 950,
    multiDayRate: 750,
    securityDeposit: 2000,
    rating: 4.7,
    reviewCount: 24,
    isActive: true,
    minRentalHours: 1,
    maxRentalHours: 24,
    deliveryAvailable: true,
    deliveryCharge: 60,
    stockQuantity: 2,
  },
  {
    id: 'tool-5',
    name: 'Black & Decker KS890EK-GB Circular Saw',
    description: '185mm (7-1/4 inch) circular saw with laser guide for accurate cutting. Ideal for wood and composite materials.',
    categoryId: 'cat-1', // Power Tools
    category: MOCK_TOOL_CATEGORIES.find(c => c.id === 'cat-1')!,
    shopId: 'shop-4',
    shop: MOCK_SHOPS.find(s => s.id === 'shop-4')!,
    images: createToolImages('Black & Decker Circular Saw'),
    specifications: createSpecifications([
      { name: 'Blade Diameter', 'value': '185mm' },
      { name: 'Input Power', 'value': '1200W' },
      { name: 'No Load Speed', 'value': '5,500 RPM' },
      { name: 'Bevel Capacity', 'value': '0-45°' },
      { name: 'Cutting Depth (90°)', 'value': '63mm' },
      { name: 'Weight', 'value': '3.7 kg' },
    ]),
    hourlyRate: 110,
    dailyRate: 600,
    multiDayRate: 450,
    securityDeposit: 1000,
    rating: 4.4,
    reviewCount: 31,
    isActive: true,
    minRentalHours: 1,
    maxRentalHours: 24,
    deliveryAvailable: true,
    deliveryCharge: 45,
    stockQuantity: 4,
  },
  {
    id: 'tool-6',
    name: 'Hilti TE 30-A36 Rotary Hammer',
    description: 'Professional 36V cordless rotary hammer for heavy-duty concrete drilling and chiseling. Includes 2 batteries.',
    categoryId: 'cat-6', // Drilling Tools
    category: MOCK_TOOL_CATEGORIES.find(c => c.id === 'cat-6')!,
    shopId: 'shop-5',
    shop: MOCK_SHOPS.find(s => s.id === 'shop-5')!,
    images: createToolImages('Hilti Rotary Hammer'),
    specifications: createSpecifications([
      { name: 'Voltage', 'value': '36V' },
      { name: 'Impact Energy', 'value': '3.2 J' },
      { name: 'Max Torque', 'value': '60 Nm' },
      { name: 'Blow Energy', 'value': '3.2 J' },
      { name: 'Weight', 'value': '4.2 kg' },
      { name: 'Chuck Type', 'value': 'SDS-plus' },
    ]),
    hourlyRate: 200,
    dailyRate: 1100,
    multiDayRate: 900,
    securityDeposit: 2500,
    rating: 4.9,
    reviewCount: 18,
    isActive: true,
    minRentalHours: 1,
    maxRentalHours: 24,
    deliveryAvailable: true,
    deliveryCharge: 70,
    stockQuantity: 2,
  },
  {
    id: 'tool-7',
    name: 'Karcher K2 Compact Pressure Washer',
    description: 'Compact electric pressure washer perfect for cleaning patios, cars, garden furniture, and bicycles.',
    categoryId: 'cat-9', // Cleaning Equipment
    category: MOCK_TOOL_CATEGORIES.find(c => c.id === 'cat-9')!,
    shopId: 'shop-1',
    shop: MOCK_SHOPS.find(s => s.id === 'shop-1')!,
    images: createToolImages('Karcher Pressure Washer'),
    specifications: createSpecifications([
      { name: 'Max Pressure', 'value': '110 bar' },
      { name: 'Flow Rate', 'value': '360 L/h' },
      { name: 'Power Input', 'value': '1.4 kW' },
      { name: 'Voltage', 'value': '230V' },
      { name: 'Hose Length', 'value': '3 m' },
      { name: 'Weight', 'value': '3.7 kg' },
    ]),
    hourlyRate: 80,
    dailyRate: 400,
    multiDayRate: 300,
    securityDeposit: 500,
    rating: 4.3,
    reviewCount: 45,
    isActive: true,
    minRentalHours: 1,
    maxRentalHours: 24,
    deliveryAvailable: true,
    deliveryCharge: 30,
    stockQuantity: 6,
  },
  {
    id: 'tool-8',
    name: 'Little Giant Velocity Ladder System',
    description: 'Multi-position ladder system that converts into step ladder, extension ladder, staircase ladder, and scaffold.',
    categoryId: 'cat-8', // Ladders
    category: MOCK_TOOL_CATEGORIES.find(c => c.id === 'cat-8')!,
    shopId: 'shop-2',
    shop: MOCK_SHOPS.find(s => s.id === 'shop-2')!,
    images: createToolImages('Little Giant Ladder'),
    specifications: createSpecifications([
      { name: 'Material', 'value': 'Aluminum' },
      { name: 'Max Height', 'value': '4.9 m' },
      { name: 'Load Capacity', 'value': '150 kg' },
      { name: 'Positions', 'value': '24' },
      { name: 'Weight', 'value': '11.3 kg' },
    ]),
    hourlyRate: 90,
    dailyRate: 500,
    multiDayRate: 350,
    securityDeposit: 800,
    rating: 4.6,
    reviewCount: 29,
    isActive: true,
    minRentalHours: 1,
    maxRentalHours: 24,
    deliveryAvailable: true,
    deliveryCharge: 60,
    stockQuantity: 3,
  },
];

// Tool lookup by ID
export const TOOL_BY_ID: Record<string, Tool | Tool[]> = {};
MOCK_TOOLS.forEach(tool => {
  TOOL_BY_ID[tool.id] = tool;
  TOOL_BY_ID[tool.name.toLowerCase().replace(/\s+/g, '-')] = tool;
});

// Tools grouped by category
export const TOOLS_BY_CATEGORY: Record<string, Tool[]> = {};
MOCK_TOOLS.forEach(tool => {
  if (!TOOL_BY_ID[tool.categoryId]) {
    TOOL_BY_ID[tool.categoryId] = [];
  }
  (TOOL_BY_ID[tool.categoryId] as Tool[]).push(tool);
});

// Tools grouped by shop
export const TOOLS_BY_SHOP: Record<string, Tool[]> = {};
MOCK_TOOLS.forEach(tool => {
  if (!TOOLS_BY_SHOP[tool.shopId]) {
    TOOLS_BY_SHOP[tool.shopId] = [];
  }
  TOOLS_BY_SHOP[tool.shopId].push(tool);
});

// Popular tools (highest rated or most reviewed)
export const POPULAR_TOOLS = [...MOCK_TOOLS]
  .sort((a, b) => (b.rating * b.reviewCount) - (a.rating * a.reviewCount))
  .slice(0, 4);

// Featured tools (newest or promotional)
export const FEATURED_TOOLS = [...MOCK_TOOLS]
  .filter(tool => tool.rating >= 4.5)
  .slice(0, 3);
