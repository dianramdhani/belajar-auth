import { MainLayout } from '@/components/layout/main-layout';
import { LoginForm } from '@/components/auth/login-form';

export function LoginPage() {
  return (
    <MainLayout>
      <div className="container flex items-center justify-center min-h-[calc(100vh-4rem)] py-12">
        <LoginForm />
      </div>
    </MainLayout>
  );
}
