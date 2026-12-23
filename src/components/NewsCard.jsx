import Image from "next/image";
import { X } from "lucide-react";

export default function NewsCard({ item }) {
  return (
    <article className="card grid gap-4 border border-zinc-200 p-3 sm:grid-cols-2 lg:gap-6">
      <div className="relative min-h-44 overflow-hidden rounded">
        <Image src={"/images/" + item.photo + ".webp"} alt="" fill sizes="(max-width: 639px) 90vw, 260px" className="object-cover" />
        {item.headline && (
          <div className="absolute inset-0 bg-black/70 p-4 font-serif text-xl font-bold text-amber-100">
            {item.headline}
            <Image src="/images/vishal-profile.webp" alt="" width={80} height={80} className="absolute right-0 bottom-0 h-20 w-20 rounded-tl-full object-cover" />
          </div>
        )}
      </div>

      <div className="flex flex-col items-start gap-3 py-2">
        <span className="rounded bg-brand px-4 py-1.5 text-xs text-white">{item.type}</span>
        <h3 className="text-[15px] font-medium">{item.title}</h3>
        <p className="text-xs font-light text-zinc-600">{item.summary}</p>
        <div className="mt-auto flex w-full items-center justify-between gap-2 text-[11px]">
          <button popoverTarget={item.id} className="hover:text-brand">Read more...</button>
          <span className="text-right font-medium">{item.source}</span>
        </div>
      </div>

      <div popover="auto" id={item.id} className="info-panel">
        <button popoverTarget={item.id} aria-label="Close" className="float-right ml-3"><X /></button>
        <p className="eyebrow">{item.type}</p>
        <h3 className="section-title">{item.title}</h3>
        <p className="my-4 text-sm leading-6">{item.details}</p>
        <a className="text-sm text-brand" href={item.headline ? "https://www.investoxpert.com/blog" : "https://www.investoxpert.com/about-us"}>
          {item.headline ? "Explore the InvestoXpert blog" : "About InvestoXpert"} →
        </a>
      </div>
    </article>
  );
}
