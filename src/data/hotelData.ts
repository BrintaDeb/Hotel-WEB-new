export type Language = 'en' | 'de';

export interface RoomCategory {
  id: string;
  name: string;
  nameDe: string;
  capacityLabel: string;
  capacityLabelDe: string;
  maxGuests: number;
  sizeSqm: number;
  baseRateChf: number;
  bedConfig: string;
  bedConfigDe: string;
  floorRange: string;
  summary: string;
  summaryDe: string;
  amenities: string[];
  image: string;
  imagePosition: string;
  accentColor: string;
  tag: string;
}

export interface DiningVenue {
  id: string;
  name: string;
  subtitle: string;
  hours: string;
  floor: string;
  description: string;
  highlights: string[];
  image: string;
}

export interface MeetingSpace {
  id: string;
  name: string;
  capacity: string;
  area: string;
  rateHalfDayChf: number;
  description: string;
  equipment: string[];
}

export interface LucerneSpot {
  id: string;
  name: string;
  category: 'lake' | 'mountains' | 'culture' | 'food';
  walkTime: string;
  summary: string;
  tip: string;
}

export interface DealPackage {
  id: string;
  category: 'opening' | 'weekend' | 'work';
  title: string;
  subtitle: string;
  discountPercent: number;
  promoCode: string;
  validUntil: string;
  perks: string[];
  image: string;
}

export interface GuestProfile {
  id: string;
  title: string;
  tagline: string;
  description: string;
  perks: string[];
  recommendedRoomId: string;
  image: string;
}

export interface DiscoverCard {
  id: string;
  title: string;
  subtitle: string;
  actionType: 'scroll' | 'modal';
  target: string;
  image: string;
  imagePosition?: string;
}

export const IMAGES = {
  heroNight: '/src/assets/images/hero_hotel_night_1797192011975.jpg',
  loungeWelcome: '/src/assets/images/lounge_welcome_editorial_1797192012478.jpg',
  roomSuite: '/src/assets/images/room_urban_suite_1797192012547.jpg',
  eatDrinkCocktail: '/src/assets/images/eat_drink_cocktail_1797192012653.jpg',
  meetChillLounge: '/src/assets/images/meet_chill_lounge_1797192015024.jpg',
  lucerneBridge: '/src/assets/images/lucerne_lake_bridge_1797192013826.jpg',
} as const;

