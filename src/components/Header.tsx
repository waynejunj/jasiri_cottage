import { Menu, X, Phone, Mail } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Header({ currentPage, onNavigate }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigation = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Accommodation', id: 'accommodation' },
    { name: 'Experiences', id: 'experiences' },
    { name: 'Gallery', id: 'gallery' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleNavClick = (pageId: string) => {
    onNavigate(pageId);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="bg-green-800 text-white py-2">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center gap-4">
            <a href="tel:+254712345678" className="flex items-center gap-1 hover:text-green-200 transition">
              <Phone size={14} />
              <span>+254 712 345 678</span>
            </a>
            <a href="mailto:info@jasiricottages.co.ke" className="hidden sm:flex items-center gap-1 hover:text-green-200 transition">
              <Mail size={14} />
              <span>info@jasiricottages.co.ke</span>
            </a>
          </div>
          <button
            onClick={() => handleNavClick('bookings')}
            className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-1 rounded-full text-xs font-semibold transition"
          >
            Book Now
          </button>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2"
          >
            <div className="w-10 h-10 bg-green-700 rounded-full flex items-center justify-center text-white font-bold text-xl">
              J
            </div>
            <div>
              <h1 className="text-2xl font-bold text-green-800">Jasiri Cottages</h1>
              <p className="text-xs text-green-600">Nature & Serenity</p>
            </div>
          </button>

          <nav className="hidden md:flex items-center gap-8">
            {navigation.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`font-medium transition ${
                  currentPage === item.id
                    ? 'text-green-700 border-b-2 border-green-700'
                    : 'text-gray-700 hover:text-green-600'
                }`}
              >
                {item.name}
              </button>
            ))}
          </nav>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-700 hover:text-green-600 transition"
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden pb-4 border-t pt-4">
            {navigation.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`block w-full text-left py-3 px-4 font-medium transition ${
                  currentPage === item.id
                    ? 'bg-green-50 text-green-700 border-l-4 border-green-700'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                {item.name}
              </button>
            ))}
            <button
              onClick={() => handleNavClick('bookings')}
              className="block w-full text-left py-3 px-4 mt-2 bg-amber-500 text-white font-semibold hover:bg-amber-600 transition rounded"
            >
              Book Now
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
