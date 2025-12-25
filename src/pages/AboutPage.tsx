import { Heart, Leaf, Users, Award } from 'lucide-react';

interface AboutPageProps {
  onNavigate: (page: string) => void;
}

export default function AboutPage({ onNavigate }: AboutPageProps) {
  const values = [
    {
      icon: Heart,
      title: 'Kenyan Hospitality',
      description: 'We pride ourselves on warm, authentic hospitality that makes every guest feel at home.',
    },
    {
      icon: Leaf,
      title: 'Eco-Friendly',
      description: 'Committed to sustainable practices that protect our beautiful natural environment.',
    },
    {
      icon: Users,
      title: 'Community Focus',
      description: 'Supporting local communities and creating opportunities for sustainable tourism.',
    },
    {
      icon: Award,
      title: 'Quality Service',
      description: 'Dedicated to providing exceptional experiences that exceed expectations.',
    },
  ];

  return (
    <div className="min-h-screen">
      <section
        className="h-96 bg-cover bg-center relative flex items-center justify-center"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/957002/forest-trees-perspective-bright-957002.jpeg?auto=compress&cs=tinysrgb&w=1920)',
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">About Jasiri Cottages</h1>
          <p className="text-xl">Where Nature Meets Comfort</p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-green-800 mb-8 text-center">Our Story</h2>
            <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
              <p>
                Jasiri Cottages was born from a vision to create a sanctuary where visitors can reconnect with nature while enjoying modern comforts. Located in the scenic landscapes of Kiambu County, just off the Nairobi-Nyeri Highway, our establishment offers easy access from the city while providing a true escape into nature.
              </p>
              <p>
                The name "Jasiri" means "brave" or "courageous" in Swahili, reflecting our commitment to pioneering sustainable tourism practices while preserving the natural beauty that surrounds us. We believe that true adventure comes from stepping away from the familiar and embracing the serenity of the natural world.
              </p>
              <p>
                Since our establishment, we have welcomed families, couples, corporate groups, and nature enthusiasts from across Kenya and beyond. Each guest becomes part of our growing community, sharing in our mission to celebrate and protect the beautiful environment we call home.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-green-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-green-800 mb-4 text-center">Our Mission & Vision</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Guiding principles that shape everything we do
          </p>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="bg-white p-8 rounded-xl shadow-md">
              <h3 className="text-2xl font-bold text-green-700 mb-4">Our Mission</h3>
              <p className="text-gray-700 leading-relaxed">
                To provide exceptional hospitality experiences that connect people with nature, while promoting sustainable tourism practices and supporting local communities. We strive to create memorable moments that inspire environmental stewardship and cultural appreciation.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md">
              <h3 className="text-2xl font-bold text-green-700 mb-4">Our Vision</h3>
              <p className="text-gray-700 leading-relaxed">
                To be Kenya's premier eco-friendly destination for nature-based experiences, recognized for our commitment to sustainability, community development, and exceptional guest satisfaction. We envision a future where tourism enriches both visitors and local communities.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-green-800 mb-4 text-center">Our Values</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            The core principles that guide our service and operations
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div key={index} className="text-center">
                  <div className="w-20 h-20 bg-green-700 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="text-white" size={36} />
                  </div>
                  <h3 className="text-xl font-bold text-green-800 mb-2">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-green-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div>
              <h2 className="text-4xl font-bold text-green-800 mb-6">Location & Surroundings</h2>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Jasiri Cottages is strategically located in Kiambu County, offering the perfect balance of accessibility and seclusion. Just off the Nairobi-Nyeri Highway, we are easily reachable from Nairobi city center while providing a genuine escape into nature.
              </p>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Our property is surrounded by lush forests, flowing streams, and rich biodiversity. The area is home to numerous bird species, indigenous plants, and wildlife, making it a paradise for nature lovers and photographers.
              </p>
              <p className="text-gray-700 mb-6 leading-relaxed">
                The cooler highland climate provides a refreshing contrast to Nairobi's warmth, making any season perfect for a visit. Whether you're seeking adventure, relaxation, or celebration, our natural setting provides the ideal backdrop.
              </p>
              <button
                onClick={() => onNavigate('contact')}
                className="bg-green-700 hover:bg-green-800 text-white px-8 py-3 rounded-full font-semibold transition"
              >
                Get Directions
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.pexels.com/photos/531756/pexels-photo-531756.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Sunset"
                className="rounded-lg shadow-lg h-48 w-full object-cover"
              />
              <img
                src="https://images.pexels.com/photos/1365425/pexels-photo-1365425.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Trail"
                className="rounded-lg shadow-lg h-48 w-full object-cover mt-8"
              />
              <img
                src="https://images.pexels.com/photos/349758/hummingbird-bird-birds-349758.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Birds"
                className="rounded-lg shadow-lg h-48 w-full object-cover"
              />
              <img
                src="https://images.pexels.com/photos/1703317/pexels-photo-1703317.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Fire"
                className="rounded-lg shadow-lg h-48 w-full object-cover mt-8"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-green-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Experience the Jasiri Difference</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join us and discover why guests return year after year to experience authentic Kenyan hospitality in a stunning natural setting
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('bookings')}
              className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-3 rounded-full font-semibold transition"
            >
              Book Your Stay
            </button>
            <button
              onClick={() => onNavigate('accommodation')}
              className="bg-white/20 backdrop-blur-sm hover:bg-white/30 border-2 border-white px-8 py-3 rounded-full font-semibold transition"
            >
              View Accommodation
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
