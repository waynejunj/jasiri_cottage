import { useState, useEffect } from 'react';
import { Calendar, Users, Mail, Phone, User, MessageSquare, CheckCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Accommodation, Activity, Booking } from '../types';

interface BookingsPageProps {
  preselectedData?: {
    type: 'accommodation' | 'activity';
    item: Accommodation | Activity;
  };
}

export default function BookingsPage({ preselectedData }: BookingsPageProps) {
  const [bookingType, setBookingType] = useState<'accommodation' | 'activity'>(
    preselectedData?.type || 'accommodation'
  );
  const [accommodations, setAccommodations] = useState<Accommodation[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    selectedId: preselectedData?.item?.id || '',
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    checkInDate: '',
    checkOutDate: '',
    guests: 1,
    specialRequests: '',
  });

  useEffect(() => {
    fetchAccommodations();
    fetchActivities();
  }, []);

  const fetchAccommodations = async () => {
    const { data } = await supabase
      .from('accommodations')
      .select('*')
      .eq('is_available', true)
      .order('name', { ascending: true });

    if (data) setAccommodations(data);
  };

  const fetchActivities = async () => {
    const { data } = await supabase
      .from('activities')
      .select('*')
      .eq('is_available', true)
      .order('name', { ascending: true });

    if (data) setActivities(data);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const selectedItem = bookingType === 'accommodation'
      ? accommodations.find(a => a.id === formData.selectedId)
      : activities.find(a => a.id === formData.selectedId);

    if (!selectedItem) {
      alert('Please select an accommodation or activity');
      setLoading(false);
      return;
    }

    let totalPrice = 0;
    if (bookingType === 'accommodation') {
      const accommodation = selectedItem as Accommodation;
      const checkIn = new Date(formData.checkInDate);
      const checkOut = new Date(formData.checkOutDate);
      const nights = Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24));
      totalPrice = accommodation.price_per_night * Math.max(1, nights);
    } else {
      const activity = selectedItem as Activity;
      totalPrice = activity.price || 0;
    }

    const booking: Booking = {
      booking_type: bookingType,
      accommodation_id: bookingType === 'accommodation' ? formData.selectedId : undefined,
      activity_id: bookingType === 'activity' ? formData.selectedId : undefined,
      customer_name: formData.customerName,
      customer_email: formData.customerEmail,
      customer_phone: formData.customerPhone,
      check_in_date: formData.checkInDate,
      check_out_date: bookingType === 'accommodation' ? formData.checkOutDate : undefined,
      guests: formData.guests,
      total_price: totalPrice,
      special_requests: formData.specialRequests || undefined,
    };

    const { error } = await supabase.from('bookings').insert([booking]);

    setLoading(false);

    if (error) {
      alert('Error submitting booking. Please try again or contact us directly.');
      console.error(error);
    } else {
      setSubmitted(true);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-green-50 flex items-center justify-center py-20 px-4">
        <div className="max-w-2xl w-full bg-white rounded-xl shadow-lg p-8 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="text-green-600" size={48} />
          </div>
          <h2 className="text-3xl font-bold text-green-800 mb-4">Booking Submitted Successfully!</h2>
          <p className="text-gray-700 mb-6 text-lg">
            Thank you for choosing Jasiri Cottages! We have received your booking request.
          </p>
          <div className="bg-green-50 p-6 rounded-lg mb-6 text-left">
            <h3 className="font-bold text-green-800 mb-3">What happens next?</h3>
            <ul className="space-y-2 text-gray-700">
              <li>1. Our team will review your booking</li>
              <li>2. You'll receive a confirmation email within 24 hours</li>
              <li>3. Payment instructions will be included in the email</li>
              <li>4. We'll send M-Pesa payment details</li>
            </ul>
          </div>
          <div className="space-y-3">
            <p className="text-gray-600">
              For immediate assistance, contact us:
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="tel:+254712345678"
                className="bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-full font-semibold transition"
              >
                Call Us: +254 712 345 678
              </a>
              <a
                href={`https://wa.me/254712345678?text=${encodeURIComponent('Hi, I just made a booking at Jasiri Cottages')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-full font-semibold transition"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-green-50">
      <section className="bg-green-800 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Make a Booking</h1>
          <p className="text-xl">Reserve your perfect experience at Jasiri Cottages</p>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="flex gap-4 mb-8">
                <button
                  onClick={() => setBookingType('accommodation')}
                  className={`flex-1 py-3 rounded-lg font-semibold transition ${
                    bookingType === 'accommodation'
                      ? 'bg-green-700 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Book Accommodation
                </button>
                <button
                  onClick={() => setBookingType('activity')}
                  className={`flex-1 py-3 rounded-lg font-semibold transition ${
                    bookingType === 'activity'
                      ? 'bg-green-700 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Book Experience
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Select {bookingType === 'accommodation' ? 'Accommodation' : 'Experience'}
                  </label>
                  <select
                    name="selectedId"
                    value={formData.selectedId}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="">Choose an option...</option>
                    {bookingType === 'accommodation'
                      ? accommodations.map((acc) => (
                          <option key={acc.id} value={acc.id}>
                            {acc.name} - KES {acc.price_per_night.toLocaleString()}/night
                          </option>
                        ))
                      : activities.map((act) => (
                          <option key={act.id} value={act.id}>
                            {act.name} {act.price ? `- KES ${act.price.toLocaleString()}` : ''}
                          </option>
                        ))}
                  </select>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      <User className="inline mr-2" size={18} />
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="customerName"
                      value={formData.customerName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      <Phone className="inline mr-2" size={18} />
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="customerPhone"
                      value={formData.customerPhone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="+254 712 345 678"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    <Mail className="inline mr-2" size={18} />
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="customerEmail"
                    value={formData.customerEmail}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="john@example.com"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      <Calendar className="inline mr-2" size={18} />
                      {bookingType === 'accommodation' ? 'Check-in Date' : 'Activity Date'}
                    </label>
                    <input
                      type="date"
                      name="checkInDate"
                      value={formData.checkInDate}
                      onChange={handleChange}
                      required
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>

                  {bookingType === 'accommodation' && (
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">
                        <Calendar className="inline mr-2" size={18} />
                        Check-out Date
                      </label>
                      <input
                        type="date"
                        name="checkOutDate"
                        value={formData.checkOutDate}
                        onChange={handleChange}
                        required
                        min={formData.checkInDate || new Date().toISOString().split('T')[0]}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    <Users className="inline mr-2" size={18} />
                    Number of Guests
                  </label>
                  <input
                    type="number"
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    required
                    min="1"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    <MessageSquare className="inline mr-2" size={18} />
                    Special Requests (Optional)
                  </label>
                  <textarea
                    name="specialRequests"
                    value={formData.specialRequests}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Any special requirements or requests..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-green-700 hover:bg-green-800 disabled:bg-gray-400 text-white py-4 rounded-lg font-bold text-lg transition"
                >
                  {loading ? 'Submitting...' : 'Submit Booking Request'}
                </button>

                <p className="text-sm text-gray-600 text-center">
                  By submitting this form, you agree to our terms and conditions. We'll contact you within 24 hours to confirm your booking and provide payment details.
                </p>
              </form>
            </div>

            <div className="mt-8 bg-amber-50 border-l-4 border-amber-500 p-6 rounded-r-lg">
              <h3 className="font-bold text-amber-900 mb-2">Payment Information</h3>
              <p className="text-amber-800 text-sm">
                We accept M-Pesa, bank transfers, and card payments. Payment instructions will be sent to you via email and SMS after your booking is confirmed. A deposit may be required to secure your reservation.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
