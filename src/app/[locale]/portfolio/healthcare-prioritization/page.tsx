import { caseStudyMetadata, CaseStudyPage, localeParams, type CaseStudyParams } from '../case-study';

const slug = 'healthcare-prioritization';

export const generateStaticParams = localeParams;

export const generateMetadata = (props: CaseStudyParams) => caseStudyMetadata(slug, props);

export default function Page(props: CaseStudyParams) {
  return <CaseStudyPage slug={slug} {...props} />;
}
