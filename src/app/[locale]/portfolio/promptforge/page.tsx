import project from '@/content/portfolio/promptforge';
import { Metadata } from 'next';
import { i18n, alternateLanguages } from '@/i18n';
import PromptForgeClient from '@/components/portfolio/PromptForgeClient';
import ProjectScope from '@/components/portfolio/ProjectScope';

// Required for static site generation with internationalized routes
export function generateStaticParams() {
    return i18n.locales.map(locale => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
    const { locale } = await params;
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://alux.space';

    // User provided content (English)
    const title = 'PromptForge Case Study | Portfolio';
    const description = 'An AI-powered design workflow tool that turns prompts into UI concepts.';

    // TODO: Add actual cover image if available, using a placeholder for now
    const imageUrl = `${baseUrl}/images/portfolio/five-cases/PromptForge.jpg`;

    return {
        title: title,
        description: description,
        openGraph: {
            title: title,
            description: description,
            url: `${baseUrl}/${locale}/portfolio/promptforge`,
            siteName: 'Ali Al-Zuhairi',
            locale: locale,
            type: 'website',
            images: [
                {
                    url: imageUrl,
                    width: 1200,
                    height: 630,
                    alt: title,
                    type: 'image/jpeg'
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title: title,
            description: description,
            creator: '@alialzuhairi',
            site: '@alialzuhairi',
            images: [imageUrl],
        },
        alternates: {
            canonical: `${baseUrl}/${locale}/portfolio/promptforge`,
            languages: alternateLanguages(baseUrl, '/portfolio/promptforge', project.translated),
        }
    };
}

export default async function PromptForgePage({ params }: { params: Promise<{ locale: string }> }) {
    await params; // locale is provided by root layout context
    return (
        <ProjectScope project="promptforge">
            <PromptForgeClient />
        </ProjectScope>
    );
}
