# Technical Architecture

**Version:** 1.0  
**Date:** February 25, 2026  
**Status:** Draft

---

## 1. Technology Stack Decision

### 1.1 Frontend Stack

| Technology | Version | Purpose | Rationale |
|------------|---------|---------|-----------|
| **React** | 18.x | UI Framework | Component-based architecture, large ecosystem, excellent developer experience |
| **TypeScript** | 5.x | Type System | Type safety, better IDE support, catches errors at compile time |
| **Vite** | 5.x | Build Tool | Fast HMR, optimized production builds, modern ESM-based development |
| **Tailwind CSS** | 3.x | Styling | Utility-first approach, rapid development, responsive design utilities |
| **Zustand** | 4.x | State Management | Lightweight, minimal boilerplate, sufficient for prototype complexity |
| **React Router** | 6.x | Routing | De-facto standard for React routing, declarative API |
| **JSON Server** | 0.17.x | Mock API | Zero-configuration REST API from JSON data, perfect for prototyping |

### 1.2 Development & Testing

| Technology | Version | Purpose |
|------------|---------|---------|
| **Vitest** | 1.x | Unit Testing | Fast, Vite-native test runner |
| **React Testing Library** | 14.x | Component Testing | Best practices for testing React components |
| **Playwright** | 1.x | E2E Testing | Cross-browser end-to-end testing |
| **ESLint** | 8.x | Linting | Code quality and consistency |
| **Prettier** | 3.x | Formatting | Consistent code style |

### 1.3 Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         Browser                                  │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │                    Frontend Application                    │  │
│  │  ┌─────────────────────────────────────────────────────┐  │  │
│  │  │                   React Components                   │  │  │
│  │  │  ┌──────────┬──────────┬──────────┬───────────────┐ │  │  │
│  │  │  │  Pages   │ Layouts  │ Features │    Shared     │ │  │  │
│  │  │  └──────────┴──────────┴──────────┴───────────────┘ │  │  │
│  │  └─────────────────────────────────────────────────────┘  │  │
│  │                            │                               │  │
│  │  ┌──────────────┬──────────┴──────────┬───────────────┐   │  │
│  │  │ React Router │    Zustand Store    │   API Client  │   │  │
│  │  └──────────────┴─────────────────────┴───────────────┘   │  │
│  │                            │                               │  │
│  │                    ┌───────┴───────┐                       │  │
│  │                    │  Tailwind CSS │                       │  │
│  │                    └───────────────┘                       │  │
│  └───────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                                 │
                                 │ HTTP (fetch)
                                 ▼
┌─────────────────────────────────────────────────────────────────┐
│                      JSON Server (Mock API)                      │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │                      db.json                               │  │
│  │  ┌──────────┬──────────┬──────────┬───────────────┐       │  │
│  │  │ Products │ Categories│  Cart   │    Orders     │       │  │
│  │  └──────────┴──────────┴──────────┴───────────────┘       │  │
│  └───────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 2. Project Structure

### 2.1 Root Level

```
ecommerce-prototype/
├── docs/                    # Documentation
│   ├── PRD.md
│   ├── wireframes.md
│   └── architecture.md
├── public/                  # Static assets
│   ├── images/
│   └── favicon.ico
├── src/                     # Source code
│   ├── assets/              # Imported assets (images, fonts, etc.)
│   ├── components/          # Reusable UI components
│   ├── features/            # Feature-based modules
│   ├── hooks/               # Custom React hooks
│   ├── lib/                 # Third-party library configurations
│   ├── pages/               # Page components (route-level)
│   ├── services/            # API services and clients
│   ├── store/               # Zustand state management
│   ├── types/               # TypeScript type definitions
│   ├── utils/               # Utility functions
│   ├── App.tsx              # Root App component
│   ├── main.tsx             # Application entry point
│   └── index.css            # Global styles
├── tests/                   # Test files
│   ├── unit/
│   ├── integration/
│   └── e2e/
├── .env.example             # Environment variables template
├── .eslintrc.cjs            # ESLint configuration
├── .gitignore
├── .prettierrc              # Prettier configuration
├── db.json                  # JSON Server mock data
├── index.html               # HTML entry point
├── package.json             # Dependencies and scripts
├── postcss.config.js        # PostCSS configuration
├── tailwind.config.js       # Tailwind configuration
├── tsconfig.json            # TypeScript configuration
├── tsconfig.node.json       # TypeScript Node configuration
└── vite.config.ts           # Vite configuration
```

