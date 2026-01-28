# Contribution Guide

**Last Updated:** 2026-01-28

This guide covers development workflow, available scripts, environment setup, and testing procedures for the Tiny Homes project.

---

## Table of Contents

- [Quick Start](#quick-start)
- [Available Scripts](#available-scripts)
- [Development Workflow](#development-workflow)
- [Testing Procedures](#testing-procedures)
- [Code Style Guidelines](#code-style-guidelines)
- [Project Structure](#project-structure)
- [Common Issues](#common-issues)

---

## Quick Start

### Prerequisites

- **Node.js:** 18.x or later
- **npm:** 9.x or later
- **Git:** For version control

### First-Time Setup

```bash
# Clone the repository
git clone <repository-url>
cd tiny-homes

# Install dependencies
npm install

# Start development server
npm start
```

The app will be available at `http://localhost:5173`

---

## Available Scripts

Reference table for all npm scripts defined in `package.json`:

| Command | Description | Usage |
|---------|-------------|-------|
| `npm start` | Start Vite dev server | `npm start` |
| `npm run dev` | Alias for `start` | `npm run dev` |
| `npm run build` | TypeScript check + production build | `npm run build` |
| `npm run lint` | Run ESLint on codebase | `npm run lint` |
| `npm run preview` | Preview production build locally | `npm run preview` |
| `npm test` | Run Vitest test suite | `npm test` |
| `npm run test:ui` | Run tests with Vitest UI | `npm run test:ui` |
| `npm run test:coverage` | Generate test coverage report | `npm run test:coverage` |

### Build Process

The `npm run build` command performs:
1. TypeScript type checking (`tsc -b`)
2. Vite production bundling
3. Asset optimization
4. Output to `dist/` directory

---

## Development Workflow

### 1. Branch Strategy

```bash
# Create feature branch from main
git checkout main
git pull origin main
git checkout -b feature/your-feature-name

# After completing work
git add .
git commit -m "feat: description of changes"
git push origin feature/your-feature-name
```

### 2. Type Checking

Before committing, always type check:

```bash
npx tsc --noEmit
```

This runs TypeScript compiler without emitting files, catching type errors.

### 3. Testing

Run the test suite before pushing:

```bash
# Run all tests
npm test

# Run with coverage
npm run test:coverage

# Watch mode for development
npm test -- --watch
```

### 4. Commit Convention

Follow conventional commits:

- `feat:` New feature
- `fix:` Bug fix
- `refactor:` Code refactoring
- `docs:` Documentation changes
- `test:` Test additions/changes
- `chore:` Build/tooling updates

---

## Testing Procedures

### Test Framework

- **Framework:** Vitest
- **Environment:** Node (no jsdom)
- **Coverage:** V8 with `@vitest/coverage-v8`

### Running Tests

```bash
# Run all tests once
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with UI
npm run test:ui

# Generate coverage report
npm run test:coverage
```

### Coverage Thresholds

Target minimum coverage: 80%

- Branches: 80%
- Functions: 80%
- Lines: 80%
- Statements: 80%

### Test Organization

```
src/
├── hooks/
│   └── useBudgetCalculation.test.ts
├── components/
│   └── **/*.test.tsx
└── utils/
    └── **/*.test.ts
```

### Writing Tests

**Unit Tests (Node Environment):**
Since tests run in node environment (not jsdom), test pure logic directly:

```typescript
import { describe, it, expect } from 'vitest';
import { calculateAreaAndPerimeterFromCells } from './useBudgetCalculation';

describe('Budget Calculation', () => {
  it('calculates floor area from cells', () => {
    const cells = new Map([
      ['0,0', { type: 'floor' }],
      ['0,1', { type: 'floor' }],
    ]);
    const result = calculateAreaAndPerimeterFromCells(cells, 10, 10);
    expect(result.floorArea).toBe(2);
  });
});
```

---

## Code Style Guidelines

### TypeScript Best Practices

1. **Explicit Type Annotations for Reassigned Variables**
   ```typescript
   // Bad - infers literal type
   let hoverColor = colors.primary;

   // Good - explicit string type
   let hoverColor: string = colors.primary;
   ```

2. **Unused Parameters**
   ```typescript
   // Prefix with underscore
   function calculate(items: Item[], _pageIndex: number): number {
     return items.length;
   }
   ```

3. **Remove Unused Imports**
   - Always clean up imports before committing
   - ESLint will catch these

### React Patterns

1. **Use `React.memo`** for expensive components
2. **Lazy load** heavy components (3D Scene)
3. **Debounce** expensive handlers

### File Naming

- Components: `PascalCase.tsx`
- Hooks: `camelCase.ts`
- Utilities: `camelCase.ts`
- Stores: `camelCase.ts`
- Tests: `*.test.ts` or `*.test.tsx`

---

## Project Structure

```
src/
├── components/
│   ├── canvas/          # 3D scene (Three.js + R3F)
│   ├── ui/              # UI components
│   └── error/           # Error handling
├── stores/              # Zustand state management
├── hooks/               # Custom React hooks
├── constants/           # Configuration data
├── utils/               # Utility functions
├── types/               # TypeScript types
├── App.tsx              # Root component
├── main.tsx             # Entry point
└── vite-env.d.ts        # Vite type declarations
```

### Key Directories

| Directory | Purpose |
|-----------|---------|
| `stores/` | Zustand stores with persist middleware |
| `hooks/` | Custom hooks for budget, gestures, etc. |
| `constants/` | Furniture, materials, pricing, challenges |
| `utils/` | Save/load, sound, export utilities |

---

## Common Issues

### Build Errors

**Issue:** `Cannot find module '@/components/...'`

**Solution:** Check `vite.config.ts` for path aliases. Import should match:
```typescript
import { Component } from '@/components/...';
```

### TypeScript Errors

**Issue:** Implicit `any` type errors

**Solution:** Add explicit type annotation:
```typescript
const data: MyType = fetchData();
```

### Test Failures

**Issue:** Test fails with "ReferenceError: React is not defined"

**Solution:** Tests run in node environment. Test pure logic, not JSX:
```typescript
// Test the calculation logic, not the component render
import { calculateCost } from './budgetUtil';
```

### Development Server Issues

**Issue:** Port 5173 already in use

**Solution:** Vite will automatically find next available port (5174, 5175, etc.)

### State Not Persisting

**Issue:** Changes lost on refresh

**Solution:** Zustand stores use `localStorage`. Check:
1. Browser has localStorage enabled
2. Store configured with `persist` middleware
3. No private/incognito mode

---

## Environment Variables

This project does not require environment variables for local development. All features run client-side with:
- No API keys required
- No backend services
- Pure browser-based functionality

---

## Getting Help

1. Check existing issues in the repository
2. Review research docs in `/docs` folder
3. Consult `ROADMAP.md` for planned features
4. Check `CLAUDE.md` for project-specific guidelines

---

## Design System Reference

The app uses "Modern Ecological Architect" aesthetic:

- **Primary:** Deep Moss Green
- **Accent:** Terracotta
- **Surface:** Frosted Cream
- **Display Font:** Fraunces
- **Body Font:** Urbanist
- **Style:** Glassmorphism with organic shapes

See `CLAUDE.md` for full design system details.
