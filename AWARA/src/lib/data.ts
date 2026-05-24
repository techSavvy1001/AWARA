import {
  Building2,
  CalendarDays,
  Coffee,
  Compass,
  Headphones,
  Hotel,
  MapPinned,
  PlaneTakeoff,
  ShieldCheck,
  Sparkles,
  SunMedium,
  Utensils,
} from "lucide-react";

export const navItems = [
  { label: "Destinations", href: "/destinations" },
  { label: "Hotels", href: "/hotels" },
  { label: "Cafes", href: "/cafes" },
  { label: "Packages", href: "/packages" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const heroStats = [
  { value: "42K+", label: "travellers planned" },
  { value: "89", label: "weather-mapped routes" },
  { value: "24/7", label: "concierge signal" },
];

export const services = [
  {
    title: "Weather-led itineraries",
    copy: "Trips are ranked by clear skies, seasonal comfort, road access, and local momentum.",
    icon: SunMedium,
  },
  {
    title: "Hotel intelligence",
    copy: "Search stays by mood, budget, rating, region, and trip style without losing context.",
    icon: Hotel,
  },
  {
    title: "Cafe discovery",
    copy: "Find work-friendly cafes, scenic brunches, roasteries, and local food stories.",
    icon: Coffee,
  },
  {
    title: "Human concierge",
    copy: "Every route can graduate into a handled itinerary with transfers, stays, and support.",
    icon: Headphones,
  },
];

export const destinations = [
  {
    name: "Ladakh",
    region: "Himalayan high desert",
    mood: "Road expedition",
    bestFor: "Stargazing, monasteries, cinematic passes",
    weatherCode: "Cold dry window",
    image:
      "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1200&q=80",
    price: "from ₹42,000",
  },
  {
    name: "Andaman",
    region: "Island arc",
    mood: "Blue escape",
    bestFor: "Diving, slow beaches, seafood trails",
    weatherCode: "Warm ocean breeze",
    image:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80",
    price: "from ₹38,500",
  },
  {
    name: "Meghalaya",
    region: "Cloud forest",
    mood: "Rain romance",
    bestFor: "Waterfalls, living roots, cafe culture",
    weatherCode: "Misty green season",
    image:
      "https://images.unsplash.com/photo-1518002054494-3a6f94352e9d?auto=format&fit=crop&w=1200&q=80",
    price: "from ₹31,900",
  },
  {
    name: "Kerala",
    region: "Backwater coast",
    mood: "Wellness reset",
    bestFor: "Houseboats, Ayurveda, spice routes",
    weatherCode: "Tropical calm",
    image:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80",
    price: "from ₹28,700",
  },
  {
    name: "Rajasthan",
    region: "Desert royal circuit",
    mood: "Heritage luxe",
    bestFor: "Forts, palace stays, desert dinners",
    weatherCode: "Golden dry days",
    image:
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=80",
    price: "from ₹35,200",
  },
  {
    name: "Sikkim",
    region: "Eastern Himalaya",
    mood: "Alpine clarity",
    bestFor: "Kanchenjunga views, tea, slow roads",
    weatherCode: "Crisp mountain light",
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80",
    price: "from ₹33,600",
  },
];

export const hotels = [
  {
    name: "Astra Vale Retreat",
    city: "Leh",
    type: "Mountain boutique",
    price: 9200,
    rating: 4.9,
    tags: ["stargazing", "heated rooms", "local guide"],
  },
  {
    name: "Blueglass Atoll",
    city: "Havelock",
    type: "Beach villa",
    price: 12800,
    rating: 4.8,
    tags: ["reef access", "spa", "sunset deck"],
  },
  {
    name: "Monsoon House",
    city: "Shillong",
    type: "Design homestay",
    price: 6800,
    rating: 4.7,
    tags: ["live music", "fireplace", "work desk"],
  },
  {
    name: "Kesar Haveli",
    city: "Jaisalmer",
    type: "Heritage stay",
    price: 7600,
    rating: 4.8,
    tags: ["fort view", "courtyard dining", "desert safari"],
  },
  {
    name: "Cardamom Current",
    city: "Alleppey",
    type: "Backwater resort",
    price: 8400,
    rating: 4.6,
    tags: ["houseboat", "ayurveda", "canoe"],
  },
  {
    name: "Juniper Cloud Lodge",
    city: "Gangtok",
    type: "Alpine lodge",
    price: 7200,
    rating: 4.7,
    tags: ["tea lounge", "valley view", "heated floors"],
  },
];

export const cafes = [
  {
    name: "Cloudroom Coffee",
    city: "Shillong",
    vibe: "Roastery and live sessions",
    rating: 4.9,
    specialty: "Honey-processed pour over",
  },
  {
    name: "Salt & Sail",
    city: "Havelock",
    vibe: "Barefoot brunch by the reef",
    rating: 4.8,
    specialty: "Coconut cold brew",
  },
  {
    name: "Pass 18",
    city: "Leh",
    vibe: "Expedition cafe",
    rating: 4.7,
    specialty: "Butter tea tasting",
  },
  {
    name: "The Amber Press",
    city: "Jaipur",
    vibe: "Heritage courtyard espresso bar",
    rating: 4.8,
    specialty: "Saffron affogato",
  },
  {
    name: "Canal Table",
    city: "Alleppey",
    vibe: "Slow breakfast on the water",
    rating: 4.6,
    specialty: "Banana leaf benedict",
  },
  {
    name: "Pine Signal",
    city: "Gangtok",
    vibe: "Work-friendly mountain cafe",
    rating: 4.7,
    specialty: "Buckwheat waffles",
  },
];

export const packages = [
  {
    name: "Sky Roads of Ladakh",
    days: "7D / 6N",
    price: "₹42,000",
    highlights: ["Leh", "Nubra", "Pangong", "astro night"],
  },
  {
    name: "Andaman Blue Circuit",
    days: "6D / 5N",
    price: "₹38,500",
    highlights: ["Havelock", "Neil", "snorkel", "private ferry"],
  },
  {
    name: "Cloud Kingdom Meghalaya",
    days: "5D / 4N",
    price: "₹31,900",
    highlights: ["Shillong", "Cherrapunji", "Dawki", "cafe trail"],
  },
  {
    name: "Royal Desert Afterglow",
    days: "6D / 5N",
    price: "₹35,200",
    highlights: ["Jaipur", "Jodhpur", "Jaisalmer", "dune dinner"],
  },
];

export const blogPosts = [
  {
    slug: "where-to-go-this-week",
    title: "Where AWARA would send you this week",
    city: "Shillong",
    read: "4 min read",
    signal: "Great for mist, cafes, and waterfall routes",
  },
  {
    slug: "clear-skies-ladakh",
    title: "How clear skies change a Ladakh itinerary",
    city: "Leh",
    read: "5 min read",
    signal: "Best for high-altitude drives and night photography",
  },
  {
    slug: "coastal-comfort-andaman",
    title: "The coastal comfort index for island travel",
    city: "Havelock",
    read: "3 min read",
    signal: "Watch wind speed before booking dive windows",
  },
];

export const trustSignals = [
  { label: "Verified stays", icon: ShieldCheck },
  { label: "Live weather logic", icon: CalendarDays },
  { label: "Cafe maps", icon: Utensils },
  { label: "Route craft", icon: MapPinned },
  { label: "Flight aware", icon: PlaneTakeoff },
  { label: "Local stories", icon: Sparkles },
  { label: "Agency desk", icon: Building2 },
  { label: "Destination pulse", icon: Compass },
];

export const forecastCities = [
  { name: "Leh", latitude: 34.1526, longitude: 77.5771, theme: "High altitude clarity" },
  { name: "Shillong", latitude: 25.5788, longitude: 91.8933, theme: "Cloud forest energy" },
  { name: "Havelock", latitude: 11.9761, longitude: 92.9876, theme: "Island wind check" },
  { name: "Jaipur", latitude: 26.9124, longitude: 75.7873, theme: "Heritage dry spell" },
  { name: "Alleppey", latitude: 9.4981, longitude: 76.3388, theme: "Backwater humidity" },
  { name: "Gangtok", latitude: 27.3314, longitude: 88.6138, theme: "Mountain visibility" },
];
