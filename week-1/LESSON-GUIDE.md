# Week 1 — Lesson Guide: Introduction to React

> **Audience:** JavaScript developers picking up React for the first time
> **Duration:** ~2–3 hours (with hands-on practice)
> **Goal:** By the end of this lesson, students should be able to create a React project, understand its file structure, and know the core concepts before diving into building components.

---

## Part 1: What is React and Why Use It?

### The Problem React Solves

In vanilla JavaScript, you've probably done something like this:

```js
// Vanilla JS — manually updating the DOM
document.getElementById('count').textContent = count;
document.getElementById('items').innerHTML = items.map(i => `<li>${i}</li>`).join('');
```

This works, but as your app grows:
- You're manually tracking what changed and what needs updating
- Your code mixes logic, data, and DOM manipulation
- Reusing UI patterns means copy-pasting HTML strings

**React's answer:** You describe *what* the UI should look like for any given data, and React figures out *how* to update the DOM efficiently.

```jsx
// React — declare what the UI looks like
function Counter({ count }) {
  return <p>Count: {count}</p>;
}
```

### Key Mental Shift from Vanilla JS

| Vanilla JS | React |
|---|---|
| You tell the browser *how* to update (imperative) | You describe *what* to show (declarative) |
| Directly manipulate the DOM | React updates the DOM for you |
| State scattered in DOM elements | State lives in JavaScript variables |
| Pages built in HTML files | UI built in JavaScript with JSX |
| Reuse via copy-paste or template literals | Reuse via components |

---

## Part 2: Setting Up — Creating a React App

### Prerequisites

Make sure these are installed. Open your terminal and run:

```bash
# Check Node.js (need v18 or higher)
node --version

# Check npm (comes with Node)
npm --version
```

