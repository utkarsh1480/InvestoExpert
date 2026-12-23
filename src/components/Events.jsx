"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowRight, Users } from "lucide-react";

const events = [
  { photo: "event1", name: "MAPIC 2025", city: "Mumbai" },
  { photo: "event2", name: "InvestoXpert Property Expo", city: "Noida" },
  { photo: "event3", name: "Dubai Property Expo", city: "Dubai" },
  { photo: "event4", name: "Maha Property Day", city: "Pune" },
];

export default function Events() {
  const [first, setFirst] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const visible = [...events.slice(first), ...events.slice(0, first)];

  return (
    <section className="container-page section-space flex flex-col gap-6 lg:flex-row lg:items-center">
      <div className="lg:w-1/4">
        <p className="eyebrow text-sm">PAST EVENTS</p>
        <h2 className="text-xl font-medium">Meet, Learn &amp; Grow Together</h2>
        <p className="my-3 text-sm font-light">We bring homebuyers, investors, and experts together through events that help you learn, connect, and make better property decisions.</p>
        <button className="action" onClick={() => setShowAll(!showAll)}>
          {showAll ? "Show Highlights" : "View All Events"} <ArrowRight size={16} />
        </button>
      </div>

      <div className={showAll ? "grid flex-1 gap-3 sm:grid-cols-2" : "grid flex-1 grid-cols-2 gap-2 md:grid-cols-[1.8fr_1fr_1fr_1fr]"}>
        {visible.map(event => (
          <article key={event.photo} className="relative flex min-h-48 items-end overflow-hidden rounded-lg bg-black p-3 text-white">
            <Image src={"/images/" + event.photo + ".webp"} alt="" fill sizes="360px" className="object-cover" />
            <div className="absolute inset-0 bg-linear-to-t from-black to-transparent" />
            <div className="relative">
              <h3 className="text-xs font-medium uppercase">{event.name}</h3>
              <p className="mt-2 flex items-center gap-2 text-xs"><Users size={14} /> {event.city}</p>
            </div>
          </article>
        ))}
      </div>
      <button className="round-button self-center" aria-label="Next event" onClick={() => setFirst((first + 1) % events.length)}>
        <ArrowRight />
      </button>
    </section>
  );
}
