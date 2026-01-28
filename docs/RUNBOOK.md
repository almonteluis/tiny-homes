# Deployment Runbook

**Last Updated:** 2026-01-28

This runbook covers deployment procedures, monitoring, common issues, and rollback processes for the Tiny Homes application.

---

## Table of Contents

- [Deployment Overview](#deployment-overview)
- [Pre-Deployment Checklist](#pre-deployment-checklist)
- [Deployment Procedures](#deployment-procedures)
- [Monitoring](#monitoring)
- [Common Issues and Fixes](#common-issues-and-fixes)
- [Rollback Procedures](#rollback-procedures)

---

## Deployment Overview

### Architecture

- **Type:** Static Single Page Application (SPA)
- **Hosting:** Vercel (recommended) or any static host
- **Build Tool:** Vite 6.x
- **Runtime:** Client-side only (no server required)

### Deployment Flow

```
git push → CI/CD pipeline → Vite build → Deploy to production
```

---

## Pre-Deployment Checklist

### 1. Code Quality

- [ ] All tests passing: `npm test`
- [ ] Type check clean: `npx tsc --noEmit`
- [ ] Lint clean: `npm run lint`
- [ ] Build successful: `npm run build`

### 2. Feature Validation

- [ ] Core user flows working (design, save/load, budget)
- [ ] Mobile responsive at key breakpoints
- [ ] 3D Scene loads without errors
- [ ] All gamification features functional

### 3. Performance

- [ ] Build size under 2MB (gzipped)
- [ ] First Contentful Paint < 2s
- [ ] Time to Interactive < 4s
- [ ] Lighthouse score > 90

### 4. Browser Testing

- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Mobile Safari (iOS)
- [ ] Chrome Mobile (Android)

---

## Deployment Procedures

### Vercel Deployment (Recommended)

#### Initial Setup

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy project
vercel
```

#### Automatic Deployment

Connect your Git repository to Vercel:

1. Go to [vercel.com](https://vercel.com)
2. Import your repository
3. Configure build settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`

Vercel automatically deploys on push to `main`.

#### Manual Deployment

```bash
# Deploy to preview URL
vercel

# Deploy to production
vercel --prod
```

### Netlify Deployment

#### Build Settings

- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Node version:** 18

#### Deploy Script

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

### Static File Hosting (GitHub Pages, S3, etc.)

```bash
# Build for production
npm run build

# The dist/ folder contains all static files
# Upload dist/ contents to your host
```

**Note:** For GitHub Pages, update `base` path in `vite.config.ts`:
```typescript
base: '/your-repo-name/',
```

---

## Monitoring

### Key Metrics

| Metric | Target | Alert Threshold |
|--------|--------|-----------------|
| Build Size | < 2MB | > 2.5MB |
| First Load JS | < 500KB | > 700KB |
| Lighthouse Performance | > 90 | < 85 |
| Lighthouse Accessibility | > 95 | < 90 |
| Error Rate | < 0.1% | > 1% |

### Monitoring Tools

#### Vercel Analytics

Built-in analytics for:
- Page views
- Core Web Vitals
- Build times
- Deployment status

#### Web Vitals

```typescript
// Add to main.tsx for production monitoring
if (import.meta.env.PROD) {
  reportWebVitals((metric) => {
    // Send to analytics
    console.log(metric);
  });
}
```

#### Error Tracking

```typescript
// src/utils/errorLogger.ts
// Existing error logger captures:
// - Component errors
// - Hook errors
// - Utility function errors
// Check localStorage for 'error-logs'
```

### Health Checks

#### Pre-Deployment Health Check

```bash
# Run full test suite
npm run test:coverage

# Check build output size
du -sh dist/

# Verify index.html exists
ls -la dist/index.html
```

#### Post-Deployment Smoke Test

1. Visit production URL
2. Open DevTools Console (check for errors)
3. Test core flows:
   - Draw wall/floor
   - Add furniture
   - Check budget updates
   - Save design
   - Load design
4. Test on mobile viewport

---

## Common Issues and Fixes

### Build Failures

#### Issue: TypeScript Errors

```
error TS2345: Argument of type 'string' is not assignable...
```

**Fix:**
```bash
# Check locally first
npx tsc --noEmit

# Fix type errors, then push
```

#### Issue: Memory Limit Exceeded

```
FATAL ERROR: Reached heap limit
```

**Fix:**
```bash
# Increase Node memory
NODE_OPTIONS="--max-old-space-size=8192" npm run build
```

#### Issue: Module Resolution Failed

```
Error: Cannot find module '@/components/...'
```

**Fix:** Check `vite.config.ts` has correct alias:
```typescript
resolve: {
  alias: {
    '@': '/src',
  },
},
```

### Runtime Errors

#### Issue: White Screen on Load

**Symptoms:** Blank page, no errors in console

**Possible Causes:**
1. JavaScript error before React mounts
2. Missing `dist/index.html`
3. Incorrect base path

**Fix:**
```bash
# Check dist/index.html exists
cat dist/index.html

# Rebuild if missing
npm run build
```

#### Issue: 3D Scene Not Loading

**Symptoms:** Grid appears, but 3D scene missing

**Fix:**
1. Check browser console for WebGL errors
2. Verify Three.js bundles loaded
3. Check `Scene.tsx` lazy import working

#### Issue: State Not Persisting

**Symptoms:** Design lost on refresh

**Fix:**
1. Check browser localStorage enabled
2. Verify `localStorage.quota` not exceeded
3. Check store `persist` middleware configured

### Performance Issues

#### Issue: Slow Initial Load

**Diagnosis:**
```bash
# Analyze bundle
npm run build
# Check dist/assets/*.js file sizes
```

**Fix:**
1. Enable code splitting (already done for Scene)
2. Compress assets (Vite does by default)
3. Lazy load more components

#### Issue: Lag During Drawing

**Symptoms:** Delay when drawing walls/floors

**Fix:**
1. Debounce cell updates
2. Use `React.memo` for Grid cells
3. Reduce particle effects count

---

## Rollback Procedures

### Vercel Rollback

#### Via Dashboard

1. Go to [vercel.com/dashboard](https://vercel.com/dashboard)
2. Select project
3. Go to Deployments
4. Click "..." on previous deployment
5. Click "Promote to Production"

#### Via CLI

```bash
# List recent deployments
vercel ls

# Rollback to specific deployment URL
vercel --promote --to <deployment-url>
```

### Git Rollback

```bash
# Revert last commit
git revert HEAD

# Or reset to previous commit (use with caution)
git reset --hard HEAD~1
git push origin main --force

# Redeploy
vercel --prod
```

### Emergency Rollback (5 minutes)

1. **Identify issue:** Check user reports/error logs
2. **Quick rollback:** Use Vercel dashboard to promote previous deployment
3. **Communicate:** Notify users of issue and fix timeline
4. **Fix:** Create hotfix branch
5. **Test:** Verify fix in preview
6. **Deploy:** Push hotfix to production

---

## Incident Response

### Severity Levels

| Severity | Description | Response Time |
|----------|-------------|---------------|
| P0 | Complete app outage | 15 minutes |
| P1 | Major feature broken | 1 hour |
| P2 | Minor feature broken | 4 hours |
| P3 | Cosmetic issue | 1 day |

### Escalation

1. **Detection:** Error rate spike or user report
2. **Assessment:** Determine severity level
3. **Action:** Rollback if P0, fix if P1+
4. **Communication:** Update status page/users
5. **Post-Mortem:** Document and prevent recurrence

---

## Maintenance

### Dependency Updates

```bash
# Check for outdated packages
npm outdated

# Update packages
npm update

# Update major versions (carefully)
npx npm-check-updates -u
npm install
```

### Regular Tasks

| Task | Frequency | Command |
|------|-----------|---------|
| Dependency update | Monthly | `npm update` |
| Security audit | Weekly | `npm audit` |
| Test suite | Every commit | `npm test` |
| Type check | Every commit | `npx tsc --noEmit` |
| Build verification | Before deploy | `npm run build` |

---

## Appendix

### Useful Commands

```bash
# Clean build artifacts
rm -rf dist node_modules/.vite

# Fresh install
rm -rf node_modules package-lock.json
npm install

# Debug build
npm run build -- --debug

# Preview production build locally
npm run preview
```

### File Size Budgets

| File Type | Budget | Current |
|-----------|--------|---------|
| index.html | < 5KB | ~3KB |
| main.js (gzipped) | < 500KB | ~400KB |
| Total JS (gzipped) | < 2MB | ~1.5MB |

### Contact

For deployment issues:
1. Check this runbook first
2. Review GitHub issues
3. Consult team/project owner
