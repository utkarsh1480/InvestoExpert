export default function Consultation() {
  return (
    <section id="consultation" className="bg-[url('/images/contact-us.webp')] bg-cover bg-center text-white">
      <div className="bg-linear-to-r from-black/85 to-black/20 px-[5%] py-20 lg:py-32">
        <div className="mx-auto max-w-[930px]">
          <p className="text-lg font-light uppercase lg:text-2xl">Your journey starts here</p>
          <h2 className="mt-3 text-3xl font-medium lg:text-[40px]">Schedule a Free Consultation</h2>
          <p className="mt-4 max-w-xl text-sm leading-6 font-light">
            A home is more than just a place, it’s where your story begins. We’re here to listen, guide, and make your dream a reality, step by step.
          </p>
          <a href="#contact" className="action mt-9">Contact Us</a>
        </div>
      </div>
    </section>
  );
}
