# Contributing Guide

Thank you for your interest in contributing to the E-Commerce Prototype! This document provides guidelines and instructions for contributing.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Code Style Guide](#code-style-guide)
- [Pull Request Process](#pull-request-process)
- [Testing](#testing)
- [Documentation](#documentation)
- [Commit Guidelines](#commit-guidelines)

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Focus on what's best for the community

## Getting Started

### 1. Fork the Repository

Click the "Fork" button on GitHub to create your copy of the repository.

### 2. Clone Your Fork

```bash
git clone https://github.com/yourusername/ecommerce-prototype.git
cd ecommerce-prototype
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Set Up Environment

```bash
cp .env.example .env
```

### 5. Start Development Server

```bash
npm run dev:all
```

## Development Workflow

### 1. Create a Branch

```bash
git checkout -b feature/your-feature-name
```

Branch naming conventions:

- `feature/` - New features
- `bugfix/` - Bug fixes
- `docs/` - Documentation changes
- `refactor/` - Code refactoring
- `test/` - Test additions/changes
- `chore/` - Maintenance tasks

### 2. Make Changes

Make your changes following the code style guide below.

### 3. Test Your Changes

```bash
# Run type checking
npm run typecheck

# Run linter
npm run lint

# Run tests
npm run test:run

# Run E2E tests (optional)
npm run test:e2e:run
```

### 4. Commit Your Changes

Follow the commit guidelines below.

### 5. Push to Your Fork

```bash
git push origin feature/your-feature-name
```

### 6. Create a Pull Request

Open a pull request on GitHub with a clear title and description.

## Code Style Guide

### General Principles

- Write clean, readable, and maintainable code
- Follow existing code conventions
- Keep functions small and focused
- Use meaningful variable and function names
- Avoid code duplication

### TypeScript

- Use TypeScript for all new code
- Define proper types for all functions and components
- Avoid `any` type; use `unknown` if necessary
- Use interfaces for object types
- Export types from dedicated type files

```typescript
// Good
interface Product {
  id: string;
  name: string;
  price: number;
}

// Avoid
const product: any = { id: '1', name: 'Product' };
```

### React Components

- Use functional components with hooks
- Keep components small and focused
- Use destructuring for props
- Extract complex logic into custom hooks

```typescript
// Good
interface ProductCardProps {
  product: Product;
  onAddToCart: (productId: string) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <div className="product-card">
      <h3>{product.name}</h3>
      <button onClick={() => onAddToCart(product.id)}>Add to Cart</button>
    </div>
  );
}
```

### Styling (Tailwind CSS)

- Use Tailwind utility classes
- Follow mobile-first approach
- Use consistent spacing scale
- Extract repeated patterns into components

```typescript
// Good
<div className="flex flex-col gap-4 p-6 bg-white rounded-lg shadow-md">
  <h2 className="text-xl font-semibold text-gray-900">Product Name</h2>
  <p className="text-gray-600">$29.99</p>
</div>
```

### State Management

- Use Zustand for global state
- Keep local state in components when possible
- Use derived state when appropriate

```typescript
// Good
export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      cart: null,
      addItem: (product, quantity) => {
        // Implementation
      },
    }),
    { name: 'cart-storage' }
  )
);
```

### File Organization

```
src/
├── components/          # Reusable components
│   ├── common/         # Shared UI components
│   ├── layout/         # Layout components
│   └── [feature]/      # Feature-specific components
├── pages/              # Page components
├── services/           # API services
├── store/              # State management
├── types/              # TypeScript types
└── utils/              # Utility functions
```

### Naming Conventions

- **Files**: PascalCase for components, camelCase for utilities
- **Components**: PascalCase (e.g., `ProductCard.tsx`)
- **Functions**: camelCase (e.g., `formatPrice`)
- **Types**: PascalCase (e.g., `Product`, `CartState`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `TAX_RATE`)
- **Tests**: Same name as source file with `.test` suffix

## Pull Request Process

### PR Title

Use conventional commit format:

```
type(scope): description
```

Types:

- `feat` - New feature
- `fix` - Bug fix
- `docs` - Documentation
- `style` - Code style changes
- `refactor` - Code refactoring
- `test` - Tests
- `chore` - Maintenance

Examples:

```
feat(cart): add quantity selector
fix(products): resolve image loading issue
docs(readme): update installation steps
```

### PR Description

Include:

1. **Summary**: Brief description of changes
2. **Changes**: List of specific changes
3. **Testing**: How you tested the changes
4. **Screenshots**: UI changes (if applicable)
5. **Checklist**:
   - [ ] Code follows style guidelines
   - [ ] Tests added/updated
   - [ ] Documentation updated
   - [ ] No linting errors
   - [ ] No type errors

### PR Review

- Respond to feedback promptly
- Make requested changes
- Keep the PR focused and small
- Be open to suggestions

### Merging

- Squash commits if necessary
- Ensure all checks pass
- Delete branch after merge

## Testing

### Unit Tests

Write unit tests for:

- Utility functions
- Store actions
- Complex business logic

```typescript
import { describe, it, expect } from 'vitest';
import { formatPrice } from './formatPrice';

