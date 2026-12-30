/**
 * All business details and page copy live here.
 * Anything left as null is hidden until it is filled in.
 */
type Site = {
  name: string;
  legalName: string;
  description: string;
  phone: string;
  email: string | null;
  address: string;
  companyNumber: string;
  icoNumber: string | null;
  insurance: string | null;
  disputeScheme: string | null;
  socials: { label: string; href: string }[];
};

export const site: Site = {
  name: "Grand House Removals",
  legalName: "Grand House Removals Ltd",
  description:
    "From local house moves to full office relocations across the UK. Careful, punctual removals with no hidden fees.",
  phone: "+44 7957 991668",
  email: null, // quote requests are sent to this address
  address: "Flat 2 Berkeley House, Walmley Road, Sutton Coldfield, B76 1NR",
  companyNumber: "17482531", // from Companies House
  icoNumber: null, // data protection fee registration, shown in the privacy policy
  insurance: null, // real cover, limits and exclusions, shown in the terms
  disputeScheme: null, // trade association or dispute scheme, shown in the terms
  socials: [
    { label: "Facebook", href: "https://www.facebook.com/people/Grand-House-Removals/61595516065291/" },
    { label: "Instagram", href: "https://www.instagram.com/grandhouseremovals/" },
    { label: "X", href: "https://x.com/G_h_removals" },
  ],
};

/** Google Analytics 4 ID, such as "G-XXXXXXXXXX". Loads only after a visitor accepts. */
export const analyticsId: string | null = null;

export const telHref = `tel:${site.phone.replace(/[^+\d]/g, "")}`;

export const navLinks = [
  { href: "/#start", label: "What are you moving?" },
  { href: "/#services", label: "Services" },
  { href: "/#journey", label: "Door to door" },
  { href: "/#process", label: "How it works" },
  { href: "/#quotes", label: "Quotes and FAQs" },
  { href: "/#quote", label: "Get a free quote" },
];

export type Group = "Home" | "Business" | "Extras";
export type IconName = "house" | "sofa" | "van" | "desk" | "box" | "store" | "road";

export type Service = {
  id: string;
  title: string;
  icon: IconName;
  image: string;
  alt: string;
  groups: Group[];
  text: string;
  points: string[];
};

export const services: Service[] = [
  {
    id: "house",
    title: "House Removals",
    icon: "house",
    image: "/images/house.webp",
    alt: "A Grand House van parked outside a brick house at night",
    groups: ["Home"],
    text: "Flats and houses moved with careful loading, organised transport and support from collection to delivery.",
    points: ["Collected from your door", "Bulky items loaded with care", "Unloaded at your new address"],
  },
  {
    id: "furniture",
    title: "Furniture Removals",
    icon: "sofa",
    image: "/images/furniture.webp",
    alt: "A blue sofa, armchair, lamp and coffee table ready to move",
    groups: ["Home", "Business"],
    text: "Sofas, wardrobes, fridges, beds, tables and marketplace purchases, collected and delivered.",
    points: ["Single items welcome", "Marketplace purchases collected", "Homes and businesses"],
  },
  {
    id: "man-and-van",
    title: "Man and Van",
    icon: "van",
    image: "/images/manvan.webp",
    alt: "The open back of a van, loaded with labelled boxes",
    groups: ["Home"],
    text: "Practical help for smaller moves, student rooms and short-notice jobs, where availability allows.",
    points: ["Student and room moves", "End-of-tenancy moves", "Help with loading"],
  },
  {
    id: "office",
    title: "Office Removals",
    icon: "desk",
    image: "/images/office.webp",
    alt: "An office desk with two screens beside packed boxes",
    groups: ["Business"],
    text: "Desks, chairs, files, boxes and business equipment, moved with minimal disruption.",
    points: ["Planned around your schedule", "Equipment and files prepared", "Unloaded at the new office"],
  },
  {
    id: "packing",
    title: "Packing Services",
    icon: "box",
    image: "/images/packing.webp",
    alt: "Labelled cardboard boxes with tape and bubble wrap",
    groups: ["Home", "Extras"],
    text: "Help packing and protecting your furniture and belongings before they travel.",
    points: ["You tell us what needs packing", "Boxes labelled by room", "Furniture protected"],
  },
  {
    id: "storage",
    title: "Storage Services",
    icon: "store",
    image: "/images/storage.webp",
    alt: "An open storage unit holding boxes and a lamp",
    groups: ["Home", "Business", "Extras"],
    text: "Space for furniture and packed boxes when dates don't line up, or you're downsizing or renovating.",
    points: ["Collected as part of your move", "Prepared before storing", "Return delivery arranged"],
  },
  {
    id: "long-distance",
    title: "Long-Distance Removals",
    icon: "road",
    image: "/images/distance.webp",
    alt: "A Grand House van on a motorway at night",
    groups: ["Home", "Business"],
    text: "Moves across the UK with careful loading, secure transport and clear route pricing.",
    points: ["UK-wide routes", "Clear route pricing", "Secure transport"],
  },
];

