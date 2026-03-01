# Arsitektur Frontend - Multi-Role News Portal

Dokumentasi arsitektur untuk frontend developer yang ingin berkontribusi.

---

## 1. Tech Stack Overview

```
┌─────────────────────────────────────────────────────────┐
│                    Frontend Stack                        │
├─────────────────────────────────────────────────────────┤
│ Framework      │ React 19 + TypeScript                  │
│ Build Tool     │ Vite 7                                 │
│ Styling        │ Tailwind CSS 4                         │
│ UI Components  │ shadcn/ui (Radix UI + Tailwind)        │
│ Routing        │ React Router 7 (Data Mode)             │
│ Server State   │ SWR 2                                  │
│ Client State   │ Zustand 5                              │
│ HTTP Client    │ Axios 1                                │
│ Icons          │ Lucide React                           │
└─────────────────────────────────────────────────────────┘
```

---

## 2. Project Structure

```
packages/fe/
├── src/
│   ├── components/          # UI Components
│   │   ├── ui/             # shadcn primitive components
│   │   │   ├── button.tsx
│   │   │   ├── input.tsx
│   │   │   ├── card.tsx
│   │   │   ├── dropdown-menu.tsx
│   │   │   └── label.tsx
│   │   ├── layout/         # Layout components
│   │   │   ├── header.tsx
│   │   │   ├── footer.tsx
│   │   │   └── main-layout.tsx
│   │   ├── auth/           # Auth-related components
│   │   │   ├── login-form.tsx
│   │   │   └── protected-route.tsx
│   │   └── articles/       # Article components
│   │       ├── article-card.tsx
│   │       ├── article-list.tsx
│   │       └── bookmark-button.tsx
│   │
│   ├── pages/              # Page components (route-level)
│   │   ├── public/         # Public pages
│   │   │   ├── home-page.tsx
│   │   │   ├── article-page.tsx
│   │   │   ├── category-page.tsx
│   │   │   ├── login-page.tsx
│   │   │   ├── register-page.tsx
│   │   │   └── unauthorized-page.tsx
│   │   └── dashboard/      # Protected dashboard pages
│   │       ├── reader/
│   │       │   ├── reader-dashboard.tsx
│   │       │   └── bookmarks-page.tsx
│   │       ├── journalist/
│   │       │   ├── journalist-dashboard.tsx
│   │       │   ├── create-article-page.tsx
│   │       │   └── my-articles-page.tsx
│   │       └── editor/
│   │           ├── editor-dashboard.tsx
│   │           ├── review-queue-page.tsx
│   │           └── categories-page.tsx
│   │
│   ├── hooks/              # Custom React Hooks
│   │   ├── use-auth.ts         # Auth state from Zustand
│   │   ├── use-permissions.ts  # Permission checking
│   │   └── use-articles.ts     # Article queries (SWR)
│   │
│   ├── lib/                # Utilities & Libraries
│   │   ├── axios.ts        # Axios instance config
│   │   ├── auth.ts         # Auth functions
│   │   ├── permissions.ts  # Permission utilities
│   │   └── mock-api.ts     # Mock API for development
│   │
│   ├── store/              # Zustand Stores
│   │   └── auth-store.ts   # Authentication state
│   │
│   ├── router/             # React Router Config
│   │   ├── index.tsx       # Route definitions
│   │   ├── loaders.ts      # Data loaders (auth guards)
│   │   └── actions.ts      # Form actions
│   │
│   ├── types/              # TypeScript Types
│   │   └── index.ts        # Shared types & constants
│   │
│   ├── data/               # Static/Mock Data
│   │   └── mock-data.ts    # Mock data for development
│   │
│   ├── utils/              # Utility Functions
│   │   └── cn.ts           # Class name utility
│   │
│   ├── App.tsx             # Root component
│   └── main.tsx            # Entry point
│
├── public/                 # Static assets
├── .env                    # Environment variables
├── .env.example            # Environment template
├── tailwind.config.js      # Tailwind config
├── postcss.config.js       # PostCSS config
├── vite.config.ts          # Vite config
├── tsconfig.json           # TypeScript config
└── package.json            # Dependencies
```

---

## 3. Architecture Diagram

