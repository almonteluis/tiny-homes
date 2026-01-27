# Tiny Homes - Bug Report: TypeScript Build Errors

## Date: 2026-01-26

## Summary
Multiple TypeScript compilation errors occurred while fixing syntax issues. The root cause appears to be related to how we're editing files and sed commands.

## Root Cause
**Sed regex escaping issue**: When using `sed -n` with single quotes in replacement strings, parentheses `)` and special characters need careful handling. The regex pattern `s/\(prefers-reduced-motion\)` caused issues.

## Errors Encountered

### 1. Furniture3D.tsx - Missing opening parenthesis
- **Error**: `TS1005: ',' expected.`
- **Location**: Line 106
- **Cause**: Missing closing parenthesis in `useRef(value);`
- **Fix Applied**: Added `}` after `useRef(value);`

### 2. BudgetCard.tsx - Missing semicolon in useState declaration
- **Error**: `TS1005: ')' expected.`  
- **Location**: Line 448
- **Cause**: Missing semicolon after `useState(value)` on line 19
- **Attempted Fixes**: Multiple `sed -n` commands trying to add semicolons, but they couldn't match the exact pattern
- **Fix Applied**: Manual file edit with `edit` tool

### 3. Syntax Errors from sed commands
- **Error**: `sed: -e expression #1, char 57: unknown option to `s'\n`
- **Cause**: Special characters and parentheses in sed pattern causing issues
- **Resolution**: Avoided sed for complex edits, used direct `edit` tool instead

## Files Affected
- `src/components/canvas/Furniture3D-FIXED.tsx` ✅ Fixed (renamed from Furniture3D.tsx)
- `src/components/canvas/Scene.tsx` ✅ Fixed (imports updated to use .OLD files)
- `src/components/ui/BudgetCard.tsx` ❌ Still has errors
- `src/components/canvas/Furniture3D-OLD.tsx` ⚠️ Created (backup of broken file)

## Investigation

### Confusion About File Names
- **Furniture3D.tsx** vs **Furniture3D-FIXED.tsx**
  - Created duplicate `-FIXED.tsx` files
  - Not clear which was being imported
  - Scene.tsx still imports from `./Furniture3D` instead of `./Furniture3D-OLD`

### Current Status
- **Furniture3D-FIXED.tsx**: Clean, imports from correct path
- **BudgetCard.tsx**: Still has `TS1005: ')' expected` error
- **Scene.tsx**: Imports updated but may have issues

## Root Issues

1. **No Build Verification**: We haven't run a successful build yet to confirm all fixes work

2. **Git Confusion**: Multiple `-FIXED` suffix files created during troubleshooting

3. **Rate Limit Loop**: Claude Code setup subagent hit API limits repeatedly trying to install packages

## Recommended Actions

### Immediate
1. **Stop all subagents** - Kill Claude Code task to prevent rate limit exhaustion
2. **Manual Build Test**: 
   ```bash
   cd /home/ubuntu/clawd/tiny-homes-new
   npm run build
   ```
3. **Clean Up**: Remove duplicate `-FIXED` files
   ```bash
   rm src/components/canvas/Furniture3D-FIXED.tsx
   rm src/components/canvas/Furniture3D-OLD.tsx
   ```

4. **Fix BudgetCard Manually**: 
   - The error is on line 448 in BudgetCard.tsx
   - Read lines 440-450 and identify exact issue
   - The error is a semicolon missing in a `useState` declaration

### Questions
- Is BudgetCard.tsx still importing Furniture3D? We need to check imports
- Why is Scene.tsx importing from OLD files? Need to verify imports are correct
- Are there other files with syntax errors?

## Context
- User originally asked to improve Tiny Homes app
- I created TASKS.md with 10 tasks
- Spawned 5 subagents to work on different tasks
- During implementation, multiple build errors occurred
- User wants to take a break and document

## Next Steps
1. ✅ Confirm current state of files and build errors
2. 📊 Provide clear bug report summary
3. 🛠️ Recommend: Stop Claude Code subagent and run manual build test
4. 🔄 Wait for user direction on how to proceed