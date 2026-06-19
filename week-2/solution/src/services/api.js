const API_URL = 'http://localhost:3001';

export async function fetchProducts() {
  const response = await fetch(`${API_URL}/products`);
  if (!response.ok) throw new Error('Failed to fetch products');
  return response.json();
}

export async function fetchProductById(id) {
  const response = await fetch(`${API_URL}/products/${id}`);
  if (!response.ok) throw new Error('Product not found');
  return response.json();
}

export async function fetchProductsByCategory(category) {
  const response = await fetch(`${API_URL}/products?category=${category}`);
  if (!response.ok) throw new Error('Failed to fetch products');
  return response.json();
}
