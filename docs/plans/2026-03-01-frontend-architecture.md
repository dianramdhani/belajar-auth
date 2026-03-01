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

### 5.1 State Architecture Overview

```mermaid
flowchart LR
    subgraph ClientState["Client State (Zustand)"]
        Auth["auth-store<br/>- user<br/>- token<br/>- isAuthenticated<br/>- isLoading"]
    end
    
    subgraph ServerState["Server State (SWR)"]
        Articles["useArticles"]
        Categories["useCategories"]
        Bookmarks["useBookmarks"]
        History["useReadingHistory"]
        MyArticles["useMyArticles"]
        Pending["usePendingArticles"]
    end
    
    subgraph LocalState["Local State (useState)"]
        Form["Form inputs"]
        UI["UI toggles"]
        Modal["Modal open/close"]
    end
    
    Auth --> Components[Components]
    Articles --> Components
    Categories --> Components
    Bookmarks --> Components
    History --> Components
    MyArticles --> Components
    Pending --> Components
    Form --> Components
    UI --> Components
    Modal --> Components
```

### 5.2 State Decision Tree

```mermaid
flowchart TD
    Start([Need State?]) --> Global{Global?}
    
    Global -->|No| Local[useState / useReducer]
    
    Global -->|Yes| Server{Server Data?}
    
    Server -->|Yes| SWR[useSWR<br/>Auto-cache, revalidate]
    
    Server -->|No| Sync{Sync or Async?}
    
    Sync -->|Sync UI| Zustand[Zustand Store<br/>Theme, sidebar, modal]
    
    Sync -->|Async/Auth| AuthState[Zustand Store<br/>user, token, auth]
    
    style Start fill:#e1f5ff
    style Global fill:#ffe1e1
    style Server fill:#ffe1e1
    style Sync fill:#ffe1e1
    style Local fill:#e1ffe1
    style SWR fill:#e1ffe1
    style Zustand fill:#e1ffe1
    style AuthState fill:#e1ffe1
```

### 5.3 Zustand Store Flow

```mermaid
sequenceDiagram
    autonumber
    participant Comp as Component
    participant Hook as useAuth Hook
    participant Store as auth-store
    participant LS as LocalStorage

    Comp->>Hook: useAuth()
    Hook->>Store: Subscribe to state
    Store-->>Hook: { user, isAuthenticated, setAuth, logout }
    Hook-->>Comp: Auth state + actions
    
    Comp->>Hook: setAuth(user, token)
    Hook->>Store: Update state
    Store->>LS: Save token
    Store->>Store: Notify subscribers
    Comp->>Comp: Re-render with new state
```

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

## 10. Feature Workflows

### 10.1 Complete Login to Article View Flow

```mermaid
sequenceDiagram
    autonumber
    participant U as User
    participant FE as Frontend
    participant Router as React Router
    participant Auth as auth-store
    participant API as Mock API
    
    U->>FE: Navigate to /login
    FE->>Router: Match /login route
    Router-->>FE: Render LoginPage
    
    U->>FE: Enter credentials
    U->>FE: Submit login form
    FE->>API: POST /auth/login
    API-->>FE: user + token
    FE->>Auth: setAuth(user, token)
    Auth->>Auth: Update state
    FE->>Router: Navigate to /dashboard/reader
    Router->>Router: Check ProtectedRoute
    Router-->>FE: Render ReaderDashboard
    
    U->>FE: Click article
    FE->>Router: Navigate to /articles/:id
    Router-->>FE: Render ArticlePage
    FE->>API: GET /articles/:id
    API-->>FE: article data
    FE->>FE: Record reading history
    FE-->>U: Display article
```

### 10.2 Journalist Create Article Flow

```mermaid
flowchart TD
    Start[Journalist Dashboard] --> Click[Click New Article]
    Click --> Navigate[Navigate to /create]
    Navigate --> Form[Show Create Form]
    
    Form --> Input[User fills form]
    Input --> Submit{Submit Action}
    
    Submit -->|Save Draft| Draft[POST status:draft]
    Submit -->|Submit Review| Review[POST status:pending]
    
    Draft --> API[API creates article]
    Review --> API
    
    API --> Success{Success?}
    Success -->|Yes| Redirect[Redirect to My Articles]
    Success -->|No| Error[Show error message]
    
    Redirect --> End[Flow Complete]
    Error --> End
    
    style Start fill:#e1f5ff
    style Form fill:#fff4e1
    style Submit fill:#ffe1e1
    style API fill:#e1ffe1
    style Success fill:#ffe1e1
    style End fill:#e1f5ff
```

### 10.3 Editor Review Flow

```mermaid
flowchart LR
    subgraph Editor["Editor Dashboard"]
        A[View Review Queue] --> B[Select Article]
        B --> C[Preview Content]
    end
    
    subgraph Actions["Review Actions"]
        C --> D{Decision}
        D -->|Approve| E[PATCH status:published]
        D -->|Reject| F[Enter reason]
        F --> G[PATCH status:rejected]
    end
    
    subgraph Result["Result"]
        E --> H[Article Published]
        G --> I[Article Rejected]
        H --> J[Refresh Queue]
        I --> J
        J --> K[Update Dashboard]
    end
    
    style Editor fill:#e1f5ff
    style Actions fill:#fff4e1
    style Result fill:#e1ffe1
```

