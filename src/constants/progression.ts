import { MasteryLevel, Badge } from '../types/progression';

export const PROGRESSION_CONFIG = {
  levels: [
    {
      id: "lvl_01",
      title: "Apprentice",
      constraints: {
        maxBudget: 500,
        minArea: 100, // Simple 10x10 grid
        requiredRooms: ["Studio"]
      },
      unlockRequirement: { xpNeeded: 0, badgesRequired: 0 },
      rewards: {
        newBrickSets: ["Basic Bricks", "Standard Door", "Bed"],
        themeColor: "#CD7F32" // Bronze
      }
    },
    {
      id: "lvl_02",
      title: "Journeyman",
      constraints: {
        maxBudget: 750,
        minArea: 250,
        requiredRooms: ["Bedroom", "Kitchen"]
      },
      unlockRequirement: { xpNeeded: 500, badgesRequired: 1 },
      rewards: {
        newBrickSets: ["Kitchen Appliances", "Windows", "Tile Flooring"],
        themeColor: "#C0C0C0" // Silver
      }
    },
    {
      id: "lvl_03",
      title: "Architect",
      constraints: {
        maxBudget: 1000,
        minArea: 400,
        maxPerimeter: 80, // Math challenge: efficient shape
        requiredRooms: ["Bedroom", "Kitchen", "Bath"]
      },
      unlockRequirement: { xpNeeded: 1200, badgesRequired: 3 },
      rewards: {
        newBrickSets: ["Plumbing Fixtures", "Glass Walls", "Garden Props"],
        themeColor: "#FFD700" // Gold
      }
    },
    {
      id: "lvl_04",
      title: "Master",
      constraints: {
        maxBudget: 1500,
        minArea: 600,
        maxPerimeter: 100,
        requiredRooms: ["Master Bed", "Ensuite", "Living Room"]
      },
      unlockRequirement: { xpNeeded: 2500, badgesRequired: 5 },
      rewards: {
        newBrickSets: ["Marble Textures", "Smart Home Gadgets", "Roofing Kit"],
        themeColor: "#E5E4E2" // Platinum
      }
    },
    {
      id: "lvl_05",
      title: "Grandmaster",
      constraints: {
        maxBudget: 2000,
        minArea: 800,
        maxPerimeter: 120, // Strict efficiency
        requiredRooms: ["Master Bed", "Guest Room", "Kitchen Island", "Patio"]
      },
      unlockRequirement: { xpNeeded: 5000, badgesRequired: 8 },
      rewards: {
        newBrickSets: ["Rare Art Pieces", "Gold Bricks", "Statues"],
        themeColor: "#00FFFF" // Diamond/Cyan
      }
    }
  ] as MasteryLevel[],

  badges: [
    {
      id: "bdg_first",
      name: "First Draft",
      description: "Complete your first design.",
      trigger: { type: 'EVENT_COUNT', threshold: 1 },
      xpValue: 100,
      icon: '📝'
    },
    {
      id: "bdg_hawk",
      name: "Budget Hawk",
      description: "Stay under budget 5 times.",
      trigger: { type: 'EVENT_COUNT', threshold: 5 }, // Logic would check `currentSpend <= maxBudget`
      xpValue: 300,
      icon: '🦅'
    },
    {
      id: "bdg_efficient",
      name: "Efficiency Expert",
      description: "Complete a level with >10% budget remaining.",
      trigger: { type: 'BUDGET_REMAINING', threshold: 0.10, comparison: 'GREATER_THAN' },
      xpValue: 500,
      icon: '⚡'
    },
    {
      id: "bdg_creative",
      name: "Creative Spirit",
      description: "Create 10 unique floor plan layouts.",
      trigger: { type: 'UNIQUE_LAYOUTS', threshold: 10 },
      xpValue: 400,
      icon: '🎨'
    },
    {
      id: "bdg_sage",
      name: "Sustainable Sage",
      description: "Complete at least one design in every difficulty level.",
      trigger: { type: 'EVENT_COUNT', threshold: 5 }, // Assuming 5 distinct level IDs completed
      xpValue: 1000,
      icon: '🌿'
    },
    // === SCAFFOLDED CHALLENGES BADGES ===
    {
      id: "bdg_guided_master",
      name: "Guided Master",
      description: "Complete all guided practice challenges.",
      trigger: { type: 'EVENT_COUNT', threshold: 2 },
      xpValue: 200,
      icon: '📚'
    },
    {
      id: "bdg_fading_master",
      name: "Fading Master",
      description: "Complete all fading support challenges.",
      trigger: { type: 'EVENT_COUNT', threshold: 2 },
      xpValue: 400,
      icon: '🌗'
    },
    {
      id: "bdg_independent_master",
      name: "Independent Master",
      description: "Complete all independent mastery challenges.",
      trigger: { type: 'EVENT_COUNT', threshold: 2 },
      xpValue: 600,
      icon: '🏆'
    },
    {
      id: "bdg_no_hints_needed",
      name: "No Hints Needed",
      description: "Complete 3 challenges without using any hints.",
      trigger: { type: 'EVENT_COUNT', threshold: 3 },
      xpValue: 500,
      icon: '🧠'
    },
    {
      id: "bdg_perfect_proficiency",
      name: "Perfect Proficiency",
      description: "Achieve 100% proficiency on any challenge.",
      trigger: { type: 'EVENT_COUNT', threshold: 1 },
      xpValue: 300,
      icon: '💯'
    }
  ] as Badge[]
};
