import { services } from "../data/site";
import { telHref } from "../lib/contact";

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-7xl px-5 py-20">
      <h2 className="heading">What we fix</h2>
      <p className="mt-4 max-w-xl text-lg text-mute">Every job is quoted by phone or text before we start.</p>

      <ul className="mt-10 border-t border-line">
        {services.map(({ title, blurb, icon: Icon }) => (
          <li
            key={title}
            className="grid items-center gap-4 border-b border-line py-6 md:grid-cols-[auto_1fr_2fr_auto] md:gap-8"
          >
            <span className="grid h-14 w-14 place-items-center bg-brand text-white">
              <Icon size={28} aria-hidden />
            </span>
            <h3 className="font-display text-3xl font-extrabold">{title}</h3>
            <p className="max-w-md text-lg text-mute">{blurb}</p>
            <a href={telHref} className="font-display text-xl font-bold text-skyblue hover:text-white">
              Call for a quote
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
