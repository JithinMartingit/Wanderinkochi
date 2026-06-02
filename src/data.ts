import { StoryHighlight, ContentPillar, MapSpot } from './types';

export const STORY_HIGHLIGHTS: StoryHighlight[] = [
  {
    id: 'after-hours',
    title: 'After Hours',
    category: 'Nightlife & Cafes',
    coverImage: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=300&h=300&q=80',
    image: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=800&q=80',
    description: 'Secret espresso dens, waterfront jazz bar jams, and illuminated historic lanes.',
    durationMs: 5000,
    slides: [
      {
        title: 'Hidden Cafés of Princess Street',
        description: 'Under the hanging yellow vines, historic bungalows turn into dimly lit espresso caves after 8 PM.',
        image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80',
        tags: ['Heritage', 'Coffee', 'Vibe']
      },
      {
        title: 'Waterfront Jazz & Blues',
        description: 'Listening to local live musicians blending traditional instruments with modern blues on a seaside deck.',
        image: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=800&q=80',
        tags: ['Live Music', 'Seaside']
      },
      {
        title: 'Moonlit Colonial Lanes',
        description: 'The golden warmth of street lamps kissing Portuguese and Dutch archways in Fort Kochi.',
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
        tags: ['Fort Kochi', 'Architecture']
      }
    ]
  },
  {
    id: 'collabs',
    title: 'Collabs',
    category: 'Brand Portfolios',
    coverImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=300&h=300&q=80',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
    description: 'Bespoke hotel integrations, conscious tourism boards, and hand-loomed apparel campaigns.',
    durationMs: 5000,
    slides: [
      {
        title: 'Brunton Boatyard Integration',
        description: 'Capturing a sensory heritage stay. Clean aesthetics, rich storytelling, and custom-tailored IG reels resulting in 18% bookings increase.',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
        tags: ['Luxury Stay', 'Cinematic Campaign']
      },
      {
        title: 'Sustainably Kerala Board',
        description: 'An eco-initiative spotlighting localized organic farm-to-table culinary spots deep in the water backway channels.',
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
        tags: ['Conscious Travel', 'Government Collab']
      },
      {
        title: 'Rouka Handloom Campaign',
        description: 'Translating traditional Kasavu cotton weave wear into contemporary high-fashion street portraits.',
        image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80',
        tags: ['Artisanal Fashion', 'Creative Direction']
      }
    ]
  },
  {
    id: 'wellness',
    title: 'Wellness',
    category: 'Mind & Body',
    coverImage: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=300&h=300&q=80',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80',
    description: 'Ancient Ayurvedic secrets, slow morning routines, and serene beachfront meditations.',
    durationMs: 5000,
    slides: [
      {
        title: 'AyurSoma Therapy Rituals',
        description: 'Documenting the ancestral oil treatments of Kerala, focusing on sensory textures, warmth, and herbal authenticity.',
        image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=800&q=80',
        tags: ['Ayurveda', 'Holistic Health']
      },
      {
        title: 'Marari Beach Yoga Flow',
        description: 'Flowing with the tide. Dawn stretching under swaying palms and the soothing sound of Lakshadweep Sea breakers.',
        image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80',
        tags: ['Yoga', 'Mindfulness']
      },
      {
        title: 'Elixir of Spices',
        description: 'Unlocking health properties of turmeric, cardamom, and fresh ginger grown in high-range estates near Kochis gates.',
        image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80',
        tags: ['Spices', 'Organic Diet']
      }
    ]
  },
  {
    id: 'biennale',
    title: 'Biennale & Art',
    category: 'Culture & Design',
    coverImage: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=300&h=300&q=80',
    image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=800&q=80',
    description: 'Immersive highlights from the historic Kochi-Muziris Biennale and modern graffiti walks.',
    durationMs: 5000,
    slides: [
      {
        title: 'Kochi-Muziris Biennale Highlights',
        description: 'Where global contemporary installations blend into centuries-old ocean warehouses.',
        image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80',
        tags: ['Biennale', 'Avant-Garde Art']
      },
      {
        title: 'Street Murals of Mattancherry',
        description: 'Wandering through alleys where modern visual artists paint giant coastal folklore tales on public brick walls.',
        image: 'https://images.unsplash.com/photo-1561055657-b9e0bf0fa360?auto=format&fit=crop&w=800&q=80',
        tags: ['Graffiti', 'Urban Culture']
      },
      {
        title: 'Residency at Pepper House',
        description: 'Peeking into artists workspaces, where sculpting, physical canvas sketching, and coastal breezes ignite raw expression.',
        image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=800&q=80',
        tags: ['Artist Studio', 'Historic Yard']
      }
    ]
  }
];

