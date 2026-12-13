# AmrachNet Web Client - Project Overview

Last updated: 2026-12-13

## 1. Project summary

This folder contains the AmrachNet web client: a React single-page application for a business-to-business marketplace. It includes a public storefront, buyer and supplier account flows, supplier product management, and an admin dashboard.

This is the frontend only. Authentication, users, companies, products, categories, invoice analytics, and supplier-verification operations depend on a separately hosted backend API.

## 2. Technology

- React 18 and TypeScript
- Vite with the React SWC plugin
- React Router for client-side routes
- TanStack React Query for API data fetching, caching, mutations, and invalidation
- Axios for HTTP requests
- React Hook Form and Zod for forms and validation
- Tailwind CSS and shadcn-style components built on Radix UI
- Lucide React for icons
- Sonner and the shared toast components for notifications
- Recharts is installed for charting; the Reports page does not currently use it

## 3. Implemented functionality

### Public storefront

The home route (`/`) contains the main marketplace layout:

- Responsive navigation, category selection, search input, account actions, and mobile menu
- Hero content and marketplace service sections
- Category, featured-product, and supplier showcase sections
- Footer link groups and responsive mobile accordions

The featured products, categories, and supplier showcase are currently sample data defined in frontend components; they are not loaded from the API. Some navigation and footer links are visual placeholders.

### Authentication and roles

- Buyer registration with name, email, phone, password, and optional company
- Supplier registration with TIN lookup, license selection, and registration using verified-license details
- Login with a remember-me choice
- Session bootstrap from a stored token and user lookup through `/api/Auth/me`
- Logout clears stored tokens and redirects to the storefront home page
- Role-aware navigation defaults: admins go to `/dashboard`; other users go to `/account`
- Protected routes redirect unauthenticated users to `/login`, retaining their original route as return state
- Admin-only routes are guarded by role checks
- Shared API error extraction supports common .NET ProblemDetails response fields

Tokens are stored in `localStorage` when remember-me is selected and otherwise in `sessionStorage`. The refresh token is stored when the API returns one. Unauthorized API responses trigger a session re-verification through the auth context.

### Supplier product management

Supplier accounts can access `/account/products` when a company is associated with the account. The product list supports:

- Listing products, including inactive products
- Client-side search by product name or category
- Creating, editing, deleting, and activating/deactivating products
- Product details including category, description, unit, minimum order quantity, lead time, variants, prices, currencies, quantities, and image URLs
- Form validation for required fields, variants, and image URLs
- Loading, empty, and error states
- A create-success prompt with **Add another product** and **Done — view products** actions
- Automatic React Query product-list invalidation/refetch after product create or update, so the list does not require a manual browser refresh

The active product dialog is `src/components/account/ProductForm.tsx`. There is also a separate `src/pages/account/ProductForm.tsx` file; the products page currently imports the component-folder version.

### Admin dashboard

Admin users can access:

- `/dashboard`: invoice analytics cards for total invoices, total revenue, and overdue invoices, using `/api/Invoice/analytics`
- `/dashboard/users`: user list with client-side search and role/status display
- `/dashboard/supplier-verification`: list of suppliers pending manual verification, external verification links, and an approval action
- `/dashboard/reports`: placeholder page; charts and export are not implemented
- `/dashboard/settings`: currently displays the signed-in email only

The supplier-verification page notes that the external eTrade API is unavailable and presents a manual verification flow. The UI requests pending users from `/api/Users` and submits approvals through `/api/Users/{id}/verify-manual`.

### Shared branding and layout

The shared `BrandLogo` component uses the same logo asset and responsive size throughout the storefront, account, product, dashboard, authentication, and not-found pages. The admin dashboard has its own sidebar layout. Account and dashboard logout controls return users to `/`.

## 4. Route map

| Route | Access | Page |
| --- | --- | --- |
| `/` | Public | Storefront |
| `/login` | Public | Sign in |
| `/signup` | Public | Buyer registration |
| `/signup/supplier` | Public | Supplier registration and license lookup |
| `/forgot-password` | Public | Password reset form UI |
| `/account` | Authenticated | Account overview |
| `/account/products` | Authenticated supplier/company account | Product management |
| `/dashboard` | Admin | Invoice analytics |
| `/dashboard/users` | Admin | User directory |
| `/dashboard/reports` | Admin | Reports placeholder |
| `/dashboard/settings` | Admin | Basic settings placeholder |
| `/dashboard/supplier-verification` | Admin | Manual supplier verification |
| `*` | Public | Not-found page |

