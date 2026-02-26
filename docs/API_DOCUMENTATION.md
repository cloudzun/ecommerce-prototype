# API Documentation

Complete API documentation for the E-Commerce Prototype mock REST API.

## Table of Contents

- [Overview](#overview)
- [Base URL](#base-url)
- [Authentication](#authentication)
- [Endpoints](#endpoints)
  - [Products](#products)
  - [Categories](#categories)
  - [Cart](#cart)
  - [Orders](#orders)
- [Error Handling](#error-handling)
- [Mock Data Structure](#mock-data-structure)

## Overview

The API is built using [JSON Server](https://github.com/typicode/json-server) and provides a RESTful interface for all e-commerce operations. This mock API simulates a real backend for development and testing purposes.

## Base URL

| Environment | URL                           |
| ----------- | ----------------------------- |
| Development | `http://localhost:3001/api`   |
| Production  | Configured via `VITE_API_URL` |

## Authentication

The current mock API does not implement authentication. In a production environment, you would implement JWT or session-based authentication.

## Endpoints

### Products

#### Get All Products

```
GET /api/products
```

**Query Parameters:**

| Parameter  | Type    | Description                      |
| ---------- | ------- | -------------------------------- |
| `category` | string  | Filter by category ID            |
| `q`        | string  | Search in name and description   |
| `isActive` | boolean | Filter by active status          |
| `_limit`   | number  | Limit number of results          |
| `_page`    | number  | Page number for pagination       |
| `_sort`    | string  | Sort field (price, name, rating) |
| `_order`   | string  | Sort order (asc, desc)           |

**Example:**

```bash
GET /api/products?category=electronics&isActive=true&_limit=10
```

**Response:**

```json
[
  {
    "id": "1",
    "name": "Wireless Bluetooth Headphones",
    "description": "Premium wireless headphones with active noise cancellation...",
    "shortDescription": "Premium wireless headphones with ANC",
    "price": 12999,
    "compareAtPrice": 19999,
    "category": "electronics",
    "categories": ["electronics", "audio"],
    "images": [
      {
        "id": "1-1",
        "url": "/images/products/headphones-1.jpg",
        "alt": "Wireless Headphones Front View",
        "isPrimary": true
      }
    ],
    "stock": 45,
    "sku": "WBH-001",
    "variants": [
      {
        "id": "v1-color",
        "type": "color",
        "options": ["Black", "Silver", "Blue"]
      }
    ],
    "specifications": {
      "Battery Life": "30 hours",
      "Connectivity": "Bluetooth 5.0",
      "Noise Cancellation": "Active",
      "Weight": "250g"
    },
    "tags": ["wireless", "bluetooth", "noise-cancelling", "premium"],
    "isActive": true,
    "createdAt": "2026-01-15T10:00:00Z",
    "updatedAt": "2026-02-20T14:30:00Z",
    "rating": 4.5
  }
]
```

#### Get Product by ID

```
GET /api/products/:id
```

**Parameters:**

| Parameter | Type   | Description |
| --------- | ------ | ----------- |
| `id`      | string | Product ID  |

**Example:**

```bash
GET /api/products/1
```

**Response:**

```json
{
  "id": "1",
  "name": "Wireless Bluetooth Headphones",
  "description": "Premium wireless headphones with active noise cancellation, 30-hour battery life, and superior sound quality. Perfect for music lovers and professionals alike.",
  "shortDescription": "Premium wireless headphones with ANC",
  "price": 12999,
  "compareAtPrice": 19999,
  "category": "electronics",
  "categories": ["electronics", "audio"],
  "images": [
    {
      "id": "1-1",
      "url": "/images/products/headphones-1.jpg",
      "alt": "Wireless Headphones Front View",
      "isPrimary": true
    },
    {
      "id": "1-2",
      "url": "/images/products/headphones-2.jpg",
      "alt": "Wireless Headphones Side View",
      "isPrimary": false
    }
  ],
  "stock": 45,
  "sku": "WBH-001",
  "variants": [
    {
      "id": "v1-color",
      "type": "color",
      "options": ["Black", "Silver", "Blue"]
    }
  ],
  "specifications": {
    "Battery Life": "30 hours",
    "Connectivity": "Bluetooth 5.0",
    "Noise Cancellation": "Active",
    "Weight": "250g"
  },
  "tags": ["wireless", "bluetooth", "noise-cancelling", "premium"],
  "isActive": true,
  "createdAt": "2026-01-15T10:00:00Z",
  "updatedAt": "2026-02-20T14:30:00Z",
  "rating": 4.5
}
```

#### Search Products

```
GET /api/products?q=search-term
```

**Example:**

```bash
GET /api/products?q=wireless
```

#### Get Products by Category

```
GET /api/products?category=:category
```

**Example:**

```bash
GET /api/products?category=electronics
```

---

### Categories

#### Get All Categories

```
GET /api/categories
```

**Example:**

```bash
GET /api/categories
```

**Response:**

```json
[
  {
    "id": "electronics",
    "name": "Electronics",
    "slug": "electronics",
    "description": "Electronic devices and accessories",
    "parentId": null,
    "image": "/images/categories/electronics.jpg",
    "isActive": true,
    "createdAt": "2026-01-01T00:00:00Z"
  },
  {
    "id": "bags",
    "name": "Bags",
    "slug": "bags",
    "description": "Backpacks, bags, and travel accessories",
    "parentId": null,
    "image": "/images/categories/bags.jpg",
    "isActive": true,
    "createdAt": "2026-01-01T00:00:00Z"
  }
]
```

#### Get Category by ID

```
GET /api/categories/:id
```

**Example:**

```bash
GET /api/categories/electronics
```

**Response:**

```json
{
  "id": "electronics",
  "name": "Electronics",
  "slug": "electronics",
  "description": "Electronic devices and accessories",
  "parentId": null,
  "image": "/images/categories/electronics.jpg",
  "isActive": true,
  "createdAt": "2026-01-01T00:00:00Z"
}
```

---

### Cart

#### Get Cart

```
GET /api/cart
```

**Example:**

```bash
GET /api/cart
```

**Response:**

```json
{
  "id": "cart-123",
  "items": [
    {
      "id": "item-1",
      "productId": "1",
      "product": {
        "id": "1",
        "name": "Wireless Bluetooth Headphones",
        "price": 12999,
        "images": [...]
      },
      "quantity": 2,
      "variant": {
        "color": "Black"
      },
      "price": 12999,
      "subtotal": 25998
    }
  ],
  "subtotal": 25998,
  "tax": 2080,
  "shipping": 500,
  "total": 28578,
  "createdAt": "2026-02-26T00:00:00Z",
  "updatedAt": "2026-02-26T00:00:00Z"
}
```

#### Update Cart

```
PATCH /api/cart/:id
```

**Request Body:**

```json
{
  "items": [
    {
      "id": "item-1",
      "productId": "1",
      "product": {...},
      "quantity": 3,
      "variant": {"color": "Black"},
      "price": 12999,
      "subtotal": 38997
    }
  ]
}
```

**Response:**

```json
{
  "id": "cart-123",
  "items": [...],
  "subtotal": 38997,
  "tax": 3120,
  "shipping": 0,
  "total": 42117,
  "createdAt": "2026-02-26T00:00:00Z",
  "updatedAt": "2026-02-26T00:00:00Z"
}
```

---

### Orders

#### Get All Orders

```
GET /api/orders
```

**Example:**

```bash
GET /api/orders
```

**Response:**

```json
[
  {
    "id": "order-123",
    "orderNumber": "ORD-ABC123-XYZ",
    "items": [
      {
        "id": "item-1",
        "productId": "1",
        "name": "Wireless Bluetooth Headphones",
        "sku": "WBH-001",
        "quantity": 2,
        "price": 12999,
        "variant": { "color": "Black" },
        "subtotal": 25998
      }
    ],
    "customer": {
      "firstName": "John",
      "lastName": "Doe",
      "email": "john@example.com",
      "phone": "+1234567890"
    },
    "shipping": {
      "address": "123 Main St",
      "city": "New York",
      "state": "NY",
      "zipCode": "10001",
      "country": "US"
    },
    "billing": {
      "address": "123 Main St",
      "city": "New York",
      "state": "NY",
      "zipCode": "10001",
      "country": "US"
    },
    "payment": {
      "method": "credit_card",
      "last4": "4242",
      "brand": "visa"
    },
    "subtotal": 25998,
    "shippingCost": 500,
    "tax": 2080,
    "discount": 0,
    "total": 28578,
    "status": "confirmed",
    "notes": "",
    "createdAt": "2026-02-26T00:00:00Z",
    "updatedAt": "2026-02-26T00:00:00Z"
  }
]
```

#### Get Order by ID

```
GET /api/orders/:id
```

**Example:**

```bash
GET /api/orders/order-123
```

#### Create Order

```
POST /api/orders
```

**Request Body:**

```json
{
  "customer": {
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phone": "+1234567890"
  },
  "shipping": {
    "address": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001",
    "country": "US"
  },
  "billing": {
    "address": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001",
    "country": "US"
  },
  "payment": {
    "method": "credit_card",
    "last4": "4242",
    "brand": "visa"
  },
  "items": [...],
  "subtotal": 25998,
  "shippingCost": 500,
  "tax": 2080,
  "discount": 0,
  "total": 28578,
  "status": "pending"
}
```

**Response:**

```json
{
  "id": "order-123",
  "orderNumber": "ORD-ABC123-XYZ",
  ...
}
```

---

## Error Handling

### Error Response Format

```json
{
  "message": "Error description",
  "status": 404
}
```

### HTTP Status Codes

| Code | Description           |
| ---- | --------------------- |
| 200  | Success               |
| 201  | Created               |
| 400  | Bad Request           |
| 404  | Not Found             |
| 500  | Internal Server Error |

### Error Examples

**Resource Not Found:**

```json
{
  "message": "Product not found",
  "status": 404
}
```

**Invalid Request:**

```json
{
  "message": "Invalid request body",
  "status": 400
}
```

---

## Mock Data Structure

### Product

```typescript
interface Product {
  id: string; // Unique identifier
  name: string; // Product name
  description: string; // Full description
  shortDescription: string; // Brief description
  price: number; // Price in cents
  compareAtPrice?: number; // Original price (for sales)
  category: string; // Primary category ID
  categories: string[]; // All category IDs
  images: ProductImage[]; // Product images
  stock: number; // Available quantity
  sku: string; // Stock keeping unit
  variants?: ProductVariant[]; // Available variants
  specifications: Record<string, string>; // Tech specs
  tags: string[]; // Search tags
  isActive: boolean; // Published status
  createdAt: string; // ISO timestamp
  updatedAt: string; // ISO timestamp
  rating: number; // Average rating (0-5)
}
```

### ProductImage

```typescript
interface ProductImage {
  id: string; // Image ID
  url: string; // Image URL
  alt: string; // Alt text
  isPrimary: boolean; // Primary image flag
}
```

### ProductVariant

```typescript
interface ProductVariant {
  id: string; // Variant ID
  type: 'size' | 'color' | 'material'; // Variant type
  options: string[]; // Available options
}
```

### Category

```typescript
interface Category {
  id: string; // Category ID
  name: string; // Category name
  slug: string; // URL-friendly slug
  description: string; // Category description
  parentId?: string; // Parent category ID
  image?: string; // Category image
  isActive: boolean; // Active status
  createdAt: string; // ISO timestamp
}
```

### Cart

```typescript
interface Cart {
  id: string; // Cart ID
  items: CartItem[]; // Cart items
  subtotal: number; // Subtotal in cents
  tax: number; // Tax amount in cents
  shipping: number; // Shipping cost in cents
  total: number; // Total in cents
  createdAt: string; // ISO timestamp
  updatedAt: string; // ISO timestamp
}
```

### CartItem

```typescript
interface CartItem {
  id: string; // Item ID
  productId: string; // Product ID
  product: Product; // Full product object
  quantity: number; // Quantity
  variant?: SelectedVariant; // Selected variant
  price: number; // Unit price in cents
  subtotal: number; // Line total in cents
}
```

### Order

```typescript
interface Order {
  id: string; // Order ID
  orderNumber: string; // Human-readable order number
  items: OrderItem[]; // Order items
  customer: CustomerInfo; // Customer details
  shipping: Address; // Shipping address
  billing: Address; // Billing address
  payment: PaymentInfo; // Payment details
  subtotal: number; // Subtotal in cents
  shippingCost: number; // Shipping in cents
  tax: number; // Tax in cents
  discount: number; // Discount in cents
  total: number; // Total in cents
  status: OrderStatus; // Order status
  notes?: string; // Order notes
  createdAt: string; // ISO timestamp
  updatedAt: string; // ISO timestamp
}
```

### CustomerInfo

```typescript
interface CustomerInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
}
```

### Address

```typescript
interface Address {
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}
```

### PaymentInfo

```typescript
interface PaymentInfo {
  method: 'credit_card' | 'debit_card' | 'paypal';
  last4?: string;
  brand?: string;
}
```

### OrderItem

```typescript
interface OrderItem {
  id: string;
  productId: string;
  name: string;
  sku: string;
  quantity: number;
  price: number;
  variant?: SelectedVariant;
  subtotal: number;
}
```

### OrderStatus

```typescript
type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
```

---

## Rate Limiting

The mock API does not implement rate limiting. In production, implement appropriate rate limiting based on your needs.

## CORS

The mock API allows all origins for development. Configure CORS appropriately for production:

```javascript
// In a production API server
app.use(
  cors({
    origin: process.env.ALLOWED_ORIGINS.split(','),
    credentials: true,
  })
);
```

## Support

For questions or issues:

1. Check the [README.md](../README.md)
2. Review [DEPLOYMENT.md](./DEPLOYMENT.md)
3. Open an issue on GitHub
