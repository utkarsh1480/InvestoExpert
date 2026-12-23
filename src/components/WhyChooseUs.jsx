import { ShieldCheck, IndianRupee, TrendingUp, Handshake } from "lucide-react";

const reasons = [
  { title: "Verified Network", icon: ShieldCheck, color: "bg-pink-100 text-brand", text: "We only partner with trusted, Grade A developers, so you can choose from reliable residential and commercial projects." },
  { title: "Strategic Advisory", icon: IndianRupee, color: "bg-green-100 text-green-700", text: "We give personalized guidance for your goals so that you can identify opportunities that align with your investment plans." },
  { title: "Research-Led Insights", icon: TrendingUp, color: "bg-sky-100 text-sky-700", text: "Our recommendations are backed by market research, data analysis, and local expertise to support smarter investment guidance." },
  { title: "End-to-End Assistance", icon: Handshake, color: "bg-orange-100 text-orange-600", text: "From property selection to post-sales support, we stay with you throughout your investment journey." },
];

export default function WhyChooseUs() {
  return (
    <section className="section-space bg-[#f0efee]">
      <div className="container-page grid gap-8 lg:grid-cols-[1fr_2.6fr]">
        <div>
          <p className="eyebrow text-xs">WHY INVESTOXPERT</p>
          <h2 className="text-2xl font-medium">Why Thousands Trust InvestoXpert</h2>
          <p className="my-3 max-w-xs text-sm font-light">Backed by market expertise, trusted partnerships, and a client-first approach, we help investors make informed real estate decisions with confidence.</p>
          <a className="text-sm font-medium" href="#values">Know more about us <span className="text-brand">→</span></a>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {reasons.map(reason => (
            <article key={reason.title} className="rounded bg-white p-4 shadow-md">
              <div className={"grid size-12 place-items-center rounded-full " + reason.color}>
                <reason.icon />
              </div>
              <h3 className="my-3 text-[13px] font-medium">{reason.title}</h3>
              <p className="text-[13px] leading-5 font-light">{reason.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
