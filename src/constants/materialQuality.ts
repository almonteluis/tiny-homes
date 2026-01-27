// Material quality tiers with pricing multipliers
export type MaterialQuality = 'standard' | 'premium' | 'luxury';

export interface MaterialTier {
  id: MaterialQuality;
  name: string;
  multiplier: number;
  description: string;
  flooringColor: string;
  wallColor: string;
  icon: string;
}

export const MATERIAL_TIERS: MaterialTier[] = [
  {
    id: 'standard',
    name: 'Standard',
    multiplier: 1.0,
    description: 'Basic materials for budget-friendly builds',
    flooringColor: '#D4C5A9',
    wallColor: '#F5F5DC',
    icon: '○',
  },
  {
    id: 'premium',
    name: 'Premium',
    multiplier: 1.5,
    description: 'Quality materials with enhanced durability',
    flooringColor: '#C4A77D',
    wallColor: '#E8DCC8',
    icon: '◐',
  },
  {
    id: 'luxury',
    name: 'Luxury',
    multiplier: 2.5,
    description: 'High-end materials for exceptional builds',
    flooringColor: '#8B7355',
    wallColor: '#D4C4A8',
    icon: '●',
  },
];

// Visual swatches for flooring materials
export const FLOORING_SWATCHES = [
  { id: 'oak', name: 'Oak', color: '#C4A77D', quality: 'standard' as MaterialQuality },
  { id: 'maple', name: 'Maple', color: '#E8D4B0', quality: 'standard' as MaterialQuality },
  { id: 'walnut', name: 'Walnut', color: '#8B7355', quality: 'premium' as MaterialQuality },
  { id: 'cherry', name: 'Cherry', color: '#A0522D', quality: 'premium' as MaterialQuality },
  { id: 'mahogany', name: 'Mahogany', color: '#722F37', quality: 'luxury' as MaterialQuality },
  { id: 'bamboo', name: 'Bamboo', color: '#D4B896', quality: 'premium' as MaterialQuality },
];

// Visual swatches for wall materials
export const WALL_SWATCHES = [
  { id: 'white', name: 'White', color: '#FFFFFF', quality: 'standard' as MaterialQuality },
  { id: 'cream', name: 'Cream', color: '#FFFDD0', quality: 'standard' as MaterialQuality },
  { id: 'beige', name: 'Beige', color: '#F5F5DC', quality: 'standard' as MaterialQuality },
  { id: 'taupe', name: 'Taupe', color: '#E8DCC8', quality: 'premium' as MaterialQuality },
  { id: 'slate', name: 'Slate', color: '#708090', quality: 'premium' as MaterialQuality },
  { id: 'marble', name: 'Marble', color: '#F2EBE5', quality: 'luxury' as MaterialQuality },
];

// Get material multiplier by quality tier
export const getMaterialMultiplier = (quality: MaterialQuality): number => {
  return MATERIAL_TIERS.find(tier => tier.id === quality)?.multiplier ?? 1.0;
};

// Get tier by ID
export const getMaterialTier = (quality: MaterialQuality): MaterialTier => {
  return MATERIAL_TIERS.find(tier => tier.id === quality) ?? MATERIAL_TIERS[0];
};
