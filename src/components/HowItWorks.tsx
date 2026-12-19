const steps = [
  { title: "Call or text", text: "Tell us the year, make and model, and what's going wrong." },
  { title: "We drive to you", text: "We come to your location in our service area, any hour of the day." },
  { title: "Quote, then repair", text: "You get a quote first. Once you say yes, we fix it where it sits." },
];

export default function HowItWorks() {
  return (
    <section className="bg-skyblue text-asphalt">
      <div className="mx-auto max-w-7xl px-5 py-20">
        <h2 className="heading">How it works</h2>
        <ol className="mt-10 grid gap-10 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="border-t-4 border-brand pt-5">
              <span className="font-display text-6xl font-black text-brand">{i + 1}</span>
              <h3 className="mt-2 font-display text-3xl font-extrabold">{s.title}</h3>
              <p className="mt-2 max-w-sm text-lg text-asphalt/80">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