### 10.4 Bookmark Management Flow

```mermaid
sequenceDiagram
    autonumber
    participant U as User
    participant Comp as ArticleCard
    participant Hook as useBookmarkArticle
    participant API as Mock API
    participant SWR as SWR Cache
    
    U->>Comp: Click bookmark icon
    Comp->>Hook: toggleBookmark(articleId, false)
    Hook->>API: POST /bookmarks
    API-->>Hook: bookmark created
    Hook->>SWR: mutate bookmarks
    SWR->>SWR: Revalidate
    SWR-->>Hook: Updated list
    Hook->>Comp: Update UI state
    Comp->>Comp: Show filled icon
    Comp-->>U: Visual feedback
    
    Note over U,Comp: Later - View Bookmarks
    
    U->>Comp: Navigate to /bookmarks
    Comp->>SWR: useBookmarks()
    SWR->>SWR: Check cache
    SWR-->>Comp: Cached bookmarks
    Comp-->>U: Display saved articles
```

---

## 11. Permission System

### 11.1 Role-Permission Matrix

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

## 12. Testing Strategy

### 12.1 Testing Pyramid

```mermaid
flowchart BT
    subgraph Top["Slow / Few Tests"]
        E2E["E2E Tests (Playwright)<br/>Critical user flows"]
    end
    
    subgraph Middle["Medium Speed"]
        Integration["Integration Tests<br/>Component + hooks + API"]
    end
    
    subgraph Bottom["Fast / Many Tests"]
        Unit["Unit Tests (Vitest)<br/>Utils, hooks, stores"]
    end
    
    Bottom --> Middle
    Middle --> Top
    
    style Unit fill:#e1ffe1
    style Integration fill:#fff4e1
    style E2E fill:#ffe1e1
```

### 12.2 Test Coverage by Layer

| Layer | What to Test | Tools | Priority |
|-------|--------------|-------|----------|
| **Utils** | `cn()`, permission helpers | Vitest | ✅ High |
| **Hooks** | `useAuth`, `usePermissions`, `useArticles` | Vitest + Testing Library | ✅ High |
| **Stores** | Zustand actions | Vitest | ✅ High |
| **UI Components** | Button, Input, Card | Testing Library | ⚠️ Medium |
| **Feature Components** | ArticleCard, LoginForm | Testing Library | ✅ High |
| **Pages** | Route rendering | Testing Library | ⚠️ Medium |
| **E2E Flows** | Login, Create Article, Review | Playwright | ✅ High |

### 12.3 Example Test Structure

```
src/
├── components/
│   ├── ui/
│   │   └── button.test.tsx
│   └── articles/
│       ├── article-card.test.tsx
│       └── bookmark-button.test.tsx
├── hooks/
│   ├── use-auth.test.ts
│   ├── use-permissions.test.ts
│   └── use-articles.test.ts
├── store/
│   └── auth-store.test.ts
├── lib/
│   ├── auth.test.ts
│   └── permissions.test.ts
└── utils/
    └── cn.test.ts
```

### 12.4 Critical E2E Flows to Test

```mermaid
flowchart LR
    subgraph Auth["Authentication"]
        A1[Login]
        A2[Register]
        A3[Logout]
        A4[Protected Route Redirect]
    end
    
    subgraph Reader["Reader Flow"]
        R1[View Articles]
        R2[View Article Detail]
        R3[Bookmark Article]
        R4[View Bookmarks]
    end
    
    subgraph Journalist["Journalist Flow"]
        J1[Create Article]
        J2[Edit Draft]
        J3[Submit for Review]
        J4[View My Articles]
    end
    
    subgraph Editor["Editor Flow"]
        E1[View Review Queue]
        E2[Approve Article]
        E3[Reject Article]
        E4[Manage Categories]
    end
    
    Auth --> Reader
    Reader --> Journalist
    Journalist --> Editor
    
    style Auth fill:#e1f5ff
    style Reader fill:#e1ffe1
    style Journalist fill:#fff4e1
    style Editor fill:#ffe1e1
```

---

## 13. Performance Optimization

### 13.1 Bundle Analysis

```mermaid
pie title Bundle Size Distribution
    "React + DOM" : 140
    "React Router" : 80
    "SWR" : 45
    "Zustand" : 15
    "Axios" : 30
    "Tailwind CSS" : 22
    "UI Components" : 100
    "App Code" : 70
```

**Total Bundle:** ~508KB (unminified) / ~163KB (gzipped)

### 13.2 Optimization Strategies

