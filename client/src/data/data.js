// ===== AFRI-TOURS DATA =====
// All prices are in Kenyan Shillings (KES).

export const DESTINATIONS = [
  { id: 1, name: "Masai Mara", country: "KENYA", tag: "Safari", color: "#8B5E3C", image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=80", fallbackImage: "https://images.unsplash.com/photo-1547970810-dc1eac37d174?auto=format&fit=crop&w=1200&q=80", desc: "Home to the Great Migration — over 1.5 million wildebeest thunder across golden plains each year.", category: "safari" },
  { id: 2, name: "Serengeti", country: "TANZANIA", tag: "Wildlife", color: "#6B4A20", image: "https://images.unsplash.com/photo-1549366021-9f761d040a94?auto=format&fit=crop&w=1200&q=80", fallbackImage: "https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=1200&q=80", desc: "Endless savanna stretching to the horizon, where every sunset paints the sky in fire.", category: "safari" },
  { id: 3, name: "Victoria Falls", country: "ZAMBIA/ZIMBABWE", tag: "Adventure", color: "#2A6049", image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80", fallbackImage: "https://images.unsplash.com/photo-1589553416260-f586c8f1514f?auto=format&fit=crop&w=1200&q=80", desc: "The world's largest waterfall — 'The Smoke That Thunders' roars 108 metres into the gorge.", category: "adventure" },
  { id: 4, name: "Zanzibar", country: "TANZANIA", tag: "Beach", color: "#1A6080", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80", fallbackImage: "https://images.unsplash.com/photo-1580746738099-77c9a83c1e01?auto=format&fit=crop&w=1200&q=80", desc: "Spice-scented islands with turquoise lagoons and ancient Stone Town UNESCO heritage.", category: "beach" },
  { id: 5, name: "Kilimanjaro", country: "TANZANIA", tag: "Trekking", color: "#3B4A2F", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80", fallbackImage: "https://images.unsplash.com/photo-1521150932951-303a95503ed3?auto=format&fit=crop&w=1200&q=80", desc: "Africa's highest peak at 5,895m — a bucket-list climb through five climate zones.", category: "adventure" },
  { id: 6, name: "Cape Town", country: "SOUTH AFRICA", tag: "City & Nature", color: "#1A3A5C", image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1200&q=80", fallbackImage: "https://images.unsplash.com/photo-1580060839099-3dccb2fb1b46?auto=format&fit=crop&w=1200&q=80", desc: "Where two oceans meet — Table Mountain, wine estates, and vibrant culture collide.", category: "city" },
  { id: 7, name: "Okavango Delta", country: "BOTSWANA", tag: "Wetlands", color: "#1A5C3A", image: "https://images.unsplash.com/photo-1516939884455-1445c8652f83?auto=format&fit=crop&w=1200&q=80", fallbackImage: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1200&q=80", desc: "A vast inland delta teeming with elephants, hippos and rare birds in pristine wilderness.", category: "safari" },
  { id: 8, name: "Nile River", country: "EGYPT/UGANDA", tag: "Cultural", color: "#7A5C1A", image: "https://images.unsplash.com/photo-1568322445389-f64ac9c8b909?auto=format&fit=crop&w=1200&q=80", fallbackImage: "https://images.unsplash.com/photo-1539768942893-daf53e448371?auto=format&fit=crop&w=1200&q=80", desc: "Cruise the world's longest river past ancient temples, pharaoh tombs and vibrant markets.", category: "cultural" }
];

// Price is stored in KES as a number (approx. USD x 130, rounded).
export const TOURS = [
  {
    id: 1,
    name: "Great Migration Safari",
    destination: "Masai Mara, Kenya",
    duration: "7 Days",
    groupSize: "Max 8",
    price: 370000,
    badge: "BESTSELLER",
    color: "#8B5E3C",
    emoji: "🦁",
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=80",
    desc: "Witness the most spectacular wildlife show on Earth. Track lion prides, spot the Big Five and camp under a canopy of stars.",
    includes: ["Luxury tented camp", "All meals", "Expert guide", "Game drives", "Airport transfers"],
    category: "safari"
  },
  {
    id: 2,
    name: "Kilimanjaro Summit Trek",
    destination: "Tanzania",
    duration: "8 Days",
    groupSize: "Max 12",
    price: 415000,
    badge: "POPULAR",
    color: "#3B4A2F",
    emoji: "⛰️",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
    desc: "Follow the Lemosho Route to Uhuru Peak. Acclimatise through lush rainforest, moorland and arctic summit.",
    includes: ["Mountain guides", "All gear", "Accommodation", "Meals on route", "Certificate"],
    category: "adventure"
  },
  {
    id: 3,
    name: "Zanzibar Beach Escape",
    destination: "Zanzibar, Tanzania",
    duration: "5 Days",
    groupSize: "Max 10",
    price: 214000,
    badge: "NEW",
    color: "#1A6080",
    emoji: "🏝️",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    desc: "Lose yourself on pristine white sand beaches, snorkel over living coral, and wander Stone Town's labyrinthine alleys.",
    includes: ["Beachfront villa", "Breakfast", "Snorkel excursion", "Spice tour", "Airport transfers"],
    category: "beach"
  },
  {
    id: 4,
    name: "Victoria Falls Adventure",
    destination: "Zambia & Zimbabwe",
    duration: "4 Days",
    groupSize: "Max 15",
    price: 258000,
    badge: "THRILLING",
    color: "#2A6049",
    emoji: "💦",
    image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80",
    desc: "Bungee jump the gorge, white-water raft Grade V rapids, and stand in the spray of the world's greatest waterfall.",
    includes: ["Boutique lodge", "All meals", "Bungee jump", "Rafting", "Sunset cruise"],
    category: "adventure"
  },
  {
    id: 5,
    name: "Okavango Delta Mokoro",
    destination: "Botswana",
    duration: "6 Days",
    groupSize: "Max 6",
    price: 493000,
    badge: "EXCLUSIVE",
    color: "#1A5C3A",
    emoji: "🛶",
    image: "https://images.unsplash.com/photo-1516939884455-1445c8652f83?auto=format&fit=crop&w=1200&q=80",
    desc: "Glide silently through papyrus channels in a traditional mokoro, tracking elephants and rare birds on foot.",
    includes: ["Mobile camp", "All meals", "Mokoro trips", "Bush walks", "Light aircraft transfer"],
    category: "safari"
  },
  {
    id: 6,
    name: "Cape Town Discovery",
    destination: "South Africa",
    duration: "5 Days",
    groupSize: "Max 12",
    price: 273000,
    badge: "CULTURAL",
    color: "#1A3A5C",
    emoji: "🏔️",
    image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1200&q=80",
    desc: "Cable car up Table Mountain, drive the Cape Peninsula, wine taste in Stellenbosch, and see penguins at Boulders Beach.",
    includes: ["Boutique hotel", "Breakfast", "Table Mountain", "Peninsula tour", "Wine tasting"],
    category: "city"
  }
];

export const TESTIMONIALS = [
  { name: "Sarah Mitchell", location: "London, UK", stars: 5, quote: "Afri-Tours gave us a safari that Hollywood couldn't script better. We saw a leopard with her cub 10 metres from our jeep. Pure magic." },
  { name: "James Okonkwo", location: "Lagos, Nigeria", stars: 5, quote: "Professional, warm and incredibly knowledgeable guides. The Kilimanjaro trek was the hardest and most rewarding thing I've ever done." },
  { name: "Maria Santos", location: "São Paulo, Brazil", stars: 5, quote: "Zanzibar exceeded every expectation. The accommodation, the food, the people — Afri-Tours handled every detail flawlessly." },
  { name: "Thomas Weber", location: "Berlin, Germany", stars: 5, quote: "The Great Migration was a once-in-a-lifetime experience. Our guide had 20 years of expertise — he predicted exactly where the herds would cross." },
  { name: "Amara Diallo", location: "Accra, Ghana", stars: 5, quote: "Victoria Falls nearly made me cry. Then we went rafting and it made me scream. The best adventure of my life — book Afri-Tours." }
];

export const SAFARI_PACKAGES = [
  { name: "Big Five Safari", days: 5, price: 234000, location: "Kenya & Tanzania", emoji: "🐆" },
  { name: "Gorilla Trekking", days: 4, price: 338000, location: "Rwanda & Uganda", emoji: "🦍" },
  { name: "Desert Safari", days: 3, price: 156000, location: "Namibia", emoji: "🐫" },
  { name: "Night Safari", days: 2, price: 123000, location: "Kruger, South Africa", emoji: "🌙" }
];

export const EXPERIENCES = [
  { id: 1, name: "African Cooking Class", emoji: "🍲", color1: "#7A5C1A", color2: "#C9921A", desc: "Learn to cook traditional Swahili and West African dishes with local chefs in their home kitchens.", bookingParam: "Cooking Class" },
  { id: 2, name: "Sunrise Hot Air Balloon", emoji: "🎈", color1: "#1A6080", color2: "#2A6049", desc: "Float silently above the Masai Mara at dawn as herds move below. Champagne breakfast on landing.", bookingParam: "Hot Air Balloon" },
  { id: 3, name: "Maasai Cultural Stay", emoji: "🌟", color1: "#3B4A2F", color2: "#6B4A20", desc: "Spend two nights with a Maasai family, learn traditional dances, spear throwing and cattle herding.", bookingParam: "Maasai Cultural Stay" },
  { id: 4, name: "Whale Shark Snorkelling", emoji: "🐋", color1: "#1A3A5C", color2: "#1A6080", desc: "Swim alongside the world's largest fish off the coast of Djibouti — a truly humbling encounter.", bookingParam: "Whale Shark Snorkelling" },
  { id: 5, name: "Gorilla Trekking", emoji: "🌳", color1: "#2A6049", color2: "#1A5C3A", desc: "Hike through misty Rwandan forests to spend one magical hour with a wild mountain gorilla family.", bookingParam: "Gorilla Trekking" },
  { id: 6, name: "Sahara Desert Camp", emoji: "🏜️", color1: "#8B5E3C", color2: "#C9921A", desc: "Ride camels to a luxury desert camp in Morocco, dine under the Milky Way and hear ancient Berber tales.", bookingParam: "Sahara Desert Camp" }
];

export const TEAM = [
  { name: "Amara Waweru", role: "Founder & CEO", gradient: "linear-gradient(135deg,#C9921A,#8B5E3C)" },
  { name: "David Kimani", role: "Head Safari Guide", gradient: "linear-gradient(135deg,#1A6080,#2A6049)" },
  { name: "Fatima Al-Hassan", role: "Cultural Experiences Lead", gradient: "linear-gradient(135deg,#8B5E3C,#C9921A)" },
  { name: "James Mutua", role: "Head of Operations", gradient: "linear-gradient(135deg,#3B4A2F,#6B4A20)" },
  { name: "Priya Sharma", role: "Client Relations Manager", gradient: "linear-gradient(135deg,#1A3A5C,#1A6080)" },
  { name: "Emmanuel Otieno", role: "Conservation Officer", gradient: "linear-gradient(135deg,#7A5C1A,#C9921A)" }
];
