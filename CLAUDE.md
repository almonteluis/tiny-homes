# Project Guidelines for Claude

## TypeScript Best Practices

### 1. Explicit Type Annotations for Reassigned Variables

When using `let` with a value from a `const` object, add explicit type annotation:

```typescript
// Bad - TypeScript infers literal type "#0B57A4"
let hoverColor = colors.primary;

// Good - explicit string type allows reassignment
let hoverColor: string = colors.primary;
```

### 2. Vite Projects Need Type Declarations

Always create `src/vite-env.d.ts` at project start:

```typescript
/// <reference types="vite/client" />
```

### 3. Unused Parameters

Prefix intentionally unused parameters with underscore:

```typescript
function calculate(cells: string[], _gridWidth: number): number {}
```

### 4. Remove Unused Imports

Always clean up unused imports before committing.

## Project Structure

- **React + TypeScript + Vite** setup
- **Three.js** with @react-three/fiber for 3D rendering
- **Zustand** for state management
- **Tailwind CSS** for styling

## Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npx tsc --noEmit` - Type check without emitting

## Budget Builder System

### Overview
Real-time material cost tracking that transforms the geometry quiz into a resource management puzzle.

### Architecture
```
src/constants/materials.ts    # Pricing rates (flooring, walls, furniture)
src/stores/budgetStore.ts     # Budget cap state (Zustand)
src/hooks/useBudgetCalculation.ts  # Derived cost calculations
src/components/ui/BudgetCard.tsx   # Floating cost display
```

### Current Pricing
- **Flooring**: $2/sq ft
- **Walls**: $5/linear ft
- **Furniture**: $40-$800 per item (see `FURNITURE_PRICES` in materials.ts)

### Next Steps (Phase 2 & 3)
- [ ] Budget cap per level with visual feedback (green/yellow/red borders)
- [ ] Disable challenge button when over budget
- [ ] Material selection panel (standard vs premium materials)
- [ ] Animated cost updates with number transitions
- [ ] Budget progress bar visualization

---

## Design System: Modern Ecological Architect

### Aesthetic Goal

Create a digital interface that feels like high-end, sustainable drafting tools. Tactile, physical, and serene.

### Core Styles

- **Colors**:
  - Primary: Deep Moss Green (`text-primary`, `bg-primary`)
  - Accent: Terracotta (`text-accent`, `bg-accent`)
  - Surface: Frosted Cream (`bg-surface`, `bg-background`)
- **Typography**:
  - Display/Headings: **Fraunces** (`font-display`) - Use for titles and major labels.
  - Body/Data: **Urbanist** (`font-sans`) - Use for text, numbers, and UI elements.
- **Components**:
  - **Glassmorphism**: heavily use `bg-surface/95 backdrop-blur-md` with `border-white/50`.
  - **Organic Shapes**: Use large border radii (`rounded-[2rem]`) for squircle/soft feels.
  - **Floating Cards**: Panels should float above the canvas with `shadow-xl`.
- **Vibe**:
  - Avoid "Sci-Fi/Tech" neons.
  - Use "Physical/Drafting" warmth.
