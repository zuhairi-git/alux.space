'use client'

import { useLanguage } from '@/context/LanguageContext'
import { useTranslations } from '@/hooks/useTranslations'

interface SkipLinksProps {
  links?: Array<{
    href: string
    label: string
  }>
}

const defaultLinks = [
  { href: '#main-content', key: 'skipLinks.main' },
  { href: '#navigation', key: 'skipLinks.nav' },
  { href: '#footer', key: 'skipLinks.footer' }
]

export default function SkipLinks({ links }: SkipLinksProps) {
  const { locale } = useLanguage()
  const { t } = useTranslations(locale)
  const items = links ?? defaultLinks.map(({ href, key }) => ({ href, label: t(key) }))
  return (
    <nav aria-label={t('skipLinks.navigation')} className="sr-only focus-within:not-sr-only">
      <ul className="fixed top-0 start-0 z-50 flex flex-col gap-2 p-4 bg-background shadow-lg">
        {items.map((link, index) => (
          <li key={index}>
            <a
              href={link.href}
              className="inline-block px-4 py-2 text-sm font-medium text-primary bg-background border border-primary rounded-md hover:bg-primary/10 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
              onFocus={(e) => {
                // Ensure the skip link is visible when focused
                e.currentTarget.scrollIntoView({ block: 'nearest' })
              }}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
