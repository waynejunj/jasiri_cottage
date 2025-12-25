import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-green-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center font-bold text-xl">
                J
              </div>
              <h3 className="text-xl font-bold">Jasiri Cottages</h3>
            </div>
            <p className="text-green-200 text-sm">
              Experience nature, comfort & adventure in the heart of Kenya's beautiful landscape.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <div className="space-y-2 text-sm">
              <button onClick={() => onNavigate('home')} className="block hover:text-amber-400 transition">
                Home
              </button>
              <button onClick={() => onNavigate('about')} className="block hover:text-amber-400 transition">
                About Us
              </button>
              <button onClick={() => onNavigate('accommodation')} className="block hover:text-amber-400 transition">
                Accommodation
              </button>
              <button onClick={() => onNavigate('experiences')} className="block hover:text-amber-400 transition">
                Experiences
              </button>
              <button onClick={() => onNavigate('gallery')} className="block hover:text-amber-400 transition">
                Gallery
              </button>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-4">Contact Info</h4>
            <div className="space-y-3 text-sm">
              <a href="tel:+254712345678" className="flex items-center gap-2 hover:text-amber-400 transition">
                <Phone size={16} />
                <span>+254 712 345 678</span>
              </a>
              <a href="mailto:info@jasiricottages.co.ke" className="flex items-center gap-2 hover:text-amber-400 transition">
                <Mail size={16} />
                <span>info@jasiricottages.co.ke</span>
              </a>
              <div className="flex items-start gap-2">
                <MapPin size={16} className="mt-1 flex-shrink-0" />
                <span>Off Nairobi-Nyeri Highway, Kiambu County, Kenya</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-green-800 rounded-full flex items-center justify-center hover:bg-amber-500 transition">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-green-800 rounded-full flex items-center justify-center hover:bg-amber-500 transition">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-green-800 rounded-full flex items-center justify-center hover:bg-amber-500 transition">
                <Twitter size={20} />
              </a>
            </div>
            <button
              onClick={() => onNavigate('bookings')}
              className="mt-6 w-full bg-amber-500 hover:bg-amber-600 text-white px-6 py-2 rounded-full font-semibold transition"
            >
              Book Now
            </button>
          </div>
        </div>

        <div className="border-t border-green-800 mt-8 pt-6 text-center text-sm text-green-300">
          <p>&copy; {new Date().getFullYear()} Jasiri Cottages. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
