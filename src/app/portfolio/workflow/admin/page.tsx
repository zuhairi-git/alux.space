'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import BrandLoader from '@/components/ui/BrandLoader';

export default function RootPortfolioAdminRedirect() {
    const router = useRouter();

    useEffect(() => {
        router.replace('/en/portfolio/workflow/admin');
    }, [router]);

    return (
        <div className="alux-splash">
            <BrandLoader size="xl" wordmark />
            <p role="status" className="alux-splash__note">Redirecting to Portal…</p>
        </div>
    );
}
