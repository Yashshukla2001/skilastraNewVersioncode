import { site } from "@/content/site";

/** wa.me link with URL-encoded prefilled text, or null when no official number is configured. */
export function whatsappUrl(message: string = site.whatsappMessages.general): string | null {
  const n = site.contact.whatsapp?.replace(/\D/g, "");
  if (!n) return null;
  return `https://wa.me/${n}?text=${encodeURIComponent(message)}`;
}

export function telUrl(): string | null {
  const p = site.contact.phone?.replace(/[^\d+]/g, "");
  return p ? `tel:${p}` : null;
}

export function mailUrl(subject?: string, to: string | null = site.contact.email): string | null {
  if (!to) return null;
  return subject ? `mailto:${to}?subject=${encodeURIComponent(subject)}` : `mailto:${to}`;
}

export function institutionsEmail(): string | null {
  return site.contact.institutionsEmail ?? site.contact.email;
}

/** True when at least one direct channel (call, WhatsApp, email) is configured. */
export function hasDirectChannel() {
  return Boolean(site.contact.phone || site.contact.whatsapp || site.contact.email);
}

/** One-line postal address, or null when none is configured. */
export function fullAddress(): string | null {
  const a = site.contact.address;
  if (!a) return null;
  return [a.line1, a.line2, a.city, `${a.state} ${a.postalCode}`].filter(Boolean).join(", ");
}

/** Google Maps link for directions to the centre. */
export function mapsUrl(): string {
  const a = site.contact.address;
  return a?.mapUrl ?? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress() ?? site.location.mapQuery)}`;
}

/** schema.org PostalAddress + geo for structured data. */
export function placeLd() {
  const a = site.contact.address;
  return {
    address: a
      ? {
          "@type": "PostalAddress",
          streetAddress: [a.line1, a.line2].filter(Boolean).join(", "),
          addressLocality: a.city,
          addressRegion: a.state,
          postalCode: a.postalCode,
          addressCountry: site.location.country,
        }
      : { "@type": "PostalAddress", addressLocality: site.location.city, addressRegion: site.location.region, addressCountry: site.location.country },
    ...(site.location.geo ? { geo: { "@type": "GeoCoordinates", latitude: site.location.geo.lat, longitude: site.location.geo.lng } } : {}),
    hasMap: mapsUrl(),
    ...(site.contact.phone ? { telephone: site.contact.phone } : {}),
  };
}

/** The main call to action everywhere: book a campus visit on WhatsApp. */
export const visitHref = () => whatsappUrl(site.whatsappMessages.visit) ?? "/dewas#visit";
/** Free first career consultation on WhatsApp. */
export const consultationHref = () => whatsappUrl(site.whatsappMessages.consultation) ?? "/contact";
/** Institution partnership enquiries go here until the team's Google Form link is ready. */
/** Partner With Skilastra: the school and college partnership Google Form. */
export const institutionHref = "https://forms.gle/XAKNgYLUhp9wDLzv5";
/** 404 Club registration (Google Form). */
export const clubJoinUrl = "https://forms.gle/BAdZDhRQFgRHvYkq6";
