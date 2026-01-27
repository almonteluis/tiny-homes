# Tiny Homes Roadmap

Future features and enhancements for the tiny homes budget builder.

---

## ✅ Completed

### Phase 1: Performance Optimization
- [x] React.memo optimization for BudgetCard
- [x] Code splitting for 3D libraries (lazy-loaded Scene)
- [x] Global loading states and skeleton loaders
- [x] Debouncing for resize/scroll handlers
- [x] LOD (Level of Detail) for 3D furniture

### Phase 2: Mobile Responsiveness
- [x] Mobile Toolbar component (touch-friendly)
- [x] Responsive UI (Header, BudgetCard, BottomBar)
- [x] Auto-save system with localStorage
- [x] Save/Load panel for design management
- [x] Error handling (ErrorBoundary, ErrorFallback)
- [x] Utility hooks (useAutoSave, useErrorHandler, useMediaQuery, useTouchGestures)

---

## 🚧 In Progress

### Phase 3: Material Selection Panel

Add a material picker that lets users choose between quality tiers, affecting both cost and visual appearance.

**Foundation Complete:**
- [x] `src/constants/materialQuality.ts` — Material tier system
- [x] `src/stores/materialStore.ts` — Quality state management
- [x] Material quality multipliers (standard 1.0x, premium 1.5x, luxury 2.5x)

**Remaining Work:**
- [ ] Create `src/components/ui/MaterialPanel.tsx` — UI component
- [ ] Update `src/hooks/useBudgetCalculation.ts` with material multipliers
- [ ] Update `src/components/ui/BudgetCard.tsx` to display quality badges
- [ ] Integrate MaterialPanel into UI toolbar
- [ ] Update 3D scene to apply material colors to floor/wall meshes

### New Files (to be created)
```
src/components/ui/MaterialPanel.tsx   # Pop-out material picker (follow ColorPanel pattern)
```

### Store Updates (`materialStore.ts` - already created)
```typescript
selectedFlooringType: 'standard' | 'premium' | 'luxury'
selectedWallType: 'basic' | 'insulated' | 'premium'
setFlooringType(type): void
setWallType(type): void
```

### Material Tiers
| Category | Tier      | Rate      | Visual                |
|----------|-----------|-----------|----------------------|
| Flooring | Standard  | $2/sq ft  | Light wood texture   |
| Flooring | Premium   | $5/sq ft  | Rich hardwood        |
| Flooring | Luxury    | $12/sq ft | Marble/stone         |
| Walls    | Basic     | $5/lin ft | Painted drywall      |
| Walls    | Insulated | $8/lin ft | Textured + thicker   |
| Walls    | Premium   | $15/lin ft| Wood paneling        |

### UI Design
- Slide-out panel from BudgetCard or dedicated button
- Visual preview swatches for each material
- Cost comparison showing price difference
- Real-time update to total when selection changes

---

## Phase 4: Achievements & Rewards

Gamify the budget system with unlockable achievements.

### Achievement Ideas
- **Penny Pincher**: Complete a challenge under 50% budget
- **Luxury Living**: Use only premium materials
- **Minimalist**: Complete with < 3 furniture items
- **Space Optimizer**: Achieve 100% floor coverage
- **Eco Warrior**: Stay under $300 total

### Implementation
```
src/stores/achievementStore.ts
src/components/ui/AchievementToast.tsx
src/components/ui/AchievementPanel.tsx
```

---

## Phase 5: Save/Load Budget Presets

Allow users to save and load room configurations with their budget settings.

### Features
- Save current design with budget state
- Name and tag saved designs
- Quick-load presets
- Share designs via URL or export

---

## Phase 6: Multiplayer Budget Challenge

Competitive mode where players race to complete designs under budget.

### Modes
- **Race**: First to complete under budget wins
- **Efficiency**: Lowest cost with required room count wins
- **Design-off**: Peer voting on aesthetics within budget

---

## Backlog (Unscheduled)

- [ ] Sound effects for budget changes (cha-ching, warning beep)
- [ ] Confetti animation when completing under budget
- [ ] Budget history graph showing spending over time
- [ ] "Suggest savings" AI helper
- [ ] Export budget breakdown as PDF
- [ ] Seasonal material pricing events
- [ ] Contractor discount system (bulk pricing)
