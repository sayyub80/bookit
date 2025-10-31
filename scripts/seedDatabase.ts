import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
import path from 'path';
import Experience from '../lib/models/Experience'; // Import the correct model

// Load environment variables
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

const MONGODB_URI = process.env.MONGODB_URI as string;

if (!MONGODB_URI) {
  console.error('❌ MONGODB_URI is not defined in .env.local');
  process.exit(1);
}

const getISODate = (dayOffset: number): string => {
  const date = new Date();
  date.setDate(date.getDate() + dayOffset);
  return date.toISOString().split('T')[0];
};

const sampleExperiences = [
  // 1. Hot Air Balloon
  {
    title: 'Hot Air Balloon Ride in Jaipur',
    description: 'Experience the Pink City from the sky with breathtaking sunrise views.',
    longDescription:
      'Soar above the majestic landscape of Jaipur in a hot air balloon and witness the stunning sunrise over the Amber Fort and surrounding hills. This once-in-a-lifetime experience offers panoramic views of palaces, forts, and the vibrant city below. Perfect for adventure seekers and photography enthusiasts. Our experienced pilots ensure a safe and memorable journey.',
    location: 'Jaipur, Rajasthan',
    category: 'Adventure',
    rating: 4.8,
    reviewCount: 324,
    image: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800',
    images: [
      'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800',
      'https://images.unsplash.com/photo-1498591562848-7ae6b2828c0d?w=800',
      'https://images.unsplash.com/photo-1504851149312-7a075b496cc7?w=800',
    ],
    basePrice: 8999,
    duration: '3 hours',
    highlights: [
      'Sunrise hot air balloon flight',
      'Aerial views of Amber Fort',
      'Champagne breakfast post-flight',
      'Flight certificate',
    ],
    included: [
      'Hotel pickup and drop-off',
      'Safety equipment and briefing',
      'Breakfast and beverages',
      'Insurance coverage',
    ],
    notIncluded: ['Personal expenses', 'Gratuities'],
    availableDates: [
      {
        date: getISODate(2),
        slots: [
          { time: '05:30 AM', spotsAvailable: 12, totalSpots: 12, price: 8999 },
          { time: '06:00 AM', spotsAvailable: 10, totalSpots: 12, price: 8999 },
        ],
      },
      {
        date: getISODate(3),
        slots: [
          { time: '05:30 AM', spotsAvailable: 12, totalSpots: 12, price: 8999 },
        ],
      },
      {
        date: getISODate(4),
        slots: [
          { time: '05:30 AM', spotsAvailable: 8, totalSpots: 12, price: 9499 },
          { time: '06:00 AM', spotsAvailable: 12, totalSpots: 12, price: 9499 },
        ],
      },
    ],
  },
  // 2. Scuba Diving
  {
    title: 'Scuba Diving in Andaman Islands',
    description: 'Explore the vibrant underwater world with coral reefs and marine life.',
    longDescription:
      'Dive into the crystal-clear waters of the Andaman Sea and discover a mesmerizing underwater paradise. Perfect for both beginners and experienced divers, this adventure includes professional instruction, equipment, and access to some of the best diving spots in India. See parrotfish, clownfish, and perhaps even a sea turtle.',
    location: 'Havelock Island, Andaman',
    category: 'Water Sports',
    rating: 4.9,
    reviewCount: 567,
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800',
    images: [
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800',
      'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=800',
      'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800',
    ],
    basePrice: 4999,
    duration: '4 hours',
    highlights: [
      'Two dive sessions',
      'PADI certified instructors',
      'Underwater photography',
      'Coral reef exploration',
    ],
    included: [
      'All diving equipment',
      'Professional instructor',
      'Boat transfer',
      'Refreshments',
    ],
    notIncluded: ['Underwater camera rental', 'Lunch', 'Personal insurance'],
    availableDates: [
      {
        date: getISODate(3),
        slots: [
          { time: '08:00 AM', spotsAvailable: 15, totalSpots: 15, price: 4999 },
          { time: '01:00 PM', spotsAvailable: 10, totalSpots: 15, price: 4999 },
        ],
      },
      {
        date: getISODate(4),
        slots: [
          { time: '08:00 AM', spotsAvailable: 15, totalSpots: 15, price: 4999 },
          { time: '01:00 PM', spotsAvailable: 12, totalSpots: 15, price: 4999 },
        ],
      },
      {
        date: getISODate(5),
        slots: [
          { time: '08:00 AM', spotsAvailable: 10, totalSpots: 15, price: 4999 },
          { time: '01:00 PM', spotsAvailable: 0, totalSpots: 15, price: 4999 }, // Sold out slot
        ],
      },
    ],
  },
  // 3. Himalayan Trekking
  {
    title: 'Himalayan Trekking Adventure',
    description: 'Trek through scenic mountain trails with stunning valley views.',
    longDescription:
      'Embark on an unforgettable journey through the majestic Himalayas. This guided trek takes you through pristine forests, traditional villages, and offers breathtaking views of snow-capped peaks. Suitable for intermediate trekkers looking for an authentic mountain experience. All gear, food, and permits are handled by our expert team.',
    location: 'Manali, Himachal Pradesh',
    category: 'Trekking',
    rating: 4.7,
    reviewCount: 892,
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
    images: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800',
      'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800',
    ],
    basePrice: 12999,
    duration: '6 days',
    highlights: [
      'Guided mountain trekking',
      'Camping under stars',
      'Local village visits',
      'Traditional meals',
    ],
    included: [
      'Professional trek guide',
      'Camping equipment',
      'All meals during trek',
      'Permits and fees',
      'First aid kit',
    ],
    notIncluded: [
      'Travel to base camp',
      'Personal trekking gear',
      'Travel insurance',
    ],
    availableDates: [
      {
        date: getISODate(10),
        slots: [
          { time: '06:00 AM', spotsAvailable: 8, totalSpots: 10, price: 12999 },
        ],
      },
      {
        date: getISODate(17),
        slots: [
          { time: '06:00 AM', spotsAvailable: 10, totalSpots: 10, price: 12999 },
        ],
      },
      {
        date: getISODate(24),
        slots: [
          { time: '06:00 AM', spotsAvailable: 10, totalSpots: 10, price: 13999 },
        ],
      },
    ],
  },
  // 4. Kerala Houseboat
  {
    title: 'Kerala Backwater Houseboat Cruise',
    description: 'Relax on a traditional houseboat through serene Kerala backwaters.',
    longDescription:
      "Experience the tranquil beauty of Kerala's famous backwaters aboard a traditional houseboat. Glide through palm-fringed canals, witness village life along the banks, and enjoy delicious Kerala cuisine prepared onboard. This overnight experience is perfect for couples and families seeking a peaceful retreat away from the city.",
    location: 'Alleppey, Kerala',
    category: 'Cruise',
    rating: 4.6,
    reviewCount: 1243,
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800',
    images: [
      'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800',
      'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=800',
      'https://images.unsplash.com/photo-1608452964553-9b4d97b2752d?w=800',
    ],
    basePrice: 15999,
    duration: '22 hours (Overnight)',
    highlights: [
      'Overnight houseboat stay',
      'Traditional Kerala meals',
      'Sunset views',
      'Private deck access',
    ],
    included: [
      'Houseboat accommodation',
      'All meals (lunch, dinner, breakfast)',
      'Welcome drinks',
      'Crew service',
    ],
    notIncluded: ['Alcoholic beverages', 'Transportation to starting point'],
    availableDates: [
      {
        date: getISODate(5),
        slots: [
          { time: '12:00 PM', spotsAvailable: 4, totalSpots: 6, price: 15999 },
        ],
      },
      {
        date: getISODate(6),
        slots: [
          { time: '12:00 PM', spotsAvailable: 6, totalSpots: 6, price: 15999 },
        ],
      },
      {
        date: getISODate(7),
        slots: [
          { time: '12:00 PM', spotsAvailable: 6, totalSpots: 6, price: 16999 },
        ],
      },
    ],
  },
  // 5. Ranthambore Safari
  {
    title: 'Wildlife Safari at Ranthambore',
    description: 'Spot majestic Bengal tigers in their natural habitat.',
    longDescription:
      "Join an exciting wildlife safari through Ranthambore National Park, one of India's premier tiger reserves. With expert naturalists guiding you, explore diverse terrain and have the chance to spot tigers, leopards, deer, and numerous bird species in their natural environment. This 3.5-hour safari is offered in the morning and afternoon.",
    location: 'Ranthambore, Rajasthan',
    category: 'Wildlife',
    rating: 4.5,
    reviewCount: 678,
    image: 'https://images.unsplash.com/photo-1549366021-9f761d450615?w=800',
    images: [
      'https://images.unsplash.com/photo-1549366021-9f761d450615?w=800',
      'https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=800',
      'https://images.unsplash.com/photo-1535083783855-76ae62b2914e?w=800',
    ],
    basePrice: 3499,
    duration: '3.5 hours',
    highlights: [
      'Tiger spotting opportunity',
      'Expert naturalist guide',
      'Morning & Afternoon safaris',
      'Photography opportunities',
    ],
    included: [
      'Safari jeep (shared)',
      'Park entry fees',
      'Professional guide',
      'Hotel pickup',
    ],
    notIncluded: ['Camera fees', 'Meals', 'Tips and gratuities'],
    availableDates: [
      {
        date: getISODate(2),
        slots: [
          { time: '06:30 AM', spotsAvailable: 6, totalSpots: 6, price: 3499 },
          { time: '03:00 PM', spotsAvailable: 6, totalSpots: 6, price: 3499 },
        ],
      },
      {
        date: getISODate(3),
        slots: [
          { time: '06:30 AM', spotsAvailable: 4, totalSpots: 6, price: 3499 },
          { time: '03:00 PM', spotsAvailable: 6, totalSpots: 6, price: 3499 },
        ],
      },
    ],
  },
  // 6. Goa Parasailing
  {
    title: 'Goa Beach Parasailing',
    description: 'Soar high above the Arabian Sea with thrilling parasailing.',
    longDescription:
      "Feel the rush of adrenaline as you parasail over the pristine beaches of Goa. Experience breathtaking aerial views of the coastline, golden sands, and azure waters. This adventure is perfect for thrill-seekers and offers an unforgettable perspective of Goa's famous beaches. No prior experience is necessary; our team will guide you.",
    location: 'Calangute Beach, Goa',
    category: 'Water Sports',
    rating: 4.4,
    reviewCount: 445,
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800',
    images: [
      'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800',
      'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800',
      'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=800',
    ],
    basePrice: 2499,
    duration: '30 minutes',
    highlights: [
      '10-minute parasailing flight',
      'Aerial beach views',
      'Safety equipment included',
      'Professional instructors',
    ],
    included: ['Parasailing equipment', 'Life jacket', 'Safety briefing', 'Boat ride'],
    notIncluded: ['Photography services', 'Beach access fees', 'Transportation'],
    availableDates: [
      {
        date: getISODate(4),
        slots: [
          { time: '09:00 AM', spotsAvailable: 8, totalSpots: 10, price: 2499 },
          { time: '11:00 AM', spotsAvailable: 10, totalSpots: 10, price: 2499 },
          { time: '02:00 PM', spotsAvailable: 10, totalSpots: 10, price: 2499 },
          { time: '04:00 PM', spotsAvailable: 7, totalSpots: 10, price: 2499 },
        ],
      },
      {
        date: getISODate(5),
        slots: [
          { time: '09:00 AM', spotsAvailable: 10, totalSpots: 10, price: 2499 },
        ],
      },
    ],
  },
  // 7. Varanasi Boat Ride
  {
    title: 'Varanasi Spiritual Boat Ride',
    description: 'Witness the ancient Ganga Aarti ceremony from the holy river.',
    longDescription:
      'Experience the spiritual essence of Varanasi with a serene boat ride along the sacred Ganges River during the mesmerizing evening Aarti ceremony. Watch priests perform ancient rituals with fire, bells, and chants as the ghats come alive with devotion and tradition. This is a must-do for any visitor to the holy city.',
    location: 'Varanasi, Uttar Pradesh',
    category: 'Cultural',
    rating: 4.9,
    reviewCount: 1567,
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800',
    images: [
      'https://images.unsplash.com/photo-1548013146-72479768bada?w=800',
      'https://images.unsplash.com/photo-1609920658906-8223bd289001?w=800',
      'https://images.unsplash.com/photo-1532375810709-75b1da00537c?w=800',
    ],
    basePrice: 1299,
    duration: '2 hours',
    highlights: [
      'Ganga Aarti ceremony viewing',
      'Private boat ride',
      'Sunset views',
      'Cultural immersion',
    ],
    included: ['Boat ride', 'Life jackets', 'Experienced boatman', 'Tea and snacks'],
    notIncluded: ['Hotel transfers', 'Donations', 'Personal expenses'],
    availableDates: [
      {
        date: getISODate(2),
        slots: [
          { time: '04:30 PM', spotsAvailable: 15, totalSpots: 15, price: 1299 },
          { time: '05:30 PM', spotsAvailable: 20, totalSpots: 25, price: 1299 },
        ],
      },
      {
        date: getISODate(3),
        slots: [
          { time: '04:30 PM', spotsAvailable: 15, totalSpots: 15, price: 1299 },
          { time: '05:30 PM', spotsAvailable: 25, totalSpots: 25, price: 1299 },
        ],
      },
      {
        date: getISODate(4),
        slots: [
          { time: '05:30 PM', spotsAvailable: 22, totalSpots: 25, price: 1299 },
        ],
      },
    ],
  },
  // 8. Ladakh Bike Trip
  {
    title: 'Ladakh Bike Expedition',
    description: "Ride through the world's highest motorable passes.",
    longDescription:
      "Embark on the ultimate motorcycle adventure through Ladakh's stunning landscapes. Navigate winding mountain roads, cross high-altitude passes, and experience the raw beauty of the Himalayas. This expedition is designed for experienced riders seeking an unforgettable journey. All-inclusive package with bike, fuel, and accommodation.",
    location: 'Leh-Ladakh, Jammu & Kashmir',
    category: 'Adventure',
    rating: 4.8,
    reviewCount: 234,
    image: 'https://images.unsplash.com/photo-1558981359-219d6364c9c8?w=800',
    images: [
      'https://images.unsplash.com/photo-1558981359-219d6364c9c8?w=800',
      'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=800',
      'https://images.unsplash.com/photo-1583531172005-814191b8b6c0?w=800',
    ],
    basePrice: 45999,
    duration: '10 days',
    highlights: [
      'Royal Enfield motorcycles',
      'Khardung La pass crossing',
      'Pangong Lake visit',
      'Support vehicle included',
    ],
    included: [
      'Motorcycle rental',
      'Fuel',
      'Accommodation',
      'All meals',
      'Support vehicle',
      'Experienced road captain',
      'Permits and fees',
    ],
    notIncluded: ['Travel to Leh', 'Personal riding gear', 'Travel insurance'],
    availableDates: [
      {
        date: getISODate(20),
        slots: [
          { time: '08:00 AM', spotsAvailable: 5, totalSpots: 8, price: 45999 },
        ],
      },
      {
        date: getISODate(30),
        slots: [
          { time: '08:00 AM', spotsAvailable: 8, totalSpots: 8, price: 45999 },
        ],
      },
    ],
  },
];

async function seedDatabase() {
  try {
    console.log('🔄 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    console.log('🗑️  Clearing existing experiences...');
    await Experience.deleteMany({});
    console.log('✅ Existing data cleared');

    // Insert new data
    console.log('📝 Inserting sample experiences...');
    const result = await Experience.insertMany(sampleExperiences);
    console.log(`✅ Successfully inserted ${result.length} experiences`);

    // Display inserted data summary
    console.log('\n📊 Inserted Experiences:');
    result.forEach((exp, index) => {
      console.log(`${index + 1}. ${exp.title} (${exp.category}) - ${exp.location}`);
    });

    console.log('\n🎉 Database seeding completed successfully!');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    console.log('👋 Database connection closed');
  }
}

// Run the seed function
seedDatabase();