# Tiny Homes - Budget Builder & 3D Design Tool

An interactive 3D tiny home designer with real-time budget tracking, gamified challenges, and a comprehensive achievement system. Built with React, TypeScript, Vite, and Three.js.

## Project Overview

Tiny Homes transforms geometry and budget planning into an engaging interactive experience. Users design tiny home floorplans in a 3D environment while tracking material costs in real-time. The app features a budget builder system that challenges users to create designs within financial constraints, complete with achievements, daily challenges, streak tracking, and social features.

## Tech Stack

| Package | Purpose |
|---------|---------|
| **React 18** | UI framework |
| **TypeScript** | Type safety |
| **Vite** | Build tool and dev server |
| **Three.js** | 3D rendering engine |
| **@react-three/fiber** | React renderer for Three.js |
| **@react-three/drei** | Useful helpers for React Three Fiber |
| **Zustand** | State management |
| **Framer Motion** | Animation library |
| **Tailwind CSS** | Utility-first styling |
| **Lucide React** | Icon library |
| **Vitest** | Testing framework |

## Key Features

### Budget Builder System
Real-time material cost tracking that transforms the design process into a resource management puzzle.

- **Cost Categories**: Flooring ($2/sq ft), Walls ($5/linear ft), Furniture ($40-$800/item)
- **5 Difficulty Levels**: Starter ($500), Easy ($750), Medium ($1,000), Hard ($1,500), Expert ($2,000)
- **Visual Feedback**: Green/amber/red borders based on budget status
- **Mini Progress Bars**: Per-category cost visualization
- **Animated Transitions**: Smooth number updates (300ms ease-out)
- **Real-time Updates**: Budget recalculates instantly when drawing walls/floors

### Gamification System

#### XP & Leveling
- **7 Progression Levels**: Apprentice → Journeyman → Architect → Master → Grandmaster → Legend → Visionary
- **XP Rewards**: Earn points for completing designs, challenges, and achievements
- **Level Unlocks**: New furniture and features unlock as you progress

#### Streak System
- **Daily Challenges**: Unique constraints each day with bonus XP rewards
- **Streak Tracking**: Track consecutive days of play
- **Streak Freezes**: Protect your streak when you miss a day
- **Challenge Types**: Budget constraints, space limits, efficiency targets

#### Achievement Badges
- **Penny Pincher**: Complete a challenge under 50% budget
- **Luxury Living**: Use only premium materials
- **Minimalist**: Complete with < 3 furniture items
- **Space Optimizer**: Achieve 100% floor coverage
- **Eco Warrior**: Stay under $300 total cost
- **Budget Hawk**: Stay under budget 5 times
- **Creative Spirit**: Create 10 unique layouts
- **Sustainable Sage**: Master all difficulty levels

#### Hint System
- **Context-Aware Hints**: Tips based on your current design state
- **Budget Cost**: Hints cost $25 from your budget (strategic resource use)
- **Categories**: Placement, Budget, Efficiency, Challenge, Tips

#### Unlockables
- **Furniture Categories**: Unlock new furniture by leveling up
- **Material Tiers**: Premium materials unlock at higher levels
- **Special Items**: Exclusive unlocks for streaks and achievements

#### Social Features
- **Design Gallery**: Browse community designs and save your favorites
- **Leaderboards**: Compete on budget efficiency rankings
- **Share & Export**: Export designs as PNG or share via URL

#### Mastery System
- **4 Math Concepts**: Area, Perimeter, Budget, Scale & Ratio
- **4 Mastery Stages**: Novice → Apprentice → Practitioner → Expert
- **Spaced Repetition**: Review concepts at optimal intervals (1, 3, 7, 14 days)

### Multi-Sensory Feedback ("Juice")
- **Sound Effects**: 12 synthesized sounds using Web Audio API
- **Particle Effects**: Bursts, trails, and confetti for celebrations
- **Haptic Feedback**: Tactile feedback on mobile devices
- **Smooth Animations**: Framer Motion for all UI transitions

### Material Panel
Choose between quality tiers that affect both cost and visual appearance.