export const ROOM_CATEGORIES: RoomCategory[] = [
  {
    id: 'urban-double',
    name: 'Urban Double',
    nameDe: 'Urban Double',
    capacityLabel: '1 – 2 people',
    capacityLabelDe: '1 – 2 Personen',
    maxGuests: 2,
    sizeSqm: 20,
    baseRateChf: 169,
    bedConfig: '1 Queen Bed (160 × 200 cm)',
    bedConfigDe: '1 Queensize-Bett (160 × 200 cm)',
    floorRange: 'Floors 1 – 4',
    summary:
      'Compact architectural comfort shaped by Lucerne creatives. Exposed concrete meets warm textiles, curated Swiss murals, and effortless smart-room tech.',
    summaryDe:
      'Kompakter architektonischer Komfort, mitgestaltet von Luzerner Kreativen. Sichtbeton trifft auf warme Textilien, kuratierte Wandkunst und smarte Technik.',
    amenities: [
      'High-speed Wi-Fi',
      'Smart TV with streaming',
      'Individually adjustable A/C',
      'In-room safe',
      'Tea & coffee station',
      'Keyless mobile entry',
    ],
    image: IMAGES.roomSuite,
    imagePosition: 'center center',
    accentColor: '#DE527D',
    tag: 'Signature City Room',
  },
  {
    id: 'accessible-double',
    name: 'Accessible Double',
    nameDe: 'Barrierefreies Double',
    capacityLabel: '1 – 2 people',
    capacityLabelDe: '1 – 2 Personen',
    maxGuests: 2,
    sizeSqm: 24,
    baseRateChf: 179,
    bedConfig: '1 Queen Bed (160 × 200 cm) · Step-free layout',
    bedConfigDe: '1 Queensize-Bett (160 × 200 cm) · Schwellenlos',
    floorRange: 'Floors 1 – 3',
    summary:
      'Generous turning circles, roll-in rain shower, lowered controls, and the same vibrant Lucerne design ethos without a single visual compromise.',
    summaryDe:
      'Grosszügige Bewegungsflächen, schwellenlose Regendusche und das gleiche lebendige Luzerner Design ohne visuelle Kompromisse.',
    amenities: [
      'Step-free roll-in shower',
      'Extra-wide doorway (95 cm)',
      'High-speed Wi-Fi',
      'Smart TV with streaming',
      'Individually adjustable A/C',
      'Keyless mobile entry',
    ],
    image: IMAGES.loungeWelcome,
    imagePosition: 'center 35%',
    accentColor: '#85C4E6',
    tag: 'Barrier-Free Comfort',
  },
  {
    id: 'urban-quad',
    name: 'Urban Quad',
    nameDe: 'Urban Quad',
    capacityLabel: '1 – 4 people',
    capacityLabelDe: '1 – 4 Personen',
    maxGuests: 4,
    sizeSqm: 28,
    baseRateChf: 229,
    bedConfig: '1 Queen Bed + Architectural Bunk Loft',
    bedConfigDe: '1 Queensize-Bett + Designer-Kajütenbett',
    floorRange: 'Floors 2 – 4',
    summary:
      'Built for friends, families, and weekend crews. Signature berry-red architectural ladder loft, dedicated gear storage, and acoustic privacy curtains.',
    summaryDe:
      'Gemacht für Freunde, Familien und Teams. Mit ikonischer roter Designer-Leiter, cleverem Stauraum und Akustikvorhängen.',
    amenities: [
      'Sleeps up to 4 guests',
      'Separate luggage alcove',
      'High-speed Wi-Fi',
      'Smart TV with streaming',
      'Individually adjustable A/C',
      'Tea & coffee station',
    ],
    image: IMAGES.roomSuite,
    imagePosition: 'left center',
    accentColor: '#F2C94C',
    tag: 'Friends & Family',
  },
  {
    id: 'junior-suite',
    name: 'Junior Suite',
    nameDe: 'Junior Suite',
    capacityLabel: '1 – 3 people',
    capacityLabelDe: '1 – 3 Personen',
    maxGuests: 3,
    sizeSqm: 34,
    baseRateChf: 279,
    bedConfig: '1 King Bed (180 × 200 cm) + Lounge Sofa Bed',
    bedConfigDe: '1 Kingsize-Bett (180 × 200 cm) + Lounge-Sofa',
    floorRange: 'Floors 4 – 5',
    summary:
      'Corner floor-to-ceiling windows framing Tribschen and Pilatus silhouettes, lounge seating for relaxed mornings, and an artisanal espresso bar.',
    summaryDe:
      'Bodentiefe Eckfenster mit Blick Richtung Tribschen und Pilatus, gemütlicher Lounge-Bereich und Espressobar.',
    amenities: [
      'Corner panoramic glazing',
      'Espresso machine & curated teas',
      'Dedicated workspace desk',
      'Smart TV with streaming',
      'Rainfall walk-in shower',
      'Priority digital check-in',
    ],
    image: IMAGES.meetChillLounge,
    imagePosition: 'center center',
    accentColor: '#DE527D',
    tag: 'Corner Light & Space',
  },
  {
    id: 'rooftop-suite',
    name: 'Rooftop Suite',
    nameDe: 'Rooftop Suite',
    capacityLabel: '1 – 4 people',
    capacityLabelDe: '1 – 4 Personen',
    maxGuests: 4,
    sizeSqm: 48,
    baseRateChf: 389,
    bedConfig: '1 King Bed + Private Living Room & Terrace',
    bedConfigDe: '1 Kingsize-Bett + Wohnbereich & Dachterrasse',
    floorRange: 'Floor 6 (Top Floor)',
    summary:
      'High above the rooftops of Lucerne with a private terrace gazing toward Mount Pilatus and the lake horizon. Direct access to Roof 6000.',
    summaryDe:
      'Hoch über den Dächern von Luzern mit privater Terrasse Richtung Pilatus und Seehorizont. Direkter Zugang zum Roof 6000.',
    amenities: [
      'Private alpine-view terrace',
      'Separate living lounge',
      'Complimentary minibar starter',
      'Marshall Bluetooth speaker',
      'Late check-out (1 pm) included',
      'Complimentary Roof 6000 aperitif',
    ],
    image: IMAGES.heroNight,
    imagePosition: 'center 30%',
    accentColor: '#111111',
    tag: 'Top-Floor Sanctuary',
  },
];