describe('formatPrice', () => {
  it('formats price correctly', () => {
    expect(formatPrice(1299)).toBe('$12.99');
  });
});
```

### Component Tests

Test component behavior:

- Rendering
- User interactions
- Props handling

```typescript
import { render, screen, fireEvent } from '@testing-library/react';
import { ProductCard } from './ProductCard';

describe('ProductCard', () => {
  it('renders product information', () => {
    render(<ProductCard product={mockProduct} onAddToCart={mockFn} />);
    expect(screen.getByText('Product Name')).toBeInTheDocument();
  });

  it('calls onAddToCart when button clicked', () => {
    render(<ProductCard product={mockProduct} onAddToCart={mockFn} />);
    fireEvent.click(screen.getByText('Add to Cart'));
    expect(mockFn).toHaveBeenCalledWith('1');
  });
});
```

### E2E Tests

Write E2E tests for critical user flows:

- Product browsing
- Add to cart
- Checkout process

Run tests:

```bash
npm run test          # Watch mode
npm run test:run      # Single run
npm run test:coverage # With coverage
```

## Documentation

### Code Comments

- Add JSDoc comments for public APIs
- Explain complex logic
- Document edge cases

```typescript
/**
 * Calculates the total price including tax and shipping.
 * @param subtotal - The subtotal amount in cents
 * @param taxRate - The tax rate (e.g., 0.08 for 8%)
 * @param shippingThreshold - Free shipping threshold in cents
 * @returns Object containing all total calculations
 */
function calculateTotals(subtotal: number, taxRate: number, shippingThreshold: number) {
  // Implementation
}
```

### Documentation Files

- Update README.md for user-facing changes
- Update API_DOCUMENTATION.md for API changes
- Add inline comments for complex logic

## Commit Guidelines

### Commit Message Format

```
type(scope): subject

body (optional)

footer (optional)
```

### Examples

```
feat(cart): add persistent cart storage

- Implement localStorage persistence
- Add cart hydration on app load
- Add tests for cart persistence

Closes #123
```

```
fix(products): resolve image lazy loading issue

Images were not loading when scrolling quickly.
Implemented IntersectionObserver for better performance.
```

```
docs(readme): update installation instructions

Added Node.js version requirements and troubleshooting section.
```

### Before Committing

```bash
# Check for linting errors
npm run lint

# Check formatting
npm run format:check

# Run type check
npm run typecheck

# Run tests
npm run test:run
```

### Fix Common Issues

```bash
# Auto-fix linting issues
npm run lint:fix

# Auto-format code
npm run format
```

## Questions?

- Check existing documentation
- Search closed issues
- Open a new issue for discussion

Thank you for contributing!
