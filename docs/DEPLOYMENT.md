# Deployment Guide

This guide covers deployment options and considerations for deploying the E-Commerce Prototype to production.

## Table of Contents

- [Deployment Options](#deployment-options)
- [Environment Variables](#environment-variables)
- [Build Process](#build-process)
- [Production Considerations](#production-considerations)
- [Troubleshooting](#troubleshooting)

## Deployment Options

### Vercel

Vercel is the recommended platform for deploying this React application.

#### One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/ecommerce-prototype)

#### Manual Deployment

1. Install Vercel CLI:

   ```bash
   npm install -g vercel
   ```

2. Login to Vercel:

   ```bash
   vercel login
   ```

3. Deploy:

   ```bash
   vercel
   ```

4. Deploy to production:
   ```bash
   vercel --prod
   ```

#### Vercel Configuration

Create `vercel.json` in the root directory:

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "devCommand": "npm run dev",
  "installCommand": "npm install",
  "framework": "vite",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

### Netlify

#### One-Click Deploy

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/yourusername/ecommerce-prototype)

#### Manual Deployment

1. Install Netlify CLI:

   ```bash
   npm install -g netlify-cli
   ```

2. Login:

   ```bash
   netlify login
   ```

3. Deploy:
   ```bash
   netlify deploy --prod
   ```

#### Netlify Configuration

Create `netlify.toml` in the root directory:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[build.environment]
  NODE_VERSION = "18"
```

### GitHub Pages

1. Install gh-pages:

   ```bash
   npm install -D gh-pages
   ```

2. Add scripts to `package.json`:

   ```json
   {
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. Update `vite.config.ts` with base path:

   ```typescript
   export default defineConfig({
     base: '/ecommerce-prototype/',
     // ... other config
   });
   ```

4. Deploy:
   ```bash
   npm run deploy
   ```

### Docker

Create `Dockerfile` in the root directory:

```dockerfile
# Build stage
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

Create `nginx.conf`:

```nginx
server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api {
        proxy_pass http://your-api-server:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Build and run:

```bash
docker build -t ecommerce-prototype .
docker run -p 80:80 ecommerce-prototype
```

### Traditional Web Server

1. Build the application:

   ```bash
   npm run build
   ```

2. Upload the `dist` folder to your web server

3. Configure server rewrites for SPA routing:

   **Apache** (`.htaccess`):

   ```apache
   <IfModule mod_rewrite.c>
     RewriteEngine On
     RewriteBase /
     RewriteRule ^index\.html$ - [L]
     RewriteCond %{REQUEST_FILENAME} !-f
     RewriteCond %{REQUEST_FILENAME} !-d
     RewriteRule . /index.html [L]
   </IfModule>
   ```

   **Nginx**:

   ```nginx
   location / {
       try_files $uri $uri/ /index.html;
   }
   ```

## Environment Variables

### Required Variables

| Variable               | Description      | Default                 | Required |
| ---------------------- | ---------------- | ----------------------- | -------- |
| `VITE_API_URL`         | Backend API URL  | `/api`                  | No       |
| `VITE_APP_NAME`        | Application name | `E-Commerce Prototype`  | No       |
| `VITE_APP_URL`         | Application URL  | `http://localhost:5173` | No       |
| `VITE_ENABLE_MOCK_API` | Enable mock API  | `true`                  | No       |

### Setting Environment Variables

#### Vercel

1. Go to Project Settings > Environment Variables
2. Add each variable
3. Redeploy for changes to take effect

Or use `.env.production.local`:

```env
VITE_API_URL=https://api.yourdomain.com
VITE_APP_NAME=E-Commerce Prototype
VITE_APP_URL=https://yourdomain.com
VITE_ENABLE_MOCK_API=false
```

#### Netlify

1. Go to Site Settings > Build & Deploy > Environment
2. Add environment variables
3. Trigger new deploy

Or use `.env.production`:

```env
VITE_API_URL=https://api.yourdomain.com
```

#### Docker

```bash
docker run -e VITE_API_URL=https://api.yourdomain.com -p 80:80 ecommerce-prototype
```

### Environment-Specific Configurations

#### Development (`.env.development`)

```env
VITE_API_URL=http://localhost:3001/api
VITE_APP_NAME=E-Commerce Prototype (Dev)
VITE_APP_URL=http://localhost:5173
VITE_ENABLE_MOCK_API=true
```

#### Production (`.env.production`)

```env
VITE_API_URL=https://api.yourdomain.com
VITE_APP_NAME=E-Commerce Prototype
VITE_APP_URL=https://yourdomain.com
VITE_ENABLE_MOCK_API=false
```

## Build Process

### Local Build

```bash
# Install dependencies
npm install

# Run type checking
npm run typecheck

# Run linter
npm run lint

# Run tests
npm run test:run

# Build for production
npm run build
```

### Build Output

The build process creates:

- `dist/` - Production-ready files
  - `index.html` - Main HTML file
  - `assets/` - Minified JS and CSS
  - `images/` - Optimized images

### Build Optimization

The build includes:

- Tree shaking for dead code elimination
- Minification of JS and CSS
- Asset optimization
- Code splitting for lazy loading
- Source map generation (optional)

### Custom Build Configuration

Modify `vite.config.ts` for custom builds:

```typescript
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          Zustand: ['zustand'],
        },
      },
    },
    sourcemap: false, // Disable source maps in production
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true, // Remove console.logs
      },
    },
  },
});
```

## Production Considerations

### Performance

1. **Enable Compression**
   - Configure gzip/brotli on your server
   - Vite automatically creates compressed assets

2. **CDN Integration**
   - Serve static assets from CDN
   - Configure `VITE_CDN_URL` for asset paths

3. **Caching Strategy**
   - Set appropriate cache headers
   - Use content-hash based filenames (automatic with Vite)

4. **Image Optimization**
   - Use WebP format where supported
   - Implement lazy loading (already implemented)
   - Consider using an image CDN

### Security

1. **HTTPS**
   - Always use HTTPS in production
   - Enable HSTS headers

2. **Content Security Policy**

   ```nginx
   add_header Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline';";
   ```

3. **Environment Variables**
   - Never commit `.env` files
   - Use platform secrets management
   - Validate all environment variables

4. **API Security**
   - Implement rate limiting
   - Use authentication for protected endpoints
   - Validate all inputs

### Monitoring

1. **Error Tracking**
   - Integrate Sentry or similar
   - Track JavaScript errors
   - Monitor API failures

2. **Analytics**
   - Add Google Analytics or similar
   - Track user behavior
   - Monitor conversion funnels

3. **Performance Monitoring**
   - Use Web Vitals
   - Monitor Core Web Vitals
   - Track page load times

### SEO

1. **Meta Tags**
   - Add proper title and description
   - Include Open Graph tags
   - Add Twitter Card metadata

2. **Sitemap**
   - Generate XML sitemap
   - Submit to search engines

3. **Structured Data**
   - Add JSON-LD for products
   - Implement breadcrumbs

## Troubleshooting

### Common Issues

#### Build Fails

**Issue**: `npm run build` fails with TypeScript errors

**Solution**:

```bash
# Check for type errors
npm run typecheck

# Fix errors before building
# Or temporarily disable type checking in vite.config.ts
```

**Issue**: Build succeeds but app doesn't load

**Solution**:

- Check base path configuration
- Verify asset paths in browser dev tools
- Ensure server rewrites are configured

#### Routing Issues

**Issue**: 404 errors on page refresh

**Solution**:

- Configure server rewrites (see deployment options above)
- Ensure all routes point to `index.html`

#### API Connection Issues

**Issue**: Cannot connect to API in production

**Solution**:

```bash
# Check environment variable
echo $VITE_API_URL

# Verify CORS configuration on API server
# Check network tab in browser dev tools
```

#### Performance Issues

**Issue**: Slow initial load

**Solution**:

- Enable compression on server
- Check bundle size: `npm run build -- --debug`
- Implement code splitting
- Use CDN for static assets

**Issue**: Large bundle size

**Solution**:

```bash
# Analyze bundle
npm install -D rollup-plugin-visualizer

# Add to vite.config.ts
import { visualizer } from 'rollup-plugin-visualizer';

export default defineConfig({
  plugins: [
    react(),
    visualizer(),
  ],
});
```

### Debug Mode

Enable debug logging:

```env
VITE_DEBUG=true
```

### Logs

**Vercel**:

```bash
vercel logs <deployment-url>
```

**Netlify**:

- Check Netlify dashboard > Deploys > Click deploy > View deploy log

**Docker**:

```bash
docker logs <container-id>
```

## Support

For additional help:

1. Check the [README.md](../README.md)
2. Review [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)
3. Open an issue on GitHub
