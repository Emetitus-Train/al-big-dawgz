import { Clock, MessageSquare, Phone } from "lucide-react";
import { site } from "../data/site";
import { smsHref, telHref } from "../lib/contact";
import { galleryItems } from "../lib/content";

export default function Hero() {
  const photo = galleryItems[0];
  const visual = photo?.src ?? site.logoSrc;

  return (
    <section id="top">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-16 pt-12 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:pb-24 lg:pt-20">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 border-l-4 border-skyblue bg-panel py-2 pl-3 pr-4 text-base font-semibold">
            <Clock size={18} aria-hidden /> {site.hours}
          </p>
          <h1 className="font-display text-[clamp(3.5rem,12vw,9rem)] font-black uppercase leading-[0.88] tracking-tight">
            Your mechanic comes to you
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-mute">
            {site.name} fixes cars where they sit: your driveway, your job site, the side of the road. Tune-ups, oil
            changes, brakes, engine swaps and diagnostics across Jacksonville and the counties around it.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href={telHref} className="btn btn-red">
              <Phone size={22} aria-hidden /> Call {site.phone.display}
            </a>
            <a href={smsHref()} className="btn btn-outline">
              <MessageSquare size={22} aria-hidden /> Text us
            </a>
          </div>
          <p className="mt-4 text-base text-mute">Call or text for a quote. No obligation.</p>
        </div>

        {visual && (
          <div className="relative">
            <div className="absolute -inset-3 translate-x-3 translate-y-3 bg-brand" aria-hidden />
            <img
              src={visual}
              alt={photo ? photo.alt : `${site.name} business card`}
              className={`relative w-full ${photo ? "aspect-[4/5] object-cover" : "h-auto"}`}
            />
          </div>
        )}
      </div>

      <div className="road-line" aria-hidden />
      <div className="bg-brand">
        <p className="mx-auto max-w-7xl px-5 py-5 font-display text-3xl font-extrabold tracking-wide sm:text-5xl">
          {site.motto}
        </p>
      </div>
    </section>
  );
}