## 5. Source structure

```text
amrachnet.web.application.client/
|-- public/
|   |-- 404.html
|   `-- vite.svg
|-- src/
|   |-- api/
|   |   |-- apiClient.ts
|   |   |-- authService.ts
|   |   |-- companyService.ts
|   |   |-- licenseService.ts
|   |   |-- productService.ts
|   |   `-- userService.ts
|   |-- assets/
|   |   |-- image/LOGOCLEAN.png    Shared marketplace logo
|   |   `-- react.svg
|   |-- components/
|   |   |-- account/
|   |   |   `-- ProductForm.tsx    Active supplier product form dialog
|   |   |-- dashboard/
|   |   |   |-- Dashboard.tsx
|   |   |   |-- Reports.tsx
|   |   |   |-- Settings.tsx
|   |   |   |-- SupplierVerification.tsx
|   |   |   `-- Users.tsx
|   |   |-- home/
|   |   |   |-- CategoryGrid.tsx
|   |   |   |-- FeaturedProducts.tsx
|   |   |   |-- HeroSection.tsx
|   |   |   |-- ProductCard.tsx
|   |   |   |-- SupplierShowcase.tsx
|   |   |   `-- TradeServices.tsx
|   |   |-- layout/
|   |   |   |-- BrandLogo.tsx
|   |   |   |-- DashboardLayout.tsx
|   |   |   |-- Footer.tsx
|   |   |   `-- Header.tsx
|   |   |-- ui/                    48 reusable Radix/shadcn-style primitives:
|   |   |   |-- accordion.tsx, alert-dialog.tsx, alert.tsx, aspect-ratio.tsx
|   |   |   |-- avatar.tsx, badge.tsx, breadcrumb.tsx, button.tsx
|   |   |   |-- calendar.tsx, card.tsx, carousel.tsx, chart.tsx
|   |   |   |-- checkbox.tsx, collapsible.tsx, command.tsx, context-menu.tsx
|   |   |   |-- dialog.tsx, drawer.tsx, dropdown-menu.tsx, form.tsx
|   |   |   |-- hover-card.tsx, input-otp.tsx, input.tsx, label.tsx
|   |   |   |-- menubar.tsx, navigation-menu.tsx, pagination.tsx, popover.tsx
|   |   |   |-- progress.tsx, radio-group.tsx, resizable.tsx, scroll-area.tsx
|   |   |   |-- select.tsx, separator.tsx, sheet.tsx, sidebar.tsx
|   |   |   |-- skeleton.tsx, slider.tsx, sonner.tsx, switch.tsx
|   |   |   |-- table.tsx, tabs.tsx, textarea.tsx, toast.tsx
|   |   |   |-- toaster.tsx, toggle-group.tsx, toggle.tsx, tooltip.tsx
|   |   |   `-- use-toast.ts
|   |   |-- NavLink.tsx
|   |   `-- RequireRole.tsx
|   |-- context/
|   |   |-- AuthContext.tsx
|   |   `-- ProtectedRoute.tsx
|   |-- hooks/
|   |   |-- use-mobile.tsx
|   |   `-- use-toast.ts
|   |-- lib/
|   |   |-- roles.ts
|   |   `-- utils.ts
|   |-- pages/
|   |   |-- account/
|   |   |   |-- Account.tsx
|   |   |   |-- ProductForm.tsx    Separate legacy/duplicate form file
|   |   |   `-- Products.tsx
|   |   |-- auth/
|   |   |   |-- Login.tsx
|   |   |   |-- PasswordReset.tsx
|   |   |   |-- SignUp.tsx
|   |   |   `-- SupplierSignUp.tsx
|   |   |-- index.tsx              Storefront route composition
|   |   `-- NotFound.tsx
|   |-- types/
|   |   |-- api.ts
|   |   `-- product.ts
|   |-- App.tsx                    Providers and route configuration
|   |-- App.css
|   |-- index.css
|   |-- main.tsx                   Browser entry point
|   `-- vite-env.d.ts
|-- components.json                UI generator configuration
|-- eslint.config.js
|-- index.html
|-- package.json
|-- package-lock.json
|-- bun.lock
|-- postcss.config.js
|-- tailwind.config.ts
|-- tsconfig.json
|-- tsconfig.app.json
|-- tsconfig.node.json
|-- vite.config.js
|-- amrachnet.web.application.client.esproj
|-- README.md                      Original Vite template readme
`-- CHANGELOG.md
```