```
┌──────────────────────────────────────────────────────────────┐
│                         Browser                              │
└──────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌──────────────────────────────────────────────────────────────┐
│                    React Application                          │
├──────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌────────────────────────────────────────────────────────┐  │
│  │                   Entry Point                          │  │
│  │                   main.tsx                             │  │
│  │         (SWR Config + Root Component)                  │  │
│  └────────────────────────────────────────────────────────┘  │
│                            │                                  │
│                            ▼                                  │
│  ┌────────────────────────────────────────────────────────┐  │
│  │                   App.tsx                              │  │
│  │            (RouterProvider)                            │  │
│  └────────────────────────────────────────────────────────┘  │
│                            │                                  │
│                            ▼                                  │
│  ┌────────────────────────────────────────────────────────┐  │
│  │              React Router 7                            │  │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │  │
│  │  │   Routes     │  │   Loaders    │  │   Actions    │ │  │
│  │  │  (index.tsx) │  │ (loaders.ts) │  │ (actions.ts) │ │  │
│  │  └──────────────┘  └──────────────┘  └──────────────┘ │  │
│  └────────────────────────────────────────────────────────┘  │
│                            │                                  │
│              ┌─────────────┴─────────────┐                   │
│              ▼                           ▼                   │
│  ┌─────────────────────┐     ┌─────────────────────┐        │
│  │   Public Pages      │     │  Protected Pages    │        │
│  │  - Home             │     │  - Reader Dashboard │        │
│  │  - Article          │     │  - Journalist Dash  │        │
│  │  - Category         │     │  - Editor Dashboard │        │
│  │  - Login/Register   │     │  - Bookmarks        │        │
│  └─────────────────────┘     └─────────────────────┘        │
│              │                           │                   │
│              └─────────────┬─────────────┘                   │
│                            │                                  │
│              ┌─────────────┴─────────────┐                   │
│              ▼                           ▼                   │
│  ┌─────────────────────┐     ┌─────────────────────┐        │
│  │   Layout Components │     │    Page Components  │        │
│  │  - Header           │     │  - Dashboard Pages  │        │
│  │  - Footer           │     │  - Form Pages       │        │
│  │  - MainLayout       │     │  - Detail Pages     │        │
│  └─────────────────────┘     └─────────────────────┘        │
│              │                           │                   │
│              └─────────────┬─────────────┘                   │
│                            │                                  │
│              ┌─────────────┴─────────────┐                   │
│              ▼                           ▼                   │
│  ┌─────────────────────┐     ┌─────────────────────┐        │
│  │   UI Components     │     │   Feature Components│        │
│  │  - Button           │     │  - ArticleCard      │        │
│  │  - Input            │     │  - ArticleList      │        │
│  │  - Card             │     │  - BookmarkButton   │        │
│  │  - DropdownMenu     │     │  - LoginForm        │        │
│  └─────────────────────┘     └─────────────────────┘        │
│                                                               │
│  ┌────────────────────────────────────────────────────────┐  │
│  │              State Management Layer                    │  │
│  │  ┌──────────────────┐     ┌──────────────────┐        │  │
│  │  │  Client State    │     │   Server State   │        │  │
│  │  │   (Zustand)      │     │     (SWR)        │        │  │
│  │  │  - auth-store    │     │  - useArticles   │        │  │
│  │  │  - user          │     │  - useCategories │        │  │
│  │  │  - token         │     │  - useBookmarks  │        │  │
│  │  └──────────────────┘     └──────────────────┘        │  │
│  └────────────────────────────────────────────────────────┘  │
│                            │                                  │
│              ┌─────────────┴─────────────┐                   │
│              ▼                           ▼                   │
│  ┌─────────────────────┐     ┌─────────────────────┐        │
│  │   Custom Hooks      │     │    API Layer        │        │
│  │  - useAuth          │     │  - axios.ts         │        │
│  │  - usePermissions   │     │  - auth.ts          │        │
│  │  - useArticles      │     │  - mock-api.ts      │        │
│  └─────────────────────┘     └─────────────────────┘        │
│                                                               │
└──────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌──────────────────────────────────────────────────────────────┐
│                    Mock API / Backend                        │
│              (Switch with VITE_USE_REAL_API)                 │
└──────────────────────────────────────────────────────────────┘
```

---

## 4. Data Flow Architecture

### 4.1 Authentication Flow

```
┌─────────┐     ┌──────────┐     ┌──────────┐     ┌──────────┐
│  User   │     │   Form   │     │  auth.ts │     │  Store   │
└────┬────┘     └────┬─────┘     └────┬─────┘     └────┬─────┘
     │               │                │                │
     │ 1. Input      │                │                │
     │ credentials   │                │                │
     ├──────────────>│                │                │
     │               │                │                │
     │               │ 2. Call login()│                │
     │               ├───────────────>│                │
     │               │                │                │
     │               │                │ 3. Mock/Real   │
     │               │                │ API Call       │
     │               │                ├───────────────>│
     │               │                │                │
     │               │                │ 4. Return      │
     │               │                │ user + token   │
     │               │<───────────────┤                │
     │               │                │                │
     │               │ 5. setAuth()   │                │
     │               ├────────────────────────────────>│
     │               │                │                │
     │               │ 6. Redirect    │                │
     │<──────────────┤                │                │
     │               │                │                │
```

