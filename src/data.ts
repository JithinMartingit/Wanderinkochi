import { StoryHighlight, ContentPillar, MapSpot } from './types';

export const STORY_HIGHLIGHTS: StoryHighlight[] = [
  {
    id: 'after-hours',
    title: 'Kochi After Dark',
    category: 'Vlog Series',
    coverImage: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=300&h=300&q=80',
    image: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=800&q=80',
    description: 'Jithin explores secret midnight espresso dens, waterfront live jam sessions, and moonlit historic streets.',
    durationMs: 5000,
    slides: [
      {
        title: 'Bungalow Cafes of Fort Kochi',
        description: 'Vlogging under hanging vines where ancient Portuguese houses transform into dimly lit espresso caves after 8 PM.',
        image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80',
        tags: ['NightVlog', 'EspressoCaves', 'Cinematic']
      },
      {
        title: 'Seaside Jam Sessions',
        description: 'Filming local acoustic artists mixing delta blues with traditional sitar melodies on a salt-kissed wooden deck.',
        image: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=800&q=80',
        tags: ['LiveAcoustic', 'VlogVibe', 'Soundscape']
      },
      {
        title: 'Moonlit Heritage Lanes',
        description: 'Capturing the golden haze of cast-iron street lamps glowing against colonial brick archways.',
        image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
        tags: ['Visuals', 'ArchivalHistory', 'NightShot']
      }
    ]
  },
  {
    id: 'collabs',
    title: 'Host Collabs',
    category: 'Brand Videos',
    coverImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=300&h=300&q=80',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
    description: 'Bespoke cinematic integrations with heritage boutique hotels, tourism boards, and apparel creators.',
    durationMs: 5000,
    slides: [
      {
        title: 'Brunton Boatyard Showcase',
        description: 'Jithin Directs an immersive heritage hotel stay vlog. Delivering high-retention lifestyle reels resulting in over 300K views.',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
        tags: ['HotelCollab', 'CreativeDirection', 'Cinematography']
      },
      {
        title: 'Sustainably Kerala Series',
        description: 'A multi-part advocacy campaign spotlighting organic farm-to-table backwater cafes reached only by wooden canoes.',
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
        tags: ['EcoTravel', 'TourismKerala', 'VlogFeature']
      },
      {
        title: 'Rouka Heritage Textiles',
        description: 'Translating traditional local gold-bordered fabrics into modern street styling edits, filmed live in Jew Town market.',
        image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80',
        tags: ['AestheticStyling', 'BespokeWeave', 'DirectorCut']
      }
    ]
  },
  {
    id: 'slow-lifestyle',
    title: 'Slow Living',
    category: 'Backwater Vlogs',
    coverImage: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=300&h=300&q=80',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80',
    description: 'Documenting ancient wellness therapy vlogs, misty morning kayak trails, and slow shoreline breathing.',
    durationMs: 5000,
    slides: [
      {
        title: 'Ayres Spa Documentaries',
        description: 'Filming the slow, sensory textures of traditional herbal extracts, steaming oils, and restorative massages.',
        image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=800&q=80',
        tags: ['AyurvedaBody', 'SensoryShot', 'WellnessVlog']
      },
      {
        title: 'Marari Beach Yoga Flow',
        description: 'Flowing with the tides. An ambient early sunrise stretch session under tropical coconut groves.',
        image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80',
        tags: ['DawnFlow', 'BeachMindfulness', 'KeralaCoasts']
      },
      {
        title: 'Unlocking Spices',
        description: 'Showing viewers the real harvesting process of ginger, cinnamon, and pepper in misty organic highlands.',
        image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80',
        tags: ['FarmingSecrets', 'OrganicSpices', 'VlogCooking']
      }
    ]
  },
  {
    id: 'biennale-culture',
    title: 'Biennale & Art',
    category: 'Culture Vlogs',
    coverImage: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=300&h=300&q=80',
    image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=800&q=80',
    description: 'Breathtaking visual tours of the world-famous Kochi-Muziris Biennale installations and local graffiti.',
    durationMs: 5000,
    slides: [
      {
        title: 'Warehouse Art Spaces',
        description: 'Where global progressive installations blend inside centuries-old shipping warehouses on the harbor shoreline.',
        image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80',
        tags: ['KochiBiennale', 'WarehouseArt', 'VlogTour']
      },
      {
        title: 'Mattancherry Murals walk',
        description: 'Wandering with Jithin down winding lanes where modern painters sketch giant coastal folklore direct on brick walls.',
        image: 'https://images.unsplash.com/photo-1561055657-b9e0bf0fa360?auto=format&fit=crop&w=800&q=80',
        tags: ['StreetArt', 'GraffitiHeritage', 'HostGuide']
      },
      {
        title: 'Pepper House Archives',
        description: 'Unlocking the archives. Reading centuries-old design books inside a waterfront library accompanied by seagulls.',
        image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=800&q=80',
        tags: ['AestheticPlaces', 'LibraryBreeze', 'KochiHistory']
      }
    ]
  }
];