export const DINING_VENUES: DiningVenue[] = [
  {
    id: 'eats-6000',
    name: 'Eats 6000',
    subtitle: 'All-Day Brunch & Swiss Neighbourhood Kitchen',
    hours: 'Mon – Fri 7:00 – 14:00 · Sat, Sun & Holidays 7:00 – 15:00',
    floor: 'Ground Floor · Public Access',
    description:
      'Sourdough tartines, warm cardamom cinnamon rolls, Lucerne Alpine cheeses, specialty single-origin coffee, and vibrant seasonal bowls—open to guests and locals alike.',
    highlights: [
      'Freshly baked cinnamon rolls & artisan sourdough',
      'Barista-pulled Lucerne micro-roast coffee',
      'Weekend long brunch until 12 pm (hotel breakfast) & 3 pm à la carte',
    ],
    image: IMAGES.eatDrinkCocktail,
  },
  {
    id: 'lobby-bar',
    name: 'Lobby Bar',
    subtitle: 'Espresso by Day · Natural Wines & Aperitifs by Night',
    hours: 'Daily 11:00 – 23:30',
    floor: 'Ground Floor · Living Room',
    description:
      'The social heartbeat of Tribschenstrasse 7. Pull up a velvet armchair for a mid-afternoon cold brew, creamy espresso martini, or Swiss natural wine alongside marinated olives.',
    highlights: [
      'Signature Hotel 6000 Berry Spritz & Espresso Martini',
      'Curated Swiss & European natural wine list',
      'Backgammon boards & vinyl listening sessions',
    ],
    image: IMAGES.meetChillLounge,
  },
  {
    id: 'shop-6000',
    name: 'Shop 6000',
    subtitle: '24/7 Self-Service Grab & Go Pantry',
    hours: 'Open 24 / 7 · Cashless Tap & Go',
    floor: 'Ground Floor · Next to Self-Check-in',
    description:
      'Midnight cravings, early train departures, or lake picnic supplies. Stocked around the clock with local Lucerne snacks, craft sodas, chilled sparkling wine, and travel essentials.',
    highlights: [
      '24/7 digital tap-to-pay checkout',
      'Chilled craft beverages & Lake Lucerne picnic packs',
      'Swiss chocolate, artisan chips & fresh salads',
    ],
    image: IMAGES.loungeWelcome,
  },
  {
    id: 'roof-6000',
    name: 'Roof 6000',
    subtitle: 'Rooftop Sunset Drinks Above Lucerne',
    hours: 'Thu – Sun 16:00 – 23:00 (Seasonal & Private Events)',
    floor: '6th Floor · Panoramic Terrace',
    description:
      'Golden hour cocktails high above the rooftops of Lucerne with sweeping views of Mount Pilatus and the alpine skyline.',
    highlights: [
      '360° views of Lucerne rooftops and Mount Pilatus',
      'Seasonal aperitif menu & chilled champagne',
      'Available for private sunset receptions',
    ],
    image: IMAGES.heroNight,
  },
];

export const MEETING_SPACES: MeetingSpace[] = [
  {
    id: 'lobby-cowork',
    name: 'Lobby Co-Working Lounge',
    capacity: 'Up to 32 seats',
    area: '140 m²',
    rateHalfDayChf: 0,
    description:
      'Complimentary for hotel guests and open to Lucerne locals with flexible day passes. Ultra-fast fibre Wi-Fi, acoustic booths for calls, and endless barista coffee.',
    equipment: ['1 Gbps Fibre Wi-Fi', 'Soundproof call pods', 'Power & USB-C at every seat', 'Specialty coffee bar steps away'],
  },
  {
    id: 'atelier-6000',
    name: 'Atelier 6000 Event Space',
    capacity: 'Up to 48 guests',
    area: '85 m²',
    rateHalfDayChf: 490,
    description:
      'Daylight-flooded creative studio designed for offsites, design sprints, workshops, and product launches with modular Swiss oak tables.',
    equipment: ['85" 4K interactive display', 'Modular workshop seating', 'Writable glass walls', 'Catering directly from Eats 6000'],
  },
  {
    id: 'roof-reception',
    name: 'Roof 6000 Private Reception',
    capacity: 'Up to 65 standing',
    area: '120 m² terrace',
    rateHalfDayChf: 790,
    description:
      'Elevate after-work drinks, milestone celebrations, or executive aperitifs high above the city skyline with dedicated bartender service.',
    equipment: ['Private rooftop bar', 'Curated sound system', 'Sunset heaters & canopy', 'Custom aperitif & finger-food menus'],
  },
];