- **Flooring Options**: Oak, Maple, Walnut, Cherry, Mahogany, Bamboo
- **Wall Options**: White, Cream, Beige, Taupe, Slate, Marble
- **Quality Tiers**: Standard (1.0x), Premium (1.5x), Luxury (2.5x)
- **Visual Swatches**: Preview materials before selecting
- **Cost Comparison**: See price differences between options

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
│   ├── canvas/              # 3D scene components
│   │   ├── Scene.tsx              # Main 3D scene
│   │   ├── Grid.tsx               # Interactive design grid
│   │   ├── Furniture3D.tsx        # 3D furniture with LOD
│   │   ├── Particles.tsx          # Particle effects
│   │   ├── BlueprintLabels.tsx    # Dimension labels
│   │   ├── BusShell.tsx           # School bus 3D shell
│   │   └── SceneLoader.tsx        # Loading state
│   ├── ui/                  # UI components (20+ files)
│   │   ├── Menu.tsx               # Main menu
│   │   ├── Header.tsx             # Top navigation
│   │   ├── Toolbar.tsx            # Desktop tools
│   │   ├── MobileToolbar.tsx      # Mobile tools
│   │   ├── BottomBar.tsx          # Bottom actions
│   │   ├── BudgetCard.tsx         # Budget display
│   │   ├── MaterialPanel.tsx      # Material picker
│   │   ├── AchievementPanel.tsx   # Achievements list
│   │   ├── AchievementToast.tsx   # Achievement notifications
│   │   ├── AchievementBadgeDisplay.tsx  # Badge grid
│   │   ├── DailyChallengeModal.tsx      # Daily challenges
│   │   ├── StreakDisplay.tsx      # Streak counter
│   │   ├── XPBar.tsx              # XP progress bar
│   │   ├── LevelBadge.tsx         # Level badge
│   │   ├── XPRewardToast.tsx      # XP notifications
│   │   ├── HintButton.tsx         # Hint access
│   │   ├── HintModal.tsx          # Hint display
│   │   ├── UnlockToast.tsx        # Unlock notifications
│   │   ├── UnlockProgressPanel.tsx    # Unlock progress
│   │   ├── GalleryPanel.tsx       # Design gallery
│   │   ├── ShareModal.tsx         # Share & export
│   │   ├── LeaderboardPanel.tsx   # Rankings
│   │   ├── MasteryDashboard.tsx   # Mastery tracking
│   │   ├── SaveLoadPanel.tsx      # Save/load UI
│   │   ├── FurniturePanel.tsx     # Furniture picker
│   │   ├── ColorPanel.tsx         # Color picker
│   │   ├── OnboardingOverlay.tsx
│   │   ├── TutorialOverlay.tsx
│   │   └── ...
│   └── error/               # Error handling
│       ├── ErrorBoundary.tsx
│       └── ErrorFallback.tsx
├── stores/                  # Zustand state stores (15+ files)
│   ├── budgetStore.ts            # Budget state & levels
│   ├── designStore.ts            # Design state (cells, rooms, furniture)
│   ├── achievementStore.ts       # Achievements tracking
│   ├── materialStore.ts          # Material quality selection
│   ├── gameStateStore.ts         # App game state
│   ├── toolStore.ts              # Active tool
│   ├── historyStore.ts           # Undo/redo
│   ├── xpStore.ts                # XP and levels
│   ├── streakStore.ts            # Streaks and daily challenges
│   ├── hintStore.ts              # Hints system
│   ├── unlockStore.ts            # Unlockable content
│   ├── galleryStore.ts           # Design gallery
│   ├── leaderboardStore.ts       # Rankings
│   ├── masteryStore.ts           # Learning mastery
│   ├── questionStore.ts          # Math questions
│   └── selectionStore.ts         # Current selection
├── hooks/                   # Custom React hooks (15+ files)
│   ├── useBudgetCalculation.ts   # Cost calculations
│   ├── useAutoSave.ts            # Auto-save logic
│   ├── useKeyboardShortcuts.ts   # Keyboard handlers
│   ├── useTouchGestures.ts       # Touch handlers
│   ├── useMediaQuery.ts          # Responsive detection
│   ├── useErrorHandler.ts        # Error handling
│   ├── useAdaptiveQuality.ts     # Mobile optimization
│   ├── useXPActions.ts           # XP awarding
│   ├── useStreak.ts              # Streak management
│   ├── useSoundEffects.ts        # Sound playback
│   ├── useHapticFeedback.ts      # Haptic patterns
│   ├── useHintGenerator.ts       # Context-aware hints
│   ├── useUnlockCheck.ts         # Unlock checking
│   ├── useSpacedRepetition.ts    # Mastery scheduling
│   ├── useGallery.ts             # Gallery operations
│   └── useLeaderboards.ts        # Leaderboard data
├── constants/               # Configuration & data (10+ files)
│   ├── materials.ts             # Pricing rates
│   ├── materialQuality.ts       # Quality tiers
│   ├── furniture.ts             # Furniture definitions
│   ├── houseTypes.ts            # House type configs
│   ├── floorplanTemplates.ts    # Pre-built templates
│   ├── colors.ts                # Color palette
│   ├── dailyChallenges.ts       # Challenge templates
│   ├── levelDefinitions.ts      # Level rewards
│   ├── hints.ts                 # Hint templates
│   ├── unlockables.ts           # Unlock configurations
│   ├── leaderboards.ts          # Leaderboard data
│   └── masteryTopics.ts         # Mastery subjects
├── utils/                   # Utility functions
│   ├── persistence.ts           # Save/load utilities
│   ├── storage.ts               # localStorage helpers
│   ├── exportUtils.ts           # Export/share utilities
│   ├── soundManager.ts          # Sound synthesis
│   ├── timeUtils.ts             # Date/time helpers
│   ├── debounce.ts              # Debounce functions
│   └── errorLogger.ts           # Error logging
├── types/                   # TypeScript types
│   └── index.ts
├── App.tsx                  # Root component
├── main.tsx                 # Entry point
├── index.css                # Global styles
└── vite-env.d.ts            # Vite type declarations
```

## Available Commands

| Command | Description |
|---------|-------------|
| `npm start` | Start Vite dev server |
| `npm run dev` | Alias for `start` |
| `npm run build` | TypeScript check + production build |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview production build |
| `npm test` | Run Vitest test suite |
| `npm run test:ui` | Run tests with Vitest UI |
| `npm run test:coverage` | Generate test coverage report |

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

## Testing

```bash
# Run all tests
npm test

