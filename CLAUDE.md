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
function calculate(cells: string[], _gridWidth: number): number { }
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