export const LUCERNE_SPOTS: LucerneSpot[] = [
  {
    id: 'tribschen-lake',
    name: 'Lake Lucerne & Tribschenhorn',
    category: 'lake',
    walkTime: '6 min walk',
    summary: 'Quiet lakeside promenade, summer swimming piers, and historic paddle steamers gliding across turquoise alpine water.',
    tip: 'Grab a chilled aperitif at Shop 6000 and watch sunset from the Ufschötti lawn.',
  },
  {
    id: 'chapel-bridge',
    name: 'Chapel Bridge & Water Tower',
    category: 'culture',
    walkTime: '11 min walk',
    summary: 'Europe’s oldest covered wooden bridge, linking Lucerne’s medieval Old Town squares with iconic 17th-century gable paintings.',
    tip: 'Walk across at 7:30 am before the tour groups arrive—magic morning light.',
  },
  {
    id: 'kkl-lucerne',
    name: 'KKL Lucerne & Main Station',
    category: 'culture',
    walkTime: '8 min walk',
    summary: 'Jean Nouvel’s architectural masterpiece hosting world-renowned acoustics, Kunstmuseum Luzern, and direct Swiss rail connections.',
    tip: 'Your free Lucerne Visitor Card covers all city buses right from our doorstep.',
  },
  {
    id: 'mount-pilatus',
    name: 'Mount Pilatus Golden Round Trip',
    category: 'mountains',
    walkTime: '20 min via boat/bus',
    summary: 'Ride the world’s steepest cogwheel railway (48% gradient) to 2,128 m for panoramic views over 73 Alpine peaks.',
    tip: 'Combine the historic paddle steamer to Alpnachstad with the aerial cableway down to Kriens.',
  },
  {
    id: 'mount-rigi',
    name: 'Mount Rigi · Queen of the Mountains',
    category: 'mountains',
    walkTime: '45 min via steamer',
    summary: 'Sun-drenched ridge hikes, alpine mineral baths designed by Mario Botta, and gentle panorama trails.',
    tip: 'Free boat & mountain railway access with Swiss Travel Pass.',
  },
  {
    id: 'neustadt-food',
    name: 'Neustadt & Tribschen Quarter',
    category: 'food',
    walkTime: '2 min walk',
    summary: 'Lucerne’s vibrant creative neighbourhood packed with independent coffee roasters, design studios, wine bars, and street markets.',
    tip: 'Start your Saturday at the Reuss riverside market before brunch at Eats 6000.',
  },
];

export const DEALS_PACKAGES: DealPackage[] = [
  {
    id: 'opening-2027',
    category: 'opening',
    title: 'Summer 2027 Opening Special',
    subtitle: 'Be among the very first guests at Tribschenstrasse 7',
    discountPercent: 15,
    promoCode: 'OPEN2027',
    validUntil: 'Bookable for Summer 2027 stays',
    perks: [
      '15% off best flexible direct rate',
      'Complimentary welcome drink at Roof 6000',
      'Free Lucerne Visitor Card for local transit',
    ],
    image: IMAGES.heroNight,
  },
  {
    id: 'lake-peaks',
    category: 'weekend',
    title: 'Lake, City & Mountains Escape',
    subtitle: '2+ nights with slow weekend brunch at Eats 6000',
    discountPercent: 12,
    promoCode: 'LAKE6000',
    validUntil: 'Friday – Sunday arrivals',
    perks: [
      '12% off room rate on 2+ night stays',
      'Extended weekend breakfast until 12 pm',
      'Late 1 pm digital check-out on Sunday',
    ],
    image: IMAGES.lucerneBridge,
  },
  {
    id: 'work-stay',
    category: 'work',
    title: 'Work & Chill Smart Stay',
    subtitle: 'Seamless business & remote work base in central Switzerland',
    discountPercent: 10,
    promoCode: 'WORK6000',
    validUntil: 'Sun – Thu stays',
    perks: [
      '10% off direct corporate & solo bookings',
      'Dedicated co-working booth access & specialty coffee',
      '24/7 digital self-check-in & instant PDF invoice',
    ],
    image: IMAGES.loungeWelcome,
  },
];

