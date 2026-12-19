import { site } from "../data/site";
import { fullAddress, telHref } from "../lib/contact";

export default function Footer() {
  return (
    <footer className="border-t border-line px-5 pb-28 pt-10 md:pb-10">
      <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-6">
        <div>
          {site.logoSrc && <img src={site.logoSrc} alt={`${site.name} business card`} className="mb-4 w-64 max-w-full" />}
          <p className="font-display text-3xl font-black">{site.name}</p>
          <p className="text-mute">{site.motto}</p>
        </div>
        <div className="text-mute">
          <a href={telHref} className="font-semibold text-white hover:text-skyblue">
            {site.phone.display}
          </a>
          <p>{site.hours}</p>
          <p>{fullAddress}</p>
        </div>
      </div>
      <p className="mx-auto mt-8 max-w-7xl text-sm text-mute">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </p>
    </footer>
  );
}