### Key source files

- `src/App.tsx`: application providers and route tree
- `src/context/AuthContext.tsx`: current user, session bootstrap, login, and logout
- `src/context/ProtectedRoute.tsx`: authentication check for protected routes
- `src/components/RequireRole.tsx` and `src/lib/roles.ts`: role checks and role-based landing routes
- `src/api/apiClient.ts`: Axios base URL, bearer token attachment, unauthorized-response handling, and API error formatting
- `src/api/authService.ts`: login, registration, current-user lookup, and token clearing
- `src/api/productService.ts`: product/category API operations
- `src/types/api.ts` and `src/types/product.ts`: frontend API contracts
- `src/components/layout/BrandLogo.tsx`: single shared logo component
- `src/pages/account/Products.tsx` and `src/components/account/ProductForm.tsx`: supplier product list and form

The `src/components/ui` folder contains reusable controls such as buttons, dialogs, tables, forms, selects, alerts, tabs, tooltips, and toasts. `src/hooks/use-toast.ts` and `src/components/ui/use-toast.ts` are separate toast-hook files present in the repository.

## 6. Backend API integration

The frontend reads the backend base URL from `VITE_API_BASE_URL`. The API modules currently call these endpoints:

| Area | Endpoints used |
| --- | --- |
| Authentication | `POST /api/Auth/login`, `POST /api/Auth/register`, `GET /api/Auth/me` |
| Users | `GET /api/Users`, `GET /api/Users/{id}`, `GET /api/Users/email/{email}`, `GET /api/Users/company/{companyId}`, `PUT /api/Users/{id}`, `DELETE /api/Users/{id}` |
| Supplier verification | `GET /api/SupplierVerification/lookup?tin=...`, `POST /api/Users/{id}/verify-manual` |
| Companies | `GET /api/Companies`, `GET /api/Companies/{id}`, `POST /api/Companies` |
| Products | `GET /api/Product/supplier/{supplierId}`, `GET /api/Product/{id}`, `POST /api/Product`, `PUT /api/Product/{id}`, `DELETE /api/Product/{id}`, `PATCH /api/Product/{id}/toggle-status` |
| Categories | `GET /api/Category` |
| Dashboard analytics | `GET /api/Invoice/analytics` |

The exact response contract and authorization requirements are owned by the backend. The frontend has TypeScript interfaces for the user, company, product, category, and authentication payloads.

## 7. Local development and deployment

Use Node.js with npm and install the dependencies from the lockfile:

```sh
npm install
npm run dev
```

Available scripts:

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server (configured for port 8080) |
| `npm run build` | Create the production bundle in `dist/` |
| `npm run build:dev` | Build using Vite's development mode |
| `npm run preview` | Preview the production bundle locally |
| `npm run lint` | Run ESLint |
| `npm run deploy` | Deploy `dist/` with `gh-pages` |

The Vite production base path is `/amrach-net-frontend/`, matching the configured GitHub Pages deployment path. Vite maps the `@/` import alias to `src/`.

Set `VITE_API_BASE_URL` in a local Vite environment file for API access. Do not commit local `.env` files or place private credentials in `VITE_*` variables: Vite exposes those values to client-side code.

## 8. Current implementation status and known gaps

- Password reset is currently a presentation-only form; submission is prevented and no reset API is called.
- Home product/category/supplier showcases are sample frontend data, not API-backed marketplace search or catalog results.
- The header search control and several footer/navigation links are UI placeholders.
- Account links for profile and account settings do not currently have corresponding routes in `src/App.tsx`.
- Reports, dashboard settings, and other not-yet-connected areas are placeholders.
- No application test files under `src/` or `test` script are currently configured.
- The latest checked TypeScript build and Vite production build succeeded. The production build reports a large JavaScript chunk and an outdated Browserslist database.
- Full ESLint currently reports existing `any`/unused-variable errors in supplier-verification and supplier-signup code, along with Fast Refresh warnings in shared component files. Linting the recently changed product and branding components passed.