export const GUEST_PROFILES: GuestProfile[] = [
  {
    id: 'independent',
    title: 'Independent Travellers',
    tagline: 'Check in on your phone, drop your bag, hit the lake.',
    description:
      'Designed for curious explorers who want Swiss design quality without stiff reception queues. Keyless smartphone entry, 24/7 Shop 6000, and Lucerne’s Old Town 8 minutes away on foot.',
    perks: ['100% digital self-check-in', 'Free Lucerne public transit card', 'Local insider map curated by Lucerne creatives'],
    recommendedRoomId: 'urban-double',
    image: IMAGES.loungeWelcome,
  },
  {
    id: 'families',
    title: 'Families',
    tagline: 'Room to play, bunk lofts kids love, and lake beaches nearby.',
    description:
      'Our Urban Quad rooms sleep four comfortably with clever storage and zero clutter. Walk 6 minutes to Ufschötti park and beach, or hop on a Lake Lucerne paddle steamer.',
    perks: ['Spacious Urban Quad bunk lofts', 'Baby cots available free on request', 'Weekend family brunch until 12 pm'],
    recommendedRoomId: 'urban-quad',
    image: IMAGES.roomSuite,
  },
  {
    id: 'business',
    title: 'Business',
    tagline: 'Fast fibre, quiet desks, and instant digital invoicing.',
    description:
      '8 minutes on foot from Lucerne main station with direct trains to Zurich, Basel, and Bern. Work effortlessly from our sunlit lobby co-working hub or book Atelier 6000 for team sessions.',
    perks: ['1 Gbps symmetrical Wi-Fi', 'Automated digital expense receipts', 'Acoustic call pods & barista coffee from 7 am'],
    recommendedRoomId: 'junior-suite',
    image: IMAGES.meetChillLounge,
  },
  {
    id: 'groups',
    title: 'Groups & Clubs',
    tagline: '150 rooms, flexible multi-bed layouts, and rooftop aperitifs.',
    description:
      'Travelling with a sports club, choir, university cohort, or celebration group? Hotel 6000 offers adjacent Urban Quad rooms, streamlined group self-check-in, and private dinners.',
    perks: ['Dedicated group check-in links', 'Adjacent room blocks for 10–80 guests', 'Private rooftop or Eats 6000 group catering'],
    recommendedRoomId: 'urban-quad',
    image: IMAGES.heroNight,
  },
  {
    id: 'bike',
    title: 'Bike & Active',
    tagline: 'Ride Central Switzerland’s alpine passes straight from our door.',
    description:
      'Secure ground-floor bike room with e-bike charging stations, wash & repair corner, and direct access to Lake Lucerne and Seetal cycling loops.',
    perks: ['Locked indoor bike storage & e-bike chargers', 'Basic tool & pump repair station', 'Early high-energy breakfast from 7 am'],
    recommendedRoomId: 'urban-double',
    image: IMAGES.lucerneBridge,
  },
];

