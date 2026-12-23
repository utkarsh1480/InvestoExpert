import Image from "next/image";
import { ShieldCheck, ClipboardCheck, Handshake, Trophy } from "lucide-react";

const values = [
  { title: "Integrity", icon: ShieldCheck, text: "We believe every relationship begins with trust. That’s why transparency guides every recommendation we make." },
  { title: "Accountability", icon: ClipboardCheck, text: "We take responsibility for outcomes, approaching every challenge with initiative and a solutions-first mindset." },
  { title: "Client Commitment", icon: Handshake, text: "Our clients always come first. We listen carefully, understand their needs, and act with their best interests in mind." },
  { title: "Excellence", icon: Trophy, text: "We continuously raise our standards and strive for exceptional execution in everything we do." },
];

export default function Values() {
  return (
    <section id="values" className="container-page pt-12 pb-14">
      <div className="grid gap-5 md:grid-cols-[2fr_3fr]">
        <div className="pt-4 pl-3">
          <h2 className="text-3xl font-medium lg:text-[42px]">What We Stand For</h2>
          <hr className="my-4 w-12 border-black" />
          <p className="text-lg font-light">Guiding every interaction, every relationship, every outcome.</p>
        </div>
        <Image src="/images/team.webp" width={640} height={460} alt="Illustration of the real estate team" className="w-full object-cover brightness-90" />
      </div>
      <div className="card relative grid gap-y-8 bg-[#fffbf8] py-8 text-center sm:grid-cols-2 md:-mt-16 md:w-[96%] lg:grid-cols-4 lg:divide-x lg:divide-zinc-400">
        {values.map(value => (
          <article key={value.title} className="px-7">
            <value.icon className="mx-auto size-14" strokeWidth={2.5} />
            <h3 className="my-4 font-medium uppercase">{value.title}</h3>
            <p className="text-sm font-light">{value.text}</p>
            <hr className="mx-auto mt-5 w-12" />
          </article>
        ))}
      </div>
    </section>
  );
}
