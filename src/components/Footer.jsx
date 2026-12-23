import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-black py-16 text-sm font-light text-zinc-200 lg:py-36 lg:text-base">
      <div className="mx-auto grid w-[92%] max-w-[1280px] gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1.3fr_1fr_0.8fr]">
        <div>
          <Image src="/images/logo.png" alt="InvestoXpert" width={140} height={47} />
          <p className="mt-7 max-w-xs">InvestoXpert is one of the fastest growing companies in real estate offering comprehensive real estate solutions to fulfill myriad requirements of customers.</p>
        </div>
        <div className="flex flex-col gap-3">
          <h2 className="text-lg font-medium text-white">Contact Us</h2>
          <p>3rd Floor, Riana Aurelia, Plot 93–94, Sector 136, Noida, Uttar Pradesh 201305</p>
          <a href="tel:+919880083870">CALL US: 9880083870</a>
          <a href="mailto:info@investoxpert.com">MAIL US: info@investoxpert.com</a>
        </div>
        <nav aria-label="Footer" className="flex flex-col gap-3">
          <h2 className="text-lg font-medium text-white">Quick Links</h2>
          <a href="#home">Home</a>
          <a href="https://www.investoxpert.com/careers">Careers</a>
          <a href="#values">About Us</a>
          <a href="#contact">Contact Us</a>
        </nav>
        <div className="flex flex-col gap-3">
          <h2 className="text-lg font-medium text-white">Resources</h2>
          <a href="https://www.investoxpert.com/privacy-policy">Privacy Policy</a>
          <a href="https://www.investoxpert.com/blog">Blog</a>
        </div>
      </div>
    </footer>
  );
}
