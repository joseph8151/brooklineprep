import { FileText, Puzzle, RefreshCw, ShieldCheck } from "lucide-react";
import { whyBrookline } from "@/content/common";

const icons = { ShieldCheck, Puzzle, FileText, RefreshCw };
const tints = ["bg-sky", "bg-butter", "bg-blush", "bg-cream"];

export default function WhyGrid() {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {whyBrookline.map((w, i) => {
        const Icon = icons[w.icon];
        return (
          <li key={w.title} className="card reveal relative p-6 md:p-7">
            <div className="flex items-center justify-between">
              <span className={`flex size-12 items-center justify-center rounded-2xl text-navy ${tints[i % tints.length]}`}>
                <Icon aria-hidden="true" className="size-6" />
              </span>
              <span aria-hidden="true" className="font-display text-3xl font-semibold text-gold">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <h3 className="mt-5 text-lg font-bold text-navy">{w.title}</h3>
            <p className="mt-2 text-[15px] text-muted">{w.body}</p>
          </li>
        );
      })}
    </ul>
  );
}
