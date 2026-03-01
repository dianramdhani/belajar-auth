# Product Requirements Document (PRD)
# Multi-Role News Portal - Frontend

**Version:** 1.0  
**Date:** 2026-03-01  
**Status:** Approved  

---

## 1. Ringkasan Eksekutif

### Pernyataan Masalah
Pengembang perlu mempelajari implementasi sistem multi-role authentication dan authorization dalam konteks aplikasi web modern, namun contoh yang ada seringkali terlalu sederhana atau tidak mencakup skenario dunia nyata.

### Solusi yang Diusulkan
Membangun web portal berita dengan sistem multi-role (Reader, Journalist, Editor) yang mengimplementasikan:
- Role-based access control (RBAC) yang extensible
- Protected routes dengan React Router data mode
- Feature-based permission checking
- Modern stack: shadcn, axios, SWR, Zustand

### Kriteria Keberhasilan
1. Sistem dapat menangani 3 role dengan permissions berbeda secara konsisten
2. Protected routes mencegah akses unauthorized dalam <100ms
3. Arsitektur memungkinkan penambahan role baru dengan minimal code changes (hanya tambah enum + permission mapping)
4. Lighthouse Accessibility Score >= 90
5. First Contentful Paint < 1.5s pada koneksi 4G

---

## 2. Pengalaman Pengguna & Fungsionalitas

### Persona Pengguna

| Role | Deskripsi | Goal Utama |
|------|-----------|------------|
| **Reader** | Pengguna biasa yang membaca berita | Menemukan dan membaca artikel menarik, menyimpan artikel untuk dibaca nanti |
| **Journalist** | Penulis konten | Membuat dan mengelola artikel mereka sendiri, melihat performa artikel |
| **Editor** | Moderator/Kurator | Mereview artikel sebelum publish, mengelola kategori, mengedit semua konten |

### User Stories

#### Public Features (Semua Pengguna)

| ID | User Story | Acceptance Criteria |
|----|------------|---------------------|
| US-01 | Sebagai pengunjung, saya ingin melihat daftar artikel terbaru agar bisa membaca berita terkini | - Homepage menampilkan 10 artikel terbaru<br>- Setiap artikel menampilkan judul, kategori, tanggal, dan author<br>- Pagination atau infinite scroll berfungsi |
| US-02 | Sebagai pengunjung, saya ingin mencari artikel berdasarkan kata kunci agar menemukan topik spesifik | - Search bar tersedia di header<br>- Hasil search muncul dalam <500ms<br>- Highlight keyword pada hasil |
| US-03 | Sebagai pengunjung, saya ingin membaca detail artikel lengkap | - Halaman artikel menampilkan konten lengkap, author, tanggal publish<br>- Related articles ditampilkan di sidebar/bawah |
| US-04 | Sebagai pengunjung, saya ingin login untuk mengakses fitur personal | - Form login dengan email/password<br>- Error handling untuk invalid credentials<br>- Redirect ke dashboard setelah login sukses |

#### Reader Features

| ID | User Story | Acceptance Criteria |
|----|------------|---------------------|
| US-10 | Sebagai Reader, saya ingin menyimpan artikel agar bisa dibaca nanti | - Tombol bookmark pada setiap artikel<br>- Bookmarked articles tersimpan di dashboard<br>- Toggle bookmark status (add/remove) |
| US-11 | Sebagai Reader, saya ingin melihat riwayat bacaan agar bisa menemukan artikel yang pernah dibaca | - Reading history otomatis tercatat<br>- History ditampilkan di dashboard dengan timestamp |
| US-12 | Sebagai Reader, saya ingin mengelola profil saya | - Edit nama, email, password<br>- Upload avatar (opsional) |

#### Journalist Features

| ID | User Story | Acceptance Criteria |
|----|------------|---------------------|
| US-20 | Sebagai Journalist, saya ingin membuat artikel baru agar bisa mempublikasikan tulisan | - Form create article dengan rich text editor<br>- Validasi judul (min 10 char), konten (min 100 char), kategori<br>- Simpan sebagai draft atau submit untuk review |
| US-21 | Sebagai Journalist, saya ingin mengedit artikel saya | - List artikel saya dengan status (draft/pending/published/rejected)<br>- Edit artikel draft/pending<br>- Edit artikel published hanya dengan permission Editor |
| US-22 | Sebagai Journalist, saya ingin melihat statistik artikel saya | - View count per artikel<br>- Total views bulan ini |

#### Editor Features

