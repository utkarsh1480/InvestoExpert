import Image from "next/image";
import { ArrowRight } from "lucide-react";

const cities = [
  { name: "Gurgaon", price: "16,500", photo: "gurgaon" },
  { name: "Noida", price: "6,250", photo: "noida" },
  { name: "Pune", price: "9,200", photo: "pune" },
  { name: "Mumbai", price: "27,000", photo: "mumbai" },
  { name: "Bangalore", price: "11,000", photo: "bangalore" },
];

export default function Cities() {
  return (
    <section className="container-page section-space">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow">Explore Market</p>
          <h2 className="text-[22px] font-medium lg:text-xl">Fastest Growing Real Estate Markets in India</h2>
        </div>
        <p className="max-w-md font-light text-zinc-500">
          Explore high potential cities driving India’s real estate growth and investment returns.
        </p>
      </div>

      <div className="mobile-row grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {cities.map(city => (
          <article className="card" key={city.name}>
            <Image src={"/images/" + city.photo + ".webp"} alt="" width={420} height={240} className="aspect-[1.75] w-full object-cover" />
            <div className="space-y-2 p-3">
              <h3 className="font-medium">{city.name}</h3>
              <p className="text-xs text-zinc-500">Avg. Price <strong className="text-black">₹ {city.price}</strong> / sq. ft.</p>
              <a href={"#office-" + city.photo} className="flex items-center justify-between rounded border border-zinc-200 px-3 py-2 text-xs hover:text-brand">
                Explore {city.name} <ArrowRight size={14} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
