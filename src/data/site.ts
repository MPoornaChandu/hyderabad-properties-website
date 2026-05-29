import {
  BarChart3,
  Building2,
  CalendarCheck,
  ClipboardCheck,
  FileText,
  Handshake,
  Home,
  KeyRound,
  Landmark,
  MapPinned,
  ShieldCheck,
  UsersRound,
} from "lucide-react";

export const brand = {
  name: "Hyderabad Properties Consultant",
  slogan: "Premium Properties. Trusted Guidance. Better Decisions.",
  phone: "9121397844",
  email: "ravindraoruganti9999@gmail.com",
  address: "3rd Floor, CWS One, Kondapur, Serilingampally, Hyderabad, 500049",
};

export const callHref = `tel:+91${brand.phone}`;
export const whatsappHref = `https://wa.me/91${brand.phone}?text=${encodeURIComponent(
  "Hi Hyderabad Properties Consultant, I am interested in premium properties in Hyderabad.",
)}`;

export type Property = {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  location: string;
  locality: string;
  intent: "Buy" | "Rent";
  propertyType: string;
  status: string;
  price: string;
  priceValue: number;
  size: string;
  bhk: string;
  floor: string;
  popular: number;
  createdAt: string;
  image: string;
  gallery: string[];
  description: string;
  highlights: string[];
};

const apartmentImage =
  "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=80";
const towerImage =
  "https://images.unsplash.com/photo-1605146769289-440113cc3d00?auto=format&fit=crop&w=1400&q=80";
const villaImage =
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80";
const cityImage =
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80";

export const heroImage =
  "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=2200&q=85";

export const properties: Property[] = [
  {
    id: "rajapushpa-sierra",
    slug: "rajapushpa-sierra-tellapur",
    name: "Rajapushpa Sierra - Premium 2 & 3 BHK Apartments",
    shortName: "Rajapushpa Sierra - 2 BHK Apartment",
    location: "Tellapur, Hyderabad",
    locality: "Tellapur",
    intent: "Buy",
    propertyType: "Premium High-Rise Apartment",
    status: "Under Construction / New Launch",
    price: "Contact for Price",
    priceValue: 0,
    size: "1295 sq.ft",
    bhk: "2 BHK",
    floor: "1st Floor out of 49",
    popular: 98,
    createdAt: "2026-05-12",
    image: apartmentImage,
    gallery: [
      apartmentImage,
      towerImage,
      villaImage,
      cityImage,
    ],
    description:
      "A premium high-rise apartment option in Tellapur for buyers who want modern community living, strong connectivity, and long-term location growth.",
    highlights: [
      "Clubhouse",
      "Swimming pool",
      "Gym",
      "Sports facilities",
      "Landscaped gardens",
      "Children's play area",
      "Security",
      "Parking",
      "High-speed elevators",
      "Community spaces",
    ],
  },
  {
    id: "kokapet-heights",
    slug: "kokapet-heights-premium-residences",
    name: "Kokapet Heights - Premium Residences",
    shortName: "Kokapet Heights - 3 BHK",
    location: "Kokapet, Hyderabad",
    locality: "Kokapet",
    intent: "Buy",
    propertyType: "Luxury Apartment",
    status: "Ready to Move",
    price: "From Rs. 1.85 Cr",
    priceValue: 18500000,
    size: "1820 sq.ft",
    bhk: "3 BHK",
    floor: "12th Floor out of 36",
    popular: 94,
    createdAt: "2026-04-20",
    image: towerImage,
    gallery: [towerImage, apartmentImage, cityImage],
    description:
      "A refined apartment option near the Financial District, suited for families and investors looking for premium connectivity.",
    highlights: ["Clubhouse", "Gym", "Parking", "Security", "Landscaped gardens"],
  },
  {
    id: "neopolis-skyline",
    slug: "neopolis-skyline-investment-apartments",
    name: "Neopolis Skyline - Investment Apartments",
    shortName: "Neopolis Skyline - 3 BHK",
    location: "Neopolis, Hyderabad",
    locality: "Neopolis",
    intent: "Buy",
    propertyType: "Ultra-Premium Apartment",
    status: "Pre-Launch",
    price: "Contact for Price",
    priceValue: 0,
    size: "2100 sq.ft",
    bhk: "3 BHK",
    floor: "22nd Floor out of 50",
    popular: 96,
    createdAt: "2026-05-04",
    image: cityImage,
    gallery: [cityImage, towerImage, apartmentImage],
    description:
      "A high-value investment-focused apartment concept in one of Hyderabad's most watched luxury growth zones.",
    highlights: ["Sky lounge", "Pool", "Gym", "Security", "Community spaces"],
  },
  {
    id: "hyderabad-villa-estates",
    slug: "hyderabad-villa-estates-family-villas",
    name: "Hyderabad Villa Estates - Family Villas",
    shortName: "Hyderabad Villa Estates",
    location: "Hyderabad",
    locality: "Hyderabad",
    intent: "Buy",
    propertyType: "Gated Community Villa",
    status: "Limited Availability",
    price: "From Rs. 3.2 Cr",
    priceValue: 32000000,
    size: "3200 sq.ft",
    bhk: "4 BHK",
    floor: "Ground + 1",
    popular: 90,
    createdAt: "2026-03-28",
    image: villaImage,
    gallery: [villaImage, apartmentImage, cityImage],
    description:
      "Spacious villa options for families seeking privacy, larger layouts, and established gated-community comfort.",
    highlights: ["Private garden", "Parking", "Clubhouse", "Security", "Play area"],
  },
  {
    id: "tellapur-rentals",
    slug: "tellapur-premium-rental-apartments",
    name: "Tellapur Premium Rental Apartments",
    shortName: "Tellapur Premium Rentals",
    location: "Tellapur, Hyderabad",
    locality: "Tellapur",
    intent: "Rent",
    propertyType: "Apartment",
    status: "Available",
    price: "From Rs. 55,000 / month",
    priceValue: 55000,
    size: "1650 sq.ft",
    bhk: "3 BHK",
    floor: "8th Floor out of 32",
    popular: 88,
    createdAt: "2026-05-18",
    image: apartmentImage,
    gallery: [apartmentImage, towerImage],
    description:
      "Curated premium rental homes for families and professionals who prefer managed communities in Tellapur.",
    highlights: ["Gym", "Pool", "Security", "Parking", "Children's play area"],
  },
];

