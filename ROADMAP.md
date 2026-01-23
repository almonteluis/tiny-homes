# Tiny Homes Roadmap

Future features and enhancements for the tiny homes budget builder.

---

## Phase 3: Material Selection Panel

Add a material picker that lets users choose between quality tiers, affecting both cost and visual appearance.

### New Files
```
src/components/ui/MaterialPanel.tsx   # Pop-out material picker (follow ColorPanel pattern)
```

### Store Updates (`budgetStore.ts`)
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