### 2.2 Component Structure

```
src/components/
├── common/                  # Generic reusable components
│   ├── Button/
│   │   ├── Button.tsx
│   │   ├── Button.test.tsx
│   │   └── index.ts
│   ├── Input/
│   ├── Modal/
│   ├── Spinner/
│   └── ...
├── layout/                  # Layout components
│   ├── Header/
│   │   ├── Header.tsx
│   │   └── index.ts
│   ├── Footer/
│   ├── Navbar/
│   └── ...
└── ui/                      # Primitive UI components
    ├── Card/
    ├── Badge/
    └── ...
```

### 2.3 Feature Structure

```
src/features/
├── products/                # Product-related functionality
│   ├── components/          # Product-specific components
│   │   ├── ProductCard.tsx
│   │   ├── ProductGrid.tsx
│   │   ├── ProductFilters.tsx
│   │   └── ProductSort.tsx
│   ├── hooks/               # Product-specific hooks
│   │   └── useProducts.ts
│   └── types/               # Product types
│       └── product.types.ts
├── cart/                    # Cart functionality
│   ├── components/
│   │   ├── CartDrawer.tsx
│   │   ├── CartItem.tsx
│   │   └── CartSummary.tsx
│   ├── hooks/
│   │   └── useCart.ts
│   └── types/
│       └── cart.types.ts
├── checkout/                # Checkout functionality
│   ├── components/
│   │   ├── CheckoutForm.tsx
│   │   ├── ShippingForm.tsx
│   │   └── PaymentForm.tsx
│   └── ...
└── orders/                  # Order functionality
    └── ...
```

---

## 3. Component Architecture

### 3.1 Page Components

| Component | Route | Responsibility |
|-----------|-------|----------------|
| `HomePage` | `/` | Landing page with featured products and promotions |
| `ProductsPage` | `/products` | Product listing with filtering and sorting |
| `ProductDetailPage` | `/products/:id` | Detailed product view with variants and add-to-cart |
| `CartPage` | `/cart` | Full cart view with quantity updates and item removal |
| `CheckoutPage` | `/checkout` | Multi-step checkout flow (shipping, payment, review) |
| `OrderConfirmationPage` | `/order/:id` | Order success confirmation with order details |
| `NotFoundPage` | `*` | 404 error page |

### 3.2 Layout Components

| Component | Responsibility |
|-----------|----------------|
| `MainLayout` | Root layout with header, main content area, and footer |
| `Header` | Site header with logo, navigation, search, and cart icon |
| `Footer` | Site footer with links, copyright, and contact info |
| `Navbar` | Navigation menu with category links |
| `CartDrawer` | Slide-out cart panel for quick cart access |

### 3.3 Feature Components

#### Products Feature

| Component | Responsibility |
|-----------|----------------|
| `ProductCard` | Display product summary (image, name, price) in grid |
| `ProductGrid` | Render responsive grid of ProductCards |
| `ProductFilters` | Category and price range filter controls |
| `ProductSort` | Sort dropdown (price, name, popularity) |
| `ProductSearch` | Search input with debounced results |
| `ProductImages` | Image gallery with zoom and thumbnail navigation |
| `ProductInfo` | Product details (name, price, description, specs) |
| `ProductVariants` | Variant selectors (size, color) |
| `ProductActions` | Quantity selector and Add to Cart / Buy Now buttons |

