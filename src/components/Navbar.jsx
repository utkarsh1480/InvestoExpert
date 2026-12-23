import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="absolute top-0 z-10 w-full">
      <nav className="mx-auto flex items-center justify-between px-5 py-4 md:px-[4%] md:py-7 xl:px-[7%]">
        <Link href="/" className="w-26 md:w-32 lg:w-35" aria-label="InvestoXpert home">
          <Image
            src="/images/logo.png"
            alt="InvestoXpert"
            width={1272}
            height={424}
            className="w-full"
          />
          <span className="block pl-[34%] font-serif text-[8px] leading-tight whitespace-nowrap italic text-white md:text-[10px]">
            Redefining Realty
          </span>
        </Link>

        <a
          href="tel:+919880083870"
          className="rounded-full bg-white px-5 py-3 text-sm text-black hover:bg-gray-100 md:px-5 md:py-4 lg:px-8 lg:py-6 lg:text-base"
        >
          Contact Us
        </a>
      </nav>
    </header>
  );
}
