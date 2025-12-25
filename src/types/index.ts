export interface Accommodation {
  id: string;
  name: string;
  description: string;
  price_per_night: number;
  capacity: number;
  amenities: string[];
  images: string[];
  is_available: boolean;
  created_at: string;
  updated_at: string;
}

export interface Activity {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number | null;
  duration: string | null;
  capacity: number | null;
  image: string | null;
  is_available: boolean;
  created_at: string;
  updated_at: string;
}

export interface Booking {
  id?: string;
  booking_type: 'accommodation' | 'activity';
  accommodation_id?: string;
  activity_id?: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  check_in_date: string;
  check_out_date?: string;
  guests: number;
  total_price: number;
  status?: string;
  payment_status?: string;
  special_requests?: string;
  created_at?: string;
  updated_at?: string;
}

export interface GalleryImage {
  id: string;
  image_url: string;
  category: 'accommodation' | 'nature' | 'events' | 'activities';
  title: string | null;
  description: string | null;
  created_at: string;
}

export interface Testimonial {
  id: string;
  customer_name: string;
  content: string;
  rating: number;
  is_featured: boolean;
  created_at: string;
}

export interface SiteSetting {
  id: string;
  key: string;
  value: string;
  updated_at: string;
}