If not installed, download from [nodejs.org](https://nodejs.org) — choose the **LTS** version.

### Method 1: Vite (Recommended — What We'll Use)

**Vite** (pronounced "veet") is the modern standard. It's fast, lightweight, and has zero bloat.

```bash
# Create a new project
npm create vite@latest my-app -- --template react

# Navigate into it
cd my-app

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open `http://localhost:5173` — you should see the Vite + React starter page.

**Why Vite?**
- Instant server start (no waiting)
- Lightning-fast hot reload (changes appear immediately)
- Small output bundles
- Simple configuration

### Method 2: Create React App (CRA) — Legacy

You'll see this in older tutorials. It still works but is **no longer recommended** by the React team.

```bash
npx create-react-app my-app
cd my-app
npm start
```

**Why not CRA?**
- Slow to start and rebuild
- Bloated with hidden configuration
- No longer actively maintained
- Uses Webpack under the hood (heavier than Vite)

> **Rule of thumb:** If you see a tutorial using `create-react-app`, the code still applies — just use Vite instead for setup.

### Method 3: Next.js (Framework)

For production apps, you'll often see **Next.js** — a React *framework* that adds routing, server-side rendering, and more.

```bash
npx create-next-app@latest my-app
cd my-app
npm run dev
```

**When to use Next.js:**
- Building a full website or web app for production
- You need SEO (server-side rendering)
- You want file-based routing built in

**When NOT to use it (like now):**
- Learning React fundamentals — too much magic happening behind the scenes
- We want to understand React itself before adding a framework on top

### Quick Comparison

| | Vite | CRA | Next.js |
|---|---|---|---|
| Speed | Very fast | Slow | Fast |
| Learning curve | Low | Low | Medium |
| Best for | Learning + production | Legacy projects | Full production apps |
| Server rendering | No | No | Yes |
| Our choice | **Yes** | No | Week 3+ maybe |

---

## Part 3: Understanding the Project Structure

After creating a Vite + React project, here's what you get:

```
my-app/
├── node_modules/        ← Installed packages (don't touch)
├── public/              ← Static files (favicon, images)
├── src/                 ← YOUR CODE LIVES HERE
│   ├── App.css          ← Styles for App component
│   ├── App.jsx          ← Main App component
│   ├── index.css        ← Global styles
│   └── main.jsx         ← Entry point (mounts React to the DOM)
├── index.html           ← The single HTML page
├── package.json         ← Project config + dependencies
└── vite.config.js       ← Vite configuration
```

### The Files That Matter

**`index.html`** — The one and only HTML file. React is a **Single Page Application (SPA)** — everything renders inside `<div id="root">`.

```html
<body>
  <div id="root"></div>
  <script type="module" src="/src/main.jsx"></script>
</body>
```

**`src/main.jsx`** — The JavaScript entry point. This is where React starts:

```jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

What this does:
1. Finds the `<div id="root">` in index.html
2. Creates a React root there
3. Renders the `<App />` component inside it

**`src/App.jsx`** — Your main component. This is where you start building.

**`package.json`** — Lists your dependencies and scripts. Key scripts:
- `npm run dev` — Start development server
- `npm run build` — Build for production
- `npm run preview` — Preview the production build

### File Extensions: `.js` vs `.jsx`

| Extension | Use when |
|---|---|
| `.js` | Pure JavaScript (utilities, data, configs) |
| `.jsx` | Files that contain JSX (HTML-like syntax in JS) |

Vite handles both, but using `.jsx` makes it clear which files contain UI code.

---

## Part 4: Core Concepts Overview

Before building components, let's understand the building blocks.

### 4.1 — JSX (JavaScript + XML)

JSX looks like HTML but lives inside JavaScript. It's the syntax React uses to describe UI.

```jsx
// This is JSX
const element = <h1>Hello, world!</h1>;

// It compiles to this JavaScript (you never write this directly)
const element = React.createElement('h1', null, 'Hello, world!');
```

**Key JSX Rules:**

```jsx
// 1. Use className instead of class
<div className="container">...</div>

// 2. Close all tags (even self-closing ones)
<img src="photo.jpg" />    // ✅
<img src="photo.jpg">      // ❌

// 3. Use curly braces {} for JavaScript expressions
const name = "Faith";
<h1>Hello, {name}!</h1>           // Variables
<p>{2 + 2}</p>                     // Expressions
<p>{isLoggedIn ? "Yes" : "No"}</p> // Ternary

// 4. Must return ONE parent element
// ❌ This breaks:
return (
  <h1>Title</h1>
  <p>Text</p>
);

// ✅ Wrap in a parent:
return (
  <div>
    <h1>Title</h1>
    <p>Text</p>
  </div>
);

// ✅ Or use a Fragment (no extra DOM element):
return (
  <>
    <h1>Title</h1>
    <p>Text</p>
  </>
);

// 5. Inline styles use objects with camelCase
<div style={{ backgroundColor: 'red', fontSize: '16px' }}>
```

### 4.2 — Components

A component is a **JavaScript function that returns JSX**. That's it.

```jsx
// This is a component
function Greeting() {
  return <h1>Hello!</h1>;
}

// Use it like an HTML tag
<Greeting />
```

**Rules for components:**
- Name must start with a **capital letter** (`Greeting`, not `greeting`)
- Must return JSX (or `null`)
- One component per file (convention, not required)

**Your vanilla JS equivalent:**

```js
// Vanilla JS
function createGreeting() {
  const h1 = document.createElement('h1');
  h1.textContent = 'Hello!';
  return h1;
}
document.body.appendChild(createGreeting());

// React — so much cleaner
function Greeting() {
  return <h1>Hello!</h1>;
}
```

### 4.3 — Props (Like Function Arguments)

Props pass data from a parent component to a child. Think of them as function parameters.

```jsx
// Define a component that accepts props
function ProductCard({ name, price }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>${price}</p>
    </div>
  );
}

