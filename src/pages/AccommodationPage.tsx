import { useEffect, useState } from 'react';
import { Users, Check } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Accommodation } from '../types';

interface AccommodationPageProps {
  onNavigate: (page: string, params?: unknown) => void;
}

export default function AccommodationPage({ onNavigate }: AccommodationPageProps) {
  const [accommodations, setAccommodations] = useState<Accommodation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAccommodations();
  }, []);

  const fetchAccommodations = async () => {
    setLoading(true);
    const { data } = await supabase
      .from('accommodations')
      .select('*')
      .eq('is_available', true)
      .order('price_per_night', { ascending: true });

    if (data) setAccommodations(data);
    setLoading(false);
  };

  const handleBookNow = (accommodation: Accommodation) => {
    onNavigate('bookings', { type: 'accommodation', item: accommodation });
  };

  return (
    <div className="min-h-screen">
      <section
        className="h-96 bg-cover bg-center relative flex items-center justify-center"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/2869499/pexels-photo-2869499.jpeg?auto=compress&cs=tinysrgb&w=1920)',
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Our Accommodation</h1>
          <p className="text-xl">Comfortable cottages & rooms in a stunning natural setting</p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-green-800 mb-4">Choose Your Perfect Stay</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Each of our accommodations is designed to provide comfort, privacy, and stunning views of the surrounding nature
            </p>
          </div>

          {loading ? (
            <div className="text-center py-20">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-green-700 border-t-transparent"></div>
              <p className="mt-4 text-gray-600">Loading accommodations...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {accommodations.map((accommodation) => (
                <div key={accommodation.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition">
                  <div className="relative h-64">
                    <img
                      src={accommodation.images[0] || 'https://images.pexels.com/photos/2869499/pexels-photo-2869499.jpeg'}
                      alt={accommodation.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 right-4 bg-amber-500 text-white px-4 py-2 rounded-full font-bold">
                      KES {accommodation.price_per_night.toLocaleString()}/night
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-green-800 mb-2">{accommodation.name}</h3>

                    <div className="flex items-center gap-2 text-gray-600 mb-4">
                      <Users size={18} />
                      <span>Sleeps up to {accommodation.capacity} guests</span>
                    </div>

                    <p className="text-gray-700 mb-6">{accommodation.description}</p>

                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-800 mb-3">Amenities:</h4>
                      <div className="grid grid-cols-2 gap-2">
                        {accommodation.amenities.map((amenity, index) => (
                          <div key={index} className="flex items-center gap-2 text-sm text-gray-700">
                            <Check size={16} className="text-green-600 flex-shrink-0" />
                            <span>{amenity}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => handleBookNow(accommodation)}
                      className="w-full bg-green-700 hover:bg-green-800 text-white py-3 rounded-full font-semibold transition"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-20 bg-green-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-green-800 mb-8 text-center">Booking Information</h2>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="font-bold text-xl text-green-800 mb-4">Check-in & Check-out</h3>
                <ul className="space-y-2 text-gray-700">
                  <li><span className="font-semibold">Check-in:</span> 2:00 PM</li>
                  <li><span className="font-semibold">Check-out:</span> 11:00 AM</li>
                  <li><span className="font-semibold">Early check-in:</span> Subject to availability</li>
                  <li><span className="font-semibold">Late check-out:</span> Additional charges may apply</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="font-bold text-xl text-green-800 mb-4">What's Included</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>Daily housekeeping</li>
                  <li>Fresh towels and linen</li>
                  <li>Access to all grounds and facilities</li>
                  <li>Complimentary parking</li>
                  <li>24/7 security</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="font-bold text-xl text-green-800 mb-4">Payment Options</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>M-Pesa payments accepted</li>
                  <li>Bank transfers</li>
                  <li>Credit/Debit cards</li>
                  <li>Cash on arrival</li>
                  <li>Flexible deposit options available</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="font-bold text-xl text-green-800 mb-4">Cancellation Policy</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>Free cancellation up to 7 days before</li>
                  <li>50% refund for 3-7 days notice</li>
                  <li>No refund for less than 3 days</li>
                  <li>Contact us for special circumstances</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-green-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Book Your Stay?</h2>
          <p className="text-xl mb-8">Experience comfort and nature at Jasiri Cottages</p>
          <button
            onClick={() => onNavigate('bookings')}
            className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-3 rounded-full font-semibold transition transform hover:scale-105"
          >
            Make a Reservation
          </button>
        </div>
      </section>
    </div>
  );
}
