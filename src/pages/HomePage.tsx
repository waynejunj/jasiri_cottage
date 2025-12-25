import { useEffect, useState } from 'react';
import { Home, TreePine, Camera, Footprints, Fish, Bird, Flame, Star } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Testimonial } from '../types';

interface HomePageProps {
  onNavigate: (page: string, params?: unknown) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    const { data } = await supabase
      .from('testimonials')
      .select('*')
      .eq('is_featured', true)
      .order('created_at', { ascending: false })
      .limit(3);

    if (data) setTestimonials(data);
  };

  const highlights = [
    {
      icon: Home,
      title: 'Luxury Accommodation',
      description: 'Comfortable cottages and rooms with modern amenities',
      page: 'accommodation'
    },
    {
      icon: TreePine,
      title: 'Events & Grounds',
      description: 'Perfect venue for weddings, retreats & celebrations',
      page: 'experiences'
    },
    {
      icon: Camera,
      title: 'Photoshoots',
      description: 'Stunning natural backdrops for memorable photos',
      page: 'experiences'
    },
    {
      icon: Footprints,
      title: 'Nature Walks',
      description: 'Guided tours through scenic trails and forests',
      page: 'experiences'
    },
    {
      icon: Fish,
      title: 'Sport Fishing',
      description: 'Relaxing fishing experience for all skill levels',
      page: 'experiences'
    },
    {
      icon: Bird,
      title: 'Bird Viewing',
      description: 'Discover diverse bird species in their habitat',
      page: 'experiences'
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/2869499/pexels-photo-2869499.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/30"></div>
        </div>

        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            Discover Nature, Comfort & Adventure
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-green-100">
            at Jasiri Cottages
          </p>
          <p className="text-lg md:text-xl mb-12 max-w-2xl mx-auto">
            Experience the perfect blend of luxury accommodation, outdoor activities, and serene natural beauty in the heart of Kenya
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('bookings')}
              className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition transform hover:scale-105"
            >
              Book Your Stay
            </button>
            <button
              onClick={() => onNavigate('experiences')}
              className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-2 border-white px-8 py-4 rounded-full text-lg font-semibold transition"
            >
              Explore Experiences
            </button>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-green-800 mb-4">
              What We Offer
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              From peaceful accommodation to thrilling outdoor adventures, we have everything you need for an unforgettable experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <button
                  key={index}
                  onClick={() => onNavigate(item.page)}
                  className="bg-green-50 hover:bg-green-100 p-8 rounded-xl transition transform hover:scale-105 text-left"
                >
                  <div className="w-16 h-16 bg-green-700 rounded-full flex items-center justify-center mb-4">
                    <Icon className="text-white" size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-green-800 mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-green-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-green-800 mb-6">
                Your Perfect Kenyan Getaway Awaits
              </h2>
              <p className="text-gray-700 text-lg mb-6">
                Nestled in the scenic landscapes of Kiambu County, Jasiri Cottages offers a unique escape from the hustle and bustle of city life. Whether you're planning a romantic weekend, a family vacation, a corporate retreat, or your dream wedding, we provide the perfect setting.
              </p>
              <p className="text-gray-700 text-lg mb-8">
                Our commitment to eco-friendly practices and authentic Kenyan hospitality ensures your stay is not only comfortable but also meaningful and memorable.
              </p>
              <button
                onClick={() => onNavigate('about')}
                className="bg-green-700 hover:bg-green-800 text-white px-8 py-3 rounded-full font-semibold transition"
              >
                Learn More About Us
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.pexels.com/photos/957002/forest-trees-perspective-bright-957002.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Nature"
                className="rounded-lg shadow-lg h-64 w-full object-cover"
              />
              <img
                src="https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Cottage"
                className="rounded-lg shadow-lg h-64 w-full object-cover mt-8"
              />
            </div>
          </div>
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-green-800 mb-4">
                What Our Guests Say
              </h2>
              <p className="text-gray-600 text-lg">
                Real experiences from real guests
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="bg-green-50 p-8 rounded-xl shadow-md">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="text-amber-500 fill-amber-500" size={20} />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-6 italic">"{testimonial.content}"</p>
                  <p className="font-semibold text-green-800">{testimonial.customer_name}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section
        className="py-24 bg-cover bg-center relative"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/531756/pexels-photo-531756.jpeg?auto=compress&cs=tinysrgb&w=1920)',
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="container mx-auto px-4 relative z-10 text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready for Your Adventure?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Book your stay today and experience the best of Kenyan hospitality and nature
          </p>
          <button
            onClick={() => onNavigate('bookings')}
            className="bg-amber-500 hover:bg-amber-600 text-white px-10 py-4 rounded-full text-lg font-semibold transition transform hover:scale-105"
          >
            Book Now
          </button>
        </div>
      </section>
    </div>
  );
}
