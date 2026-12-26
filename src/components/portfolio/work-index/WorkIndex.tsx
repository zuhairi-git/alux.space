import React from 'react';
import Image from 'next/image';
import { HOME_COPY, type WorksCopy } from '@/data/homeCopy';
import { projectPath, publishedProjects } from '@/content/portfolio';
import { getCaseStudy } from '@/content/portfolio/studies';
import { localize, type CaseStudy, type Project } from '@/content/schema';
import { isRtl, localizePath, type Locale } from '@/i18n';
import { getTranslation } from '@/utils/translations';
import { fold } from './find';
import RowPanel from './RowPanel';
import { SHOWCASE } from './showcase';
import WorkIndexList, { type IndexGroup, type IndexRow } from './WorkIndexList';

/** The four tiers of the content, as the three groups of the index. */
const GROUP_OF: Record<Project['tier'], IndexGroup> = {
  flagship: 'flagship',
  strategy: 'strategy',
  'ai-ux': 'strategy',
  games: 'games',
};

/** Where the work runs, and what can be done with it: two short lines. */
function factsOf(project: Project, study: CaseStudy | undefined, translated: boolean, locale: string, copy: WorksCopy) {
  const list = (items: string[]) => items.join(isRtl(locale) ? '، ' : ', ');

  if (project.prototypes) {
    const names = { ios: 'iOS', android: 'Android', web: copy.platforms.web };
    return [
      list((['ios', 'android', 'web'] as const).filter((id) => project.prototypes?.some((p) => p.platform === id)).map((id) => names[id])),
      getTranslation(locale, 'stage.openPrototype'),
    ];
  }
  if (project.tier !== 'games') {
    return [copy.inBrowser, (translated && study?.actions.prototype) || getTranslation(locale, 'caseStudy.tryIt')];
  }
  const names: Record<string, string> = { Web: copy.platforms.web, Desktop: copy.platforms.desktop, Mobile: copy.platforms.mobile };
  return [
    list((project.highlights[0] ?? '').split(' · ').map((name) => names[name] ?? name)),
    ...(study?.actions.store ? ['Google Play'] : []),
  ];
}

/**
 * Every published work as a ruled row that opens in place. Home shows it after
 * the opening statement; the portfolio page is this list under its own title
 * and keeps the chosen filter in the address.
 *
 * The list and everything in it is rendered here, on the server. The client
 * part (WorkIndexList) filters, finds and opens.
 */
export default function WorkIndex({ locale, syncAddress = false }: { locale: string; syncAddress?: boolean }) {
  const copy = (HOME_COPY[locale as Locale] ?? HOME_COPY.en).works;

  const rows: IndexRow[] = publishedProjects.map((project, index) => {
    const translation = getCaseStudy(project.slug, locale);
    const { slit } = SHOWCASE[project.slug] ?? {};
    // The hyphen that opens a word (Finnish: "AI -järjestelmä") goes to the next line with it.
    const title = localize(project.title, locale).replace(/ -(?=\S)/g, ' \u2011');
    // A line that breaks at the dot keeps the dot at its end.
    const kind = localize(project.discipline, locale).replace(/ · /g, '\u00A0· ');
    const summary = localize(project.summary, locale);
    const untranslated = !(project.title as Partial<Record<string, string>>)[locale];
    const facts = factsOf(project, translation?.study, translation?.translated ?? false, locale, copy);

    return {
      slug: project.slug,
      group: GROUP_OF[project.tier],
      title,
      kind,
      untranslated,
      facts,
      search: fold([title, kind, summary, ...project.keywords].join(' ')),
      slit: slit && (
        <Image
          src={slit.src}
          alt=""
          fill
          sizes="480px"
          loading="lazy"
          className="object-cover"
          style={{ objectPosition: slit.at, transformOrigin: slit.at, transform: `scale(${slit.zoom})` }}
        />
      ),
      panel: (
        <RowPanel
          project={project}
          href={localizePath(projectPath(project), locale)}
          title={title}
          summary={summary}
          untranslated={untranslated}
          facts={facts}
          translation={translation}
          locale={locale}
          copy={copy}
          eager={index === 0}
        />
      ),
    };
  });

  return (
    <WorkIndexList
      rows={rows}
      syncAddress={syncAddress}
      words={{
        groups: copy.groups,
        filters: getTranslation(locale, 'portfolioPage.filters'),
        find: copy.find,
        findHint: copy.findHint,
        empty: getTranslation(locale, 'portfolioPage.empty'),
        viewAll: copy.viewAll.replace('{{count}}', String(rows.length)),
      }}
    />
  );
}
