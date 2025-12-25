import { useEffect, useState } from 'react';
import { Clock, Users, DollarSign } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Activity } from '../types';

interface ExperiencesPageProps {
  onNavigate: (page: string, params?: unknown) => void;
}

export default function ExperiencesPage({ onNavigate }: ExperiencesPageProps) {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  useEffect(() => {
    fetchActivities();
  }, []);

  const fetchActivities = async () => {
    setLoading(true);
    const { data } = await supabase
      .from('activities')
      .select('*')
      .eq('is_available', true)
      .order('category', { ascending: true });

    if (data) setActivities(data);
    setLoading(false);
  };

  const categories = [
    { id: 'all', label: 'All Experiences' },
    { id: 'grounds_hire', label: 'Grounds for Hire' },
    { id: 'photoshoots', label: 'Photoshoots' },
    { id: 'nature_walks', label: 'Nature Walks' },
    { id: 'sport_fishing', label: 'Sport Fishing' },
    { id: 'bird_viewing', label: 'Bird Viewing' },
    { id: 'bonfire', label: 'Bonfire' },
  ];

  const filteredActivities = selectedCategory === 'all'
    ? activities
    : activities.filter(a => a.category === selectedCategory);

  const handleBookNow = (activity: Activity) => {
    onNavigate('bookings', { type: 'activity', item: activity });
  };

  return (
    <div className="min-h-screen">
      <section
        className="h-96 bg-cover bg-center relative flex items-center justify-center"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/1365425/pexels-photo-1365425.jpeg?auto=compress&cs=tinysrgb&w=1920)',
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Experiences & Activities</h1>
          <p className="text-xl">Discover adventure and create unforgettable memories</p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-green-800 mb-4">What We Offer</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              From tranquil nature walks to exciting fishing adventures, we have something for everyone
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-2 rounded-full font-semibold transition ${
                  selectedCategory === category.id
                    ? 'bg-green-700 text-white'
                    : 'bg-green-50 text-green-700 hover:bg-green-100'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="text-center py-20">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-green-700 border-t-transparent"></div>
              <p className="mt-4 text-gray-600">Loading experiences...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredActivities.map((activity) => (
                <div key={activity.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition">
                  <div className="relative h-56">
                    <img
                      src={activity.image || 'https://images.pexels.com/photos/1365425/pexels-photo-1365425.jpeg'}
                      alt={activity.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-green-800 mb-3">{activity.name}</h3>
                    <p className="text-gray-700 mb-4">{activity.description}</p>

                    <div className="space-y-2 mb-6">
                      {activity.duration && (
                        <div className="flex items-center gap-2 text-gray-600">
                          <Clock size={18} />
                          <span className="text-sm">{activity.duration}</span>
                        </div>
                      )}
                      {activity.capacity && (
                        <div className="flex items-center gap-2 text-gray-600">
                          <Users size={18} />
                          <span className="text-sm">Up to {activity.capacity} people</span>
                        </div>
                      )}
                      {activity.price && (
                        <div className="flex items-center gap-2 text-gray-600">
                          <DollarSign size={18} />
                          <span className="text-sm font-semibold">KES {activity.price.toLocaleString()}</span>
                        </div>
                      )}
                    </div>

                    <button
                      onClick={() => handleBookNow(activity)}
                      className="w-full bg-green-700 hover:bg-green-800 text-white py-3 rounded-full font-semibold transition"
                    >
                      Book This Experience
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
            <h2 className="text-3xl font-bold text-green-800 mb-8 text-center">Planning Your Experience</h2>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="font-bold text-xl text-green-800 mb-4">Group Bookings</h3>
                <p className="text-gray-700 mb-4">
                  Planning a large group activity? We can accommodate groups of various sizes and can customize experiences to suit your needs.
                </p>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li>Team building packages available</li>
                  <li>Corporate retreat planning</li>
                  <li>School group discounts</li>
                  <li>Family reunion specials</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="font-bold text-xl text-green-800 mb-4">What to Bring</h3>
                <p className="text-gray-700 mb-4">
                  Make the most of your experience by coming prepared. Here's what we recommend:
                </p>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li>Comfortable walking shoes</li>
                  <li>Weather-appropriate clothing</li>
                  <li>Sunscreen and hat</li>
                  <li>Camera for photos</li>
                  <li>Water bottle</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="font-bold text-xl text-green-800 mb-4">Safety First</h3>
                <p className="text-gray-700 mb-4">
                  Your safety is our priority. All activities are supervised by trained guides and staff.
                </p>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li>First aid available on-site</li>
                  <li>Safety briefings provided</li>
                  <li>Equipment regularly maintained</li>
                  <li>Insurance coverage included</li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="font-bold text-xl text-green-800 mb-4">Booking & Payment</h3>
                <p className="text-gray-700 mb-4">
                  Easy and flexible payment options for all activities.
                </p>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li>M-Pesa payments accepted</li>
                  <li>Advance booking recommended</li>
                  <li>Flexible rescheduling options</li>
                  <li>Group discounts available</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-green-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready for Adventure?</h2>
          <p className="text-xl mb-8">Book your experience today and create lasting memories</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('bookings')}
              className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-3 rounded-full font-semibold transition transform hover:scale-105"
            >
              Book Now
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="bg-white/20 backdrop-blur-sm hover:bg-white/30 border-2 border-white px-8 py-3 rounded-full font-semibold transition"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
