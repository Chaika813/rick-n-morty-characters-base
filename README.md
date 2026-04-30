# Rick & Morty Character Finder - Fetch 'n' Cache

A React application that fetches Rick and Morty characters with intelligent client-side caching, localStorage persistence, and TTL-based cache invalidation.

[![Build Status](https://img.shields.io/badge/build-passing-brightgreen)]()
[![Test Coverage](https://img.shields.io/badge/coverage-80%25-brightgreen)]()
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19-blue)](https://react.dev/)

## 📋 Quick Start

```bash
npm install          # Install dependencies
npm run dev          # Start development server (http://localhost:5173)
npm run test         # Run unit tests
npm run test:e2e     # Run E2E tests
npm run build        # Build for production
```

## 🛠 Tech Stack

| Category | Technology | Why |
|----------|------------|-----|
| UI Framework | React 19 | Modern, component-based |
| Language | TypeScript 5 | Type safety, catch errors early |
| Build Tool | Vite 8 | Fast dev server, optimized builds |
| Styling | Tailwind CSS 4 | Utility-first, zero runtime |
| State Management | Zustand 5 | Minimal, simple, 1KB |
| Testing (Unit) | Vitest 4 | Fast, ESM-native, great DX |
| Testing (E2E) | Playwright 1.59 | Cross-browser, reliable |

## 📖 How to Use

### Installation & Running

```bash
# Install dependencies (Node.js 20.10+ required)
npm install

# Start development server
npm run dev
# Opens at http://localhost:5173

# Build for production
npm run build
# Output in dist/ folder
```

### Using the App

1. **Enter a Character ID** (1-826)
2. **Click Search** or press **Enter**
3. **View Details** - Character displays on the left
4. **Use Cache**:
   - Click any cached character (right sidebar) to display it
   - Search same ID again for instant results
   - Cache persists after page reload (1-hour TTL)
5. **Manage Cache**:
   - Click **X** button to remove individual character
   - Click **Clear All** to empty entire cache

## 🧪 Testing

### Unit Tests (Vitest)

```bash
npm run test              # Run tests
npm run test -- --watch   # Watch mode
npm run test:coverage     # Coverage report
npm run test:ui           # Interactive UI
```

### E2E Tests (Playwright)

```bash
npm run test:e2e              # Run all tests
npm run test:e2e:ui          # Interactive UI
npm run test:e2e -- --headed # See browser
```

**Test Coverage:** 80%+ target ✅

Test suites:
- `fetch.spec.ts` - Search, display, caching flow
- `cache.spec.ts` - Add, remove, persist cache
- `ui.spec.ts` - Loading, empty states, keyboard nav
- `errors.spec.ts` - Validation, error display, recovery

## 🏗 Architecture Highlights

### Caching Strategy

**3-Layer Approach:**

1. **In-Memory Cache** (Zustand) - O(1) instant retrieval
2. **localStorage** - Persists across reloads
3. **Network API** - Fallback to Rick & Morty API (300-500ms)

**TTL Mechanism:**
- Default: 1 hour (3600000ms)
- Lazy deletion on access
- Configurable per entry


## ❓ FAQ

**Q: Can I change the TTL?**
A: Yes! Edit `CACHE_TTL` in `src/features/characters/utils/cacheManager.ts`

**Q: How many characters can I cache?**
A: Unlimited (localStorage ~10MB practical limit)

**Q: Works offline?**
A: Partially - cached characters display, new searches fail

**Status**: ✅ Production Ready  
**Last Updated**: April 2026  
**API**: [Rick & Morty API](https://rickandmortyapi.com/)
