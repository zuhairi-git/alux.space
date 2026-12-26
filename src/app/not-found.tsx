import Navigation from '@/components/Navigation';
import StatusPage from '@/components/StatusPage';

export const metadata = { title: 'Page not found' };

// One 404.html serves every language, so it is in English. The home page link
// redirects to the visitor's own language.
export default function NotFound() {
  return (
    <StatusPage
      title="Page not found"
      body="The address may have changed, or the page may have been removed."
      links={[
        { href: '/en/portfolio/', label: 'See the portfolio' },
        { href: '/', label: 'Go to the home page' },
      ]}
    >
      <Navigation />
    </StatusPage>
  );
}