export const CONTENT_PILLARS: ContentPillar[] = [
  {
    id: 'epicurean-kochi',
    title: 'Epicurean Kochi',
    subtitle: 'Vibrant spices & coastal alchemy',
    category: 'CULINARY ART',
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80',
    description: 'Tracing centuries of global spice trade through Kochi’s modern-day plate designs and culinary secrets.',
    stats: '85K+ Monthly Culinary Views',
    details: [
      'Unearthing backwater fresh-caught karimeen (pearl spot fish) roasted slow-fry in banana leaves with hot red shallot curries.',
      'Sipping artisanal aeropress single-origin blends inside Dutch villa art cafes.',
      'Conversing with generational spice merchants in ancient Mattancherry warehouses where cardamom and black pepper are piled like mountains.'
    ],
    brands: ['Brunton Dining', 'Coastal Craft Distilleries', 'Spices Board of India']
  },
  {
    id: 'slow-journeys',
    title: 'Slow Journeys',
    subtitle: 'Canals, colonial pathways & temples',
    category: 'HERITAGE TRAVEL',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80',
    description: 'Advocating for mindful exploration—slow boat canals, antique furniture lanes, and sacred coastal visual stories.',
    stats: '140K+ Immersive Travel Reach',
    details: [
      'Gliding through calm water labyrinths on hand-paddled wooden canoes to bypass high-speed highways.',
      'Biking through Dutch Cemetery road under massive ancient banyan trees dripping dry moss.',
      'Sitting silently at dusk as a Kathakali master meticulously blends oil colors for his iconic, highly emotional mudras and makeup.'
    ],
    brands: ['Kerala Tourism Board', 'Taj Heritage Hotels', 'EcoWild Wilderness Lodges']
  },
  {
    id: 'tropical-fashion',
    title: 'Tropical Fashion & Design',
    subtitle: 'Kasavu meets avant-garde studio apparel',
    category: 'VIBRANT DESIGN',
    image: 'https://images.unsplash.com/photo-1582201942988-13e60e4556ee?auto=format&fit=crop&w=800&q=80',
    description: 'Sourcing minimalist silhouettes made from sustainable coastal cotton and styling them against vibrant town backdrops.',
    stats: '60K+ Daily Fashion Touches',
    details: [
      'Reimagining the classic gold-bordered Kasavu lungi into breathable, unisex resort jackets.',
      'Supporting organic khadi fabric workshops that dye with local Indigo indigo and pure marigolds.',
      'Capturing dynamic street style spreads in the crumbling historical walls of Fort Kochis Jew Town.'
    ],
    brands: ['Rouka Textile Lab', 'Muziris Collective', 'Kanthari Organic Silks']
  }
];

export const MAP_SPOTS: MapSpot[] = [
  {
    id: 'nets',
    name: 'Chinese Fishing Nets',
    category: 'heritage',
    lat: 35,
    lng: 25,
    description: 'Centuries-old giant cantilevered fishing structures imported by ancient travelers.',
    secretTip: 'Go at 5:30 AM before tourists arrive. Offer the local fishermen a friendly hand to pull the heavy ropes; they will happily let you stand on the platform for the best sunrise view.',
    image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=400&h=300&q=80',
    rating: '5.0★'
  },
  {
    id: 'kashi',
    name: 'Kashi Art Café',
    category: 'food',
    lat: 52,
    lng: 40,
    description: 'A cozy courtyard escape serving delicious organic cake, french press cardamom, and displaying modern local sculptures.',
    secretTip: 'Table 4 in the humid corner receives the softest shafts of afternoon sunlight. Order the moist banana chocolate cake with double-shot espresso.',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=400&h=300&q=80',
    rating: '4.9★'
  },
  {
    id: 'pepper',
    name: 'Pepper House',
    category: 'culture',
    lat: 44,
    lng: 62,
    description: 'A gorgeous twin-warehouse waterfront property enclosing an internal garden, artist studio blocks, library, and aesthetic design shop.',
    secretTip: 'The library upstairs has rare, out-of-print Biennale catalogs. Grab a glass of spiced cold brew, open the library bay window, and read to the rhythm of container ships entering the harbor.',
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=400&h=300&q=80',
    rating: '4.9★'
  },
  {
    id: 'paradesi',
    name: 'Paradesi Synagogue & Jew Town',
    category: 'heritage',
    lat: 78,
    lng: 78,
    description: 'Historic synagogue built in 1568 featuring hand-painted Chinese porcelain tiles and rare Belgian glass chandeliers.',
    secretTip: 'Take off your shoes and feel the soothing cool touch of the white and blue willow patterned floor tiles. Spend some time studying the spice shops next door for true sandalwood essential oil.',
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=400&h=300&q=80',
    rating: '4.8★'
  }
];
