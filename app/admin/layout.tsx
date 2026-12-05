import type { Metadata } from 'next';
import { PasscodeGate } from '@/src/components/admin/PasscodeGate';
import { AdminNav } from '@/src/components/admin/AdminNav';

export const metadata: Metadata = {
  title: 'Reply Portal | PROP SHOP PTY LTD',
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <PasscodeGate>
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
        <AdminNav />
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          {children}
        </main>
      </div>
    </PasscodeGate>
  );
}
