# Tiny Homes - Remaining Tasks

**Last Updated:** 2026-01-27

---

## ✅ Completed Tasks

### Performance Optimization (Tasks 1-4)
- [x] **Task 1:** React.memo for BudgetCard
- [x] **Task 2:** Code splitting for 3D libraries (Scene lazy-loaded)
- [x] **Task 3:** Global loading states and skeleton loaders
- [x] **Task 4:** Debouncing for resize/scroll handlers

### Task 5: LOD for 3D Furniture ✅
- [x] **High Detail:** Full OBJ models with materials
- [x] **Medium Detail:** Simplified geometries for mid-range
- [x] **Low Detail:** Basic primitives for distant/blur states
- [x] Distance-based LOD switching
- [x] Blur-aware LOD fallback

---

## 🚧 In Progress

### Phase 3: Material Selection Panel (Partial)

**Foundation Complete:**
- [x] `src/constants/materialQuality.ts` — Material tier system
  - Three quality levels: standard (1.0x), premium (1.5x), luxury (2.5x)
  - Visual swatches for flooring (oak, maple, walnut, cherry, mahogany, bamboo)
  - Visual swatches for walls (white, cream, beige, taupe, slate, marble)
  - Material multiplier utilities

- [x] `src/stores/materialStore.ts` — Quality state management
  - Flooring/wall quality selection
  - Set functions for individual and bulk updates

**Remaining Work:**
- [ ] Create `src/components/ui/MaterialPanel.tsx` — UI component
  - Slide-out panel design
  - Visual preview swatches
  - Cost comparison display
  - Real-time total updates

- [ ] Update `src/hooks/useBudgetCalculation.ts`
  - Integrate material multipliers into cost calculations
  - Formula: `base_cost × quality_multiplier`

- [ ] Update `src/components/ui/BudgetCard.tsx`
  - Display material quality badges
  - Add "Change Materials" button
  - Show quality impact on total

- [ ] Integrate MaterialPanel into UI toolbar
  - Add material icon to Toolbar.tsx
  - Toggle panel open/close state

- [ ] Update 3D scene visuals
  - Apply material colors to floor/wall meshes
  - Update material preview in 3D view

---

## 📋 Not Started

### Phase 4: Achievements & Rewards

**Planned Achievements:**
- [ ] **Penny Pincher** — Complete challenge under 50% budget
- [ ] **Luxury Living** — Use only premium materials
- [ ] **Minimalist** — Complete with < 3 furniture items
- [ ] **Space Optimizer** — Achieve 100% floor coverage
- [ ] **Eco Warrior** — Stay under $300 total

**Implementation Tasks:**
- [ ] Create `src/stores/achievementStore.ts`
- [ ] Create `src/components/ui/AchievementToast.tsx`
- [ ] Create `src/components/ui/AchievementPanel.tsx`
- [ ] Achievement unlock logic
- [ ] Achievement persistence (localStorage)
- [ ] Confetti animation for unlocks

---

### Phase 5: Save/Load Budget Presets

**Features:**
- [ ] Save current design with budget state
- [ ] Name and tag saved designs
- [ ] Quick-load presets
- [ ] Share designs via URL or export
- [ ] Preset management (delete, rename)

**Implementation Tasks:**
- [ ] Create `src/stores/presetStore.ts`
- [ ] Create `src/components/ui/PresetModal.tsx`
- [ ] Preset persistence (localStorage or backend)
- [ ] URL encoding/decoding for sharing
- [ ] Export as JSON feature

---

## 🔧 Bug Fixes & Improvements

### Known Issues
- [ ] Review and clean up duplicate skill folders (`.cline/`, `.codex/`, etc.) — 20+ coding agent directories created

### Code Quality
- [ ] Remove unused imports before committing
- [ ] Run `npm run lint` and fix warnings
- [ ] Add TypeScript strict mode compliance
- [ ] Add unit tests for critical components

---

## 🚀 Backlog (Unscheduled)

### Features
- [ ] Sound effects for budget changes (cha-ching, warning beep)
- [ ] Confetti animation when completing under budget
- [ ] Budget history graph showing spending over time
- [ ] "Suggest savings" AI helper
- [ ] Export budget breakdown as PDF
- [ ] Seasonal material pricing events
- [ ] Contractor discount system (bulk pricing)

### UI/UX
- [ ] Mobile-responsive MaterialPanel
- [ ] Keyboard shortcuts for common actions
- [ ] Dark mode toggle
- [ ] Accessibility audit and improvements

---

## 📝 Notes

- **Current Branch:** `feat/performance-optimization`
- **Latest Commit:** `8e319b2` — LOD and material quality foundation
- **Build Status:** ✅ Passes TypeScript compilation

**Priority Order:**
1. Phase 3: Material Selection Panel (finish)
2. Phase 4: Achievements & Rewards
3. Phase 5: Save/Load Budget Presets
4. Bug fixes & cleanup
5. Backlog items

---

**To resume work:**
```bash
cd /home/ubuntu/clawd/tiny-homes-new
git checkout feat/performance-optimization
npm run dev
```