#### Cart Feature

| Component | Responsibility |
|-----------|----------------|
| `CartIcon` | Cart button with item count badge |
| `CartItem` | Single cart item with image, details, quantity controls |
| `CartList` | List of CartItems with empty state |
| `CartSummary` | Subtotal, shipping, tax, and total calculation display |
| `CartDrawer` | Slide-out panel showing cart contents |

#### Checkout Feature

| Component | Responsibility |
|-----------|----------------|
| `CheckoutStepper` | Visual step indicator (Shipping → Payment → Review) |
| `ShippingForm` | Shipping address collection form with validation |
| `ShippingMethods` | Shipping option selection |
| `PaymentForm` | Payment information form with card validation |
| `OrderReview` | Final order summary before confirmation |
| `OrderSuccess` | Confirmation message with order number |

### 3.4 Common UI Components

| Component | Responsibility |
|-----------|----------------|
| `Button` | Styled button with variants (primary, secondary, outline) |
| `Input` | Text input with label, error message, and validation |
| `Select` | Dropdown select input |
| `Modal` | Reusable modal dialog |
| `Spinner` | Loading spinner |
| `Badge` | Small status/label badge |
| `Card` | Container card with optional header and footer |
| `Alert` | Success, error, warning, and info notifications |

---

## 4. Data Flow

### 4.1 State Management Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         UI Layer                             │
│  ┌─────────────┬─────────────┬─────────────┬──────────────┐ │
│  │   Pages     │ Components  │    Hooks    │   Forms      │ │
│  └─────────────┴─────────────┴─────────────┴──────────────┘ │
│           │               │                │                 │
│           ▼               ▼                ▼                 │
│  ┌────────────────────────────────────────────────────────┐  │
│  │                   Zustand Stores                        │  │
│  │  ┌────────────┬────────────┬────────────┬────────────┐ │  │
│  │  │ cartStore  │productStore│orderStore  │ uiStore    │ │  │
│  │  └────────────┴────────────┴────────────┴────────────┘ │  │
│  └────────────────────────────────────────────────────────┘  │
│           │               │                │                 │
│           ▼               ▼                ▼                 │
│  ┌────────────────────────────────────────────────────────┐  │
│  │                    API Layer                            │  │
│  │  ┌────────────┬────────────┬────────────┬────────────┐ │  │
│  │  │  productApi│  cartApi   │  orderApi  │  authApi   │ │  │
│  │  └────────────┴────────────┴────────────┴────────────┘ │  │
│  └────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                                 │
                                 ▼
┌─────────────────────────────────────────────────────────────┐
│                      JSON Server                             │
│                         (db.json)                            │
└─────────────────────────────────────────────────────────────┘
```

### 4.2 Zustand Stores

#### Cart Store (`cartStore`)

```typescript
interface CartState {
  items: CartItem[];
  isOpen: boolean;
  total: number;
  
  // Actions
  addItem: (product: Product, quantity: number, variant?: Variant) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  toggleDrawer: () => void;
  fetchCart: () => Promise<void>;
  syncCart: () => Promise<void>;
}
```

**Persistence:** Cart state is persisted to localStorage and synced with JSON Server.

#### Product Store (`productStore`)

```typescript
interface ProductState {
  products: Product[];
  categories: Category[];
  selectedProduct: Product | null;
  filters: ProductFilters;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  fetchProducts: (filters?: ProductFilters) => Promise<void>;
  fetchProductById: (id: string) => Promise<void>;
  fetchCategories: () => Promise<void>;
  setFilters: (filters: ProductFilters) => void;
  clearFilters: () => void;
}
```

#### Order Store (`orderStore`)

```typescript
interface OrderState {
  currentOrder: Order | null;
  orders: Order[];
  checkoutStep: number;
  shippingInfo: ShippingInfo | null;
  paymentInfo: PaymentInfo | null;
  
