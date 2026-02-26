/** Base URL for API requests, configured via environment variable */
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

/**
 * Handles HTTP response processing and error handling.
 * @param response - The Fetch API Response object
 * @returns Parsed JSON response data
 * @throws Error if response is not ok (status 200-299)
 */
async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'An error occurred' }));
    throw new Error(error.message || `HTTP error! status: ${response.status}`);
  }
  return response.json();
}

/**
 * Generic API client with HTTP methods.
 * Provides type-safe API calls with automatic error handling.
 */
export const api = {
  /**
   * Perform a GET request.
   * @param endpoint - API endpoint path
   * @returns Response data typed as T
   */
  async get<T>(endpoint: string): Promise<T> {
    const response = await fetch(`${API_BASE_URL}${endpoint}`);
    return handleResponse<T>(response);
  },

  /**
   * Perform a POST request.
   * @param endpoint - API endpoint path
   * @param data - Request body data (will be JSON.stringify'd)
   * @returns Response data typed as T
   */
  async post<T>(endpoint: string, data: unknown): Promise<T> {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return handleResponse<T>(response);
  },

  /**
   * Perform a PUT request (full resource replacement).
   * @param endpoint - API endpoint path
   * @param data - Request body data (will be JSON.stringify'd)
   * @returns Response data typed as T
   */
  async put<T>(endpoint: string, data: unknown): Promise<T> {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return handleResponse<T>(response);
  },

  /**
   * Perform a PATCH request (partial resource update).
   * @param endpoint - API endpoint path
   * @param data - Request body data (will be JSON.stringify'd)
   * @returns Response data typed as T
   */
  async patch<T>(endpoint: string, data: unknown): Promise<T> {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return handleResponse<T>(response);
  },

  /**
   * Perform a DELETE request.
   * @param endpoint - API endpoint path
   * @returns Response data typed as T
   */
  async delete<T>(endpoint: string): Promise<T> {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'DELETE',
    });
    return handleResponse<T>(response);
  },
};

/**
 * Product API endpoints.
 * Handles all product-related API operations.
 */
export const productApi = {
  /**
   * Get all products with optional filtering.
   * @param params - Query parameters for filtering
   * @param params.category - Filter by category ID
   * @param params.q - Search query for product name/description
   * @param params.isActive - Filter by active status
   * @param params._limit - Limit number of results
   * @returns Array of products matching criteria
   */
  async getAll(params?: {
    category?: string;
    q?: string;
    isActive?: boolean;
    _limit?: number;
  }): Promise<any[]> {
    const searchParams = new URLSearchParams();
    if (params?.category) searchParams.set('category', params.category);
    if (params?.q) searchParams.set('q', params.q);
    if (params?.isActive !== undefined) searchParams.set('isActive', String(params.isActive));
    if (params?._limit) searchParams.set('_limit', String(params._limit));

    const queryString = searchParams.toString();
    return api.get(`/products${queryString ? `?${queryString}` : ''}`);
  },

  /**
   * Get a single product by ID.
   * @param id - Product unique identifier
   * @returns Product object
   */
  async getById(id: string): Promise<any> {
    return api.get(`/products/${id}`);
  },

  /**
   * Get all products in a specific category.
   * @param category - Category ID
   * @returns Array of active products in category
   */
  async getByCategory(category: string): Promise<any[]> {
    return api.get(`/products?category=${category}&isActive=true`);
  },

  /**
   * Search products by query string.
   * @param query - Search term
   * @returns Array of matching active products
   */
  async search(query: string): Promise<any[]> {
    return api.get(`/products?q=${encodeURIComponent(query)}&isActive=true`);
  },
};

/**
 * Category API endpoints.
 * Handles all category-related API operations.
 */
export const categoryApi = {
  /**
   * Get all categories.
   * @returns Array of all categories
   */
  async getAll(): Promise<any[]> {
    return api.get('/categories');
  },

  /**
   * Get a single category by ID.
   * @param id - Category unique identifier
   * @returns Category object
   */
  async getById(id: string): Promise<any> {
    return api.get(`/categories/${id}`);
  },

  /**
   * Get all categories with product count.
   * Fetches categories and counts active products in each.
   * @returns Array of categories with productCount property
   */
  async getWithProducts(): Promise<any[]> {
    const categories = await api.get<any[]>('/categories');
    const categoriesWithCount = await Promise.all(
      categories.map(async (category) => {
        const products = await api.get<any[]>(`/products?category=${category.id}&isActive=true`);
        return { ...category, productCount: products.length };
      })
    );
    return categoriesWithCount;
  },
};

/**
 * Cart API endpoints.
 * Handles shopping cart operations.
 * Note: Cart is managed both client-side (Zustand) and server-side (mock API).
 */
export const cartApi = {
  /**
   * Get the current cart.
   * @returns Cart object with items and totals
   */
  async get(): Promise<any> {
    return api.get('/cart');
  },

  /**
   * Add an item to the cart.
   * If item exists with same product and variant, increments quantity.
   * @param productId - Product to add
   * @param quantity - Quantity to add
   * @param variant - Selected variant options (optional)
   * @returns Updated cart object
   */
  async addItem(productId: string, quantity: number, variant?: any): Promise<any> {
    const cart = await this.get();
    const existingItem = cart.items.find(
      (item: any) =>
        item.productId === productId && JSON.stringify(item.variant) === JSON.stringify(variant)
    );

    if (existingItem) {
      return api.patch(`/cart/${cart.id}`, {
        items: cart.items.map((item: any) =>
          item.id === existingItem.id ? { ...item, quantity: item.quantity + quantity } : item
        ),
      });
    }

    const product = await productApi.getById(productId);
    const newItem = {
      id: `item-${Date.now()}`,
      productId,
      product,
      quantity,
      variant,
      price: product.price,
      subtotal: product.price * quantity,
    };

    return api.patch(`/cart/${cart.id}`, {
      items: [...cart.items, newItem],
    });
  },

  async removeItem(itemId: string): Promise<any> {
    const cart = await this.get();
    return api.patch(`/cart/${cart.id}`, {
      items: cart.items.filter((item: any) => item.id !== itemId),
    });
  },

  async updateQuantity(itemId: string, quantity: number): Promise<any> {
    const cart = await this.get();
    return api.patch(`/cart/${cart.id}`, {
      items: cart.items.map((item: any) => (item.id === itemId ? { ...item, quantity } : item)),
    });
  },

  async clear(): Promise<any> {
    const cart = await this.get();
    return api.patch(`/cart/${cart.id}`, { items: [] });
  },
};
