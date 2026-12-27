'use client'

import { useLanguage } from '@/context/LanguageContext'
import { useTranslations } from '@/hooks/useTranslations'

/** A page without a header or footer (the prototypes, the design system) leaves out the link to it. */
const LINKS = [
  { href: '#main-content', key: 'skipLinks.main', only: '[body:not(:has(#main-content))_&]:hidden' },
  { href: '#navigation', key: 'skipLinks.nav', only: '[body:not(:has(#navigation))_&]:hidden' },
  { href: '#footer', key: 'skipLinks.footer', only: '[body:not(:has(#footer))_&]:hidden' }
]

export default function SkipLinks() {
  const { locale } = useLanguage()
  const { t } = useTranslations(locale)
  return (
    <nav aria-label={t('skipLinks.navigation')} className="sr-only focus-within:not-sr-only">
      <ul className="surface-menu fixed top-0 start-0 z-[80] flex flex-col p-4">
        {LINKS.map((link) => (
          <li key={link.href} className={link.only}>
            <a
              href={link.href}
              className="inline-flex min-h-11 items-center type-ui-label link"
              onFocus={(e) => {
                // Ensure the skip link is visible when focused
                e.currentTarget.scrollIntoView({ block: 'nearest' })
              }}
            >
              {t(link.key)}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
