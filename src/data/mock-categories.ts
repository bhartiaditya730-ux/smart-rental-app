import { ToolCategory, ServiceCategory } from '@/types';

// ==================== TOOL CATEGORIES ====================
export const MOCK_TOOL_CATEGORIES: ToolCategory[] = [
  {
    id: 'cat-1',
    name: 'Power Tools',
    slug: 'power-tools',
    icon: '⚡',
    description: 'Professional grade power tools for construction and renovation',
    isActive: true,
    order: 1,
  },
  {
    id: 'cat-2',
    name: 'Electrical Tools',
    slug: 'electrical-tools',
    icon: '🔌',
    description: 'Electrical testing, installation and maintenance tools',
    isActive: true,
    order: 2,
  },
  {
    id: 'cat-3',
    name: 'Construction Tools',
    slug: 'construction-tools',
    icon: '🏗️',
    description: 'Heavy-duty construction and masonry tools',
    isActive: true,
    order: 3,
  },
  {
    id: 'cat-4',
    name: 'Gardening Tools',
    slug: 'gardening-tools',
    icon: '🌿',
    description: 'Lawn and garden maintenance equipment',
    isActive: true,
    order: 4,
  },
  {
    id: 'cat-5',
    name: 'Cutting Tools',
    slug: 'cutting-tools',
    icon: '✂️',
    description: 'Precision cutting tools for various materials',
    isActive: true,
    order: 5,
  },
  {
    id: 'cat-6',
    name: 'Drilling Tools',
    slug: 'drilling-tools',
    icon: '🔩',
    description: 'Professional drilling and fastening equipment',
    isActive: true,
    order: 6,
  },
  {
    id: 'cat-7',
    name: 'Welding Equipment',
    slug: 'welding-equipment',
    icon: '⚡',
    description: 'Welding machines and accessories',
    isActive: true,
    order: 7,
  },
  {
    id: 'cat-8',
    name: 'Ladders',
    slug: 'ladders',
    icon: '🪜',
    description: 'Step ladders, extension ladders and scaffolding',
    isActive: true,
    order: 8,
  },
  {
    id: 'cat-9',
    name: 'Cleaning Equipment',
    slug: 'cleaning-equipment',
    icon: '🧹',
    description: 'Pressure washers, vacuums and cleaning machines',
    isActive: true,
    order: 9,
  },
  {
    id: 'cat-10',
    name: 'Other Equipment',
    slug: 'other',
    icon: '📦',
    description: 'Miscellaneous rental equipment',
    isActive: true,
    order: 10,
  },
];

// Category ID lookup for quick access
export const TOOL_CATEGORY_BY_ID: Record<string, ToolCategory> = {};
MOCK_TOOL_CATEGORIES.forEach(cat => {
  TOOL_CATEGORY_BY_ID[cat.id] = cat;
  TOOL_CATEGORY_BY_ID[cat.slug] = cat;
});

// ==================== SERVICE CATEGORIES ====================
export const MOCK_SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'svc-cat-1',
    name: 'Electrician',
    slug: 'electrician',
    icon: '⚡',
    isActive: true,
  },
  {
    id: 'svc-cat-2',
    name: 'Plumber',
    slug: 'plumber',
    icon: '🔧',
    isActive: true,
  },
  {
    id: 'svc-cat-3',
    name: 'Painter',
    slug: 'painter',
    icon: '🎨',
    isActive: true,
  },
  {
    id: 'svc-cat-4',
    name: 'Carpenter',
    slug: 'carpenter',
    icon: '🔨',
    isActive: true,
  },
  {
    id: 'svc-cat-5',
    name: 'AC Technician',
    slug: 'ac-technician',
    icon: '❄️',
    isActive: true,
  },
  {
    id: 'svc-cat-6',
    name: 'Appliance Technician',
    slug: 'appliance-technician',
    icon: '🔩',
    isActive: true,
  },
  {
    id: 'svc-cat-7',
    name: 'Cleaning Professional',
    slug: 'cleaning-professional',
    icon: '🧽',
    isActive: true,
  },
];

export const SERVICE_CATEGORY_BY_ID: Record<string, ServiceCategory> = {};
MOCK_SERVICE_CATEGORIES.forEach(cat => {
  SERVICE_CATEGORY_BY_ID[cat.id] = cat;
  SERVICE_CATEGORY_BY_ID[cat.slug] = cat;
});