| ID | User Story | Acceptance Criteria |
|----|------------|---------------------|
| US-30 | Sebagai Editor, saya ingin melihat queue artikel untuk direview | - Dashboard menampilkan artikel dengan status "pending"<br>- Filter berdasarkan kategori, tanggal submit<br>- Bulk approve/reject |
| US-31 | Sebagai Editor, saya ingin approve/reject artikel | - Preview artikel sebelum approve<br>- Optional rejection reason<br>- Status artikel berubah setelah action |
| US-32 | Sebagai Editor, saya ingin mengedit semua artikel | - Akses edit ke semua artikel (milik journalist lain)<br>- Force publish tanpa approval |
| US-33 | Sebagai Editor, saya ingin mengelola kategori | - CRUD kategori<br>- Assign kategori ke artikel |

### Non-Goals (v1.0)
- Komentar pada artikel (akan ditambahkan di v1.1)
- Notifikasi real-time (akan ditambahkan di v1.2)
- Dark mode (akan ditambahkan di v1.1)
- Mobile app (web responsive only untuk v1.0)
- Newsletter subscription (akan ditambahkan di v2.0)
- Analytics dashboard lengkap (hanya basic stats untuk v1.0)

---

## 3. Persyaratan Teknis

### Tech Stack

| Kategori | Teknologi | Versi Minimum | Alasan |
|----------|-----------|---------------|--------|
| Framework | React | 19.x | Latest stable, concurrent features |
| Language | TypeScript | 5.9.x | Type safety, better DX |
| Build Tool | Vite | 7.x | Fast HMR, production builds |
| UI Components | shadcn/ui | Latest | Customizable, accessible, Tailwind-based |
| Routing | React Router | 7.x+ | Data mode (loaders/actions), type-safe |
| HTTP Client | Axios | 1.x | Interceptors, request/response handling |
| Server State | SWR | 2.x | Caching, revalidation, optimistic updates |
| Client State | Zustand | 4.x+ | Lightweight, simple API |
| Styling | Tailwind CSS | 3.x | Utility-first, consistent design |

### Arsitektur Sistem

```
┌─────────────────────────────────────────────────────────────┐
│                        Browser                              │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────────────────────────────────────────────┐    │
│  │              React Application                       │    │
│  ├─────────────────────────────────────────────────────┤    │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  │    │
│  │  │   Pages     │  │  Components │  │   Layouts   │  │    │
│  │  │  (Routes)   │  │   (UI)      │  │  (Header,   │  │    │
│  │  │             │  │             │  │   Footer)   │  │    │
│  │  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘  │    │
│  │         │                │                │         │    │
│  │  ┌──────┴────────────────┴────────────────┴──────┐  │    │
│  │  │           React Router (Data Mode)            │  │    │
│  │  │  • Loaders (data fetching)                    │  │    │
│  │  │  • Actions (mutations)                        │  │    │
│  │  │  • Protected Route Guards                     │  │    │
│  │  └─────────────────────┬─────────────────────────┘  │    │
│  │                        │                             │    │
│  │  ┌─────────────────────┴─────────────────────────┐  │    │
│  │  │              Custom Hooks                      │  │    │
│  │  │  • useAuth() - Zustand store                  │  │    │
│  │  │  • useArticles() - SWR                        │  │    │
│  │  │  • usePermissions() - RBAC checks             │  │    │
│  │  └─────────────────────┬─────────────────────────┘  │    │
│  │                        │                             │    │
│  │  ┌─────────────────────┴─────────────────────────┐  │    │
│  │  │              API Layer                         │  │    │
│  │  │  • Axios instance with interceptors           │  │    │
│  │  │  • Token injection (Authorization header)     │  │    │
│  │  │  • Error handling (401 → logout)              │  │    │
│  │  └─────────────────────┬─────────────────────────┘  │    │
│  └────────────────────────┼─────────────────────────────┘    │
└───────────────────────────┼───────────────────────────────────┘
                            │
                            ▼
                   ┌─────────────────┐
                   │   Backend API   │
                   │   (Separate)    │
                   └─────────────────┘
```

### Folder Structure

