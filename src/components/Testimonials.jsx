"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";

const videos = [
  { id: "NpbmE_gLXus", photo: "story-1.jpg", title: "A family’s first home" },
  { id: "FLYEdaCWw5c", photo: "story-2.jpg", title: "Finding the right property" },
  { id: "9rMSIzerUuA", photo: "story-3.jpg", title: "A home of our own" },
  { id: "qay1_E1o3CE", photo: "story-4.jpg", title: "My buying experience" },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(videos[0]);

  return (
    <section className="section-space bg-[#0c100f] text-white">
      <div className="container-page grid items-center gap-7 lg:grid-cols-[1fr_2.2fr_1.2fr]">
        <div>
          <p className="text-sm font-light">VIDEO TESTIMONIALS</p>
          <h2 className="my-3 text-3xl leading-snug">Their Stories Say It Best</h2>
          <p className="text-sm font-light">Hear from the families and investors who trusted us with one of life’s most important decisions.</p>
          <a className="mt-5 flex items-center gap-2" href="https://www.youtube.com/channel/UC9MgCc65fGMreSCaUzg96lQ" target="_blank" rel="noreferrer">
            <Play className="size-10 rounded-full bg-white/15 p-3" fill="white" /> Watch All Stories
          </a>
        </div>

        <div>
          <a href={"https://www.youtube.com/watch?v=" + current.id} target="_blank" rel="noreferrer"
            className="block overflow-hidden rounded border border-white/30">
            <div className="relative aspect-[2/1] overflow-hidden">
              <Image src={"/images/" + current.photo} alt="" fill sizes="(max-width: 1023px) 90vw, 540px" className="origin-right scale-[1.55] object-cover brightness-65" />
              <span className="absolute inset-0 m-auto grid size-16 place-items-center rounded-full bg-white/25">
                <Play fill="white" />
              </span>
            </div>
            <div className="px-6 py-4">
              <p className="font-medium">{current.title}</p>
              <p className="mt-1 text-xs text-zinc-300">Mera Ghar, Meri Kahani · Watch on YouTube</p>
            </div>
          </a>
          <div className="mt-2 flex justify-center">
            {videos.map(video => (
              <button key={video.id} aria-label={video.title} aria-pressed={current === video} onClick={() => setCurrent(video)} className="p-2">
                <span className={current === video ? "block size-2 rounded-full bg-white" : "block size-2 rounded-full bg-zinc-500"} />
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-3 lg:grid-cols-1">
          {videos.filter(video => video !== current).map(video => (
            <button key={video.id} onClick={() => setCurrent(video)} className="flex items-center gap-3 border border-white/15 text-left hover:border-white">
              <span className="relative size-20 shrink-0 overflow-hidden">
                <Image src={"/images/" + video.photo} alt="" fill sizes="160px" className="scale-150 object-cover object-[88%_center] brightness-75" />
                <Play size={16} fill="white" className="absolute right-2 bottom-2" />
              </span>
              <span className="pr-2 text-sm">{video.title}<small className="mt-1 block text-zinc-400">InvestoXpert</small></span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
