import { MessageSquare, Phone } from "lucide-react";
import { smsHref, telHref } from "../lib/contact";

export default function StickyBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 border-t border-line bg-asphalt md:hidden">
      <a href={telHref} className="btn btn-red !py-4">
        <Phone size={22} aria-hidden /> Call now
      </a>
      <a href={smsHref()} className="btn btn-sky !py-4">
        <MessageSquare size={22} aria-hidden /> Text us
      </a>
    </div>
  );
}