```
packages/fe/
├── src/
│   ├── components/
│   │   ├── ui/                    # shadcn components (button, input, etc.)
│   │   │   ├── button.tsx
│   │   │   ├── input.tsx
│   │   │   ├── card.tsx
│   │   │   ├── dropdown-menu.tsx
│   │   │   └── ...
│   │   ├── layout/
│   │   │   ├── header.tsx         # Top navigation bar
│   │   │   ├── footer.tsx
│   │   │   └── main-layout.tsx
│   │   ├── auth/
│   │   │   ├── login-form.tsx
│   │   │   ├── register-form.tsx
│   │   │   └── protected-route.tsx
│   │   └── articles/
│   │       ├── article-card.tsx
│   │       ├── article-list.tsx
│   │       ├── article-editor.tsx
│   │       └── bookmark-button.tsx
│   ├── pages/
│   │   ├── public/
│   │   │   ├── home-page.tsx
│   │   │   ├── article-page.tsx
│   │   │   ├── category-page.tsx
│   │   │   └── login-page.tsx
│   │   └── dashboard/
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
│   ├── lib/
│   │   ├── axios.ts               # Axios instance config
│   │   ├── auth.ts                # Auth utilities
│   │   └── permissions.ts         # Permission definitions
│   ├── hooks/
│   │   ├── use-auth.ts            # Auth state (Zustand)
│   │   ├── use-articles.ts        # Article queries (SWR)
│   │   └── use-permissions.ts     # Permission hooks
│   ├── store/
│   │   └── auth-store.ts          # Zustand auth store
│   ├── router/
│   │   ├── index.tsx              # Route definitions
│   │   ├── loaders.ts             # Data loaders
│   │   └── actions.ts             # Form actions
│   ├── types/
│   │   └── index.ts               # TypeScript types
│   ├── utils/
│   │   └── cn.ts                  # Class name utility
│   ├── App.tsx
│   └── main.tsx
├── public/
├── package.json
├── tsconfig.json
└── vite.config.ts
```

### Data Models (TypeScript Types)

```typescript
// Role enum - extensible untuk role baru
export enum Role {
  READER = 'reader',
  JOURNALIST = 'journalist',
  EDITOR = 'editor',
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: Role;
  avatarUrl?: string;
  createdAt: string;
}

export interface Article {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  status: 'draft' | 'pending' | 'published' | 'rejected';
  categoryId: string;
  category: Category;
  authorId: string;
  author: User;
  viewCount: number;
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface Bookmark {
  id: string;
  userId: string;
  articleId: string;
  article: Article;
  createdAt: string;
}

export interface ReadingHistory {
  id: string;
  userId: string;
  articleId: string;
  article: Article;
  viewedAt: string;
}

// Permission matrix
export const PERMISSIONS: Record<Role, string[]> = {
  [Role.READER]: ['read:article', 'bookmark:article', 'manage:profile'],
  [Role.JOURNALIST]: [
    'read:article',
    'bookmark:article',
    'manage:profile',
    'create:article',
    'edit:own_article',
    'delete:own_article',
    'view:own_analytics',
  ],
  [Role.EDITOR]: [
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

### API Integration

```typescript
// Axios instance dengan auth interceptor
// lib/axios.ts
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor: inject token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor: handle 401
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
```

### Protected Route Implementation

```typescript
// router/loaders.ts
import { redirect } from 'react-router';
import { authStore } from '../store/auth-store';
import { PERMISSIONS } from '../lib/permissions';

export async function protectedLoader({ params, request }: any) {
  const user = authStore.getState().user;
  
  if (!user) {
    throw redirect('/login');
  }
  
  const allowedRoles = params.allowedRoles as Role[];
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    throw redirect('/unauthorized');
  }
  
  return null;
}
```

### Permission Hook

```typescript
// hooks/use-permissions.ts
import { useAuth } from './use-auth';
import { PERMISSIONS } from '../lib/permissions';

export function usePermissions() {
  const { user } = useAuth();
  
  const hasPermission = (permission: string): boolean => {
    if (!user) return false;
    return PERMISSIONS[user.role]?.includes(permission) ?? false;
  };
  
  const hasAnyPermission = (permissions: string[]): boolean => {
    return permissions.some(hasPermission);
  };
  
  const hasAllPermissions = (permissions: string[]): boolean => {
    return permissions.every(hasPermission);
  };
  
  return { user, hasPermission, hasAnyPermission, hasAllPermissions };
}
```

### Zustand Auth Store

```typescript
// store/auth-store.ts
import { create } from 'zustand';
import { User } from '../types';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (user: User, token: string) => void;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
}