  // Actions
  createOrder: (orderData: CreateOrderInput) => Promise<Order>;
  fetchOrder: (id: string) => Promise<void>;
  setCheckoutStep: (step: number) => void;
  setShippingInfo: (info: ShippingInfo) => void;
  setPaymentInfo: (info: PaymentInfo) => void;
  resetCheckout: () => void;
}
```

#### UI Store (`uiStore`)

```typescript
interface UIState {
  isMobileMenuOpen: boolean;
  theme: 'light' | 'dark';
  notifications: Notification[];
  
  // Actions
  toggleMobileMenu: () => void;
  setTheme: (theme: 'light' | 'dark') => void;
  addNotification: (notification: Notification) => void;
  removeNotification: (id: string) => void;
}
```

### 4.3 Data Flow Patterns

#### Pattern 1: Product Listing

```
1. ProductsPage mounts
2. useEffect triggers fetchProducts()
3. productStore.fetchProducts() calls productApi.getAll()
4. API fetches from JSON Server GET /api/products
5. Store updates products state
6. Components re-render with new product data
7. ProductGrid renders ProductCards
```

#### Pattern 2: Add to Cart

```
1. User clicks "Add to Cart" on ProductCard
2. ProductCard calls cartStore.addItem(product, quantity)
3. Store adds item to local state (optimistic update)
4. Store persists to localStorage
5. Store syncs to JSON Server POST /api/cart
6. CartIcon updates item count badge
7. CartDrawer (if open) shows new item
```

#### Pattern 3: Checkout Flow

```
1. User navigates to /checkout
2. CheckoutPage reads cart items from cartStore
3. User fills ShippingForm → orderStore.setShippingInfo()
4. User fills PaymentForm → orderStore.setPaymentInfo()
5. User confirms order → orderStore.createOrder()
6. API POST /api/orders with order data
7. JSON Server creates order, returns order with ID
8. Store clears cart, navigates to /order/:id
9. OrderConfirmationPage displays success
```

### 4.4 Local Storage Schema

```typescript
{
  "cart": {
    "items": [
      {
        "id": "uuid",
        "productId": "string",
        "quantity": number,
        "variant": { "size": "M", "color": "blue" }
      }
    ],
    "updatedAt": "ISO timestamp"
  },
  "ui": {
    "theme": "light" | "dark",
    "cartDrawerOpen": boolean
  }
}
```

---

## 5. API Design

### 5.1 Mock API Endpoints

All endpoints are served by JSON Server at `http://localhost:3001/api`

#### Products

| Method | Endpoint | Description | Request Body | Response |
|--------|----------|-------------|--------------|----------|
| GET | `/products` | List all products | - | `Product[]` |
| GET | `/products?page=1&limit=20` | Paginated products | - | `{ data: Product[], total: number }` |
| GET | `/products?category=electronics` | Filter by category | - | `Product[]` |
| GET | `/products?minPrice=10&maxPrice=100` | Filter by price range | - | `Product[]` |
| GET | `/products?sort=price_asc` | Sort products | - | `Product[]` |
| GET | `/products?q=laptop` | Search products | - | `Product[]` |
| GET | `/products/:id` | Get single product | - | `Product` |
| GET | `/products/:id/related` | Get related products | - | `Product[]` |

#### Categories

| Method | Endpoint | Description | Request Body | Response |
|--------|----------|-------------|--------------|----------|
| GET | `/categories` | List all categories | - | `Category[]` |
| GET | `/categories/:id` | Get single category | - | `Category` |

#### Cart

| Method | Endpoint | Description | Request Body | Response |
|--------|----------|-------------|--------------|----------|
| GET | `/cart` | Get current cart | - | `Cart` |
| POST | `/cart/items` | Add item to cart | `{ productId, quantity, variant? }` | `CartItem` |
| PUT | `/cart/items/:itemId` | Update cart item | `{ quantity }` | `CartItem` |
| DELETE | `/cart/items/:itemId` | Remove cart item | - | `void` |
| DELETE | `/cart` | Clear cart | - | `void` |

