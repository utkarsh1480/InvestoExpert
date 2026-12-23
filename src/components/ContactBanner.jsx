import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function ContactBanner() {
  return (
    <section className="section-space bg-[#e8e8e8]">
      <div className="container-page flex flex-col items-center gap-8 md:flex-row">
        <div className="flex-1">
          <h2 className="text-3xl leading-snug font-medium lg:text-[52px]">Your Dream Home Is Just One Connection Away</h2>
          <p className="my-6 leading-8 lg:text-xl">A personalized experience, expert guidance, and the right opportunities, all connected to help you invest with confidence.</p>
          <a className="action" href="#contact">Connect With Us Now <ArrowRight size={18} /></a>
        </div>
        <Image src="/images/connect.webp" width={378} height={248} alt="Family holding a model house" className="w-full max-w-96 mix-blend-multiply contrast-125 brightness-110 md:w-1/3" />
      </div>
    </section>
  );
}