### 4.2 Article Fetching Flow (SWR)

```
┌─────────┐     ┌──────────┐     ┌──────────┐     ┌──────────┐
│  Page   │     │useArticles│    │ mock-api │     │  Cache   │
└────┬────┘     └────┬─────┘     └────┬─────┘     └────┬─────┘
     │               │                │                │
     │ 1. Mount      │                │                │
     ├──────────────>│                │                │
     │               │                │                │
     │               │ 2. Check cache │                │
     │               ├────────────────────────────────>│
     │               │                │                │
     │               │ 3. Cache miss  │                │
     │               │                │                │
     │               │ 4. fetcher()   │                │
     │               ├───────────────>│                │
     │               │                │                │
     │               │                │ 5. Get data    │
     │               │                ├───────────────>│
     │               │                │                │
     │               │                │ 6. Return      │
     │               │<───────────────┤                │
     │               │                │                │
     │               │ 7. Update cache│                │
     │               ├────────────────────────────────>│
     │               │                │                │
     │               │ 8. Return data │                │
     │<──────────────┤                │                │
     │               │                │                │
     │ 9. Render     │                │                │
     │ articles      │                │                │
```

### 4.3 Permission Check Flow

```
┌─────────┐     ┌──────────────┐     ┌─────────────┐     ┌──────────┐
│Component│     │usePermissions│     │permissions.ts│    │  Store   │
└────┬────┘     └──────┬───────┘     └──────┬──────┘     └────┬─────┘
     │                 │                    │                 │
     │ 1. Mount        │                    │                 │
     ├────────────────>│                    │                 │
     │                 │                    │                 │
     │                 │ 2. Get user        │                 │
     │                 ├────────────────────────────────────>│
     │                 │                    │                 │
     │                 │ 3. Return user     │                 │
     │                 │<────────────────────────────────────┤
     │                 │                    │                 │
     │                 │ 4. hasPermission() │                 │
     │                 ├───────────────────>│                 │
     │                 │                    │                 │
     │                 │                    │ 5. Check matrix │
     │                 │                    ├───────────────>│
     │                 │                    │                 │
     │                 │                    │ 6. Return bool  │
     │                 │<───────────────────┤                 │
     │                 │                    │                 │
     │                 │ 7. Return result   │                 │
     │<────────────────┤                    │                 │
     │                 │                    │                 │
     │ 8. Conditional  │                    │                 │
     │    render       │                    │                 │
```

---

## 5. State Management

### 5.1 Client State (Zustand)

```typescript
// store/auth-store.ts
interface AuthState {
  // State
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  
  // Actions
  setAuth: (user: User, token: string) => void;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
}
```

**Kapan menggunakan Zustand:**
- ✅ Authentication state (user, token)
- ✅ UI state yang global (theme, sidebar open/close)
- ✅ Form state yang kompleks

**Kapan TIDAK menggunakan Zustand:**
- ❌ Server state (gunakan SWR)
- ❌ Local component state (gunakan useState)
- ❌ URL state (gunakan React Router)

### 5.2 Server State (SWR)

```typescript
// hooks/use-articles.ts
export function useArticles(params?: { category?: string; limit?: number }) {
  const { data, error, isLoading, mutate } = useSWR<Article[]>(
    `/articles${queryString}`,
    fetcher
  );
  
  return {
    articles: data,
    isLoading,
    isError: error,
    mutate,  // Manual revalidate
  };
}
```

**Kapan menggunakan SWR:**
- ✅ Data dari API (articles, categories, users)
- ✅ Data yang perlu auto-revalidate
- ✅ Data yang perlu optimistic updates

**Fitur SWR yang digunakan:**
- Auto-caching
- Auto-revalidate on focus
- Deduping (multiple same requests = 1 request)
- Mutate for manual revalidation

---

## 6. Routing Architecture

### 6.1 Route Structure

```typescript
// router/index.tsx
export const router = createBrowserRouter([
  // Public Routes
  { path: '/', element: <MainLayout><HomePage /></MainLayout> },
  { path: '/login', element: <LoginPage /> },
  { path: '/register', element: <RegisterPage /> },
  { path: '/unauthorized', element: <UnauthorizedPage /> },
  
  // Protected Routes (with role guards)
  {
    path: '/dashboard/reader',
    element: (
      <ProtectedRoute allowedRoles={[Role.READER, ...]}>
        <ReaderDashboard />
      </ProtectedRoute>
    ),
  },
  // ... more protected routes
]);
```

