import { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import AccommodationPage from './pages/AccommodationPage';
import ExperiencesPage from './pages/ExperiencesPage';
import BookingsPage from './pages/BookingsPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';
import AdminPage from './pages/AdminPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [pageParams, setPageParams] = useState<unknown>(null);

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash) {
      setCurrentPage(hash);
    }
  }, []);

  const handleNavigate = (page: string, params?: unknown) => {
    setCurrentPage(page);
    setPageParams(params);
    window.location.hash = page;
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'about':
        return <AboutPage onNavigate={handleNavigate} />;
      case 'accommodation':
        return <AccommodationPage onNavigate={handleNavigate} />;
      case 'experiences':
        return <ExperiencesPage onNavigate={handleNavigate} />;
      case 'bookings':
        return <BookingsPage preselectedData={pageParams as never} />;
      case 'gallery':
        return <GalleryPage />;
      case 'contact':
        return <ContactPage onNavigate={handleNavigate} />;
      case 'admin':
        return <AdminPage />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {currentPage !== 'admin' && (
        <Header currentPage={currentPage} onNavigate={handleNavigate} />
      )}
      <main className="flex-grow">
        {renderPage()}
      </main>
      {currentPage !== 'admin' && (
        <>
          <Footer onNavigate={handleNavigate} />
          <WhatsAppButton />
        </>
      )}
    </div>
  );
}

export default App;
