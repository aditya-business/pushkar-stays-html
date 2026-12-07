export const PROPERTY_INFO = {
  brandName: 'Pushkar Stays',
  shortTagline: 'Varanasi Homestay, Dormitory & Gathering House',
  address:
    'CK 65/355 AA, behind Baranwal Seva Sadan, Badi Piyari, Kabir Nagar Churaha, Benia Bagh, Varanasi, Uttar Pradesh 221001',
  shortAddress: 'Badi Piyari, Benia Bagh · Varanasi 221001',
  phone: '+91 91511 15183',
  phoneHref: 'tel:+919151115183',
  whatsappHref:
    'https://wa.me/919151115183?text=Hello%20Pushkar%20Stays%20Varanasi%2C%20I%20would%20like%20to%20inquire%20about%20a%20stay.',
  mapsHref:
    'https://maps.google.com/maps?hl=en-IN&gl=IN&um=1&ie=UTF-8&fb=1&sa=X&daddr=Pushkar+Stay,+Ck+65/355+AA,+behind+Baranwal+seva+sadan,+Badi+Piyari,+Kabir+Nagar+Churaha,+Benia+Bagh,+Varanasi,+Uttar+Pradesh+221001',
  ratingScore: '4.6',
  totalGoogleReviews: 223,
  bookingRating: '8.8/10',
  checkInTime: '12:00 PM',
  checkOutTime: '10:00 AM',
};

export const HERO_MEDIA = {
  siteBg: './assets/images/vns1_61a601f6.jpg',
  panorama: './assets/images/varanasi_panorama.jpg',
  featuredRoom: './assets/images/pushkar_3.jpg',
  storyGhats: './assets/images/varanasi_sunrise.jpg',
  facade: './assets/images/pushkar_1.jpg',
  lounge: './assets/images/pushkar_5.jpg',
  aarti: './assets/images/ganga_aarti.jpg',
};