### 6.2 Route Protection Flow

```
┌─────────────────────────────────────────────────────────┐
│              Route Access Attempt                        │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
          ┌──────────────────────┐
          │  ProtectedRoute      │
          │  Component Renders   │
          └─────────┬────────────┘
                    │
                    ▼
          ┌──────────────────────┐
          │ Check isAuthenticated│
          └─────────┬────────────┘
                    │
         ┌──────────┴──────────┐
         │                     │
         ▼ No                  ▼ Yes
┌─────────────────┐   ┌──────────────────┐
│ Redirect to     │   │ Check allowedRoles│
│ /login          │   └─────────┬────────┘
└─────────────────┘             │
                     ┌──────────┴──────────┐
                     │                     │
                     ▼ No                  ▼ Yes
              ┌─────────────────┐  ┌────────────────┐
              │ Redirect to     │  │ Render Children│
              │ /unauthorized   │  │ (Dashboard)    │
              └─────────────────┘  └────────────────┘
```

---

## 7. Component Hierarchy

### 7.1 Page Structure

```
App
└── RouterProvider
    └── Route
        ├── MainLayout
        │   ├── Header
        │   │   ├── Logo
        │   │   ├── Navigation
        │   │   └── UserMenu (Dropdown)
        │   ├── Page Content
        │   │   ├── HomePage
        │   │   │   └── ArticleList
        │   │   │       └── ArticleCard (x6)
        │   │   ├── ArticlePage
        │   │   │   ├── ArticleDetail
        │   │   │   └── BookmarkButton
        │   │   └── Dashboard Pages
        │   │       ├── ReaderDashboard
        │   │       ├── JournalistDashboard
        │   │       └── EditorDashboard
        │   └── Footer
        └── (ProtectedRoute wrapper for dashboards)
```

### 7.2 Component Types

| Type | Location | Purpose | Example |
|------|----------|---------|---------|
| **Layout** | `components/layout/` | Page structure | Header, Footer, MainLayout |
| **UI Primitive** | `components/ui/` | Reusable UI | Button, Input, Card |
| **Feature** | `components/articles/` | Business logic | ArticleCard, BookmarkButton |
| **Page** | `pages/` | Route-level | HomePage, Dashboard pages |

---

## 8. API Layer Architecture

### 8.1 Dual API Mode

```
┌─────────────────────────────────────────────────────┐
│                  Application                         │
└────────────────────┬────────────────────────────────┘
                     │
                     ▼
          ┌──────────────────────┐
          │   lib/auth.ts        │
          │   lib/mock-api.ts    │
          └─────────┬────────────┘
                    │
                    ▼
          ┌──────────────────────┐
          │ VITE_USE_REAL_API    │
          └─────────┬────────────┘
                    │
         ┌──────────┴──────────┐
         │                     │
         ▼ false               ▼ true
┌─────────────────┐   ┌─────────────────┐
│   Mock API      │   │   Real API      │
│   (mock-api.ts) │   │   (axios.ts)    │
│   - In-memory   │   │   - HTTP calls  │
│   - Instant     │   │   - Backend     │
│   - Dev only    │   │   - Production  │
└─────────────────┘   └─────────────────┘
```

### 8.2 Switching API Mode

```env
# .env
VITE_USE_REAL_API=false  # Use mock API (default)
VITE_USE_REAL_API=true   # Use real backend API
```

---

## 9. Permission System

### 9.1 Role-Permission Matrix

```typescript
// types/index.ts
export const PERMISSIONS: Record<Role, string[]> = {
  reader: [
    'read:article',
    'bookmark:article',
    'manage:profile',
  ],
  journalist: [
    'read:article',
    'bookmark:article',
    'manage:profile',
    'create:article',
    'edit:own_article',
    'delete:own_article',
    'view:own_analytics',
  ],
  editor: [
    'read:article',
    'bookmark:article',
    'manage:profile',
    'create:article',
    'edit:any_article',
    'delete:any_article',
    'approve:article',
    'reject:article',
    'manage:category',
    'view:all_analytics',
  ],
};
```

### 9.2 Permission Usage