export const DISCOVER_CARDS: DiscoverCard[] = [
  { id: 'hotel', title: 'Hotel', subtitle: '3* Superior · 150 Rooms', actionType: 'modal', target: 'about', image: IMAGES.heroNight },
  { id: 'rooms', title: 'Rooms', subtitle: '5 Design Categories', actionType: 'scroll', target: 'rooms', image: IMAGES.roomSuite },
  { id: 'eat-drink', title: 'Eat & Drink', subtitle: 'Bar · Pantry · Rooftop', actionType: 'modal', target: 'dining', image: IMAGES.eatDrinkCocktail },
  { id: 'eats-6000', title: 'Eats 6000', subtitle: 'All-Day Brunch & Kitchen', actionType: 'modal', target: 'dining', image: IMAGES.eatDrinkCocktail, imagePosition: 'center bottom' },
  { id: 'meet-chill', title: 'Meet & Chill', subtitle: 'Co-Working & Events', actionType: 'modal', target: 'meetings', image: IMAGES.meetChillLounge },
  { id: 'experiences', title: 'Experiences', subtitle: 'Lake · City · Alps', actionType: 'modal', target: 'lucerne', image: IMAGES.lucerneBridge },
  { id: 'deals', title: 'Deals & Packages', subtitle: 'Summer 2027 Offers', actionType: 'scroll', target: 'deals', image: IMAGES.heroNight, imagePosition: 'right center' },
  { id: 'self-checkin', title: 'Self-Check-in', subtitle: 'Keyless & Digital 24/7', actionType: 'modal', target: 'self-checkin', image: IMAGES.loungeWelcome },
  { id: 'contact', title: 'Getting Here & Contact', subtitle: 'Tribschenstrasse 7', actionType: 'modal', target: 'location', image: IMAGES.heroNight, imagePosition: 'left center' },
  { id: 'independent', title: 'Independent travellers', subtitle: 'Flexible City Base', actionType: 'modal', target: 'guest:independent', image: IMAGES.loungeWelcome, imagePosition: 'center top' },
  { id: 'families', title: 'Families', subtitle: 'Urban Quad & Lake', actionType: 'modal', target: 'guest:families', image: IMAGES.roomSuite, imagePosition: 'left center' },
  { id: 'business', title: 'Business', subtitle: 'Smart Work & Stay', actionType: 'modal', target: 'guest:business', image: IMAGES.meetChillLounge, imagePosition: 'right center' },
  { id: 'groups', title: 'Groups', subtitle: 'Room Blocks & Events', actionType: 'modal', target: 'guest:groups', image: IMAGES.heroNight, imagePosition: 'center bottom' },
  { id: 'clubs', title: 'Clubs', subtitle: 'Sports & Music Crews', actionType: 'modal', target: 'guest:groups', image: IMAGES.meetChillLounge, imagePosition: 'left center' },
  { id: 'bike', title: 'Bike', subtitle: 'E-Bike Room & Trails', actionType: 'modal', target: 'guest:bike', image: IMAGES.lucerneBridge, imagePosition: 'left center' },
  { id: 'jobs', title: 'Jobs', subtitle: 'Join Team 6000 Lucerne', actionType: 'modal', target: 'careers', image: IMAGES.loungeWelcome, imagePosition: 'right bottom' },
];

export const JOB_OPENINGS = [
  {
    id: 'host-lead',
    title: 'Guest Experience Host (m/w/d)',
    workload: '80 – 100%',
    start: 'Spring 2027',
    department: 'Lobby & Digital Concierge',
    summary: 'Be the warm Lucerne local face behind our digital-first concept—mixing specialty espresso, guiding self-check-in, and sharing insider city tips.',
  },
  {
    id: 'eats-lead',
    title: 'Kitchen & Brunch Lead · Eats 6000',
    workload: '100%',
    start: 'Spring 2027',
    department: 'Eats 6000 & Roof 6000',
    summary: 'Lead our sunlit ground-floor neighbourhood kitchen and weekend brunch program with Swiss seasonal ingredients.',
  },
  {
    id: 'events-coord',
    title: 'Meet & Chill Event Coordinator',
    workload: '60 – 80%',
    start: 'Spring 2027',
    department: 'Meetings & Rooftop Events',
    summary: 'Curate workshops in Atelier 6000, team offsites, and sunset aperitifs high above Lucerne at Roof 6000.',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'When does Hotel 6000 open?',
    a: 'Hotel 6000 at Tribschenstrasse 7 in Lucerne is currently under construction and opens its doors in Summer 2027. Direct pre-opening reservations and early-bird offers are already open.',
  },
  {
    q: 'How does digital Self-Check-in work?',
    a: '24 hours before arrival you receive a secure mobile link to complete registration in 60 seconds. On arrival, unlock your room directly with your smartphone digital key or print a keycard at our lobby kiosk in 20 seconds.',
  },
  {
    q: 'Is breakfast included and what are the hours?',
    a: 'Breakfast at Eats 6000 can be added during booking or spontaneously each morning. Served Mon–Fri 7 am – 11 am, and Sat, Sun & public holidays 7 am – 12 pm.',
  },
  {
    q: 'How far is Hotel 6000 from Lucerne Main Station and Lake Lucerne?',
    a: 'We are an easy 8-minute flat walk from Lucerne Main Station (Bahnhof Luzern) and KKL, and just 6 minutes on foot from the Lake Lucerne shoreline.',
  },
  {
    q: 'Does direct booking include the Lucerne Visitor Card?',
    a: 'Yes! Every guest staying at Hotel 6000 automatically receives the digital Lucerne Visitor Card for free public bus and train travel within Zone 10 plus discounts on mountain railways and museums.',
  },
];