export const STAY_SPACES = [
  {
    id: 'deluxe-ac-double',
    name: 'Deluxe AC Double Room',
    category: 'private',
    ratePerNightInr: 1499,
    maxGuests: 2,
    pricingUnit: 'room',
    tagline: 'Private En-Suite Sanctuary',
    description:
      'Quiet marble-floored private bedroom with crisp cotton linens, blackout curtains, split AC, warm sconce lighting, and attached modern bath.',
    image: './assets/images/pushkar_3.jpg',
    imageAlt: 'Deluxe AC Double Room with crisp white bedding and folded towels at Pushkar Stays',
    rating: 4.8,
    reviewCount: 94,
    sizeSqFt: '190 sq ft',
    amenities: ['Split AC & Ceiling Fan', 'Attached Bath', 'High-Speed Wi-Fi', 'Fresh Towels'],
    badgeText: 'Private Room · En-suite',
  },
  {
    id: 'heritage-queen-room',
    name: 'Kashi Quiet Queen Suite',
    category: 'private',
    ratePerNightInr: 1749,
    maxGuests: 2,
    pricingUnit: 'room',
    tagline: 'Peaceful Lane-Facing Suite',
    description:
      'Designed for couples and remote travelers seeking deep rest after morning ghat walks, featuring dual bedside lamps, work stool, and room dining.',
    image: './assets/images/pushkar_rooms.jpg',
    imageAlt: 'Kashi Quiet Queen Suite at Pushkar Stays with warm bedside sconces',
    rating: 4.9,
    reviewCount: 68,
    sizeSqFt: '215 sq ft',
    amenities: ['Work Surface', 'Quiet Lane View', 'Daily Housekeeping', 'Hot Water'],
    badgeText: 'Couple Favorite · Quiet Wing',
  },
  {
    id: 'curtain-ac-dorm',
    name: 'AC Curtain-Privacy Bunk Dorm',
    category: 'dorm',
    ratePerNightInr: 549,
    maxGuests: 6,
    pricingUnit: 'bed',
    tagline: 'Solo Backpacker & Creator Dorm',
    description:
      'Individual steel bunk beds fitted with full privacy curtains, personal reading lamp, bedside charging socket, dedicated fan, and personal locker.',
    image: './assets/images/pushkar_6.jpg',
    imageAlt: 'AC Curtain-Privacy Bunk Dormitory at Pushkar Stays with individual curtains and lockers',
    rating: 4.7,
    reviewCount: 112,
    sizeSqFt: 'Per Bed Tariff',
    amenities: ['Privacy Curtains', 'Personal Locker', 'Reading Lamp & Plug', 'Shared Lounge'],
    badgeText: 'Dormitory · Per Bed',
  },
  {
    id: 'budget-homestay-room',
    name: 'Classic Homestay Room',
    category: 'private',
    ratePerNightInr: 1199,
    maxGuests: 2,
    pricingUnit: 'room',
    tagline: 'Warm Family Hospitality',
    description:
      'Clean, airy double room tucked into the upper floors of Badi Piyari, ideal for pilgrims and families wanting calm proximity to Beniya Park.',
    image: './assets/images/pushkar_4.jpg',
    imageAlt: 'Classic Homestay Room at Pushkar Stays with marble floors and split AC',
    rating: 4.6,
    reviewCount: 51,
    sizeSqFt: '175 sq ft',
    amenities: ['Air Conditioned', '24/7 Front Desk', 'Home Meal Option', 'Luggage Hold'],
    badgeText: 'Value Stay · 2 Guests',
  },
  {
    id: 'gathering-commons',
    name: 'Kashi Gathering Lounge & Commons',
    category: 'gathering',
    ratePerNightInr: 2400,
    maxGuests: 16,
    pricingUnit: 'session',
    tagline: 'Community Meetups & Group Hangout',
    description:
      'Our open-floor social room with seating, smart TV, travel message board, scooty rental desk, and shared kitchen access for creator circles and retreats.',
    image: './assets/images/pushkar_5.jpg',
    imageAlt: 'Pushkar Stay Varanasi community gathering lounge with travel board and seating',
    rating: 4.8,
    reviewCount: 39,
    sizeSqFt: '420 sq ft',
    amenities: ['Smart TV & Wi-Fi', 'Traveler Board', 'Shared Kitchen', 'Group Seating'],
    badgeText: 'Gathering Space · Up to 16',
  },
  {
    id: 'terrace-dining-plan',
    name: 'Homestay + Kitchen & Terrace Access',
    category: 'gathering',
    ratePerNightInr: 1999,
    maxGuests: 4,
    pricingUnit: 'room',
    tagline: 'Extended Stay & Home-Cooked Comfort',
    description:
      'Combines a private family room for up to 4 guests with full shared-kitchen privileges, fresh home-cooked meals on order, and sunlit rooftop terrace evenings.',
    image: './assets/images/pushkar_interior.jpg',
    imageAlt: 'Freshly prepared home-cooked pasta meal served on a wooden tray at Pushkar Stays',
    rating: 4.7,
    reviewCount: 44,
    sizeSqFt: 'Family + Terrace',
    amenities: ['Home-Style Meals', 'Sun Terrace', 'Kitchen Access', 'Scooty Hire Desk'],
    badgeText: 'Family & Long Stay',
  },
];

