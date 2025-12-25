# Jasiri Cottages - Booking Website

A modern, responsive, and SEO-optimized booking website for Jasiri Cottages, a hospitality and outdoor experience destination in Kenya.

## Features

### Customer-Facing Features
- **Home Page**: Hero section, service highlights, testimonials, and call-to-action buttons
- **About Page**: Company story, mission, vision, values, and location information
- **Accommodation**: Browse luxury cottages and rooms with detailed information, amenities, and pricing
- **Experiences**: Book outdoor activities including nature walks, sport fishing, bird viewing, photoshoots, grounds hire, and bonfire experiences
- **Gallery**: Filterable photo gallery showcasing accommodation, nature, events, and activities
- **Bookings**: Unified booking system for both accommodation and activities
- **Contact**: Contact form, phone, email, location map, and WhatsApp integration
- **WhatsApp Button**: Floating button for instant customer support

### Admin Features
- **Admin Dashboard**: View and manage all bookings (`/admin` or `#admin`)
- **Booking Management**: Update booking status (pending, confirmed, completed, cancelled)
- **Payment Tracking**: Monitor payment status (pending, paid, failed)
- **Statistics**: View total bookings, pending requests, confirmed bookings, and revenue

### Technical Features
- Fully responsive mobile-first design
- SEO optimized with comprehensive meta tags
- Real-time data from Supabase database
- Nature-inspired design (green, brown, amber color palette)
- Fast loading performance
- Smooth animations and transitions

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL with Row Level Security)
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Images**: Pexels stock photos

## Database Schema

### Tables
1. **accommodations** - Cottages and rooms
2. **activities** - Experiences and services
3. **bookings** - Customer reservations
4. **gallery** - Photo gallery images
5. **site_settings** - Configurable site settings
6. **testimonials** - Customer reviews

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Supabase account (already configured)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Environment variables are already configured in `.env`:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

3. Start development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## Usage

### Customer Booking Flow
1. Browse accommodation or experiences
2. Click "Book Now" on desired item
3. Fill in booking form with:
   - Name, email, phone
   - Dates and number of guests
   - Special requests
4. Submit booking
5. Receive confirmation with payment instructions (M-Pesa details sent via email/SMS)

### Admin Access
- Navigate to `/admin` or `#admin` in the URL
- View all bookings with filtering options
- Update booking status and payment status directly from the dashboard

## Kenyan Market Features

### M-Pesa Integration
- Payment instructions provided after booking confirmation
- M-Pesa details sent via email and SMS
- Easy mobile payment for Kenyan customers

### WhatsApp Integration
- Floating WhatsApp button on all pages
- Quick link: +254 712 345 678
- Pre-filled messages for easy customer inquiries

### Local Contact Information
- Kenyan phone format: +254 712 345 678
- Kenya-specific location tags
- Local business hours (8 AM - 8 PM)

## Pages

1. **Home** (`/` or `#home`) - Landing page with hero, highlights, and testimonials
2. **About** (`#about`) - Company information and values
3. **Accommodation** (`#accommodation`) - Browse cottages and rooms
4. **Experiences** (`#experiences`) - View and book activities
5. **Bookings** (`#bookings`) - Make reservations
6. **Gallery** (`#gallery`) - Photo gallery with filters
7. **Contact** (`#contact`) - Contact form and information
8. **Admin** (`#admin`) - Dashboard for managing bookings

## Sample Data

The database is pre-populated with:
- 4 accommodation options (KES 6,500 - 12,000/night)
- 6 activities (KES 1,000 - 50,000)
- 8 gallery images
- 4 featured testimonials
- Site settings (phone, email, WhatsApp)

## Customization

### Update Contact Information
Edit the `site_settings` table in Supabase:
- Phone number
- Email addresses
- WhatsApp number
- Physical address

### Add/Edit Accommodations
Use the Supabase dashboard to:
- Add new cottages/rooms
- Update pricing
- Change amenities
- Upload images

### Add/Edit Activities
Modify the `activities` table to:
- Add new experiences
- Update pricing and duration
- Change availability

### Manage Gallery
Add images to the `gallery` table with categories:
- accommodation
- nature
- events
- activities

## SEO Optimization

The website includes:
- Comprehensive meta tags
- Open Graph tags for social sharing
- Twitter Card tags
- Geo-location tags for Kenya
- Canonical URLs
- Descriptive keywords for Kenya tourism

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Optimized images from Pexels CDN
- Lazy loading where applicable
- Minimal JavaScript bundle size
- Fast initial page load

## Support

For questions or issues:
- Email: info@jasiricottages.co.ke
- Phone: +254 712 345 678
- WhatsApp: +254 712 345 678

## License

© 2025 Jasiri Cottages. All rights reserved.
