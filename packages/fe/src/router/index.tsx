import { createBrowserRouter } from 'react-router';
import { MainLayout } from '@/components/layout/main-layout';
import { ProtectedRoute } from '@/components/auth/protected-route';
import { Role as RoleType } from '@/types';

// Lazy load pages for better performance
import { HomePage } from '@/pages/public/home-page';
import { ArticlePage } from '@/pages/public/article-page';
import { CategoryPage } from '@/pages/public/category-page';
import { LoginPage } from '@/pages/public/login-page';
import { RegisterPage } from '@/pages/public/register-page';
import { UnauthorizedPage } from '@/pages/public/unauthorized-page';

// Reader Dashboard
import { ReaderDashboard } from '@/pages/dashboard/reader/reader-dashboard';
import { BookmarksPage } from '@/pages/dashboard/reader/bookmarks-page';

// Journalist Dashboard
import { JournalistDashboard } from '@/pages/dashboard/journalist/journalist-dashboard';
import { CreateArticlePage } from '@/pages/dashboard/journalist/create-article-page';
import { MyArticlesPage } from '@/pages/dashboard/journalist/my-articles-page';

// Editor Dashboard
import { EditorDashboard } from '@/pages/dashboard/editor/editor-dashboard';
import { ReviewQueuePage } from '@/pages/dashboard/editor/review-queue-page';
import { CategoriesPage } from '@/pages/dashboard/editor/categories-page';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout><HomePage /></MainLayout>,
    children: [
      {
        path: 'articles/:id',
        element: <ArticlePage />,
      },
      {
        path: 'categories/:slug',
        element: <CategoryPage />,
      },
    ],
  },
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/register',
    element: <RegisterPage />,
  },
  {
    path: '/unauthorized',
    element: <UnauthorizedPage />,
  },
  
  // Reader Routes
  {
    path: '/dashboard/reader',
    element: (
      <ProtectedRoute allowedRoles={[RoleType.READER, RoleType.JOURNALIST, RoleType.EDITOR]}>
        <ReaderDashboard />
      </ProtectedRoute>
    ),
  },
  {
    path: '/bookmarks',
    element: (
      <ProtectedRoute allowedRoles={[RoleType.READER, RoleType.JOURNALIST, RoleType.EDITOR]}>
        <BookmarksPage />
      </ProtectedRoute>
    ),
  },
  
  // Journalist Routes
  {
    path: '/dashboard/journalist',
    element: (
      <ProtectedRoute allowedRoles={[RoleType.JOURNALIST, RoleType.EDITOR]}>
        <JournalistDashboard />
      </ProtectedRoute>
    ),
  },
  {
    path: '/dashboard/journalist/articles',
    element: (
      <ProtectedRoute allowedRoles={[RoleType.JOURNALIST, RoleType.EDITOR]}>
        <MyArticlesPage />
      </ProtectedRoute>
    ),
  },
  {
    path: '/dashboard/journalist/create',
    element: (
      <ProtectedRoute allowedRoles={[RoleType.JOURNALIST, RoleType.EDITOR]}>
        <CreateArticlePage />
      </ProtectedRoute>
    ),
  },
  
  // Editor Routes
  {
    path: '/dashboard/editor',
    element: (
      <ProtectedRoute allowedRoles={[RoleType.EDITOR]}>
        <EditorDashboard />
      </ProtectedRoute>
    ),
  },
  {
    path: '/dashboard/editor/review',
    element: (
      <ProtectedRoute allowedRoles={[RoleType.EDITOR]}>
        <ReviewQueuePage />
      </ProtectedRoute>
    ),
  },
  {
    path: '/dashboard/editor/categories',
    element: (
      <ProtectedRoute allowedRoles={[RoleType.EDITOR]}>
        <CategoriesPage />
      </ProtectedRoute>
    ),
  },
]);
