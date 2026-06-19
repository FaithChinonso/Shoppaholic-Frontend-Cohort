# Week 2: API Integration — Starter

Building on Week 1's React fundamentals, this week you'll connect your ShopperHolic app to a real API and add cart functionality.

## Prerequisites

- Completed Week 1 (comfortable with components, props, state)
- Week 1's `solution/` folder if you need reference

## Getting Started

```bash
# 1. Navigate to this folder
cd week-2/starter

# 2. Install dependencies
npm install

# 3. Start the dev server (runs BOTH Vite and json-server)
npm run dev

# 4. Open http://localhost:5173 in your browser
# 5. The API is available at http://localhost:3001/products
```

### About json-server

We use **json-server** to simulate a REST API from the `db.json` file. It gives us:
- `GET /products` — all products
- `GET /products/:id` — single product
- `GET /products?category=Women` — filtered products

Try visiting `http://localhost:3001/products` in your browser to see the raw JSON!

## What You'll Learn

| Concept | Where You'll Use It |
|---|---|
| `useEffect` | Custom hooks (data fetching on mount) |
| `fetch()` API | `services/api.js` |
| `async/await` | API service functions |
| Custom Hooks | `useProducts`, `useProduct` |
| Loading States | HomePage, ProductsPage, ProductDetail |
| Error Handling | API errors → UI feedback |
| Context API | `CartContext` (global cart state) |
| `createContext` / `useContext` | CartProvider, useCart |
| Complex State | Cart operations (add, remove, update qty) |

## File Structure

```
src/
├── App.jsx              ✅ PROVIDED — Routes (needs CartProvider wrapper)
├── App.css              ✅ PROVIDED — All styles including cart/checkout
├── main.jsx             ✅ PROVIDED — Entry point
├── services/
│   └── api.js           📝 TODO #1  — API fetch functions
├── hooks/
│   ├── useProducts.js   📝 TODO #2  — Custom hook for all products
│   └── useProduct.js    📝 TODO #3  — Custom hook for single product
├── context/
│   └── CartContext.jsx  📝 TODO #4  — Cart context + provider + hook
├── components/
│   ├── AnnouncementBar  ✅ FROM WEEK 1
│   ├── Hero             ✅ FROM WEEK 1
│   ├── CategoryCard     ✅ FROM WEEK 1
│   ├── ProductGrid      ✅ FROM WEEK 1
│   ├── ValueProps       ✅ FROM WEEK 1
│   ├── Footer           ✅ FROM WEEK 1
│   ├── Header.jsx       📝 TODO #5  — Add cart badge from context
│   ├── ProductCard.jsx  📝 TODO #6  — Add quick-add with context
│   ├── HomePage.jsx     📝 TODO #7  — Refactor to use useProducts hook
│   ├── ProductsPage.jsx 📝 TODO #8  — Refactor to use useProducts hook
│   ├── ProductDetail.jsx📝 TODO #9  — Use hooks + cart context
│   ├── CartPage.jsx     📝 TODO #10 — Build cart page from scratch
│   ├── Toast.jsx        📝 TODO #11 — Toast notification
│   └── OrderConfirmation✅ PROVIDED
└── db.json              ✅ PROVIDED — json-server database
```

## Build Order

1. **api.js** — Create fetch functions (the foundation)
2. **useProducts.js** — Custom hook with useEffect
3. **useProduct.js** — Single-product hook
4. **CartContext.jsx** — Cart context, provider, and useCart hook
5. **App.jsx** — Wrap with CartProvider
6. **Header.jsx** — Add cart count badge
7. **ProductCard.jsx** — Add quick-add functionality
8. **HomePage.jsx** — Refactor to use useProducts hook
9. **ProductsPage.jsx** — Same refactor
10. **ProductDetail.jsx** — Use both hooks + cart context
11. **CartPage.jsx** — Build the full cart experience
12. **Toast.jsx** — Add toast notifications

## Need Help?

- Check the `../solution/` folder for the complete implementation
- React docs on useEffect: https://react.dev/reference/react/useEffect
- React docs on Context: https://react.dev/learn/passing-data-deeply-with-context
