'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function CyizAdminPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/?cyiz=1');
  }, [router]);

  return (
    <div className="min-h-screen bg-[#FFFDF9] flex items-center justify-center p-4">
      <div className="text-center space-y-3 bg-white p-6 rounded-3xl border-2 border-[#1E293B] shadow-[4px_4px_0px_#1E293B]">
        <div className="w-12 h-12 rounded-2xl bg-pink-100 border-2 border-[#1E293B] shadow-[2px_2px_0px_#1E293B] flex items-center justify-center text-2xl mx-auto animate-bounce">
          🔐
        </div>
        <p className="text-xs font-bold text-[#0F172A]">Mengalihkan ke Portal Admin Aiyselle...</p>
      </div>
    </div>
  );
}