#### Orders

| Method | Endpoint | Description | Request Body | Response |
|--------|----------|-------------|--------------|----------|
| POST | `/orders` | Create new order | `CreateOrderInput` | `Order` |
| GET | `/orders/:id` | Get order details | - | `Order` |
| GET | `/orders` | List all orders | - | `Order[]` |
| PATCH | `/orders/:id/status` | Update order status | `{ status }` | `Order` |

### 5.2 Data Models

#### Product

```typescript
interface Product {
  id: string;                    // UUID
  name: string;                  // Product name
  description: string;           // Full description
  shortDescription: string;      // Brief description for cards
  price: number;                 // Price in cents
  compareAtPrice?: number;       // Original price (for sales)
  category: string;              // Category ID
  categories: string[];          // Multiple category IDs
  images: ProductImage[];        // Product images
  stock: number;                 // Available quantity
  sku: string;                   // Stock keeping unit
  variants?: ProductVariant[];   // Size, color options
  specifications: Record<string, string>; // Key-value specs
  tags: string[];                // Search tags
  isActive: boolean;             // Published status
  createdAt: string;             // ISO timestamp
  updatedAt: string;             // ISO timestamp
}

interface ProductImage {
  id: string;
  url: string;
  alt: string;
  isPrimary: boolean;
}

interface ProductVariant {
  id: string;
  type: 'size' | 'color' | 'material';
  options: string[];
}
```

#### Category

```typescript
interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  parentId?: string;
  children?: Category[];
}
```

#### Cart

```typescript
interface Cart {
  id: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  createdAt: string;
  updatedAt: string;
}

interface CartItem {
  id: string;
  productId: string;
  product: Product;
  quantity: number;
  variant?: SelectedVariant;
  price: number;
  subtotal: number;
}

interface SelectedVariant {
  size?: string;
  color?: string;
  material?: string;
}
```

#### Order

```typescript
interface Order {
  id: string;
  orderNumber: string;           // Human-readable (e.g., "ORD-2026-0001")
  items: OrderItem[];
  customer: CustomerInfo;
  shipping: ShippingInfo;
  billing?: ShippingInfo;
  payment: PaymentInfo;
  subtotal: number;
  shippingCost: number;
  tax: number;
  discount: number;
  total: number;
  status: OrderStatus;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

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

interface CustomerInfo {
  email: string;
  phone?: string;
}

interface ShippingInfo {
  firstName: string;
  lastName: string;
  address1: string;
  address2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone?: string;
}

interface PaymentInfo {
  method: 'card' | 'paypal' | 'bank_transfer';
  last4?: string;
  brand?: string;
}

type OrderStatus = 
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'refunded';
```

#### Create Order Input

```typescript
interface CreateOrderInput {
  items: {
    productId: string;
    quantity: number;
    variant?: SelectedVariant;
  }[];
  customer: CustomerInfo;
  shipping: ShippingInfo;
  billing?: ShippingInfo;
  payment: PaymentInfo;
  shippingMethod: 'standard' | 'express' | 'overnight';
  notes?: string;
}
```

### 5.3 API Response Formats

#### Success Response

```typescript
{
  "data": T,           // The requested data
  "meta": {
    "timestamp": "ISO string",
    "requestId": "uuid"
  }
}
```

#### Paginated Response

```typescript
{
  "data": T[],
  "pagination": {
    "page": number,
    "limit": number,
    "total": number,
    "totalPages": number
  },
  "meta": {
    "timestamp": "ISO string",
    "requestId": "uuid"
  }
}
```

#### Error Response

```typescript
{
  "error": {
    "code": string,
    "message": string,
    "details": Record<string, string>[]
  },
  "meta": {
    "timestamp": "ISO string",
    "requestId": "uuid"
  }
}
```

