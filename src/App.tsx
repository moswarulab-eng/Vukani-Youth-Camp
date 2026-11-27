import { useEffect, useState } from 'react';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import type { PageId } from './data/campData';
import { AboutPage } from './pages/AboutPage';
import { ActivitiesPage } from './pages/ActivitiesPage';
import { BookingsPage } from './pages/BookingsPage';
import { DirectionsPage } from './pages/DirectionsPage';
import { HomePage } from './pages/HomePage';

function getPageFromHash(): PageId {
  const hash = window.location.hash.replace('#', '');
  if (
    hash === 'about' ||
    hash === 'activities' ||
    hash === 'bookings' ||
    hash === 'directions' ||
    hash === 'home'
  ) {
    return hash;
  }
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() => getPageFromHash());

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(getPageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageId) => {
    setCurrentPage(page);
    window.location.hash = page === 'home' ? '' : page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader currentPage={currentPage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {currentPage === 'activities' && <ActivitiesPage onNavigate={handleNavigate} />}
        {currentPage === 'bookings' && <BookingsPage />}
        {currentPage === 'directions' && <DirectionsPage onNavigate={handleNavigate} />}
      </main>

      <SiteFooter onNavigate={handleNavigate} />
    </div>
  );
}
