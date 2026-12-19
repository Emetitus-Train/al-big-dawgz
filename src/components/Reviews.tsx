import { Star } from "lucide-react";
import { reviewList } from "../lib/content";

export default function Reviews() {
  return (
    <section id="reviews" className="mx-auto max-w-7xl px-5 py-20">
      <h2 className="heading">What customers say</h2>
      <div className={`mt-10 grid gap-6 ${reviewList.length === 1 ? "max-w-3xl" : "md:grid-cols-3"}`}>
        {reviewList.map((r, i) => (
          <figure key={i} className="border-l-4 border-skyblue bg-panel p-6">
            {r.rating ? (
              <div className="flex gap-1 text-skyblue" role="img" aria-label={`${r.rating} out of 5 stars`}>
                {Array.from({ length: r.rating }, (_, n) => (
                  <Star key={n} size={20} fill="currentColor" />
                ))}
              </div>
            ) : null}
            <blockquote className="mt-3 text-lg leading-relaxed">{r.text}</blockquote>
            <figcaption className="mt-4 font-display text-xl font-bold text-mute">{r.name}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
