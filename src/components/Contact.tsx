import { useState, type FormEvent } from "react";
import { MapPin, MessageSquare, Phone } from "lucide-react";
import { site } from "../data/site";
import { appleMapsHref, fullAddress, googleEmbedSrc, googleMapsHref, smsHref, telHref } from "../lib/contact";

const serviceOptions = ["Tune-up", "Oil change", "Brakes", "Engine swap", "Diagnostics", "Something else"];

export default function Contact() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();

    const lines = [
      `Hi ${site.name}, I need a quote.`,
      `Name: ${get("name")}`,
      `Phone: ${get("phone")}`,
      get("vehicle") && `Vehicle: ${get("vehicle")}`,
      `Service: ${get("service")}`,
      get("location") && `Car is at: ${get("location")}`,
      get("details") && `Details: ${get("details")}`,
    ].filter(Boolean);

    window.location.href = smsHref(lines.join("\n"));
    setSent(true);
  }

  return (
    <section id="contact" className="border-t border-line bg-panel">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-2">
        <div>
          <h2 className="heading">Get a quote</h2>
          <p className="mt-4 max-w-md text-lg text-mute">
            Fill this out and your phone opens a text to {site.phone.display} with everything filled in. Press send and
            we'll get back to you.
          </p>

          <form onSubmit={onSubmit} className="mt-8 grid gap-4 border-t-4 border-brand bg-asphalt p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <label>
                <span className="mb-1.5 block text-sm font-semibold">Your name</span>
                <input name="name" required autoComplete="name" className="field" />
              </label>
              <label>
                <span className="mb-1.5 block text-sm font-semibold">Phone number</span>
                <input name="phone" type="tel" required autoComplete="tel" className="field" />
              </label>
            </div>
            <label>
              <span className="mb-1.5 block text-sm font-semibold">Vehicle (year, make, model)</span>
              <input name="vehicle" placeholder="2014 Honda Accord" className="field" />
            </label>
            <label>
              <span className="mb-1.5 block text-sm font-semibold">What do you need?</span>
              <select name="service" className="field" defaultValue={serviceOptions[0]}>
                {serviceOptions.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            <label>
              <span className="mb-1.5 block text-sm font-semibold">Where is the car?</span>
              <input name="location" placeholder="Address or cross streets" className="field" />
            </label>
            <label>
              <span className="mb-1.5 block text-sm font-semibold">Anything else we should know?</span>
              <textarea name="details" rows={3} className="field" />
            </label>
            <button type="submit" className="btn btn-red">
              <MessageSquare size={22} aria-hidden /> Text my request
            </button>
            {sent && (
              <p role="status" className="border-l-4 border-skyblue bg-panel p-3 text-base">
                Your text app should open with your request ready to send. On a computer or nothing happened? Call or
                text us at {site.phone.display}.
              </p>
            )}
          </form>
        </div>

        <div>
          <h2 className="heading">Or reach us now</h2>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href={telHref} className="btn btn-red">
              <Phone size={22} aria-hidden /> Call
            </a>
            <a href={smsHref()} className="btn btn-sky">
              <MessageSquare size={22} aria-hidden /> Text
            </a>
          </div>
          <p className="mt-4 text-lg">Call or text Mr. Al directly. {site.hours}.</p>

          <div className="mt-10">
            <h3 className="flex items-center gap-2 font-display text-3xl font-extrabold">
              <MapPin size={24} aria-hidden /> Our base
            </h3>
            <p className="mt-1 text-lg text-mute">{fullAddress}</p>
            <p className="text-base text-mute">We come to you, so you don't need to visit.</p>
            <iframe
              title={`Map of ${site.name}`}
              src={googleEmbedSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="mt-4 h-72 w-full border border-line"
            />
            <div className="mt-4 flex flex-wrap gap-3">
              <a href={googleMapsHref} target="_blank" rel="noreferrer" className="btn btn-outline !py-2 !text-xl">
                Open in Google Maps
              </a>
              <a href={appleMapsHref} target="_blank" rel="noreferrer" className="btn btn-outline !py-2 !text-xl">
                Open in Apple Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