export const CONSTRUCTION_UPDATES = [
  {
    date: 'Autumn 2026',
    phase: 'Interior Architecture & Mock-Up Room',
    summary:
      'Our first full-scale Urban Double and Urban Quad mock-up rooms were unveiled with Lucerne visual artists—testing the signature exposed concrete acoustics, berry-red headboards, and keyless locks.',
  },
  {
    date: 'Spring 2026',
    phase: 'Topping Out on Floor 6 · Roof 6000',
    summary:
      'The structural concrete frame reached its full 6-story height at Tribschenstrasse 7, opening up the panoramic views from Roof 6000 toward Mount Pilatus.',
  },
  {
    date: 'Autumn 2025',
    phase: 'Groundbreaking in Tribschen Quarter',
    summary:
      'Excavation and sustainable geothermal foundation work began for Lucerne’s newest 150-room digital-first 3-star superior city hotel.',
  },
];

export const COPY: Record<
  Language,
  {
    menu: string;
    bookNow: string;
    heroTitle: string;
    heroSub: string;
    bestPrice: string;
    moreInfo: string;
    navRooms: string;
    navEatDrink: string;
    navMeetChill: string;
    navLucerne: string;
    welcomeKicker: string;
    welcomeManifesto: string;
    welcomeP1: string;
    welcomeP2: string;
    aboutCta: string;
    roomsLine1: string;
    roomsLine2: string;
    roomsP1: string;
    roomsP2: string;
    viewRooms: string;
    eatLine1: string;
    eatLine2: string;
    eatBody: string;
    eatCta: string;
    meetLine1: string;
    meetLine2: string;
    meetBody: string;
    meetCta: string;
    lucerneLine1: string;
    lucerneLine2: string;
    lucerneBody: string;
    lucerneCta: string;
    dealsTitle: string;
    dealsSub: string;
    bookTitle: string;
    bookSub: string;
    checkAvailability: string;
    discoverMore: string;
    newsletterKicker: string;
    newsletterTitle: string;
    subscribe: string;
  }