// Use it and pass data
<ProductCard name="Tailored Blazer" price={248} />
<ProductCard name="Silk Dress" price={198} />
```

**Your JS equivalent:**

```js
// Vanilla JS
function createProductCard(name, price) {
  return `<div><h2>${name}</h2><p>$${price}</p></div>`;
}
```

**Prop rules:**
- Props are **read-only** — a child cannot modify them
- Strings use quotes: `name="Blazer"`
- Everything else uses curly braces: `price={248}`, `isNew={true}`, `onClick={handleClick}`

### 4.4 — State (useState)

State is data that **changes over time**. When state changes, React automatically re-renders the component.

```jsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  //      ↑        ↑              ↑
  //   current   setter      initial value
  //   value     function

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}
```

**Your JS equivalent:**

```js
// Vanilla JS
let count = 0;
function increment() {
  count++;
  document.getElementById('count').textContent = count; // Manual DOM update!
}
```

**Why useState instead of a regular variable?**

```jsx
// ❌ This doesn't work — React doesn't know the variable changed
function Counter() {
  let count = 0;
  return <button onClick={() => { count++; }}>Count: {count}</button>;
  // The screen never updates!
}

// ✅ useState tells React to re-render when the value changes
function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>Count: {count}</button>;
  // React sees the state change and updates the screen
}
```

### 4.5 — Rendering Lists

Use `.map()` to render arrays — you already know this from vanilla JS!

```jsx
const items = ['Blazer', 'Dress', 'Trouser'];

function ProductList() {
  return (
    <ul>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
```

**The `key` prop:** React needs a unique `key` on each list item to efficiently track which items changed. Use an ID or unique value — **not** the array index (unless the list never reorders).

```jsx
// ✅ Good — unique ID
{products.map(product => (
  <ProductCard key={product.id} product={product} />
))}

// ⚠️ Avoid — index can cause bugs with reordering
{products.map((product, index) => (
  <ProductCard key={index} product={product} />
))}
```

### 4.6 — Conditional Rendering

Three patterns you'll use constantly:

```jsx
// 1. && operator — show something OR nothing
{isNew && <span className="badge">New</span>}

// 2. Ternary — show one thing OR another
{isOnSale ? <span>Sale!</span> : <span>Full price</span>}

// 3. Early return — skip rendering entirely
function ProductCard({ product }) {
  if (!product) return null;
  return <div>{product.name}</div>;
}
```

### 4.7 — Handling Events

Similar to vanilla JS, but with camelCase and JSX:

```jsx
// Vanilla JS
button.addEventListener('click', handleClick);

// React
<button onClick={handleClick}>Click me</button>
```

```jsx
// Common event handlers
<button onClick={() => setCount(count + 1)}>Click</button>
<input onChange={(e) => setQuery(e.target.value)} />
<form onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
```

**Common mistake:**

```jsx
// ❌ This calls the function immediately during render
<button onClick={handleClick()}>Click</button>

// ✅ Pass the function reference — it's called when clicked
<button onClick={handleClick}>Click</button>

// ✅ If you need to pass arguments, wrap in an arrow function
<button onClick={() => handleClick(id)}>Click</button>
```

---

## Part 5: Hands-On — Let's Build!

### Exercise 1: From Scratch (5 minutes)

Create a brand new Vite project and make sure it runs:

```bash
npm create vite@latest hello-react -- --template react
cd hello-react
npm install
npm run dev
```

Open `src/App.jsx`, delete everything inside, and replace with:

```jsx
function App() {
  return (
    <div>
      <h1>Hello React!</h1>
      <p>I just built my first React app.</p>
    </div>
  );
}

export default App;
```

Save the file — the browser should update instantly (hot reload).

### Exercise 2: Your First Component (5 minutes)

Create a new file `src/Greeting.jsx`:

```jsx
function Greeting({ name }) {
  return <h2>Welcome, {name}!</h2>;
}

export default Greeting;
```

Import and use it in `App.jsx`:

```jsx
import Greeting from './Greeting';

function App() {
  return (
    <div>
      <h1>Hello React!</h1>
      <Greeting name="Faith" />
      <Greeting name="Student" />
    </div>
  );
}

export default App;
```

### Exercise 3: State + Events (5 minutes)

Add a counter to `App.jsx`:

```jsx
import { useState } from 'react';
import Greeting from './Greeting';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <Greeting name="Faith" />
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>Click me</button>
    </div>
  );
}

