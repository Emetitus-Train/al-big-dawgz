import { site } from "../data/site";

export const telHref = `tel:${site.phone.e164}`;

export const smsHref = (body?: string) =>
  `sms:${site.phone.e164}${body ? `?&body=${encodeURIComponent(body)}` : ""}`;

const q = encodeURIComponent(site.mapQuery);

export const googleMapsHref = `https://www.google.com/maps/search/?api=1&query=${q}`;
export const appleMapsHref = `https://maps.apple.com/?q=${encodeURIComponent(site.name)}&address=${q}`;
export const googleEmbedSrc = `https://www.google.com/maps?q=${q}&output=embed`;

export const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.state}`;
