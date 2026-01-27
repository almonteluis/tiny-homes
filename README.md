# Tiny Homes - Budget Builder & 3D Design Tool

An interactive 3D tiny home designer with real-time budget tracking, gamified challenges, and achievement system. Built with React, TypeScript, Vite, and Three.js.

## Project Overview

Tiny Homes transforms geometry and budget planning into an engaging interactive experience. Users design tiny home floorplans in a 3D environment while tracking material costs in real-time. The app features a budget builder system that challenges users to create designs within financial constraints, complete with achievements and material quality tiers.

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Three.js** - 3D rendering engine
- **@react-three/fiber** - React renderer for Three.js
- **@react-three/drei** - Useful helpers for React Three Fiber
- **Zustand** - State management
- **Tailwind CSS** - Utility-first styling
- **Lucide React** - Icon library

## Key Features

### Budget Builder System
Real-time material cost tracking that transforms the design process into a resource management puzzle.

- **Cost Categories**: Flooring ($2/sq ft), Walls ($5/linear ft), Furniture ($40-$800/item)
- **5 Difficulty Levels**: Starter ($500), Easy ($750), Medium ($1,000), Hard ($1,500), Expert ($2,000)
- **Visual Feedback**: Green/amber/red borders based on budget status
- **Mini Progress Bars**: Per-category cost visualization
- **Animated Transitions**: Smooth number updates (300ms ease-out)
- **Toggle Constraints**: Option to disable budget limits

### Material Panel
Choose between quality tiers that affect both cost and visual appearance.

- **Flooring Options**: Oak, Maple, Walnut, Cherry, Mahogany, Bamboo
- **Wall Options**: White, Cream, Beige, Taupe, Slate, Marble
- **Quality Tiers**: Standard (1.0x), Premium (1.5x), Luxury (2.5x)
- **Visual Swatches**: Preview materials before selecting
- **Cost Comparison**: See price differences between options

### Achievements System
Gamified rewards that unlock based on design choices and budget performance.

- **Penny Pincher**: Complete a challenge under 50% budget
- **Luxury Living**: Use only premium materials
- **Minimalist**: Complete with < 3 furniture items
- **Space Optimizer**: Achieve 100% floor coverage
- **Eco Warrior**: Stay under $300 total cost
- **Progress Tracking**: Visual progress bars for incremental achievements

### 3D Design Tools
- **Interactive Grid**: Draw walls, floors, doors, and windows
- **Furniture Library**: 30+ furniture items with 3D models
- **LOD System**: Level of Detail for optimized rendering
- **Camera Controls**: Orbit, pan, and zoom
- **Blueprint Labels**: Real-time dimension display

### Mobile Experience
- **Responsive Design**: Mobile-first UI with breakpoint adaptation
- **Touch Gestures**: Pinch-to-zoom, tap selection, drag tools
- **Mobile Toolbar**: Touch-friendly bottom navigation
- **Optimization**: Code splitting and lazy-loaded 3D assets

### Save & Load
- **Auto-Save**: Automatic localStorage persistence
- **Manual Save/Load**: Named design slots
- **Export/Import**: JSON-based design sharing

## Project Structure

