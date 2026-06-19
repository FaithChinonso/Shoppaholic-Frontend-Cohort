# ShopperHolic — React Mentorship Project

A 2-week hands-on React course built around a real ecommerce app. Students build out the **ShopperHolic** storefront — a premium fashion ecommerce site — learning React fundamentals in Week 1 and API integration in Week 2.

## Project Structure

```
ShopperHolic/
├── week-1/
│   ├── starter/     ← Students work here (has TODO instructions)
│   └── solution/    ← Answer key (fully implemented)
├── week-2/
│   ├── starter/     ← Students work here (builds on Week 1)
│   └── solution/    ← Answer key (fully implemented)
└── README.md        ← You are here
```

Each week has a **starter** folder (with guided TODO comments) and a **solution** folder (the complete working app).

---

## Week 1: React Basics

**Focus:** Components, JSX, Props, State, Events, Lists, Conditional Rendering

Students build the storefront UI from scratch using provided CSS and product data.

| # | Component | Concepts Taught |
|---|-----------|----------------|
| 1 | AnnouncementBar | Creating components, JSX, exports |
| 2 | Header | Lists with `.map()`, keys, Link |
| 3 | Hero | Complex JSX layouts, nesting |
| 4 | CategoryCard | Props, destructuring, dynamic styles |
| 5 | ProductCard | Conditional rendering (`&&`, ternary) |
| 6 | ProductGrid | Rendering lists of components |
| 7 | ValueProps | Importing data, mapping objects |
| 8 | Footer | Large component structure |
| 9 | HomePage | Component composition |
| 10 | ProductsPage | `useState`, array filtering |
| 11 | ProductDetail | Multiple state, `useParams`, events |

### Running Week 1

```bash
cd week-1/starter   # or week-1/solution
npm install
npm run dev
```

---

## Week 2: API Integration

**Focus:** useEffect, Data Fetching, Custom Hooks, Context API, Cart Management

Students connect the app to a mock REST API (json-server) and build a full shopping cart with Context.

| # | File | Concepts Taught |
|---|------|----------------|
| 1 | services/api.js | `fetch()`, `async/await`, error handling |
| 2 | hooks/useProducts.js | Custom hooks, `useEffect`, dependency arrays |
| 3 | hooks/useProduct.js | Parameterized hooks, re-fetching on change |
| 4 | context/CartContext.jsx | `createContext`, Provider pattern, `useContext` |
| 5 | Header | Using context (cart badge) |
| 6 | ProductCard | Context for quick-add |
| 7 | HomePage | Refactor: hooks + loading/error states |
| 8 | ProductsPage | Same refactor pattern |
| 9 | ProductDetail | Hooks + context + add to cart |
| 10 | CartPage | Full cart UI from scratch |
| 11 | Toast | Conditional rendering from context |

### Running Week 2

```bash
cd week-2/starter   # or week-2/solution
npm install
npm run dev         # Starts both Vite + json-server API
```

---

## Prerequisites

- **Node.js 18+** — [Download](https://nodejs.org)
- **npm** (included with Node.js)
- **VS Code** (recommended editor)
- Basic HTML, CSS, and JavaScript knowledge

## Tech Stack

- **React 18** with Vite
- **React Router v6** for navigation
- **json-server** (Week 2) for mock REST API
- **Remixicon** for icons
- **Google Fonts** — Bodoni Moda + Outfit

## Design

The app follows a cohesive design system:
- **Olive** (`#565E36`) primary color
- **Coral** (`#E8654A`) accent color
- **Bodoni Moda** serif for headings
- **Outfit** sans-serif for body text
- Warm cream backgrounds, pill-shaped buttons, 4px card radius

## Tips for Mentors

1. Have students work through components **in order** — each builds on the previous
2. Encourage reading the TODO comments carefully before coding
3. Use the solution folder as reference but try to guide students toward answers first
4. Week 1 focuses on **reading and understanding** existing code + building new components
5. Week 2 introduces **architectural patterns** (hooks, context) — take extra time to explain *why*
