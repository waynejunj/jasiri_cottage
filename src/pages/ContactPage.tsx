import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';

interface ContactPageProps {
  onNavigate: (page: string) => void;
}

export default function ContactPage({ onNavigate }: ContactPageProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen">
      <section className="bg-green-800 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl">We're here to help plan your perfect getaway</p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <div>
              <h2 className="text-3xl font-bold text-green-800 mb-6">Get In Touch</h2>
              <p className="text-gray-700 mb-8">
                Have questions about our accommodation, activities, or booking process? We'd love to hear from you! Contact us using any of the methods below.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="text-green-700" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 mb-1">Phone</h3>
                    <a href="tel:+254712345678" className="text-green-700 hover:text-green-800">
                      +254 712 345 678
                    </a>
                    <p className="text-sm text-gray-600">Available 24/7 for emergencies</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="text-green-700" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 mb-1">Email</h3>
                    <a href="mailto:info@jasiricottages.co.ke" className="text-green-700 hover:text-green-800 block">
                      info@jasiricottages.co.ke
                    </a>
                    <a href="mailto:bookings@jasiricottages.co.ke" className="text-green-700 hover:text-green-800 block">
                      bookings@jasiricottages.co.ke
                    </a>
                    <p className="text-sm text-gray-600">Response within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-green-700" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 mb-1">Location</h3>
                    <p className="text-gray-700">Off Nairobi-Nyeri Highway</p>
                    <p className="text-gray-700">Kiambu County, Kenya</p>
                    <button
                      onClick={() => window.open('https://maps.google.com', '_blank')}
                      className="text-green-700 hover:text-green-800 text-sm mt-1"
                    >
                      Get Directions →
                    </button>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="text-green-700" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 mb-1">Office Hours</h3>
                    <p className="text-gray-700">Monday - Sunday: 8:00 AM - 8:00 PM</p>
                    <p className="text-sm text-gray-600">After-hours assistance available via WhatsApp</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-green-50 rounded-lg">
                <h3 className="font-bold text-green-800 mb-3">Quick WhatsApp Contact</h3>
                <p className="text-gray-700 mb-4">
                  For instant responses, chat with us on WhatsApp
                </p>
                <a
                  href={`https://wa.me/254712345678?text=${encodeURIComponent('Hello! I have a question about Jasiri Cottages.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-full font-semibold transition"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            <div className="bg-green-50 p-8 rounded-xl">
              <h2 className="text-2xl font-bold text-green-800 mb-6">Send Us a Message</h2>

              {submitted ? (
                <div className="bg-white p-6 rounded-lg text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send className="text-green-600" size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-green-800 mb-2">Message Sent!</h3>
                  <p className="text-gray-700 mb-4">
                    Thank you for contacting us. We'll get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-green-700 hover:text-green-800 font-semibold"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="Your full name"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="+254 712 345 678"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Subject</label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                      <option value="">Select a subject...</option>
                      <option value="booking">Booking Inquiry</option>
                      <option value="accommodation">Accommodation Questions</option>
                      <option value="activities">Activities & Experiences</option>
                      <option value="events">Event Planning</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Message</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="Tell us how we can help..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-green-700 hover:bg-green-800 text-white py-3 rounded-lg font-semibold transition"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="h-96">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.758!2d36.9!3d-1.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMcKwMDAnMDAuMCJTIDM2wrA1NCcwMC4wIkU!5e0!3m2!1sen!2ske!4v1234567890"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Jasiri Cottages Location"
        ></iframe>
      </section>

      <section className="py-16 bg-green-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Visit?</h2>
          <p className="text-xl mb-8">Book your stay and experience the beauty of Jasiri Cottages</p>
          <button
            onClick={() => onNavigate('bookings')}
            className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-3 rounded-full font-semibold transition transform hover:scale-105"
          >
            Make a Booking
          </button>
        </div>
      </section>
    </div>
  );
}