export const CONTENT_PILLARS: ContentPillar[] = [
  {
    id: 'epicurean-kochi',
    title: 'Kochi Food Vlogs',
    subtitle: 'Wandering through tea bars, toddy shops & spice grids',
    category: 'VLOG PLAYLIST',
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80',
    description: 'Tracing the spices of Kerala on camera. Jithin unearths hyper-local diners, multi-generational street-side tea makers, and backwater seafood secrets.',
    stats: '140K+ Food Vlog Subscribers',
    details: [
      'Filming the preparation of hot backwater Pearl Spot fish, marinated in heavy hand-ground red chili paste and charcoal-fried slow in banana folds.',
      'Aesthetic slow-mo framing of single-origin Chembra Hills french-press espresso inside historic Dutch villa art courtyards.',
      'Interactive chatting with 3rd-generation spice auctioneers in centuries-old Jew Town brick yards.'
    ],
    brands: ['Heritage Brunton Dining', 'Coconut Tree Taprooms', 'Kochi Spice Collective']
  },
  {
    id: 'slow-journeys',
    title: 'Slow Heritage Vlogs',
    subtitle: 'Kayaking backwater streams & bicycling historical lanes',
    category: 'VLOG PLAYLIST',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80',
    description: 'Slow travel advocacy. Guided by Jithins lenses, we bypass noisy urban motorways to highlight serene waterways, ancient banyan routes, and living folklore.',
    stats: '310K+ YouTube Monthly Reach',
    details: [
      'Rowing quiet water labyrinths on hand-carved country boats to record the soothing, meditative sloshing of morning tides.',
      'Saturating the colors of early dawn rides down historical Dutch Cemetery routes wearing local sustainable resort wear.',
      'Documenting the 6-hour rigorous makeup ritual of Kathakali actors transforming into mythological icons on camera.'
    ],
    brands: ['Kerala Tourism Dev', 'Grand Taj Resorts', 'Wilderness Retreats']
  },
  {
    id: 'vibrant-design',
    title: 'Tropical Style & Framing',
    subtitle: 'Sourcing organic local fabrics and visual storytelling styling',
    category: 'VLOG PLAYLIST',
    image: 'https://images.unsplash.com/photo-1582201942988-13e60e4556ee?auto=format&fit=crop&w=800&q=80',
    description: 'Combining local wardrobe classics with high-contrast coastal scenery. Jithin captures stunning visual reels displaying traditional handloomed Kasavu fabrics.',
    stats: '95K+ Instagram Reels Engaged',
    details: [
      'Styling traditional hand-spun cotton drapes against crumbling colorful colonial street murals.',
      'Visiting slow-paced handloom collectives that extract organic color dyes from marigold roots and forest indigo plants.',
      'Step-by-step masterclasses on framing portrait perspectives using cinematic anamorphic lens flares.'
    ],
    brands: ['Rouka Artisan Lab', 'Muziris Handloom', 'Kera Organic Studio']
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
    secretTip: 'Go at 5:15 AM before standard tourists wake up. Say high to the senior fishermen on shift; they are super friendly to creators and always help you step onto the wooden balances for the best orange sky angle!',
    image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=400&h=300&q=80',
    rating: '5.0★'
  },
  {
    id: 'kashi',
    name: 'Kashi Art Café',
    category: 'food',
    lat: 52,
    lng: 40,
    description: 'An legendary tropical greenhouse courtyard displaying contemporary native sculptures and serving fresh French Press.',
    secretTip: 'The extreme rear wooden table receives the perfect soft ray of humid noon tropical sun, ideal for importing videos on your MacBook. Order the homemade dark chocolate cake with traditional cardamom espresso.',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=400&h=300&q=80',
    rating: '4.9★'
  },
  {
    id: 'pepper',
    name: 'Pepper House Art Hub',
    category: 'culture',
    lat: 44,
    lng: 62,
    description: 'A beautiful beachside double-roofed brick warehouse containing visual artist studios, public libraries, and a harbor view garden.',
    secretTip: 'The upstairs library has incredible, rare art pamphlets. Grab an organic lime cold brew, open the heavy timber bay-windows, and edit to the deep hum of transcontinental container ships passing by.',
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=400&h=300&q=80',
    rating: '4.9★'
  },
  {
    id: 'paradesi',
    name: 'Jew Town & Paradesi Synagogue',
    category: 'heritage',
    lat: 78,
    lng: 78,
    description: 'Historic district famous for 1568 sanctuaries, hand-painted willow patterns, and century-old spice merchants.',
    secretTip: 'Walk bare-feet on the willow-designed hand-made porcelain tiles to feel the absolute coolness stored in them. The surrounding alleys hold amazing antique shops for authentic local props.',
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=400&h=300&q=80',
    rating: '4.8★'
  }
];
