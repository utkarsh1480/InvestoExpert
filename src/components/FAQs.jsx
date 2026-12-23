import Image from "next/image";
import { CalendarDays, Phone, Plus, CircleHelp } from "lucide-react";

const questions = [
  { question: "How does InvestoXpert help me choose the right property?", answer: "An advisor can help you shortlist homes by budget, preferred location and move-in date, then arrange site visits." },
  { question: "Do you charge any fees for consultation?", answer: "The initial consultation is free. Ask your advisor about any additional services before booking." },
  { question: "Can I get expert guidance for NRI investments?", answer: "Yes. Contact the team with your preferred city and time zone to arrange a conversation about buying from abroad." },
  { question: "How do I schedule a site visit or consultation?", answer: "Use Book Appointment on an office card to email your preferred date, or call the team to arrange a visit." },
  { question: "What documents are required to book a property?", answer: "Requirements vary by project. Ask your advisor for the developer’s document checklist before your appointment." },
];

export default function FAQs() {
  return (
    <section id="contact" className="mx-auto max-w-[1440px] pb-12">
      <div className="grid items-center lg:grid-cols-[53%_47%]">
        <div className="px-[6%] py-12 lg:pl-20">
          <p className="eyebrow text-sm">— &nbsp; FREQUENTLY ASKED QUESTIONS</p>
          <h2 className="my-6 text-3xl leading-tight font-medium xl:text-[46px]">
            Every Great Investment Starts With <span className="text-brand">A Conversation</span>
          </h2>
          <p className="font-light leading-7">Whether you’re buying your first home or expanding your portfolio, connect with our advisors to discover opportunities aligned with your goals.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="mailto:info@investoxpert.com?subject=Free%20consultation" className="action">
              <CalendarDays size={17} /> Schedule a free consultation
            </a>
            <a href="tel:+919880083870" className="action bg-zinc-600!"><Phone size={17} /> Talk to an advisor</a>
          </div>
        </div>
        <Image src="/images/advisor.webp" alt="Homebuyers meeting an advisor" width={660} height={480} className="h-full w-full object-cover brightness-60" />
      </div>

      <div className="mx-auto grid w-[90%] max-w-[1220px] gap-7 bg-[#faf8f9] p-6 lg:grid-cols-[1fr_2fr]">
        <div className="flex items-center gap-5 lg:border-r lg:border-zinc-300 lg:pr-5">
          <CircleHelp className="size-16 shrink-0 text-brand lg:size-24" strokeWidth={1} />
          <div>
            <h3 className="text-xl font-medium">Still have questions?</h3>
            <p className="my-3 text-sm font-light">Explore answers to common queries from investors like you.</p>
            <a className="text-sm text-brand" href="https://www.investoxpert.com/about-us">View all FAQs →</a>
          </div>
        </div>
        <div className="divide-y divide-zinc-300">
          {questions.map(item => (
            <details key={item.question} className="group py-2">
              <summary className="flex cursor-pointer items-center justify-between gap-4 text-sm md:text-base">
                {item.question} <Plus size={16} className="shrink-0 text-brand group-open:rotate-45" />
              </summary>
              <p className="description">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
