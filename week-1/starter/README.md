# Week 1: React Basics — Starter

Welcome to **ShopperHolic**, a modern ecommerce app! This week you'll learn the fundamentals of React by building out the UI components for this store.

## Prerequisites

Before starting, make sure you have:

- **Node.js 18+** installed → [Download here](https://nodejs.org)
- **npm** (comes with Node.js)
- A code editor (**VS Code** recommended)
- Basic knowledge of HTML, CSS, and JavaScript

## Getting Started

```bash
# 1. Navigate to this folder
cd week-1/starter

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev

# 4. Open http://localhost:5173 in your browser
```

## What You'll Learn

| Concept | Where You'll Use It |
|---|---|
| Components & JSX | `AnnouncementBar`, `Footer` |
| Props | `CategoryCard`, `ProductCard`, `ProductGrid` |
| Lists & Keys | `Header` (nav), `ProductGrid`, `ValueProps` |
| Conditional Rendering | `ProductCard` (badges), `ProductDetail` |
| `useState` Hook | `ProductsPage` (filters), `ProductDetail` (selections) |
| Event Handling | Filter buttons, quantity controls, color/size pickers |
| Component Composition | `HomePage` (assembling all sections) |
| React Router | Navigation between pages, `useParams` |

## File Structure

```
src/
├── App.jsx              ✅ PROVIDED — App shell with routes
├── App.css              ✅ PROVIDED — All styles (don't modify)
├── main.jsx             ✅ PROVIDED — Entry point
├── data/
│   └── products.js      ✅ PROVIDED — Product data
└── components/
    ├── AnnouncementBar.jsx   📝 TODO #1  — Your first component
    ├── Header.jsx            📝 TODO #2  — Navigation & lists
    ├── Hero.jsx              📝 TODO #3  — Hero banner layout
    ├── CategoryCard.jsx      📝 TODO #4  — Props & dynamic styles
    ├── ProductCard.jsx       📝 TODO #5  — Conditional rendering
    ├── ProductGrid.jsx       📝 TODO #6  — Rendering lists
    ├── ValueProps.jsx        📝 TODO #7  — Data import & mapping
    ├── Footer.jsx            📝 TODO #8  — Complex layout
    ├── HomePage.jsx          📝 TODO #9  — Component composition
    ├── ProductsPage.jsx      📝 TODO #10 — useState & filtering
    └── ProductDetail.jsx     📝 TODO #11 — Multiple state & events
```

## Build Order

Complete the components in this order (each builds on what you've learned):

1. **AnnouncementBar** — Create your first component, return JSX, export it
2. **Header** — Render a list of nav links using `.map()` and keys
3. **Hero** — Build a complex JSX layout with nested elements
4. **CategoryCard** — Accept and use props, dynamic inline styles
5. **ProductCard** — Conditional rendering with `&&` and ternary operators
6. **ProductGrid** — Render a list of components, pass props down
7. **ValueProps** — Import data and map over an array of objects
8. **Footer** — Practice building a large component
9. **HomePage** — Compose all components together, pass data as props
10. **ProductsPage** — Use `useState` for filtering, conditional classes
11. **ProductDetail** — Multiple `useState` hooks, event handlers, `useParams`

## How to Work Through the TODOs

Each component file has:
- A description of what the component does
- Learning goals for that component
- Step-by-step TODO comments with hints
- A placeholder that renders so the app doesn't break

Read the comments carefully, then replace the placeholder with your implementation.

## Design Reference

The app uses:
- **Bodoni Moda** (serif) for headings
- **Outfit** (sans-serif) for body text
- **Olive green** `#565E36` as primary color
- **Coral** `#E8654A` as accent color
- **Remixicon** for icons (e.g., `ri-heart-3-line`)

## Need Help?

- Check the `../solution/` folder for the complete implementation
- React docs: https://react.dev
- React Router docs: https://reactrouter.com
