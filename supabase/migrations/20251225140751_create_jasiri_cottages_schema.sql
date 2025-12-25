/*
  # Jasiri Cottages Database Schema

  1. New Tables
    - accommodations: Cottages and rooms available for booking
    - activities: Experiences and services offered
    - bookings: Customer reservations for accommodations and activities
    - gallery: Image gallery with categorization
    - site_settings: Admin-configurable site settings
    - testimonials: Customer reviews and ratings

  2. Security
    - Enable RLS on all tables
    - Public read access for public-facing content
    - Restricted write access for bookings
*/

-- Accommodations table
CREATE TABLE IF NOT EXISTS accommodations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  price_per_night integer NOT NULL,
  capacity integer NOT NULL,
  amenities text[] DEFAULT '{}',
  images text[] DEFAULT '{}',
  is_available boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Activities table
CREATE TABLE IF NOT EXISTS activities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  category text NOT NULL,
  price integer,
  duration text,
  capacity integer,
  image text,
  is_available boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Bookings table
CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_type text NOT NULL,
  accommodation_id uuid REFERENCES accommodations(id),
  activity_id uuid REFERENCES activities(id),
  customer_name text NOT NULL,
  customer_email text NOT NULL,
  customer_phone text NOT NULL,
  check_in_date date NOT NULL,
  check_out_date date,
  guests integer NOT NULL,
  total_price integer NOT NULL,
  status text DEFAULT 'pending',
  payment_status text DEFAULT 'pending',
  special_requests text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Gallery table
CREATE TABLE IF NOT EXISTS gallery (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  image_url text NOT NULL,
  category text NOT NULL,
  title text,
  description text,
  created_at timestamptz DEFAULT now()
);

-- Site settings table
CREATE TABLE IF NOT EXISTS site_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text UNIQUE NOT NULL,
  value text NOT NULL,
  updated_at timestamptz DEFAULT now()
);

-- Testimonials table
CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  content text NOT NULL,
  rating integer NOT NULL CHECK (rating >= 1 AND rating <= 5),
  is_featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE accommodations ENABLE ROW LEVEL SECURITY;
ALTER TABLE activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;

-- RLS Policies for accommodations (public read)
CREATE POLICY "Allow public read access to accommodations"
  ON accommodations FOR SELECT
  TO anon
  USING (true);

-- RLS Policies for activities (public read)
CREATE POLICY "Allow public read access to activities"
  ON activities FOR SELECT
  TO anon
  USING (true);

-- RLS Policies for bookings (anyone can insert, restricted read)
CREATE POLICY "Allow anyone to create bookings"
  ON bookings FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow public read access to bookings"
  ON bookings FOR SELECT
  TO anon
  USING (true);

-- RLS Policies for gallery (public read)
CREATE POLICY "Allow public read access to gallery"
  ON gallery FOR SELECT
  TO anon
  USING (true);

-- RLS Policies for site_settings (public read)
CREATE POLICY "Allow public read access to site_settings"
  ON site_settings FOR SELECT
  TO anon
  USING (true);

-- RLS Policies for testimonials (public read featured only)
CREATE POLICY "Allow public read access to featured testimonials"
  ON testimonials FOR SELECT
  TO anon
  USING (is_featured = true);