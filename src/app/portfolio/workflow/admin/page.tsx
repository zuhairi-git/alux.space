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
        <div className="min-h-screen bg-[var(--background)] flex items-center justify-center">
            <div className="text-center">
                <BrandLoader size="lg" className="mb-4" />
                <p role="status" className="text-ds-gray-400 font-medium">Redirecting to Portal...</p>
            </div>
        </div>
    );
}
