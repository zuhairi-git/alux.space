'use client';

import { useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { addressOf } from './sections';

/** Sections used to be at /design?s=<id>. Links to those addresses still arrive. */
export default function OldAddress() {
  const router = useRouter();
  const id = useSearchParams().get('s');
  useEffect(() => {
    const address = id && addressOf(id);
    if (address) router.replace(address);
  }, [id, router]);
  return null;
}
