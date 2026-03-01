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

### 3.1 High-Level Architecture

```mermaid
flowchart TB
    subgraph Browser["Browser"]
        subgraph React["React Application"]
            Entry["main.tsx<br/>Entry Point + SWR Config"]
            App["App.tsx<br/>RouterProvider"]
            
            subgraph Router["React Router 7"]
                Routes["Routes<br/>index.tsx"]
                Loaders["Loaders<br/>loaders.ts"]
                Actions["Actions<br/>actions.ts"]
            end
            
            subgraph Pages["Pages"]
                Public["Public Pages<br/>- Home<br/>- Article<br/>- Category<br/>- Login/Register"]
                Protected["Protected Pages<br/>- Reader Dashboard<br/>- Journalist Dashboard<br/>- Editor Dashboard"]
            end
            
            subgraph Layout["Layout Components"]
                Header["Header"]
                Footer["Footer"]
                MainLayout["MainLayout"]
            end
            
            subgraph Components["Components"]
                UI["UI Components<br/>- Button<br/>- Input<br/>- Card<br/>- DropdownMenu"]
                Feature["Feature Components<br/>- ArticleCard<br/>- ArticleList<br/>- BookmarkButton<br/>- LoginForm"]
            end
            
            subgraph State["State Management"]
                Client["Client State<br/>Zustand<br/>- auth-store"]
                Server["Server State<br/>SWR<br/>- useArticles<br/>- useCategories<br/>- useBookmarks"]
            end
            
            subgraph Hooks["Custom Hooks"]
                UseAuth["useAuth"]
                UsePerm["usePermissions"]
                UseArt["useArticles"]
            end
            
            subgraph API["API Layer"]
                Axios["axios.ts"]
                Auth["auth.ts"]
                Mock["mock-api.ts"]
            end
        end
        
        Storage["LocalStorage<br/>- Token"]
    end
    
    subgraph External["External"]
        MockAPI["Mock API / Backend<br/>VITE_USE_REAL_API switch"]
    end
    
    Entry --> App
    App --> Router
    Routes --> Loaders
    Routes --> Actions
    Router --> Public
    Router --> Protected
    Public --> Layout
    Protected --> Layout
    Layout --> Components
    Components --> UI
    Components --> Feature
    Public --> State
    Protected --> State
    State --> Client
    State --> Server
    Client --> Hooks
    Server --> Hooks
    Hooks --> API
    API --> MockAPI
    Client -.-> Storage
```

---

## 4. Data Flow Architecture

### 4.1 Authentication Flow

```mermaid
sequenceDiagram
    autonumber
    participant U as User
    participant FE as Frontend
    participant AUTH as auth.ts
    participant API as Mock/Real API
    participant STORE as auth-store
    participant LS as LocalStorage

    U->>FE: Input credentials
    U->>FE: Click "Sign In"
    FE->>AUTH: login(credentials)
    API->>API: Validate credentials
    AUTH->>API: POST /auth/login
    API-->>AUTH: user + token
    AUTH->>STORE: setAuth(user, token)
    STORE->>LS: Save token
    STORE-->>FE: Auth updated
    FE->>FE: Check user role
    FE->>FE: Redirect to dashboard
    FE-->>U: Show dashboard
```

### 4.2 Article Fetching Flow (SWR)

```mermaid
sequenceDiagram
    autonumber
    participant Page as Page Component
    participant Hook as useArticles Hook
    participant SWR as SWR Cache
    participant Fetcher as fetcher
    participant API as Mock/Real API

    Page->>Hook: useArticles(params)
    Hook->>SWR: Check cache
    SWR-->>Hook: Cache miss
    Hook->>Fetcher: Trigger fetch
    Fetcher->>API: GET /articles
    API-->>Fetcher: articles data
    Fetcher->>SWR: Update cache
    SWR-->>Hook: Return data
    Hook-->>Page: { articles, isLoading }
    Page->>Page: Render articles
```

