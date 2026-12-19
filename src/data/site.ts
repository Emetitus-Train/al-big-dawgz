import { Cog, Droplet, Disc, Gauge, Hammer, Wrench, type LucideIcon } from "lucide-react";

// ------------------------------------------------------------------
// Edit this file to change the business details shown on the site.
// ------------------------------------------------------------------

export const site = {
  name: "AL BIG DAWGZ",
  motto: "Cash cars, mobile mechanic",
  phone: { display: "(912) 248-6468", e164: "+19122486468" },
  hours: "Open 24 hours, every day",
  // Address as shown to visitors (this is the base; the work happens at the customer's location).
  address: { street: "678 A, A. Philip Randolph Blvd", city: "Jacksonville", state: "FL" },
  // Used by Google Maps and Apple Maps. Adjust if the pin lands in the wrong spot.
  mapQuery: "678 A Philip Randolph Blvd, Jacksonville, FL",
  // The logo is the business card photo in /public/logo.jpg. Replace that file to change it.
  logoSrc: "/logo.jpg",
};

export type Service = { title: string; blurb: string; icon: LucideIcon };

export const services: Service[] = [
  { title: "Tune-ups", blurb: "Spark plugs, filters and the checks that keep your engine running the way it should.", icon: Wrench },
  { title: "Oil changes", blurb: "Fresh oil and a new filter, done wherever your car is parked.", icon: Droplet },
  { title: "Brakes", blurb: "Squealing, grinding or a soft pedal? We inspect and repair your brakes on site.", icon: Disc },
  { title: "Engine swaps", blurb: "Engine replacement for cars with major engine damage.", icon: Cog },
  { title: "Diagnostics", blurb: "Warning light on or a strange noise? We find the cause before you spend money on parts.", icon: Gauge },
  { title: "Other repairs", blurb: "Don't see your problem listed? Call or text us. We handle more than what's on this page.", icon: Hammer },
];

export const counties = [
  { name: "Duval", note: "Jacksonville, home base" },
  { name: "Nassau" },
  { name: "St. Johns" },
  { name: "Clay" },
  { name: "Baker" },
];