```typescript
// Route-level protection
<ProtectedRoute allowedRoles={[Role.EDITOR]}>
  <EditorDashboard />
</ProtectedRoute>

// Component-level protection
const { hasPermission } = usePermissions();

{hasPermission('edit:own_article') && (
  <Button>Edit Article</Button>
)}

// Utility functions
import { canEditArticle } from '@/lib/permissions';

const canEdit = canEditArticle(user.role, isAuthor);
```

---

## 10. Adding New Features - Checklist

### 10.1 New Page

```markdown
- [ ] Create page component in `pages/`
- [ ] Add route in `router/index.tsx`
- [ ] Add to ProtectedRoute if needed
- [ ] Add loader if data fetching required
- [ ] Test access control
```

### 10.2 New API Endpoint

```markdown
- [ ] Add to `lib/mock-api.ts` (mock implementation)
- [ ] Add to real API service (when backend ready)
- [ ] Create/Update hook in `hooks/`
- [ ] Test with mock data
- [ ] Update types in `types/index.ts`
```

### 10.3 New Permission

```markdown
- [ ] Add to PERMISSIONS matrix in `types/index.ts`
- [ ] Update role permissions
- [ ] Add helper function in `lib/permissions.ts` if needed
- [ ] Update components that check permissions
```

### 10.4 New Component

```markdown
- [ ] Create in appropriate folder (`components/ui/` or `components/feature/`)
- [ ] Export from folder
- [ ] Add Storybook story (optional)
- [ ] Test with different states (loading, error, success)
```

---

## 11. Development Workflow

### 11.1 Local Development

```bash
# Install dependencies
yarn install

# Start dev server (FE only)
cd packages/fe
yarn dev

# Start dev server (from root, both FE + BE)
yarn dev

# Build
yarn build

# Lint
yarn lint:fe
```

### 11.2 Environment Setup

```bash
# Copy environment template
cp .env.example .env

# Edit .env
VITE_USE_REAL_API=false  # Use mock for development
VITE_API_URL=http://localhost:3001/api
```

### 11.3 Testing Credentials

```
Reader:    reader@example.com / password
Journalist: journalist@example.com / password
Editor:    editor@example.com / password
```

---

## 12. Code Style & Conventions

### 12.1 File Naming

- **Components**: PascalCase (`ArticleCard.tsx`)
- **Hooks**: camelCase with `use` prefix (`useAuth.ts`)
- **Utils**: camelCase (`cn.ts`)
- **Types**: PascalCase (`index.ts` for exports)

### 12.2 Import Order

```typescript
// 1. React
import { useState } from 'react';

// 2. Third-party libraries
import { useSWR } from 'swr';

// 3. Internal modules (with @ alias)
import { useAuth } from '@/hooks/use-auth';

// 4. Components
import { Button } from '@/components/ui/button';

// 5. Types
import type { Article } from '@/types';
```

### 12.3 Component Structure

```typescript
import { } from 'react';
import { } from '@/components';
import type { } from '@/types';

// Component interface
interface ComponentProps {
  prop: Type;
}

// Component
export function Component({ prop }: ComponentProps) {
  // Hooks
  // State
  // Handlers
  // Effects
  
  // Render
  return (
    <div>Content</div>
  );
}
```

---

## 13. Performance Considerations

### 13.1 Code Splitting

- Routes are automatically code-split by Vite
- Large components can be lazy-loaded:
  ```typescript
  const HeavyComponent = lazy(() => import('./HeavyComponent'));
  ```

### 13.2 Caching Strategy

- SWR auto-caches all GET requests
- Cache duration: until stale (configurable)
- Revalidate on: focus, reconnect, manual mutate

### 13.3 Bundle Optimization

```bash
# Analyze bundle size
yarn build
# Check warning for chunks > 500KB
```

Current bundle: ~508KB (unminified), ~163KB (gzipped)

---

## 14. Troubleshooting

### Common Issues

| Issue | Solution |
|-------|----------|
| Module not found | Check `@` alias in tsconfig.json |
| SWR not refetching | Check key uniqueness, use mutate() |
| Protected route redirecting | Check token in localStorage, check role |
| Mock API not working | Check VITE_USE_REAL_API=false in .env |
| Tailwind styles not applying | Check content paths in tailwind config |

---

## 15. Resources

- [React Router v7 Docs](https://reactrouter.com/)
- [SWR Docs](https://swr.vercel.app/)
- [Zustand Docs](https://zustand-demo.pmnd.rs/)
- [shadcn/ui Docs](https://ui.shadcn.com/)
- [Tailwind CSS v4 Docs](https://tailwindcss.com/)

---

**Last Updated:** 2026-03-01  
**Version:** 1.0  
**Maintained By:** Frontend Team
