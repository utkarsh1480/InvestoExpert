import Image from "next/image";
import { ArrowRight, X } from "lucide-react";

export default function ProjectCard({ project }) {
  const photo = "/images/" + project.id + ".webp";

  return (
    <article className="card group flex flex-col">
      <div className="relative">
        <Image src={photo} alt={project.name} width={378} height={248} className="aspect-[2/1] w-full object-cover" />
        <span className="absolute top-2 left-3 rounded bg-white px-3 py-1 text-xs">{project.tag}</span>
        <strong className="absolute bottom-0 left-3 rounded-t bg-white px-2 pt-1 text-sm text-blue-900">
          {project.builder}
        </strong>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="font-medium">{project.name}</h3>
        <p className="text-xs text-zinc-500">{project.location}</p>
        <p className="font-medium">{project.price}* <span className="text-xs font-light">Onwards</span></p>
        <p className="text-xs text-zinc-600">{project.size}</p>
        <div className="flex flex-wrap items-center justify-between gap-1 text-[10px]">
          <span>{project.possession === "Ready to move" ? "Ready to move" : "Possession " + project.possession}</span>
          <span className="rounded-full border border-green-700 px-2 py-0.5 text-green-800">
            Investment Score {project.score}
          </span>
        </div>
        <button popoverTarget={project.id} className="mt-auto flex w-full items-center justify-between rounded bg-zinc-500 px-3 py-2 text-xs text-white group-first:bg-brand hover:bg-brand">
          View Details <ArrowRight size={16} />
        </button>
      </div>

      <div popover="auto" id={project.id} className="info-panel">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-xl font-medium">{project.name}</h3>
          <button popoverTarget={project.id} aria-label="Close project details"><X /></button>
        </div>
        <Image src={photo} width={378} height={248} alt="" className="w-full rounded" />
        <p className="mt-4">{project.builder} · {project.location}</p>
        <p className="description">{project.size} · {project.price} onwards · {project.possession}</p>
        <p className="description">Illustrative listing. Confirm availability and pricing with an advisor.</p>
        <a href="tel:+919880083870" className="action mt-4">Contact an advisor</a>
      </div>
    </article>
  );
}
