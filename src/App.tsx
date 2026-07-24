import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ConsultationModal } from './components/ConsultationModal';
import { MobileFloatingBar } from './components/MobileFloatingBar';

import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { PhilosophyPage } from './pages/PhilosophyPage';
import { ProductsPage } from './pages/ProductsPage';
import { ServicesPage } from './pages/ServicesPage';
import { LookupPage } from './pages/LookupPage';
import { NewsPage } from './pages/NewsPage';
import { ShareholdersPage } from './pages/ShareholdersPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [prefilledProduct, setPrefilledProduct] = useState<string | undefined>(undefined);
  const [estimatedFee, setEstimatedFee] = useState<number | undefined>(undefined);
  const [selectedTierFilter, setSelectedTierFilter] = useState<string | null>(null);

  // Synchronize hash with page state for deep linking and back button support
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash) {
        if (['home', 'about', 'philosophy', 'products', 'services', 'lookup', 'news', 'shareholders'].includes(hash)) {
          setCurrentPage(hash);
        } else if (hash === 'about-pti') {
          setCurrentPage('about');
        } else if (hash === 'pillars' || hash === 'living') {
          setCurrentPage('philosophy');
        } else if (hash.startsWith('services')) {
          setCurrentPage('services');
        } else if (hash.startsWith('news')) {
          setCurrentPage('news');
        } else if (hash === 'shareholders') {
          setCurrentPage('shareholders');
        }
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleOpenConsultation = (productName?: string, fee?: number) => {
    setPrefilledProduct(productName);
    setEstimatedFee(fee);
    setIsConsultationOpen(true);
  };

  const handleNavigatePage = (target: string) => {
    let newPage = 'home';
    if (target === 'top' || target === 'home') {
      newPage = 'home';
    } else if (target === 'about' || target === 'about-pti') {
      newPage = 'about';
    } else if (target === 'philosophy' || target === 'pillars' || target === 'living') {
      newPage = 'philosophy';
    } else if (target === 'products') {
      newPage = 'products';
    } else if (target.startsWith('services')) {
      newPage = 'services';
    } else if (target === 'lookup') {
      newPage = 'lookup';
    } else if (target.startsWith('news')) {
      newPage = 'news';
    } else if (target === 'shareholders') {
      newPage = 'shareholders';
    }

    setCurrentPage(newPage);
    window.location.hash = newPage;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased flex flex-col selection:bg-[#F68632] selection:text-white">
      {/* Navigation Header */}
      <Header
        onOpenConsultation={handleOpenConsultation}
        onNavigateSection={handleNavigatePage}
      />

      {/* Main Page Render */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onOpenConsultation={handleOpenConsultation}
            onNavigatePage={handleNavigatePage}
          />
        )}

        {currentPage === 'about' && <AboutPage />}

        {currentPage === 'philosophy' && (
          <PhilosophyPage
            onOpenConsultation={handleOpenConsultation}
            onNavigateProducts={() => handleNavigatePage('products')}
          />
        )}

        {currentPage === 'products' && (
          <ProductsPage
            onOpenConsultation={handleOpenConsultation}
            selectedTierFilter={selectedTierFilter}
          />
        )}

        {currentPage === 'services' && (
          <ServicesPage onOpenConsultation={handleOpenConsultation} />
        )}

        {currentPage === 'lookup' && <LookupPage />}

        {currentPage === 'news' && <NewsPage />}

        {currentPage === 'shareholders' && <ShareholdersPage />}
      </main>

      {/* Footer */}
      <Footer onNavigateSection={handleNavigatePage} />

      {/* Mobile Bottom Action Bar */}
      <MobileFloatingBar
        onOpenConsultation={() => handleOpenConsultation()}
        onNavigateSection={handleNavigatePage}
      />

      {/* Consultation Modal */}
      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
        prefilledProduct={prefilledProduct}
        estimatedFee={estimatedFee}
      />
    </div>
  );
}