### 5.4 Error Codes

| Code | HTTP Status | Description |
|------|-------------|-------------|
| `NOT_FOUND` | 404 | Resource not found |
| `VALIDATION_ERROR` | 400 | Invalid request body |
| `UNAUTHORIZED` | 401 | Authentication required |
| `FORBIDDEN` | 403 | Access denied |
| `OUT_OF_STOCK` | 400 | Product out of stock |
| `CART_EMPTY` | 400 | Cart has no items |
| `INTERNAL_ERROR` | 500 | Server error |

### 5.5 JSON Server Configuration

```javascript
// db.json structure
{
  "products": [...],
  "categories": [...],
  "cart": {
    "id": "cart-1",
    "items": [...]
  },
  "orders": [...]
}
```

```javascript
// routes.json for JSON Server rewrites
{
  "/api/*": "/$1",
  "/api/products": "/products",
  "/api/categories": "/categories",
  "/api/cart": "/cart",
  "/api/orders": "/orders"
}
```

---

## 6. Development Workflow

### 6.1 Commands

```bash
# Install dependencies
npm install

# Start development server (Vite)
npm run dev

# Start mock API (JSON Server)
npm run server

# Start both dev server and mock API
npm run dev:all

# Build for production
npm run build

# Preview production build
npm run preview

# Run tests
npm run test
npm run test:coverage
npm run test:e2e

# Lint and format
npm run lint
npm run format
```

### 6.2 Environment Variables

```bash
# .env.example
VITE_API_URL=http://localhost:3001/api
VITE_APP_NAME=E-Commerce Prototype
VITE_APP_URL=http://localhost:5173
```

---

## 7. Performance Considerations

### 7.1 Bundle Optimization

| Strategy | Implementation |
|----------|----------------|
| Code Splitting | Route-based lazy loading with React.lazy |
| Tree Shaking | ES modules, unused export elimination |
| Image Optimization | WebP format, responsive images, lazy loading |
| CSS Optimization | Tailwind purging, minimal custom CSS |

### 7.2 Caching Strategy

| Resource | Strategy | Duration |
|----------|----------|----------|
| Product List | Stale-while-revalidate | 5 minutes |
| Product Detail | Cache-first | 1 hour |
| Categories | Cache-first | 1 day |
| Cart | Network-first | N/A |
| Orders | Network-first | N/A |

### 7.3 Performance Budget

| Metric | Target |
|--------|--------|
| Initial JS Bundle | < 200 KB (gzipped) |
| Initial CSS Bundle | < 50 KB (gzipped) |
| Largest Contentful Paint | < 2.5s |
| Time to Interactive | < 3.5s |
| Cumulative Layout Shift | < 0.1 |

---

## 8. Security Considerations

### 8.1 Frontend Security

| Concern | Mitigation |
|---------|------------|
| XSS | React auto-escapes, sanitize user input |
| CSRF | Not applicable (no auth in prototype) |
| Sensitive Data | Never store payment data, use tokenization |
| Input Validation | Client-side validation + API validation |

### 8.2 Payment Handling

- No actual payment processing in prototype
- Payment form is for UI demonstration only
- Card numbers are never stored or transmitted
- Use test card numbers only (e.g., 4242 4242 4242 4242)

---

## 9. Future Considerations

### 9.1 Scalability

| Current (Prototype) | Future (Production) |
|---------------------|---------------------|
| JSON Server | Node.js/Express or Next.js API |
| In-memory state | Redis cache |
| localStorage | Database persistence |
| Single frontend | CDN + edge caching |

### 9.2 Features for Next Phase

- User authentication and accounts
- Order history and tracking
- Product reviews and ratings
- Wishlist functionality
- Product recommendations
- Admin dashboard
- Inventory management
- Multi-currency support

---

*This document is a living artifact and should be updated as the architecture evolves.*
