import Image from "next/image";
import { Search, UserRound, MapPinned, HandCoins, Handshake, Headset } from "lucide-react";

const steps = [
  { title: "Select Property", subtitle: "Find Your Perfect Match", text: "Browse verified properties and choose the one that fits your needs and budget.", icon: Search, photo: "step-6" },
  { title: "Meet Our Expert", subtitle: "Guidance Every Step Of The Way", text: "Get expert advice to help you make the right decision with confidence.", icon: UserRound, photo: "step-5" },
  { title: "Visit Property", subtitle: "See It For Yourself", text: "Schedule a visit and experience the property firsthand before making your choice.", icon: MapPinned, photo: "step-4" },
  { title: "Loan Assistance", subtitle: "Easy Financing Options", text: "We help you find the right home loan and guide you through the process.", icon: HandCoins, photo: "step-2" },
  { title: "Book Your Home", subtitle: "Make It Yours", text: "Complete the paperwork with our support and book your new home.", icon: Handshake, photo: "step-3" },
  { title: "Customer Support", subtitle: "We’re Here For You", text: "Even after your purchase, we’re here to help with any questions or assistance you need.", icon: Headset, photo: "step-1" },
];

export default function BuyingJourney() {
  return (
    <section className="container-page py-10">
      <div className="grid bg-[#040b0f] text-white md:grid-cols-2">
        <div className="p-7 lg:p-12">
          <p className="mb-5 inline-block border-b border-brand pb-1 text-sm text-rose-400">OUR INVESTMENT JOURNEY</p>
          <h2 className="text-3xl leading-snug font-medium lg:text-[40px]">Buy Your Dream Home with Confidence</h2>
          <p className="mt-5 font-light text-gray-300">Finding the right home doesn’t have to be complicated. Our team guides you from property search to home ownership.</p>
        </div>
        <Image src="/images/journey.webp" width={560} height={360} alt="A couple discussing a model home with an advisor" className="h-full w-full object-cover" />
      </div>

      <div className="mx-auto my-9 max-w-md text-center">
        <h3 className="inline-block border-b border-brand pb-2">OUR COMMITMENT. YOUR GROWTH.</h3>
        <p className="mt-4 text-sm">Our experts guide you through every stage with clear advice, honest support, and complete transparency.</p>
      </div>

      <ol className="journey mx-auto max-w-[1040px] space-y-10 md:space-y-6">
        {steps.map((step, index) => (
          <li key={step.title} className="relative grid items-center gap-5 md:grid-cols-2 md:gap-20">
            <Image src={"/images/" + step.photo + ".webp"} alt="" width={480} height={240} className="aspect-[2/1] w-full rounded-lg object-cover" />
            <div className="step-info flex items-start gap-4">
              <span className="text-2xl lg:text-4xl">0{index + 1}</span>
              <div className="flex-1">
                <h3 className="text-xl lg:text-2xl">{step.title}</h3>
                <hr className="my-3 w-7" />
                <p className="text-sm font-medium">{step.subtitle}</p>
                <p className="mt-2 text-xs leading-5">{step.text}</p>
              </div>
              <span className="grid size-14 place-items-center rounded-full bg-rose-100 text-brand lg:size-24">
                <step.icon className="size-7 lg:size-12" />
              </span>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
