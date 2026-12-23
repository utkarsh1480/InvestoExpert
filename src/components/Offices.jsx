import Image from "next/image";
import { MapPin, Clock, Phone, Mail, Building2, Users, Handshake } from "lucide-react";

const offices = [
  { city: "Noida HQ", photo: "noida", address: "3rd Floor, Riana Aurelia, Plot 93-94, Sector 136, Noida, Uttar Pradesh 201305" },
  { city: "Gurgaon", photo: "gurgaon", address: "912–915, 9th Floor, JMD Megapolis, Sohna Road, Sector 48, Gurugram, Haryana 122018" },
  { city: "Dubai", photo: "dubai", address: "2107, Conrad Business Towers, World Trade Center Metro Station, Sheikh Zayed Rd, Dubai, UAE" },
  { city: "Mumbai (Thane West)", photo: "mumbai", address: "B 804, 8th Floor, B-Wing, Lodha Supremus, Kolshet Road, Thane West, Maharashtra 400607" },
  { city: "Pune", photo: "pune", address: "8th Floor, Office 810 & 811, Nyati Emporious, Baner, Pune, Maharashtra 411045" },
  { city: "Bangalore", photo: "bangalore", address: "307, Joy Life, 1st and 2nd Floor, 3rd Block, HRBR Layout, Bengaluru, Karnataka 560043" },
  { city: "Hyderabad", photo: "hyderabad", address: "Manjeera Trinity Corporate, 206, JNTU-Hitech City Road, KPHB 3rd Phase, Kukatpally, Telangana 500072" },
  { city: "Kolkata", photo: "kolkata", address: "Mani Casadona, Unit 5WS2E, 5th Floor, Plot II F/04, Action Area II-F, Newtown, Kolkata 700156" },
];

const stats = [
  { icon: Building2, value: "8", label: "Experience Centres", detail: "Across India’s key markets" },
  { icon: Users, value: "200+", label: "Investment Advisors", detail: "Certified real estate experts" },
  { icon: Handshake, value: "5,000+", label: "Client Meetings", detail: "Successful consultations" },
  { icon: MapPin, value: "", label: "Pan India Presence", detail: "Strong footprint. Local expertise. National reach." },
];

export default function Offices() {
  return (
    <section id="offices" className="container-page section-space">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="eyebrow">OUR PRESENCE</p>
          <h2 className="text-[22px] font-medium">Across Cities. United by Expertise.</h2>
        </div>
        <p className="description max-w-xl">Our growing presence across India allows us to deliver local market insights and personalized support wherever your real estate journey takes you.</p>
      </div>

      <div className="mobile-row grid gap-x-3 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
        {offices.map(office => (
          <article className="card scroll-mt-8 target:ring-2 target:ring-brand" id={"office-" + office.photo} key={office.city}>
            <div className="relative">
              <Image src={"/images/" + office.photo + ".webp"} width={540} height={320} alt="" className="aspect-[1.7] w-full object-cover" />
              <span className="absolute top-3 left-3 rounded bg-brand px-4 py-2 text-xs text-white">
                {office.city === "Noida HQ" ? "Head Office" : "Experience Centre"}
              </span>
            </div>

            <div className="space-y-4 p-3">
              <h3 className="text-lg font-medium">{office.city}</h3>
              <address className="space-y-3 text-xs font-light text-zinc-700 not-italic">
                <p className="flex min-h-16 gap-3"><MapPin size={15} className="shrink-0" />{office.address}</p>
                <p className="flex gap-3"><Clock size={15} />Mon – Fri 9:30 AM – 6:30 PM</p>
                <a className="flex gap-3" href="tel:+919880083870"><Phone size={15} />+91 98800 83870</a>
                <a className="flex gap-3" href="mailto:info@investoxpert.com"><Mail size={15} />info@investoxpert.com</a>
              </address>
              <div className="grid grid-cols-2 gap-2 text-center text-[11px]">
                <a className="rounded border border-zinc-200 py-2 hover:border-brand" target="_blank" rel="noreferrer"
                  href={"https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(office.address)}>
                  View On Maps
                </a>
                <a className="rounded bg-brand py-2 text-white hover:bg-rose-800"
                  href={"mailto:info@investoxpert.com?subject=" + encodeURIComponent("Appointment at " + office.city)}>
                  Book Appointment
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-6 grid gap-y-6 rounded-xl bg-linear-to-r from-[#170307] via-[#770424] to-[#170307] py-8 text-white sm:grid-cols-2 lg:grid-cols-4 lg:divide-x">
        {stats.map(stat => (
          <div key={stat.label} className="flex items-center gap-4 px-5">
            <stat.icon size={42} className="shrink-0" />
            <div>
              <p className="text-3xl">{stat.value}</p>
              <p className="text-sm">{stat.label}</p>
              <p className="text-[11px] font-light">{stat.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
