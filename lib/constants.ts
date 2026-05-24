export const SITE = {
  name: "All In One Medical Group LLC",
  shortName: "ALL IN ONE",
  tagline: "MEDICAL GROUP LLC",
  phone: "(954) 401-7797",
  phoneHref: "tel:9544017797",
  fax: "(954) 212-2827",
  region: "Serving Miami-Dade, Broward & Palm Beach",
} as const;

export const BRAND = {
  navy: "#0c2340",
  blue: "#005ea6",
  gold: "#c5a028",
} as const;

export type NavKey =
  | "home"
  | "portable"
  | "travel"
  | "mobility"
  | "cpap"
  | "hospital-equip"
  | "discharge"
  | "areas"
  | "resources"
  | "about"
  | "contact";

export type NavItem = {
  href: string;
  label: string;
  key: NavKey;
};

export const PRIMARY_NAV: NavItem[] = [
  { href: "/", label: "Home", key: "home" },
  { href: "/portable-oxygen-rentals", label: "Portable Oxygen", key: "portable" },
  { href: "/travel-cruise-oxygen", label: "Travel & Cruise", key: "travel" },
  { href: "/mobility-equipment", label: "Mobility", key: "mobility" },
  { href: "/cpap-bipap", label: "CPAP & BiPAP", key: "cpap" },
  { href: "/hospital-equipment", label: "Hospital Equipment", key: "hospital-equip" },
  { href: "/hospital-discharge-support", label: "Discharge Support", key: "discharge" },
  { href: "/service-areas", label: "Service Areas", key: "areas" },
  { href: "/resources", label: "Resources / FAQs", key: "resources" },
  { href: "/about", label: "About", key: "about" },
  { href: "/contact", label: "Contact", key: "contact" },
];

export const FOOTER_QUICK_LINKS = [
  { href: "/portable-oxygen-rentals", label: "Portable Oxygen Rentals" },
  { href: "/travel-cruise-oxygen", label: "Plan Travel Oxygen" },
  { href: "/hospital-equipment", label: "Hospital Equipment Fleet" },
  { href: "/hospital-discharge-support", label: "Hospital Discharge Support" },
  { href: "/faqs", label: "Frequently Answered Questions" },
  { href: "/resources", label: "Resources / FAQs" },
  { href: "/services", label: "Services Hub" },
] as const;

export type LocalSeoLanding = {
  slug: string;
  href: string;
  label: string;
  county: string;
  focus: string;
};

export const LOCAL_SEO_LANDINGS: LocalSeoLanding[] = [
  {
    slug: "portable-oxygen-rental-miami",
    href: "/portable-oxygen-rental-miami",
    label: "Portable Oxygen Rental Miami",
    county: "Miami-Dade County",
    focus: "Portable oxygen concentrator rentals",
  },
  {
    slug: "medical-equipment-rental-broward",
    href: "/medical-equipment-rental-broward",
    label: "Medical Equipment Rental Broward",
    county: "Broward County",
    focus: "Home care medical equipment rentals",
  },
  {
    slug: "hospital-bed-rental-hialeah",
    href: "/hospital-bed-rental-hialeah",
    label: "Hospital Bed Rental Hialeah",
    county: "Hialeah, Miami-Dade",
    focus: "Full-electric hospital bed rentals",
  },
  {
    slug: "cruise-oxygen-rental-miami",
    href: "/cruise-oxygen-rental-miami",
    label: "Cruise Oxygen Rental Miami",
    county: "PortMiami & Port Everglades",
    focus: "Cruise and port oxygen logistics",
  },
  {
    slug: "oxygen-concentrator-rental-palm-beach",
    href: "/oxygen-concentrator-rental-palm-beach",
    label: "Oxygen Concentrator Rental Palm Beach",
    county: "Palm Beach County",
    focus: "Stationary and portable oxygen concentrators",
  },
];

export const EQUIPMENT_OPTIONS = [
  "Portable Oxygen Concentrator (POC)",
  "Stationary Home Concentrator (5L/10L)",
  "Full-Electric Hospital Bed Frame",
  "Mobility Fleet Support",
] as const;

export type ResourceArticle = {
  slug: string;
  title: string;
  summary: string;
};

export const RESOURCE_ARTICLES: ResourceArticle[] = [
  {
    slug: "faa-oxygen-travel",
    title: "How to Verify FAA-Approved Portable Oxygen for Air Travel",
    summary:
      "Travel units should display the manufacturer's label stating SFAR 106 compliance. Our rental fleet includes pre-cleared FAA-approved POC options.",
  },
  {
    slug: "south-florida-service-areas",
    title: "South Florida Equipment Delivery Coverage",
    summary:
      "Our delivery technicians coordinate equipment requests across Miami-Dade, Broward, and Palm Beach counties.",
  },
];
