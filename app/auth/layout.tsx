import type { ReactNode } from 'react';

const AuthLayout = ({ children }: { children: ReactNode }) => {
  return (
    <main className="flex min-h-screen items-center justify-center bg-blue-100 p-4">
        {children}
    
    </main>
  );
};

export default AuthLayout;