export const VARANASI_ATTRACTIONS = [
  {
    id: 'beniya-park',
    name: 'Beniya Bagh Park & Kabir Chaura',
    mode: 'walkable',
    distanceKm: '0.35 km',
    travelTime: '4 min walk',
    summary:
      'Step out of our quiet lane into Varanasi’s historic green park and the heritage lanes of Kabir Chaura.',
    bestTime: '6:00 AM – 8:00 AM',
    image: './assets/images/pushkar_1.jpg',
    imageAlt: 'Pushkar Stay evening entrance tucked into the quiet Badi Piyari lane',
  },
  {
    id: 'kashi-vishwanath',
    name: 'Kashi Vishwanath Temple Corridor',
    mode: 'walkable',
    distanceKm: '1.5 km',
    travelTime: '15 min walk / 6 min e-rickshaw',
    summary:
      'Direct route through Benia Bagh and Chowk straight to the grand Vishwanath Corridor entrance.',
    bestTime: 'Dawn Darshan · 5:00 AM',
    image: './assets/images/varanasi_ghats.jpg',
    imageAlt: 'Historic temple spires and stone steps along the Varanasi riverfront',
  },
  {
    id: 'dashashwamedh-aarti',
    name: 'Dashashwamedh Ghat & Ganga Aarti',
    mode: 'auto',
    distanceKm: '1.8 km',
    travelTime: '8 min auto / 18 min walk',
    summary:
      'Witness the iconic evening fire lamps, brass bells, and river chants along Varanasi’s most vibrant ghat.',
    bestTime: 'Evening Aarti · 6:30 PM',
    image: './assets/images/ganga_aarti.jpg',
    imageAlt: 'Evening Ganga Aarti ceremony with multi-tiered brass lamps at Dashashwamedh Ghat',
  },
  {
    id: 'sunrise-boat',
    name: 'Subah-e-Banaras Sunrise Boat Ride',
    mode: 'heritage',
    distanceKm: '1.9 km',
    travelTime: '10 min e-rickshaw to Ghat',
    summary:
      'Board a wooden rowboat at daybreak to watch golden sunlight reflect across 84 stone ghats.',
    bestTime: 'Sunrise · 5:45 AM',
    image: './assets/images/varanasi_sunrise.jpg',
    imageAlt: 'Golden sunrise over the Ganges River with a traditional wooden boat in Varanasi',
  },
  {
    id: 'nepali-temple',
    name: 'Nepali Temple (Kathwala Mandir) & Lalita Ghat',
    mode: 'walkable',
    distanceKm: '1.4 km',
    travelTime: '14 min walk',
    summary:
      'Intricate 19th-century terracotta and carved wood architecture overlooking the calm waters of Lalita Ghat.',
    bestTime: 'Late Afternoon · 4:30 PM',
    image: './assets/images/dashashwamedh_river.jpg',
    imageAlt: 'Twilight view of Varanasi riverfront ghats and temple spires from a wooden boat',
  },
  {
    id: 'varanasi-junction',
    name: 'Varanasi Junction (BSB) & Airport Transfers',
    mode: 'auto',
    distanceKm: '2.5 km',
    travelTime: '10 min auto (26 km to Airport)',
    summary:
      'Fast transit connection to Varanasi Junction railway station and pre-arranged cabs from Babatpur Airport.',
    bestTime: '24/7 Front Desk Coordination',
    image: './assets/images/varanasi_panorama.jpg',
    imageAlt: 'Panoramic morning view of Varanasi ghats and boats along the Ganges',
  },
];

export const GUEST_TRUST_PHOTOS = [
  {
    id: 'trust-chess',
    src: './assets/images/customer2_5559727c.jpg',
    alt: 'Guests playing chess together inside a Pushkar Stays dormitory room in Varanasi',
    caption: 'Chess evenings in the lounge',
  },
  {
    id: 'trust-chai',
    src: './assets/images/Screenshot_2026-12-08_004714_9fd80a49.png',
    alt: 'International travelers sharing morning masala chai and snacks by sunlit windows at Pushkar Stays',
    caption: 'Morning chai in the sun',
  },
  {
    id: 'trust-celebration',
    src: './assets/images/Screenshot_2026-12-08_004650_bd8dfa0b.png',
    alt: 'Group of friends and travelers celebrating a birthday together with cake at Pushkar Stays',
    caption: 'Community celebrations',
  },
];

export const WALKTHROUGH_SLIDES = [
  {
    title: 'Welcome to Badi Piyari',
    caption: 'Tucked in a quiet heritage lane behind Baranwal Seva Sadan—lit warmly every evening for late arrivals.',
    image: './assets/images/pushkar_1.jpg',
  },
  {
    title: 'Restful Private AC Rooms',
    caption: 'Cool marble floors, crisp white cotton sheets, warm bedside lamps, and attached modern baths.',
    image: './assets/images/pushkar_3.jpg',
  },
  {
    title: 'Curtain-Privacy Dormitories',
    caption: 'Full-length privacy curtains, individual sockets, reading lights, and secure lockers for every traveler.',
    image: './assets/images/pushkar_6.jpg',
  },
  {
    title: 'Community Lounge & Scooty Desk',
    caption: 'Swap Varanasi tips on our travel board, stream a film, cook in the shared kitchen, or rent a scooty.',
    image: './assets/images/pushkar_5.jpg',
  },
  {
    title: 'Minutes from Sunrise at the Ghats',
    caption: 'A short 1.5 km stroll or 6-minute e-rickshaw brings you straight to Kashi Vishwanath and Dashashwamedh Ghat.',
    image: './assets/images/varanasi_sunrise.jpg',
  },
];
