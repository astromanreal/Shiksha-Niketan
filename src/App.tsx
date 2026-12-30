import { useEffect, useState, type ReactNode } from 'react';
import { APIProvider } from '@vis.gl/react-google-maps';
import { SchoolPlacesProvider } from './context/SchoolPlacesContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { AcademicsPage } from './pages/AcademicsPage';
import { EventsPage } from './pages/EventsPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { AdmissionsPage } from './pages/AdmissionsPage';
import { ContactPage } from './pages/ContactPage';
import type { PageRoute } from './types';

const VALID_ROUTES: PageRoute[] = [
  'home',
  'about',
  'academics',
  'events',
  'reviews',
  'admissions',
  'contact',
];

function getInitialRoute(): PageRoute {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  return VALID_ROUTES.includes(hash as PageRoute)
    ? (hash as PageRoute)
    : 'home';
}

function MapsWrapper({
  apiKey,
  children,
}: {
  apiKey: string;
  children: ReactNode;
}) {
  if (!apiKey) {
    return (
      <SchoolPlacesProvider hasApiKey={false}>{children}</SchoolPlacesProvider>
    );
  }

  return (
    <APIProvider
      apiKey={apiKey}
      language="en"
      region="IN"
      libraries={['places', 'marker']}
    >
      <SchoolPlacesProvider hasApiKey={true}>{children}</SchoolPlacesProvider>
    </APIProvider>
  );
}

export default function App() {
  const apiKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string) || '';
  const [route, setRoute] = useState<PageRoute>(getInitialRoute);
  const [quotaReached, setQuotaReached] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(getInitialRoute());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const onQuotaExceeded = () => setQuotaReached(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () =>
      window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  const navigate = (nextRoute: PageRoute) => {
    setRoute(nextRoute);
    const nextHash = nextRoute === 'home' ? '#home' : `#${nextRoute}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MapsWrapper apiKey={apiKey}>
      <div className="min-h-screen flex flex-col bg-[#FFFDF7] text-[#1D2433]">
        {quotaReached && (
          <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
            <span>
              Google Maps Platform quota reached. If you are the app owner,
              visit{' '}
              <a
                href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold text-amber-950 hover:text-amber-800"
              >
                maps developer site
              </a>{' '}
              for instructions to update your account.
            </span>
          </div>
        )}

        <Navbar currentRoute={route} onNavigate={navigate} />

        <main className="flex-1">
          {route === 'home' && <HomePage onNavigate={navigate} />}
          {route === 'about' && <AboutPage onNavigate={navigate} />}
          {route === 'academics' && <AcademicsPage onNavigate={navigate} />}
          {route === 'events' && <EventsPage onNavigate={navigate} />}
          {route === 'reviews' && <ReviewsPage onNavigate={navigate} />}
          {route === 'admissions' && <AdmissionsPage />}
          {route === 'contact' && <ContactPage />}
        </main>

        <Footer onNavigate={navigate} />
      </div>
    </MapsWrapper>
  );
}
