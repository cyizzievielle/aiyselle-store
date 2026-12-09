'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function CyizAdminPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/?cyiz=1');
  }, [router]);

  return (
    <div className="min-h-screen bg-[#FFFDF9] dark:bg-slate-950 flex items-center justify-center p-4">
      <div className="text-center space-y-3 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xl">
        <div className="w-12 h-12 rounded-2xl bg-pink-50 dark:bg-pink-950/50 border border-pink-200 dark:border-pink-800 flex items-center justify-center text-2xl mx-auto animate-bounce">
          🔐
        </div>
        <p className="text-xs font-bold text-[#0F172A] dark:text-slate-100">Mengalihkan ke Portal Admin Aiyselle...</p>
      </div>
    </div>
  );
}
