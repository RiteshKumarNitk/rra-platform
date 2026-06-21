/**
 * RRA Platform - Constants & Configuration
 */

export const SITE_CONFIG = {
  name: "Rajasthan Racquetball Association",
  shortName: "RRA",
  tagline: "Promoting Racquetball Excellence Across Rajasthan",
  description:
    "The official governing body for racquetball in Rajasthan, India. Managing tournaments, memberships, coaching, and district associations.",
  email: "info@rajasthanracquetball.com",
  phone: "+91-XXXXXXXXXX",
  address: "Rajasthan, India",
  founded: 2020,
  social: {
    facebook: "https://facebook.com/rajasthanracquetball",
    twitter: "https://twitter.com/rra_official",
    instagram: "https://instagram.com/rajasthanracquetball",
    youtube: "https://youtube.com/@rajasthanracquetball",
  },
};

export const STATISTICS = {
  players: "5000+",
  coaches: "100+",
  academies: "50+",
  districts: 33,
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "#",
    children: [
      { label: "About Racquetball", href: "/about/racquetball" },
      { label: "RRA History", href: "/about/history" },
      { label: "Executive Committee", href: "/committee" },
    ],
  },
  { label: "Membership", href: "/membership" },
  { label: "Tournaments", href: "/tournaments" },
  { label: "Players", href: "/players" },
  { label: "Coaches", href: "/coaches" },
  {
    label: "Media",
    href: "#",
    children: [
      { label: "News", href: "/news" },
      { label: "Videos", href: "/media/videos" },
      { label: "Gallery", href: "/gallery" },
    ],
  },
  { label: "Districts", href: "/districts" },
  {
    label: "More",
    href: "#",
    children: [
      { label: "Court Specifications", href: "/court-specifications" },
      { label: "Rules & Policies", href: "/rules" },
      { label: "Physio Partners", href: "/physio-partners" },
      { label: "Equipment Directory", href: "/equipment" },
      { label: "Donate", href: "/donate" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export const MEMBERSHIP_TYPES = {
  CLUB: { label: "Club Membership", fee: "₹5,000/year", benefits: ["Club tournaments", "Bulk registrations", "Club recognition"] },
  SCHOOL: { label: "School Membership", fee: "₹3,000/year", benefits: ["School tournaments", "Student development", "Coach access"] },
  ACADEMY: { label: "Academy Membership", fee: "₹10,000/year", benefits: ["Academy tournaments", "Coach certification", "Facility support"] },
  INDIVIDUAL: { label: "Individual Membership", fee: "₹500/year", benefits: ["Tournament access", "Rankings", "Training resources"] },
};

export const CERTIFICATE_PREFIXES = {
  PLAYER: "PLR",
  COACH: "COA",
};

export const DISTRICT_NAMES = [
  "Ajmer", "Alwar", "Banswara", "Baran", "Barmer", "Bharatpur", "Bhilwara",
  "Bikaner", "Bundi", "Chittorgarh", "Churu", "Dausa", "Dholpur", "Dungarpur",
  "Hanumangarh", "Jaipur", "Jaisalmer", "Jalore", "Jhalawar", "Jhunjhunu",
  "Jodhpur", "Karauli", "Kota", "Nagaur", "Pali", "Pratapgarh", "Rajsamand",
  "Sawai Madhopur", "Sikar", "Sirohi", "Sri Ganganagar", "Tonk", "Udaipur",
];

export const API_ROUTES = {
  auth: {
    login: "/api/auth/login",
    register: "/api/auth/register",
    logout: "/api/auth/logout",
    me: "/api/auth/me",
    forgotPassword: "/api/auth/forgot-password",
    resetPassword: "/api/auth/reset-password",
  },
  players: {
    base: "/api/players",
    upload: "/api/players/upload",
  },
  coaches: {
    base: "/api/coaches",
  },
  tournaments: {
    base: "/api/tournaments",
    register: "/api/tournaments/register",
  },
  memberships: {
    base: "/api/memberships",
  },
  certificates: {
    base: "/api/certificates",
    verify: "/api/certificates/verify",
  },
  donations: {
    base: "/api/donations",
  },
  contact: {
    base: "/api/contact",
  },
  news: {
    base: "/api/news",
  },
};

export const RBAC_PERMISSIONS = {
  SUPER_ADMIN: [
    "all",
  ],
  STATE_ADMIN: [
    "manage:players",
    "manage:coaches",
    "manage:memberships",
    "manage:tournaments",
    "manage:news",
    "manage:media",
    "manage:certificates",
    "manage:donations",
    "view:reports",
    "manage:district",
    "manage:content",
  ],
  DISTRICT_ADMIN: [
    "manage:players:own_district",
    "manage:coaches:own_district",
    "manage:memberships:own_district",
    "manage:tournaments:own_district",
    "view:reports:own_district",
  ],
  PLAYER: [
    "view:own_profile",
    "edit:own_profile",
    "register:tournaments",
    "view:own_certificates",
  ],
  COACH: [
    "view:own_profile",
    "edit:own_profile",
    "view:own_certificates",
  ],
  MEMBER: [
    "view:own_profile",
    "edit:own_profile",
  ],
} as const;