export const locations = [
  {
    name: "Kokapet",
    description: "Premium residential and investment destination near Financial District.",
    image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Tellapur",
    description:
      "Fast-growing family-friendly location with luxury gated communities and high-rise projects.",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Neopolis",
    description: "Ultra-premium investment zone with high-value real estate growth.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Hyderabad",
    description:
      "Explore apartments, villas, plots, and commercial properties across prime Hyderabad locations.",
    image: "https://images.unsplash.com/photo-1518005068251-37900150dfca?auto=format&fit=crop&w=1200&q=80",
  },
];

export const services = [
  {
    title: "Property Buying Assistance",
    description: "Shortlist verified options that match your budget, preferred area, and lifestyle needs.",
    icon: Home,
  },
  {
    title: "Property Selling Assistance",
    description: "Position your property clearly with buyer-ready details and market-aware guidance.",
    icon: Handshake,
  },
  {
    title: "Rental Property Assistance",
    description: "Find premium rental homes with practical support from search to move-in.",
    icon: KeyRound,
  },
  {
    title: "Luxury Apartment Consultation",
    description: "Compare luxury high-rises, amenities, floor plans, and location advantages.",
    icon: Building2,
  },
  {
    title: "Investment Property Guidance",
    description: "Understand growth corridors, rental potential, and long-term appreciation signals.",
    icon: BarChart3,
  },
  {
    title: "Site Visit Coordination",
    description: "Plan efficient site visits with curated projects and clear follow-up support.",
    icon: CalendarCheck,
  },
  {
    title: "Loan & Documentation Support",
    description: "Get practical support around documentation readiness and loan coordination.",
    icon: FileText,
  },
  {
    title: "Commercial Property Consulting",
    description: "Explore office, retail, and investment-oriented commercial property options.",
    icon: Landmark,
  },
  {
    title: "NRI Property Assistance",
    description: "Remote-friendly consultation for NRIs investing or managing property in Hyderabad.",
    icon: UsersRound,
  },
  {
    title: "Project Comparison Support",
    description: "Compare projects side by side before committing to a visit or booking.",
    icon: ClipboardCheck,
  },
];