# Run with coverage
npm run test:coverage

# Watch mode
npm test -- --watch

# UI mode
npm run test:ui
```

Target coverage: 80%+ across all metrics.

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

## Documentation

| Document | Description |
|----------|-------------|
| [CONTRIB.md](docs/CONTRIB.md) | Contribution guide, scripts, testing |
| [RUNBOOK.md](docs/RUNBOOK.md) | Deployment procedures, monitoring |
| [ROADMAP.md](ROADMAP.md) | Feature roadmap and progress |
| [CLAUDE.md](CLAUDE.md) | Project guidelines for development |
| [Game Design Research](docs/game-design-motivation-research.md) | Motivation & retention mechanics |
| [Math Content Research](docs/math-content-generation-research.md) | Math question generation |

## Development Notes

- **Code Splitting**: 3D Scene component is lazy-loaded for performance
- **State Management**: Zustand stores are persisted to localStorage
- **Type Safety**: Always use explicit type annotations for reassigned variables
- **Unused Parameters**: Prefix with underscore (`_param`)
- **Imports**: Remove unused imports before committing
- **Real-time Updates**: Budget and hints calculate directly from cells Map, not rooms array

## Game Design Principles

Based on research into proven gamification frameworks:

- **Octalysis Framework**: Epic meaning, accomplishment, creativity, ownership, social influence
- **Self-Determination Theory**: Autonomy, competence, relatedness
- **Flow Theory**: Progressive difficulty through budget levels
- **Spaced Repetition**: Mastery system with optimal review intervals

## License

Private project. All rights reserved.