### 4.3 Permission Check Flow

```mermaid
sequenceDiagram
    autonumber
    participant Comp as Component
    participant Hook as usePermissions
    participant STORE as auth-store
    participant Perm as permissions.ts
    participant Matrix as PERMISSIONS

    Comp->>Hook: usePermissions()
    Hook->>STORE: Get user
    STORE-->>Hook: user
    Hook->>Comp: { user, hasPermission }
    Comp->>Hook: hasPermission('edit:article')
    Hook->>Perm: hasPermission(role, permission)
    Perm->>Matrix: Check permission matrix
    Matrix-->>Perm: boolean
    Perm-->>Hook: true/false
    Hook-->>Comp: permission result
    Comp->>Comp: Conditional render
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

```mermaid
flowchart TD
    Start([Route Access Attempt]) --> Protected[ProtectedRoute Component]
    Protected --> CheckAuth{Check<br/>isAuthenticated?}
    CheckAuth -->|No| RedirectLogin[Redirect to /login]
    CheckAuth -->|Yes| CheckRole{Check<br/>allowedRoles?}
    CheckRole -->|No Match| RedirectUnauthorized[Redirect to /unauthorized]
    CheckRole -->|Match| Render[Render Dashboard]
    
    style Start fill:#e1f5ff
    style Protected fill:#fff4e1
    style CheckAuth fill:#ffe1e1
    style CheckRole fill:#ffe1e1
    style RedirectLogin fill:#ffe1e1
    style RedirectUnauthorized fill:#ffe1e1
    style Render fill:#e1ffe1
```

---

## 7. Component Hierarchy

### 7.1 Component Hierarchy

```mermaid
flowchart TB
    subgraph App["App"]
        Router["RouterProvider"]
        
        subgraph Route["Route"]
            ML["MainLayout"]
            
            Header["Header"]
            subgraph HeaderParts[" "]
                Logo["Logo"]
                Nav["Navigation"]
                UserMenu["UserMenu<br/>Dropdown"]
            end
            
            Content["Page Content"]
            
            subgraph Pages["Pages"]
                Home["HomePage"]
                Article["ArticlePage"]
                Dashboard["Dashboard Pages"]
            end
            
            subgraph Components["Components"]
                ArticleList["ArticleList"]
                ArticleCard["ArticleCard"]
                Bookmark["BookmarkButton"]
            end
            
            Footer["Footer"]
        end
        
        subgraph Protected["ProtectedRoute"]
            Dashboards["Reader/Journalist/Editor<br/>Dashboard"]
        end
    end
    
    Router --> Route
    Route --> ML
    ML --> Header
    Header --> Logo
    Header --> Nav
    Header --> UserMenu
    ML --> Content
    Content --> Home
    Content --> Article
    Content --> Dashboard
    Home --> ArticleList
    ArticleList --> ArticleCard
    Article --> Bookmark
    ML --> Footer
    Route --> Protected
    Protected --> Dashboards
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

### 8.1 Dual API Mode Architecture

```mermaid
flowchart TD
    App[Application] --> Lib[lib/auth.ts<br/>lib/mock-api.ts]
    Lib --> EnvCheck{VITE_USE_REAL_API}
    
    EnvCheck -->|false| MockAPI["Mock API<br/>mock-api.ts<br/>- In-memory storage<br/>- Instant response<br/>- Development only"]
    EnvCheck -->|true| RealAPI["Real API<br/>axios.ts<br/>- HTTP calls<br/>- Backend server<br/>- Production"]
    
    MockAPI -.-> LS[LocalStorage<br/>Token]
    RealAPI -.-> LS
    
    style App fill:#e1f5ff
    style Lib fill:#fff4e1
    style EnvCheck fill:#ffe1e1
    style MockAPI fill:#e1ffe1
    style RealAPI fill:#e1ffe1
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
