/**
 * useProduct — Custom Hook
 *
 * Fetches a SINGLE product by ID from the API.
 * Similar to useProducts but:
 *  - Accepts an `id` parameter
 *  - Fetches one product instead of all
 *  - Re-fetches when the id changes
 *
 * LEARNING GOALS:
 *  - Passing parameters to custom hooks
 *  - useEffect dependency array with a value [id]
 *  - Understanding when useEffect re-runs
 *
 * PARAMS: id (string) — the product ID to fetch
 * RETURNS: { product: object|null, loading: boolean, error: string|null }
 */

// TODO (Step 1): Import useState and useEffect from React
// TODO (Step 2): Import fetchProductById from the API service

// TODO (Step 3): Create and export the hook
//   export function useProduct(id) {
//     const [product, setProduct] = useState(null);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState(null);
//
//     useEffect(() => {
//       setLoading(true);
//       fetchProductById(id)
//         .then((data) => { setProduct(data); setLoading(false); })
//         .catch((err) => { setError(err.message); setLoading(false); });
//     }, [id]);   // ← Re-runs whenever `id` changes!
//
//     return { product, loading, error };
//   }
//
//   NOTE: The dependency array [id] means:
//   "Run this effect when `id` changes"
//   This is different from [] which means "run once"

export function useProduct(id) {
  console.warn('TODO: Implement useProduct hook');
  return { product: null, loading: false, error: null };
}