> = {
  en: {
    menu: 'Menu',
    bookNow: 'Book Now',
    heroTitle: 'Your home base in the city of Lucerne',
    heroSub: '*open from summer 2027',
    bestPrice: 'Best price guarantee',
    moreInfo: 'more information',
    navRooms: 'Rooms',
    navEatDrink: 'Eat & Drink',
    navMeetChill: 'Meet & Chill',
    navLucerne: 'Lucerne',
    welcomeKicker: 'Welcome to the hotel',
    welcomeManifesto:
      'Hotel 6000 is your 3-star superior city hotel in the heart of Switzerland: 150 rooms, centrally located, digitally managed. Are you ready for good times between the lake, the city and the mountains?',
    welcomeP1:
      'We invite you to experience Lucerne and its surroundings as if you were a local. With self-check-in and other self-service options, you can enjoy complete flexibility and independence.',
    welcomeP2:
      'Hotel 6000 is the perfect central base for your stay: flexible, inspiring, and surprisingly urban for such a small city.',
    aboutCta: 'About hotel 6000',
    roomsLine1: 'Rooms &',
    roomsLine2: 'Suites',
    roomsP1:
      'Whether you choose a double room, a quadruple room, a junior suite, or our rooftop suite, Hotel 6000 offers you peace, comfort, and inspiration. Creative minds from Lucerne helped shape the design, giving each room a unique character.',
    roomsP2:
      'All rooms feature high-speed wifi, a smart TV with streaming capabilities, individually adjustable air conditioning, a safe, tea and coffee facilities, and everything else you need for your stay in Lucerne.',
    viewRooms: 'View rooms',
    eatLine1: 'Eat &',
    eatLine2: 'Drink',
    eatBody:
      'Breakfast, coffee, snacks, and drinks – exactly when you need them. At Eats 6000, in the lobby bar, at Shop 6000, or high above the rooftops of Lucerne at Roof 6000.',
    eatCta: 'Check our offers',
    meetLine1: 'Meet &',
    meetLine2: 'Chill',
    meetBody:
      "Whether you're working in the lobby, attending a workshop in our event space, or enjoying a nightcap on the rooftop, Hotel 6000 offers inspiring spaces for meetings, seminars, drinks receptions, and everything in between.",
    meetCta: 'Check our meeting rooms',
    lucerneLine1: 'Experience',
    lucerneLine2: 'Lucerne',
    lucerneBody:
      "Lucerne starts right at our doorstep: the lake, the city, the mountains, art, culture, and events are all within easy reach – let us show you what's happening and where.",
    lucerneCta: 'Experience Lucerne',
    dealsTitle: 'Deals & packages',
    dealsSub: 'Discover our special offers',
    bookTitle: 'Book Now',
    bookSub: 'Get the best price, the most flexible terms, and exclusive perks right here.',
    checkAvailability: 'Check Availability',
    discoverMore: 'Discover more',
    newsletterKicker: 'Newsletter',
    newsletterTitle: 'Hotel news, deals, and stories – 6000 delivered straight to your inbox.',
    subscribe: 'subscribe',
  },
  de: {
    menu: 'Menü',
    bookNow: 'Jetzt buchen',
    heroTitle: 'Deine Homebase in der Stadt Luzern',
    heroSub: '*ab Sommer 2027 geöffnet',
    bestPrice: 'Bestpreis-Garantie',
    moreInfo: 'mehr Informationen',
    navRooms: 'Zimmer',
    navEatDrink: 'Essen & Trinken',
    navMeetChill: 'Meet & Chill',
    navLucerne: 'Luzern',
    welcomeKicker: 'Willkommen im Hotel',
    welcomeManifesto:
      'Das Hotel 6000 ist dein 3-Sterne-Superior-Stadthotel im Herzen der Schweiz: 150 Zimmer, zentral gelegen, digital geführt. Bist du bereit für gute Zeiten zwischen See, Stadt und Bergen?',
    welcomeP1:
      'Wir laden dich ein, Luzern und die Umgebung so zu erleben, als wärst du hier zuhause. Mit Self-Check-in und smarten Services geniesst du maximale Flexibilität und Unabhängigkeit.',
    welcomeP2:
      'Das Hotel 6000 ist die perfekte zentrale Basis für deinen Aufenthalt: flexibel, inspirierend und überraschend urban für eine so kompakte Stadt.',
    aboutCta: 'Über das Hotel 6000',
    roomsLine1: 'Zimmer &',
    roomsLine2: 'Suiten',
    roomsP1:
      'Ob Doppelzimmer, Vierbettzimmer, Junior Suite oder unsere Rooftop Suite – das Hotel 6000 bietet dir Ruhe, Komfort und Inspiration. Luzerner Kreative haben das Design mitgeprägt und jedem Raum Charakter verliehen.',
    roomsP2:
      'Alle Zimmer bieten Highspeed-WLAN, Smart-TV mit Streaming, individuell regulierbare Klimaanlage, Safe, Tee- und Kaffeestation und alles, was du für deinen Aufenthalt brauchst.',
    viewRooms: 'Zimmer ansehen',
    eatLine1: 'Essen &',
    eatLine2: 'Trinken',
    eatBody:
      'Frühstück, Kaffee, Snacks und Drinks – genau dann, wenn du Lust darauf hast. Im Eats 6000, in der Lobby Bar, im Shop 6000 oder hoch über den Dächern von Luzern im Roof 6000.',
    eatCta: 'Angebote entdecken',
    meetLine1: 'Meet &',
    meetLine2: 'Chill',
    meetBody:
      'Ob du in der Lobby arbeitest, einen Workshop in unserem Event Space besuchst oder einen Schlummertrunk auf dem Rooftop geniesst: Das Hotel 6000 bietet inspirierende Räume für Meetings, Seminare und Apéros.',
    meetCta: 'Meetingräume ansehen',
    lucerneLine1: 'Erlebe',
    lucerneLine2: 'Luzern',
    lucerneBody:
      'Luzern beginnt direkt vor unserer Haustür: Der See, die Altstadt, die Berge, Kunst, Kultur und Events sind in wenigen Minuten erreichbar – wir zeigen dir, wo was läuft.',
    lucerneCta: 'Luzern entdecken',
    dealsTitle: 'Deals & Packages',
    dealsSub: 'Entdecke unsere Spezialangebote',
    bookTitle: 'Jetzt buchen',
    bookSub: 'Hier sicherst du dir den besten Preis, die flexibelsten Konditionen und exklusive Vorteile.',
    checkAvailability: 'Verfügbarkeit prüfen',
    discoverMore: 'Mehr entdecken',
    newsletterKicker: 'Newsletter',
    newsletterTitle: 'Hotel-News, Deals und Stories – 6000 direkt in dein Postfach.',
    subscribe: 'abonnieren',
  },
};