```mermaid
flowchart TD
    subgraph CodeSplit["Code Splitting"]
        CS1[Route-based splitting]
        CS2[Component lazy loading]
        CS3[Dynamic imports]
    end
    
    subgraph Caching["Caching"]
        C1[SWR auto-cache]
        C2[LocalStorage for token]
        C3[Browser cache for assets]
    end
    
    subgraph Rendering["Rendering"]
        R1[React.memo for pure components]
        R2[useMemo for expensive calcs]
        R3[Virtual scrolling for lists]
    end
    
    subgraph Assets["Assets"]
        A1[Image optimization]
        A2[Icon sprites]
        A3[Font subsetting]
    end
    
    CodeSplit --> Result[Better Performance]
    Caching --> Result
    Rendering --> Result
    Assets --> Result
    
    style CodeSplit fill:#e1f5ff
    style Caching fill:#e1ffe1
    style Rendering fill:#fff4e1
    style Assets fill:#ffe1e1
    style Result fill:#e1f5ff
```

### 13.3 Performance Checklist

- [ ] Enable lazy loading for dashboard routes
- [ ] Implement virtual scrolling for long article lists
- [ ] Add loading skeletons for all pages
- [ ] Optimize images with next-gen formats (WebP)
- [ ] Use SVG sprites for icons
- [ ] Implement service worker for offline support
- [ ] Add prefetching for likely navigation targets
- [ ] Monitor bundle size with CI checks

---

## 14. Deployment

### 14.1 Build Process

```mermaid
flowchart LR
    Source[Source Code] --> TypeScript[TypeScript Compile]
    TypeScript --> Vite[Vite Build]
    Vite --> Minify[Minification]
    Minify --> Optimize[Tree Shaking]
    Optimize --> Bundle[Final Bundle]
    
    style Source fill:#e1f5ff
    style TypeScript fill:#fff4e1
    style Vite fill:#e1ffe1
    style Minify fill:#ffe1e1
    style Optimize fill:#e1ffe1
    style Bundle fill:#e1f5ff
```

### 14.2 Deployment Checklist

```markdown
## Pre-Deployment
- [ ] Run `yarn build` successfully
- [ ] Run `yarn lint:fe` without errors
- [ ] Run all tests passing
- [ ] Update version in package.json
- [ ] Update CHANGELOG.md

## Environment Variables
- [ ] Set `VITE_API_URL` to production backend
- [ ] Set `VITE_USE_REAL_API=true`
- [ ] Set `VITE_APP_NAME` and `VITE_APP_VERSION`

## Post-Deployment
- [ ] Verify homepage loads
- [ ] Test login with all 3 roles
- [ ] Test article viewing
- [ ] Test bookmark functionality
- [ ] Test dashboard access per role
- [ ] Check browser console for errors
- [ ] Verify analytics/tracking (if any)
```

### 14.3 CI/CD Pipeline Suggestion

```mermaid
flowchart TB
    Push[Git Push] --> Install[Install Dependencies]
    Install --> Lint[Lint Check]
    Lint --> TypeCheck[TypeScript Check]
    TypeCheck --> Test[Run Tests]
    Test --> Build[Build Production]
    Build --> Deploy{Branch?}
    
    Deploy -->|main| Production[Deploy to Production]
    Deploy -->|staging| Staging[Deploy to Staging]
    Deploy -->|feature| Preview[Deploy Preview]
    
    style Push fill:#e1f5ff
    style Install fill:#fff4e1
    style Lint fill:#e1ffe1
    style TypeCheck fill:#e1ffe1
    style Test fill:#e1ffe1
    style Build fill:#fff4e1
    style Production fill:#ffe1e1
    style Staging fill:#fff4e1
    style Preview fill:#e1f5ff
```

---

## 15. Troubleshooting

### Common Issues

| Issue | Solution |
|-------|----------|
| Module not found | Check `@` alias in tsconfig.json |
| SWR not refetching | Check key uniqueness, use mutate() |
| Protected route redirecting | Check token in localStorage, check role |
| Mock API not working | Check VITE_USE_REAL_API=false in .env |
| Tailwind styles not applying | Check content paths in tailwind config |
| Hydration mismatch | Check for server/client render differences |
| State not updating | Check if using setState correctly in Zustand |
| Route not matching | Check route path pattern and params |

### Debug Tools

```typescript
// Add to window for debugging
if (import.meta.env.DEV) {
  window.debugAuth = () => authStore.getState();
  window.debugToken = () => localStorage.getItem('auth_token');
  window.clearAuth = () => {
    localStorage.removeItem('auth_token');
    authStore.getState().logout();
  };
}
```

---

## 16. Resources

### Documentation
- [React Router v7 Docs](https://reactrouter.com/)
- [SWR Docs](https://swr.vercel.app/)
- [Zustand Docs](https://zustand-demo.pmnd.rs/)
- [shadcn/ui Docs](https://ui.shadcn.com/)
- [Tailwind CSS v4 Docs](https://tailwindcss.com/)
- [Mermaid Diagrams](https://mermaid.js.org/)

### Tools
- [Vite](https://vitejs.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Testing Library](https://testing-library.com/)
- [Playwright](https://playwright.dev/)

### Learning Resources
- [React Patterns](https://reactpatterns.com/)
- [Epic React](https://epicreact.dev/)
- [Frontend Masters](https://frontendmasters.com/)

---

**Last Updated:** 2026-03-01  
**Version:** 1.1  
**Maintained By:** Frontend Team

**Contributors Welcome!** Check the checklist in Section 12 for adding new features.
