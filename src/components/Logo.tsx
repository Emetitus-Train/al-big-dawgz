import { site } from "../data/site";

export default function Logo() {
  if (site.logoSrc) {
    return (
      <span className="flex items-center gap-3">
        <img src={site.logoSrc} alt="" className="h-11 w-auto border border-line" />
        <span className="font-display text-2xl font-black leading-none tracking-wide">{site.name}</span>
      </span>
    );
  }
  return (
    <span className="flex items-center gap-3">
      <span className="grid h-10 w-10 place-items-center bg-brand font-display text-xl font-black text-white">AB</span>
      <span className="font-display text-2xl font-black leading-none tracking-wide">{site.name}</span>
    </span>
  );
}
