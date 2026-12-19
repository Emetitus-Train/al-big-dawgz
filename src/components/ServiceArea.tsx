import { counties } from "../data/site";
import { telHref } from "../lib/contact";

export default function ServiceArea() {
  return (
    <section id="area" className="mx-auto max-w-7xl px-5 py-20">
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="heading">Where we drive</h2>
          <p className="mt-4 max-w-md text-lg text-mute">
            We work in Duval County and the counties around it. Not sure if you're in range?{" "}
            <a href={telHref} className="font-semibold text-skyblue underline underline-offset-4">
              Call and ask.
            </a>
          </p>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {counties.map((c) => (
            <li
              key={c.name}
              className={`border-l-4 px-5 py-4 ${c.note ? "border-brand bg-brand/15 sm:col-span-2" : "border-skyblue bg-panel"}`}
            >
              <span className="font-display text-3xl font-extrabold">{c.name} County</span>
              {c.note && <span className="ml-3 text-base text-mute">{c.note}</span>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