```
src/
├── components/
│   ├── canvas/          # 3D scene components
│   │   ├── Scene.tsx            # Main 3D scene
│   │   ├── Grid.tsx             # Interactive design grid
│   │   ├── Furniture3D.tsx      # 3D furniture with LOD
│   │   ├── MathChallenge3D.tsx  # 3D math challenges
│   │   ├── BlueprintLabels.tsx  # Dimension labels
│   │   └── SceneLoader.tsx      # Loading state
│   ├── ui/              # UI components
│   │   ├── Menu.tsx             # Main menu
│   │   ├── Header.tsx           # Top navigation
│   │   ├── Toolbar.tsx          # Desktop tools
│   │   ├── MobileToolbar.tsx    # Mobile tools
│   │   ├── BottomBar.tsx        # Bottom actions
│   │   ├── BudgetCard.tsx       # Budget display
│   │   ├── MaterialPanel.tsx    # Material picker
│   │   ├── AchievementPanel.tsx # Achievements list
│   │   ├── AchievementToast.tsx # Achievement notifications
│   │   ├── SaveLoadPanel.tsx    # Save/load UI
│   │   ├── FurniturePanel.tsx   # Furniture picker
│   │   ├── ColorPanel.tsx       # Color picker
│   │   ├── OnboardingOverlay.tsx
│   │   ├── TutorialOverlay.tsx
│   │   └── ...
│   └── error/           # Error handling
│       ├── ErrorBoundary.tsx
│       └── ErrorFallback.tsx
├── stores/              # Zustand state stores
│   ├── budgetStore.ts        # Budget state & levels
│   ├── designStore.ts        # Design state (cells, rooms, furniture)
│   ├── achievementStore.ts   # Achievements tracking
│   ├── materialStore.ts      # Material quality selection
│   ├── gameStateStore.ts     # App game state
│   ├── toolStore.ts          # Active tool
│   ├── historyStore.ts       # Undo/redo
│   ├── interactionStore.ts   # UI interaction state
│   ├── loadingStore.ts       # Global loading state
│   ├── questionStore.ts      # Math questions
│   └── selectionStore.ts     # Current selection
├── hooks/               # Custom React hooks
│   ├── useBudgetCalculation.ts  # Cost calculations
│   ├── useAutoSave.ts           # Auto-save logic
│   ├── useKeyboardShortcuts.ts  # Keyboard handlers
│   ├── useTouchGestures.ts      # Touch handlers
│   ├── useMediaQuery.ts         # Responsive detection
│   └── useErrorHandler.ts       # Error handling
├── constants/           # Configuration & data
│   ├── materials.ts          # Pricing rates
│   ├── materialQuality.ts    # Quality tiers
│   ├── furniture.ts          # Furniture definitions
│   ├── houseTypes.ts         # House type configs
│   ├── floorplanTemplates.ts # Pre-built templates
│   └── colors.ts             # Color palette
├── utils/               # Utility functions
│   ├── persistence.ts        # Save/load utilities
│   ├── storage.ts            # localStorage helpers
│   ├── debounce.ts           # Debounce functions
│   └── errorLogger.ts        # Error logging
├── types/               # TypeScript types
│   └── index.ts
├── App.tsx              # Root component
├── main.tsx             # Entry point
├── index.css            # Global styles
└── vite-env.d.ts        # Vite type declarations
```

## Available Commands

```bash
# Start development server
npm start
# or
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint

# Type check (without emitting)
npx tsc --noEmit
```

## Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd tiny-homes
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm start
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173`

## Design System

The app uses a "Modern Ecological Architect" aesthetic inspired by high-end, sustainable drafting tools.

### Colors
- **Primary**: Deep Moss Green (`text-primary`, `bg-primary`)
- **Accent**: Terracotta (`text-accent`, `bg-accent`)
- **Surface**: Frosted Cream (`bg-surface`, `bg-background`)

### Typography
- **Display/Headings**: Fraunces (`font-display`)
- **Body/Data**: Urbanist (`font-sans`)

### Components
- **Glassmorphism**: `bg-surface/95 backdrop-blur-md border-white/50`
- **Organic Shapes**: Large border radii (`rounded-[2rem]`)
- **Floating Cards**: `shadow-xl` for depth

## Development Notes

- **Code Splitting**: 3D Scene component is lazy-loaded for performance
- **State Management**: Zustand stores are persisted to localStorage
- **Type Safety**: Always use explicit type annotations for reassigned variables
- **Unused Parameters**: Prefix with underscore (`_param`)
- **Imports**: Remove unused imports before committing

## License

Private project. All rights reserved.
