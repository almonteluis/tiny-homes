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

### Phase 3: Material Selection Panel
- [x] `src/constants/materialQuality.ts` — Material tier system
- [x] `src/stores/materialStore.ts` — Quality state management
- [x] `src/components/ui/MaterialPanel.tsx` — UI component with swatches
- [x] Material quality multipliers (standard 1.0x, premium 1.5x, luxury 2.5x)
- [x] Cost comparison display with real-time updates
- [x] Visual preview swatches for flooring and walls

### Phase 4: Achievements & Rewards
- [x] `src/stores/achievementStore.ts` — Achievement tracking with localStorage persistence
- [x] `src/components/ui/AchievementToast.tsx` — Unlock notifications
- [x] `src/components/ui/AchievementPanel.tsx` — Achievement gallery with progress
- [x] Five achievements implemented (Penny Pincher, Luxury Living, Minimalist, Space Optimizer, Eco Warrior)
- [x] Progress tracking for incremental achievements
- [x] Filter system (all/unlocked/locked)

---

## 🚧 In Progress

### Phase 5: Enhanced Onboarding & Mobile Copy
- [x] Psychology-driven mobile copy for better engagement
- [x] Improved onboarding overlay
- [ ] Fine-tune mobile touch interactions
- [ ] A/B test copy variations

---

## 📋 Planned (Not Started)

### Phase 6: Multiplayer Budget Challenge

Competitive mode where players race to complete designs under budget.

#### Modes
- **Race**: First to complete under budget wins
- **Efficiency**: Lowest cost with required room count wins
- **Design-off**: Peer voting on aesthetics within budget

### Phase 7: Export & Sharing

Enhanced export and sharing capabilities.

- [ ] Export budget breakdown as PDF
- [ ] Share designs via URL encoding
- [ ] Design thumbnail preview
- [ ] Social media sharing integration

---

## 🔮 Backlog (Unscheduled)

### Features
- [ ] Sound effects for budget changes (cha-ching, warning beep)
- [ ] Confetti animation when completing under budget
- [ ] Budget history graph showing spending over time
- [ ] "Suggest savings" AI helper
- [ ] Seasonal material pricing events
- [ ] Contractor discount system (bulk pricing)
- [ ] Dark mode toggle
- [ ] Additional house types (A-Frame, Yurt, Dome)

### Enhancements
- [ ] Undo/redo history with visual timeline
- [ ] Room templates (bathroom, kitchen, bedroom layouts)
- [ ] Furniture rotation snap angles
- [ ] Copy/paste furniture arrangements
- [ ] Custom furniture dimensions
