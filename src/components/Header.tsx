import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { site } from "../data/site";
import { telHref } from "../lib/contact";
import { showGallery, showReviews } from "../lib/content";
import Logo from "./Logo";

const links = [
  { label: "Services", href: "#services" },
  { label: "Service area", href: "#area" },
  ...(showGallery ? [{ label: "Our work", href: "#work" }] : []),
  ...(showReviews ? [{ label: "Reviews", href: "#reviews" }] : []),
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-asphalt/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
        <a href="#top" aria-label={`${site.name} home`}>
          <Logo />
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-base font-semibold text-mute hover:text-white">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href={telHref} className="btn btn-red hidden !py-2 !text-xl sm:inline-flex">
            <Phone size={18} aria-hidden /> {site.phone.display}
          </a>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center border border-line lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-line bg-asphalt px-5 py-3 lg:hidden" aria-label="Mobile">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block border-b border-line py-3 text-lg font-semibold last:border-0"
            >
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
