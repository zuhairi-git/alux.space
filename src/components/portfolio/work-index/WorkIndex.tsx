import React from 'react';
import { HOME_COPY, HOME_WORKS, type WorksCopy } from '@/data/homeCopy';
import { projectPath, publishedProjects } from '@/content/portfolio';
import { getCaseStudy } from '@/content/portfolio/studies';
import { localize, type CaseStudy, type Project } from '@/content/schema';
import { isRtl, localizePath, type Locale } from '@/i18n';
import { getTranslation } from '@/utils/translations';
import { fold } from './find';
import Gallery, { type Group, type Work } from './Gallery';
import Label from './Label';
import { PIECES } from './pieces';
import Print from './Print';
import { GALLERY_WORDS } from './words';

/** The four tiers of the content, as the three groups of the gallery. */
const GROUP_OF: Record<Project['tier'], Group> = {
  flagship: 'flagship',
  strategy: 'strategy',
  'ai-ux': 'strategy',
  games: 'games',
};
const FEATURED: readonly string[] = HOME_WORKS;

/** The four that Home shows first, in its order; then the order they hang in. */
const place = ({ slug }: Project) => (FEATURED.includes(slug) ? FEATURED.indexOf(slug) : FEATURED.length + Object.keys(PIECES).indexOf(slug));

/** Where the work runs, or that it can be tried here. */
function factsOf(project: Project, study: CaseStudy | undefined, translated: boolean, locale: string, copy: WorksCopy) {
  const list = (items: string[]) => items.join(isRtl(locale) ? '، ' : ', ');

  if (project.prototypes) {
    const names = { ios: 'iOS', android: 'Android', web: copy.platforms.web };
    return list((['ios', 'android', 'web'] as const).filter((id) => project.prototypes?.some((p) => p.platform === id)).map((id) => names[id]));
  }
  if (project.tier !== 'games') {
    return `${copy.inBrowser}: ${(translated && study?.actions.prototype) || getTranslation(locale, 'caseStudy.tryIt')}`;
  }
  const names: Record<string, string> = { Web: copy.platforms.web, Desktop: copy.platforms.desktop, Mobile: copy.platforms.mobile };
  return list((project.highlights[0] ?? '').split(' · ').map((name) => names[name] ?? name));
}

/** The year it was made, where the study says when that was. */
const yearOf = (study?: CaseStudy) => study?.facts.find(({ icon }) => icon === 'schedule')?.value.match(/\b20\d\d\b/)?.[0];

/**
 * Every published work, hung on the wall of the gallery. What hangs there and
 * what its label says is made here, on the server; Gallery finds, hangs and
 * opens.
 */
export default function WorkIndex({ locale }: { locale: string }) {
  const home = HOME_COPY[locale as Locale] ?? HOME_COPY.en;
  const words = GALLERY_WORDS[locale as Locale] ?? GALLERY_WORDS.en;
  const lines = { ...words.lines, ...home.work.entries } as Record<string, string>;
  const copy = home.works;

  const works: Work[] = [...publishedProjects]
    .sort((a, b) => place(a) - place(b))
    .map((project) => {
      const translation = getCaseStudy(project.slug, locale);
      const study = translation?.study;
      const piece = PIECES[project.slug] ?? { shape: 'door' };
      // The hyphen that opens a word (Finnish: "AI -järjestelmä") goes to the next line with it.
      const title = localize(project.title, locale).replace(/ -(?=\S)/g, ' \u2011');
      // A line that breaks at the dot keeps the dot at its end.
      const kind = localize(project.discipline, locale).replace(/ · /g, '\u00A0· ');
      const summary = localize(project.summary, locale);
      const line = lines[project.slug] ?? '';
      const year = yearOf(study);
      const untranslated = !(project.title as Partial<Record<string, string>>)[locale];
      const href = localizePath(projectPath(project), locale);

      return {
        slug: project.slug,
        group: GROUP_OF[project.tier],
        featured: FEATURED.includes(project.slug),
        shape: piece.shape,
        grand: piece.grand,
        href,
        title,
        line,
        kind,
        year,
        untranslated,
        search: fold([title, line, kind, year, summary, ...project.keywords].join(' ')),
        picture: study && <Print piece={piece} words={{ project, study, lang: translation.translated ? undefined : 'en' }} />,
        label: (
          <Label
            project={project}
            href={href}
            title={title}
            summary={summary}
            untranslated={untranslated}
            facts={factsOf(project, study, translation?.translated ?? false, locale, copy)}
            store={study?.actions.store}
            locale={locale}
            copy={copy}
          />
        ),
      };
    });

  return (
    <Gallery
      works={works}
      words={{
        view: words.view,
        pictures: words.pictures,
        list: words.list,
        more: words.more,
        featured: home.work.eyebrow,
        groups: copy.groups,
        filters: getTranslation(locale, 'portfolioPage.filters'),
        find: copy.find,
        findHint: copy.findHint,
        empty: getTranslation(locale, 'portfolioPage.empty'),
        viewAll: copy.viewAll.replace('{{count}}', String(works.length)),
      }}
    />
  );
}
