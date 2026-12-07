import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { AboutPage } from './pages/AboutPage';
import { BookingPage } from './pages/BookingPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { PageRoute, ServiceCategoryId } from './types';

const VALID_PAGES: PageRoute[] = ['home', 'services', 'about', 'booking', 'contact'];

function getPageFromHash(): PageRoute {
  const raw = window.location.hash.replace('#', '').toLowerCase() as PageRoute;
  return VALID_PAGES.includes(raw) ? raw : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() => getPageFromHash());
  const [activeCategory, setActiveCategory] = useState<ServiceCategoryId | 'all'>('all');
  const [preselectedService, setPreselectedService] = useState<string>('');

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(getPageFromHash());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: PageRoute) => {
    if (window.location.hash !== `#${page}`) {
      window.location.hash = `#${page}`;
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setCurrentPage(page);
  };

  const handleSelectCategory = (categoryId: ServiceCategoryId) => {
    setActiveCategory(categoryId);
    navigateTo('services');
  };

  const handleBookService = (serviceTitle: string) => {
    setPreselectedService(serviceTitle);
    navigateTo('booking');
  };

  const handleNavigate = (page: PageRoute) => {
    if (page === 'services') {
      setActiveCategory('all');
    }
    navigateTo(page);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onSelectCategory={handleSelectCategory}
            onBookService={handleBookService}
          />
        )}

        {currentPage === 'services' && (
          <ServicesPage
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            onBookService={handleBookService}
          />
        )}

        {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}

        {currentPage === 'booking' && (
          <BookingPage preselectedService={preselectedService} />
        )}

        {currentPage === 'contact' && <ContactPage />}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onSelectCategory={handleSelectCategory}
      />
    </div>
  );
}
