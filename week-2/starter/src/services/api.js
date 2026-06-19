/**
 * API Service
 *
 * Functions to fetch data from our json-server backend.
 * json-server gives us a REST API from db.json automatically.
 *
 * LEARNING GOALS:
 *  - Using fetch() to make HTTP requests
 *  - async/await syntax
 *  - Error handling with response.ok
 *  - Query parameters for filtering
 *
 * API ENDPOINTS (provided by json-server on port 3001):
 *  GET /products         → all products
 *  GET /products/:id     → single product by ID
 *  GET /products?category=Women  → filter by category
 */

// TODO (Step 1): Define the base URL for the API
//   const API_URL = 'http://localhost:3001';

// TODO (Step 2): Create and export an async function `fetchProducts`
//   export async function fetchProducts() {
//     - Use fetch() to make a GET request to `${API_URL}/products`
//     - Check if the response is ok (response.ok)
//     - If not ok, throw a new Error('Failed to fetch products')
//     - If ok, parse the JSON with response.json()
//     - Return the parsed data
//   }
//
//   HINT:
//   export async function fetchProducts() {
//     const response = await fetch(`${API_URL}/products`);
//     if (!response.ok) throw new Error('Failed to fetch products');
//     return response.json();
//   }

// TODO (Step 3): Create and export `fetchProductById(id)`
//   - Same pattern but fetch from `${API_URL}/products/${id}`
//   - Throw 'Product not found' if not ok

// TODO (Step 4): Create and export `fetchProductsByCategory(category)`
//   - Fetch from `${API_URL}/products?category=${category}`
//   - HINT: json-server supports query string filtering automatically!

// Placeholder exports so the app doesn't crash before you implement these
export async function fetchProducts() {
  console.warn('TODO: Implement fetchProducts in services/api.js');
  return [];
}

export async function fetchProductById(id) {
  console.warn('TODO: Implement fetchProductById in services/api.js');
  return null;
}

export async function fetchProductsByCategory(category) {
  console.warn('TODO: Implement fetchProductsByCategory in services/api.js');
  return [];
}
