'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function SessionGuard({ roll }: { roll: string }) {
  const router = useRouter();

  useEffect(() => {
    const savedRoll = localStorage.getItem('examPortalRoll');
    if (savedRoll !== roll) {
      router.replace('/');
    }
  }, [roll, router]);

  return null;
}