export const authStore = create<AuthState>((set) => ({
  user: null,
  token: localStorage.getItem('auth_token'),
  isAuthenticated: !!localStorage.getItem('auth_token'),
  
  login: (user, token) => {
    localStorage.setItem('auth_token', token);
    set({ user, token, isAuthenticated: true });
  },
  
  logout: () => {
    localStorage.removeItem('auth_token');
    set({ user: null, token: null, isAuthenticated: false });
  },
  
  updateUser: (userData) => {
    set((state) => ({
      user: state.user ? { ...state.user, ...userData } : null,
    }));
  },
}));
```

---

## 4. Keamanan & Privasi

### Authentication Flow
1. User login dengan email/password → Backend validates → Returns JWT token
2. Token disimpan di localStorage
3. Setiap request API menyertakan token di `Authorization: Bearer <token>` header
4. Token expiration ditangani oleh axios interceptor (401 → logout + redirect)

### Authorization
- **Route-level**: React Router loaders cek authentication dan role
- **Component-level**: `usePermissions()` hook untuk conditional rendering
- **API-level**: Backend tetap validasi permissions (frontend hanya UX enhancement)

### Best Practices
- Token tidak disimpan di Redux/Context (hindari accidental exposure)
- Sensitive actions memerlukan re-validation (opsional untuk v1.0)
- CORS configured di backend untuk domain frontend saja

---

## 5. Roadmap & Peluncuran Bertahap

### Phase 1: MVP (v1.0) ✅ COMPLETED

- [x] Setup project dengan Vite + TypeScript
- [x] Install dan configure shadcn/ui
- [x] Setup React Router dengan data mode
- [x] Implementasi auth store (Zustand)
- [x] Implementasi axios interceptors
- [x] Public pages: Home, Article Detail, Category, Login
- [x] Reader dashboard: Bookmarks, Reading History
- [x] Journalist dashboard: Create/Edit articles, My Articles
- [x] Editor dashboard: Review Queue, Manage Categories
- [x] Protected routes dengan loaders
- [x] Permission-based component rendering

**Status:** ✅ Selesai - Build berhasil tanpa error, commit ke git pada 2026-03-01

### Phase 2: Enhancement (v1.1)

- [ ] Komentar pada artikel
- [ ] Dark mode toggle
- [ ] Notifikasi toast untuk actions
- [ ] Loading skeletons untuk semua pages
- [ ] Error boundaries

### Phase 3: Advanced (v1.2)

- [ ] Real-time notifications (WebSocket)
- [ ] Advanced analytics dashboard
- [ ] Bulk actions untuk Editor
- [ ] Export articles (PDF, Markdown)

---

## 6. Risiko & Mitigasi

| Risiko | Dampak | Mitigasi |
|--------|--------|----------|
| Backend API belum siap | Development frontend terhambat | Mock API dengan MSW (Mock Service Worker), definisikan contract dulu |
| Kompleksitas permission creep | Code sulit di-maintain | Strict permission matrix, dokumentasi jelas, code review |
| Performance dengan banyak components | Render lambat | Code splitting per route, lazy loading, memoization |
| shadcn customization terbatas | UI tidak sesuai ekspektasi | Gunakan CSS variables untuk theming, extend components bila perlu |
| SWR caching menyebabkan stale data | User lihat data lama | Configure revalidation on focus, optimistic updates untuk mutations |

---

## 7. Testing Strategy

### Unit Tests (Vitest)
- Permission hooks
- Auth store actions
- Utility functions

### Component Tests (Testing Library)
- LoginForm validation
- ArticleCard rendering
- ProtectedRoute redirects

### E2E Tests (Playwright) - Optional
- Login flow
- Create article flow
- Editor approval flow

---

## 8. Environment Variables

```env
# .env.example
VITE_API_URL=http://localhost:3001/api
VITE_APP_NAME=News Portal
VITE_APP_VERSION=1.0.0
```

---

## 9. Definisi "Done"

Sebuah fitur dianggap selesai ketika:
- [ ] Implementasi sesuai dengan user story dan acceptance criteria
- [ ] TypeScript tidak ada error
- [ ] Linting passed (`yarn lint`)
- [ ] Component dapat diakses (keyboard navigation, screen reader friendly)
- [ ] Responsive di mobile (320px) dan desktop (1920px)
- [ ] Error handling untuk API failures
- [ ] Loading states ditangani

---

## 10. Referensi

- [React Router Data Mode](https://reactrouter.com/en/main/start/overview)
- [SWR Documentation](https://swr.vercel.app/)
- [Zustand Documentation](https://zustand-demo.pmnd.rs/)
- [shadcn/ui Documentation](https://ui.shadcn.com/)
- [Axios Interceptors](https://axios-http.com/docs/interceptors)