export default App;
```

---

## Part 6: Project Organization (Best Practices)

As your app grows, organize files by feature:

```
src/
├── components/          ← Reusable UI components
│   ├── Header.jsx
│   ├── ProductCard.jsx
│   └── Footer.jsx
├── data/                ← Static data, constants
│   └── products.js
├── assets/              ← Images, fonts
├── App.jsx              ← Main app component
├── App.css              ← Styles
└── main.jsx             ← Entry point
```

**Week 2 adds:**

```
src/
├── components/          ← UI components
├── hooks/               ← Custom hooks (useProducts, etc.)
├── context/             ← React Context (global state)
├── services/            ← API calls
└── data/                ← Static data
```

**Naming conventions:**
- Components: `PascalCase` — `ProductCard.jsx`, `Header.jsx`
- Hooks: `camelCase` starting with `use` — `useProducts.js`
- Utilities/data: `camelCase` — `products.js`, `formatPrice.js`
- CSS: Match the component — `App.css` or `ProductCard.module.css`

---

## Part 7: Common Beginner Mistakes

### 1. Forgetting to export

```jsx
// ❌ Component exists but can't be imported
function Header() { return <h1>Logo</h1>; }

// ✅ Always export
export default Header;
```

### 2. Lowercase component names

```jsx
// ❌ React treats lowercase as HTML elements
<header />  // This renders an HTML <header> tag

// ✅ Components must be PascalCase
<Header />  // This renders your Header component
```

### 3. Mutating state directly

```jsx
// ❌ Never modify state directly
const [items, setItems] = useState(['a', 'b']);
items.push('c');  // This mutates the array — React won't re-render

// ✅ Create a new array/object
setItems([...items, 'c']);
```

### 4. Missing key in lists

```jsx
// ❌ React warns: "Each child in a list should have a unique key"
{items.map(item => <li>{item}</li>)}

// ✅ Add a key prop
{items.map(item => <li key={item.id}>{item.name}</li>)}
```

### 5. Calling functions instead of passing them

```jsx
// ❌ This runs immediately on render
<button onClick={doSomething()}>

// ✅ Pass the function reference
<button onClick={doSomething}>

// ✅ Or wrap in an arrow function if you need arguments
<button onClick={() => doSomething(id)}>
```

---

## Part 8: Now Open the ShopperHolic Starter

You're ready to start building! Open the Week 1 starter project:

```bash
cd week-1/starter
npm install
npm run dev
```

Work through the components in order (1–11). Each file has step-by-step TODO comments that guide you through the implementation.

**Remember:**
- Read the comments at the top of each file first
- The CSS is already done — focus on the React code
- Check `../solution/` if you're stuck
- Ask questions! That's what mentorship is for.

---

## Quick Reference Card

```
┌─────────────────────────────────────────────────┐
│              React Cheat Sheet                  │
├─────────────────────────────────────────────────┤
│                                                 │
│  CREATE COMPONENT                               │
│  function Name() { return <div>...</div>; }     │
│  export default Name;                           │
│                                                 │
│  PROPS                                          │
│  function Name({ title, count }) { ... }        │
│  <Name title="Hi" count={5} />                  │
│                                                 │
│  STATE                                          │
│  const [val, setVal] = useState(initial);       │
│  setVal(newValue);                              │
│                                                 │
│  EVENT                                          │
│  <button onClick={() => doThing()}>             │
│  <input onChange={(e) => setVal(e.target.value)}>│
│                                                 │
│  LIST                                           │
│  {items.map(i => <Item key={i.id} {...i} />)}   │
│                                                 │
│  CONDITIONAL                                    │
│  {show && <Component />}                        │
│  {ok ? <Yes /> : <No />}                        │
│                                                 │
│  IMPORT                                         │
│  import Name from './Name';                     │
│  import { thing } from './file';                │
│                                                 │
└─────────────────────────────────────────────────┘
```
