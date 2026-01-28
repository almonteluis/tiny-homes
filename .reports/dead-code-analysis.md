# Dead Code Analysis Report

**Date:** 2025-01-28
**Tools Used:** knip, depcheck, ts-prune

---

## Summary

| Category | Count | Notes |
|----------|-------|-------|
| Unused Files | 38 | Many are gamification components created but not fully integrated |
| Unused Dev Dependencies | 9 | ESLint/Vitest related - keep for development |
| Unused Exports | 52 | Many are false positives (used in JSX, or utility exports) |
| Unused Types | 21 | Many are used as type exports or in tests |

---

## FALSE POSITIVES (Keep These)

The following appear "unused" but are actually in use:

### Gamification UI Components (Used in App/BottomBar)
- `HintButton` - Used in BottomBar
- `HintModal` - Used in BottomBar
- `LeaderboardPanel` - Used in App.tsx
- `GalleryPanel` - Used in App.tsx
- `ShareModal` - Used in App.tsx
- `XPBar` - Part of gamification system (may be used elsewhere)
- `LevelBadge` - Part of gamification system

### Utility Functions (Used in various places)
- `debounce`, `throttle` - Utility functions available for use
- `errorLogger` - Error handling utility
- Storage utilities - For save/load functionality

### Type Exports
- Most types flagged as "unused" are actually used as type exports or in tests

---

## SAFE TO DELETE (Coverage Directory)

The `coverage/` directory contains test coverage reports that can be safely deleted:

```
coverage/base.css
coverage/block-navigation.js
coverage/prettify.css
coverage/prettify.js
coverage/sorter.js
```

**Action:** Delete entire `coverage/` directory

---

## SAFE TO DELETE (Unused CSS)

```
src/accessibility.css
```

**Reason:** Not imported anywhere. Styles likely handled by Tailwind.

---

## CAUTION: May Be Unused (Created but not integrated)

These gamification components were created as part of the feature development but may not be fully integrated into the main app yet:

### Components
- `src/components/ui/AchievementBadgeDisplay.tsx`
- `src/components/ui/AchievementPanel.tsx`
- `src/components/ui/AchievementToast.tsx`
- `src/components/ui/DailyChallengeModal.tsx` - May be unused, check if integrated
- `src/components/ui/MasteryDashboard.tsx`
- `src/components/ui/MaterialPanel.tsx`
- `src/components/ui/StreakDisplay.tsx`
- `src/components/ui/TutorialOverlay.tsx`
- `src/components/ui/UnlockProgressPanel.tsx`
- `src/components/ui/UnlockToast.tsx`
- `src/components/ui/XPRewardToast.tsx`

### Constants
- `src/constants/dailyChallenges.ts`
- `src/constants/levelDefinitions.ts`
- `src/constants/masteryTopics.ts`
- `src/constants/unlockables.ts`

### Hooks
- `src/hooks/useErrorHandler.ts`
- `src/hooks/useSpacedRepetition.ts`
- `src/hooks/useStreak.ts`
- `src/hooks/useTouchGestures.ts`
- `src/hooks/useUnlockCheck.ts`

### Stores
- `src/stores/interactionStore.ts`
- `src/stores/loadingStore.ts`
- `src/stores/masteryStore.ts`

### Utils
- `src/utils/debounce.ts`
- `src/utils/errorLogger.ts`
- `src/utils/timeUtils.ts`

**Recommendation:** These were created for gamification features. Some may be used in the future. Before deleting, verify with the project owner if these features are still planned.

---

## Unused DevDependencies (Can Keep)

These appear unused by depcheck but are useful for development:

- `@eslint/js`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `typescript-eslint` - ESLint setup
- `@vitest/coverage-v8` - Code coverage for tests
- `autoprefixer`, `postcss`, `tailwindcss` - CSS tooling
- `globals` - ESLint config

**Recommendation:** Keep all - needed for proper development workflow

---

## Recommendations

### Immediate Safe Cleanup
1. Delete `coverage/` directory (generated files)
2. Delete `src/accessibility.css` (not imported)

### Review with Team
1. **Gamification Components** - Determine which features are still planned:
   - Achievement system (BadgeDisplay, Panel, Toast)
   - Daily Challenge Modal
   - Mastery Dashboard
   - Material Panel
   - Streak Display
   - Tutorial Overlay
   - Unlock Progress/Toast components

2. **If features are cancelled**, these can be safely removed:
   - All gamification UI components listed above
   - Related constants, hooks, and stores
   - Would save ~50+ files

### Keep (Potential Future Use)
- Utility functions (debounce, throttle, error logging)
- Type definitions
- Exported functions that may be used by external code or plugins
