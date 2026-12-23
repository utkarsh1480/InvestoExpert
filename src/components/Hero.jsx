import Image from "next/image";
import SearchBar from "./SearchBar";

export default function Hero() {
  return (
    <section className="relative bg-black text-white">
      <div className="hero-photo">
        <Image
          src="/images/family.webp"
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-cover object-[75%_top]"
        />
        <div className="hero-shade" />
      </div>

      <div className="hero-content relative mx-auto">
        <p className="text-[13px] font-medium uppercase sm:text-lg lg:text-[2vw] xl:text-[28px]">
          Trusted by 10,000+ property buyers
        </p>

        <h1 className="mt-3 font-bold">
          <span className="block text-[clamp(60px,7vw,100px)] leading-[0.88]">
            India’s
          </span>
          <span className="block text-[clamp(21px,2.25vw,32px)] leading-tight">
            <span className="text-brand">#1</span> Real Estate Partner
          </span>
        </h1>

        <p className="mt-5 max-w-[480px] text-sm leading-relaxed font-light md:w-[47%] md:text-base lg:text-lg xl:text-xl xl:leading-8">
          We don&apos;t just help you find a property. From identifying high-potential
          opportunities to supporting you beyond the purchase, InvestoXpert brings
          the expertise needed to help you invest with confidence all across India.
        </p>

        <SearchBar />
      </div>
    </section>
  );
}
