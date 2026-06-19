/**
 * useProducts — Custom Hook
 *
 * A reusable hook that fetches ALL products from the API
 * and manages loading/error states.
 *
 * LEARNING GOALS:
 *  - Creating custom hooks (functions that start with "use")
 *  - useEffect for side effects (data fetching)
 *  - Managing loading and error states
 *  - The dependency array in useEffect
 *
 * RETURNS: { products: array, loading: boolean, error: string|null }
 */

// TODO (Step 1): Import useState and useEffect from React
//   import { useState, useEffect } from 'react';

// TODO (Step 2): Import fetchProducts from the API service
//   import { fetchProducts } from '../services/api';

// TODO (Step 3): Create and export the custom hook
//   export function useProducts() {
//
//     // Declare three pieces of state:
//     const [products, setProducts] = useState([]);     // the data
//     const [loading, setLoading] = useState(true);     // loading flag
//     const [error, setError] = useState(null);         // error message
//
//     // useEffect runs code AFTER the component renders
//     // With an empty dependency array [], it runs only ONCE (on mount)
//     useEffect(() => {
//       setLoading(true);
//
//       fetchProducts()
//         .then((data) => {
//           setProducts(data);     // store the fetched data
//           setLoading(false);     // done loading
//         })
//         .catch((err) => {
//           setError(err.message); // store the error
//           setLoading(false);     // done loading (with error)
//         });
//     }, []);  // ← Empty array = run once on mount
//
//     // Return the state so components can use it
//     return { products, loading, error };
//   }
//
//   WHY IS useEffect NEEDED?
//   - React components should be "pure" — they shouldn't cause side effects
//     (like API calls) during rendering
//   - useEffect lets us run side effects AFTER the render
//   - Without it, we'd trigger a fetch on every re-render!

// Placeholder so imports don't break
import { useState } from 'react';

export function useProducts() {
  console.warn('TODO: Implement useProducts hook');
  return { products: [], loading: false, error: null };
}
