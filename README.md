# E-Commerce Prototype

A modern, feature-rich e-commerce application built with React, TypeScript, and Tailwind CSS. This prototype demonstrates a complete online shopping experience with product browsing, cart management, checkout flow, and order tracking.

![Version](https://img.shields.io/badge/version-0.0.1-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)

## Features

- **Product Catalog**: Browse products with filtering, search, and category navigation
- **Product Details**: View detailed product information, images, specifications, and variants
- **Shopping Cart**: Add/remove items, adjust quantities, persistent cart storage
- **Checkout Process**: Multi-step checkout with shipping, billing, and payment information
- **Order Management**: Order confirmation and order history tracking
- **Responsive Design**: Mobile-first design that works on all devices
- **State Management**: Efficient state management using Zustand
- **Type Safety**: Full TypeScript support for better developer experience

## Screenshots & Demo

### Homepage

The homepage features a hero banner, featured products section, category highlights, and promotional areas. Users can quickly access popular products and browse by category.

### Products Page

A grid layout displaying all products with filtering options by category, search functionality, and sorting capabilities. Each product card shows the image, name, price, and rating.

### Product Detail Page

Detailed product view with image gallery, product description, specifications, variant selection (size, color, material), stock availability, and add-to-cart functionality.

### Cart Page

Shopping cart display with item list, quantity adjustments, item removal, order summary with subtotal, tax, shipping, and total calculations.

### Checkout Page

Multi-step checkout form collecting customer information, shipping address, billing address, and payment details with order summary sidebar.

### Order Confirmation

Success page displaying order number, order summary, shipping information, and estimated delivery date after successful order placement.

## Installation

### Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0

### Clone the Repository

```bash
git clone https://github.com/yourusername/ecommerce-prototype.git
cd ecommerce-prototype
```

### Install Dependencies

```bash
npm install
```

### Environment Setup

Copy the example environment file and configure as needed:

```bash
cp .env.example .env
```

Edit `.env` file with your configuration:

```env
# API Configuration
VITE_API_URL=http://localhost:3001/api

# Application Configuration
VITE_APP_NAME=E-Commerce Prototype
VITE_APP_URL=http://localhost:5173

# Feature Flags
VITE_ENABLE_MOCK_API=true
```

## Running the Application

### Development Mode

Run the mock API server and development server simultaneously:

```bash
npm run dev:all
```

Or run them separately:

```bash
# Start the mock API server
npm run server

# Start the Vite development server (in another terminal)
npm run dev
```

The application will be available at `http://localhost:5173`

### Production Build

Build the application for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Project Structure

```
ecommerce-prototype/
├── public/                 # Static assets
│   └── images/            # Image assets
├── src/
│   ├── components/        # React components
│   │   ├── cart/         # Cart-related components
│   │   ├── checkout/     # Checkout components
│   │   ├── common/       # Reusable UI components
│   │   ├── layout/       # Layout components
│   │   └── products/     # Product components
│   ├── pages/            # Page components
│   ├── services/         # API services
│   ├── store/            # Zustand stores
│   ├── types/            # TypeScript type definitions
│   ├── utils/            # Utility functions
│   ├── App.tsx           # Main App component
│   └── main.tsx          # Application entry point
├── tests/                # Test files
│   ├── components/       # Component tests
│   ├── e2e/             # End-to-end tests
│   └── utils/           # Utility tests
├── docs/                 # Documentation
├── db.json              # Mock database
├── routes.json          # JSON Server routes
├── package.json         # Dependencies and scripts
├── tsconfig.json        # TypeScript configuration
├── vite.config.ts       # Vite configuration
├── tailwind.config.js   # Tailwind CSS configuration
└── README.md            # This file
```

## Technology Stack

### Frontend

- **React 18.2** - UI library
- **TypeScript 5.3** - Type safety
- **React Router 6.22** - Routing
- **Zustand 4.5** - State management

### Styling

- **Tailwind CSS 3.4** - Utility-first CSS framework
- **PostCSS 8.4** - CSS processing

### Build & Development

- **Vite 5.1** - Build tool and dev server
- **ESLint 8.56** - Code linting
- **Prettier 3.2** - Code formatting

### Testing

- **Vitest 1.2** - Unit testing
- **Testing Library** - Component testing
- **Playwright** - E2E testing

### Mock API

- **JSON Server 0.17** - Mock REST API

## Available Scripts

| Command                 | Description                          |
| ----------------------- | ------------------------------------ |
| `npm run dev`           | Start Vite development server        |
| `npm run server`        | Start mock API server                |
| `npm run dev:all`       | Run both dev and server concurrently |
| `npm run build`         | Build for production                 |
| `npm run preview`       | Preview production build             |
| `npm run test`          | Run tests in watch mode              |
| `npm run test:run`      | Run tests once                       |
| `npm run test:coverage` | Run tests with coverage              |
| `npm run test:e2e`      | Run E2E tests                        |
| `npm run lint`          | Lint code                            |
| `npm run lint:fix`      | Lint and fix issues                  |
| `npm run format`        | Format code with Prettier            |
| `npm run format:check`  | Check code formatting                |
| `npm run typecheck`     | Type check without emitting          |

## API Endpoints

The application uses a mock REST API powered by JSON Server. See [API_DOCUMENTATION.md](./docs/API_DOCUMENTATION.md) for complete endpoint documentation.

### Base URL

- Development: `http://localhost:3001/api`
- Production: Configured via `VITE_API_URL`

### Resources

- `/api/products` - Product catalog
- `/api/categories` - Product categories
- `/api/cart` - Shopping cart
- `/api/orders` - Order management

## Contributing

We welcome contributions! Please see our [Contributing Guide](./CONTRIBUTING.md) for details on:

- Code style guide
- Pull request process
- Development workflow
- Testing requirements

### Quick Start for Contributors

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Run tests (`npm run test:run`)
5. Lint your code (`npm run lint`)
6. Commit your changes (`git commit -m 'Add amazing feature'`)
7. Push to your branch (`git push origin feature/amazing-feature`)
8. Open a Pull Request

## Browser Support

| Browser | Version |
| ------- | ------- |
| Chrome  | Latest  |
| Firefox | Latest  |
| Safari  | Latest  |
| Edge    | Latest  |

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2026 E-Commerce Prototype

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Contact

For questions or support, please open an issue on the GitHub repository.

---

Built with React, TypeScript, and Tailwind CSS