export const whyChooseUs = [
  "Verified property suggestions",
  "Local Hyderabad market knowledge",
  "Premium location expertise",
  "Transparent guidance",
  "Fast response on call/WhatsApp",
  "Support from search to site visit",
  "Buyer-focused property recommendations",
];

export const steps = [
  "Tell Us Your Requirement",
  "Get Curated Property Options",
  "Schedule Site Visits",
  "Finalize with Expert Guidance",
];

export const testimonials = [
  {
    quote:
      "They helped us compare multiple projects in Tellapur and guided us clearly before booking our apartment.",
    name: "S. Reddy",
    role: "Home Buyer",
  },
  {
    quote:
      "Very responsive team. We received property options based on our budget and location preference.",
    name: "Priya K.",
    role: "Investor",
  },
  {
    quote:
      "Professional guidance and clear communication throughout the property search.",
    name: "Arjun M.",
    role: "First-time Buyer",
  },
];

export const blogPosts = [
  {
    title: "Best Locations to Buy Property in Hyderabad",
    excerpt:
      "A practical look at growth corridors, connectivity, livability, and premium project supply.",
    date: "May 2026",
  },
  {
    title: "Why Tellapur Is Growing Fast",
    excerpt:
      "Tellapur is attracting families with gated communities, schools, and access to IT corridors.",
    date: "May 2026",
  },
  {
    title: "Kokapet Real Estate Investment Guide",
    excerpt:
      "Understand why Kokapet remains a preferred premium residential and investment destination.",
    date: "April 2026",
  },
  {
    title: "Neopolis Luxury Property Growth",
    excerpt:
      "What makes Neopolis one of Hyderabad's most watched ultra-premium real estate zones.",
    date: "April 2026",
  },
  {
    title: "Tips for First-Time Property Buyers",
    excerpt:
      "A simple checklist for budget clarity, site visits, documentation, and project comparison.",
    date: "March 2026",
  },
];

export const faqs = [
  {
    question: "Do you help with both buying and renting?",
    answer:
      "Yes. We support home buyers, renters, investors, sellers, and families looking for premium Hyderabad property options.",
  },
  {
    question: "Which locations do you mainly serve?",
    answer:
      "We focus on Kokapet, Tellapur, Neopolis, Kondapur, Financial District, and other fast-growing Hyderabad locations.",
  },
  {
    question: "Can I schedule a site visit?",
    answer:
      "Yes. Share your requirement and our consultant will coordinate suitable site visits.",
  },
  {
    question: "Do you provide investment property suggestions?",
    answer:
      "Yes. We help compare properties based on location growth, project positioning, rental potential, and budget fit.",
  },
  {
    question: "How can I contact the consultant?",
    answer:
      `You can call or WhatsApp ${brand.phone}, or email ${brand.email}.`,
  },
  {
    question: "Are the listed properties verified?",
    answer:
      "The prototype showcases curated mock listings. In production, listed properties should be verified before publishing.",
  },
  {
    question: "Do you help with loan and documentation support?",
    answer:
      "Yes. We can coordinate documentation readiness and connect buyers with relevant loan-support resources.",
  },
];

export const nearbyPlaces = [
  "Financial District",
  "Gachibowli",
  "ORR connectivity",
  "International schools",
  "Premium gated communities",
  "IT and business hubs",
];

export const futureAdminNotes = [
  "Add/edit properties",
  "Upload property images",
  "Mark properties as sold/rented",
  "View leads",
  "Manage testimonials",
  "Manage blogs",
  "Dashboard analytics",
];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/properties", label: "Properties" },
  { href: "/locations", label: "Locations" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const trustIcons = [ShieldCheck, MapPinned, CalendarCheck];