export const situations = [
  {
    problem: "We're moving house and don't know where to start",
    fix: "One plan for the whole house, from first box to last chair.",
    steps: ["Tell us your postcodes, date and property size", "We plan around access and your schedule", "We load, drive and unload"],
    services: ["house", "packing"],
  },
  {
    problem: "I only need one sofa moved",
    fix: "One item is enough. We collect it and deliver it.",
    steps: ["Tell us what it is and where it's going", "Get a price for that item", "We collect and deliver it"],
    services: ["furniture", "man-and-van"],
  },
  {
    problem: "There's far too much to pack",
    fix: "Leave the boxes, tape and wrapping to us.",
    steps: ["Tell us which rooms need packing", "We pack and protect your things", "Everything goes on the van"],
    services: ["packing", "house"],
  },
  {
    problem: "Our moving dates don't line up",
    fix: "Store it in between, then have it delivered.",
    steps: ["We collect it with your move", "It's stored as agreed with you", "We arrange the return delivery"],
    services: ["storage", "house"],
  },
  {
    problem: "We're moving to another part of the UK",
    fix: "A dedicated route with the price clear before you book.",
    steps: ["Send us both postcodes", "We confirm your route and price", "We drive it and unload"],
    services: ["long-distance", "house"],
  },
  {
    problem: "The office has to move, and work can't stop",
    fix: "A move planned around your working week.",
    steps: ["Tell us what's moving and when", "We plan it around your team", "Desks and files arrive at the new office"],
    services: ["office", "storage"],
  },
];

export const journey = [
  { title: "Collection", image: "/images/house.webp", tag: "At your door", text: "We collect your belongings from your home, business or agreed address.", points: ["Homes", "Flats", "Offices"] },
  { title: "Loading", image: "/images/manvan.webp", tag: "On the van", text: "Furniture, boxes and appliances are loaded carefully, with extra care for large and bulky items.", points: ["Furniture", "Boxes", "Appliances"] },
  { title: "Transport", image: "/images/distance.webp", tag: "On the road", text: "Your belongings travel to the agreed destination, around the corner or across the UK.", points: ["Local", "Long distance"] },
  { title: "Delivery", image: "/images/furniture.webp", tag: "In your new place", text: "We unload carefully and place larger items where you need them.", points: ["Unloading", "Large items placed"] },
];

export const steps = [
  { title: "Enter details", result: "A free quote", text: "Tell us where you're moving from and to, your moving date and a few property details." },
  { title: "Book and confirm", result: "Your date confirmed", text: "Review your quote, choose the service that suits your move and confirm your booking." },
  { title: "Track and complete", result: "Everything delivered", text: "Stay updated while our team handles your belongings from collection to delivery." },
];

export const moveSizes = [
  {
    name: "Small",
    tag: null,
    text: "A few items, a student room or a single piece of furniture.",
    scope: "Man and van",
    includes: ["Collection from your address", "Help with loading", "Transport to your destination", "Careful unloading"],
    excludes: ["Packing, unless you add it"],
  },
  {
    name: "Home",
    tag: "Whole home",
    text: "A complete flat or house, from the kitchen to the loft.",
    scope: "House removals",
    includes: ["A plan for your property and access", "Furniture, boxes and appliances", "Local or long distance", "Larger items placed for you", "Packing and storage if you need them"],
    excludes: [],
  },
  {
    name: "Office",
    tag: null,
    text: "Desks, files and equipment for a small business.",
    scope: "Office removals",
    includes: ["Planned around your schedule", "Desks, chairs and files", "Business equipment", "Storage if you need it"],
    excludes: [],
  },
];

export const faqs = [
  { q: "How much does a house removal cost?", a: "It depends on the size of your move, the distance, the number of items, the access and any extra services. Ask us for a free quote with no obligation." },
  { q: "Do you cover the whole UK?", a: "We do local and long-distance moves. Send us your collection and delivery locations and we'll confirm availability for your route." },
  { q: "Can you move a single item?", a: "Yes. We move sofas, beds, wardrobes, appliances and other large or bulky items." },
  { q: "Do you offer packing?", a: "Yes. We can help pack and protect your furniture and belongings. Tell us what needs packing when you ask for your quote." },
  { q: "How far ahead should I book?", a: "Booking early gives you the best choice of dates, especially at weekends. We may still be able to help at short notice." },
  { q: "What do you need for a quote?", a: "Your collection address, destination, moving date, property size and a list of the items being moved." },
];
