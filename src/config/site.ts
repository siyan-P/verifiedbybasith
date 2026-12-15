import { features } from "./features";

function httpsUrl(value?: string) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password ? url : undefined;
  } catch {
    return undefined;
  }
}

const phone = process.env.CONTACT_PHONE;
const whatsapp = process.env.CONTACT_WHATSAPP;
const email = process.env.CONTACT_EMAIL;

export const site = {
  name: "verfiedby’Basith",
  tagline: "Premium pre-owned automobiles.",
  description: "Discover a personalized approach to premium pre-owned automobiles with verfiedby’Basith. Connect with us to find your next exceptional car.",
  origin: httpsUrl(process.env.SITE_URL)?.origin,
  contact: {
    phone: phone && /^\+[1-9]\d{7,14}$/.test(phone) ? phone : undefined,
    whatsapp: features.whatsappContact && whatsapp && /^\+[1-9]\d{7,14}$/.test(whatsapp) ? whatsapp : undefined,
    email: email && /^[^\s@?/#]+@[^\s@?/#]+\.[^\s@?/#]+$/.test(email) ? email : undefined,
    address: process.env.CONTACT_ADDRESS?.trim(),
    directions: httpsUrl(process.env.CONTACT_DIRECTIONS_URL)?.href,
  },
  socials: [
    { label: "Instagram", href: httpsUrl(process.env.INSTAGRAM_URL)?.href },
    { label: "Facebook", href: httpsUrl(process.env.FACEBOOK_URL)?.href },
    { label: "YouTube", href: httpsUrl(process.env.YOUTUBE_URL)?.href },
  ],
  navigation: [
    { label: "Home", href: "/#home" },
    { label: "About", href: "/#about" },
    { label: "Our Standard", href: "/#standard" },
    { label: "Experience", href: "/#experience" },
    { label: "Gallery", href: "/#gallery" },
    { label: "Contact", href: "/#contact" },
  ],
  ogImage: /^\/images\/[a-zA-Z0-9/_-]+\.(webp|jpe?g|png)$/.test(process.env.APPROVED_OG_IMAGE_PATH ?? "")
    ? process.env.APPROVED_OG_IMAGE_PATH : undefined,
  privacyNotice: process.env.APPROVED_PRIVACY_NOTICE?.trim(),
};

export const indexable = Boolean(
  process.env.SITE_INDEXABLE === "true" && site.origin &&
  (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production"),
);

export const contactLinks = [
  { label: "Call", href: site.contact.phone ? `tel:${site.contact.phone}` : undefined },
  { label: "WhatsApp", href: site.contact.whatsapp ? `https://wa.me/${site.contact.whatsapp.slice(1)}` : undefined },
  { label: "Email", href: site.contact.email ? `mailto:${site.contact.email}` : undefined },
  { label: "Directions", href: site.contact.directions },
].flatMap(({ label, href }) => href ? [{ label, href }] : []);
