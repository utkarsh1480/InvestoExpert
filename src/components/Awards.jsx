import NewsCard from "./NewsCard";

const awards = [
  {
    id: "consultancy", type: "Award", photo: "award1", source: "Economic Times",
    title: "Excellent Iconic Real Estate Consultancy",
    summary: "ET Now Business Conclave & Awards",
    details: "This recognition celebrates the work of our real estate consultants, from understanding a buyer’s needs to coordinating site visits and supporting the purchase.",
  },
  {
    id: "leadership", type: "Award", photo: "award2", source: "Media Coverage",
    title: "Excellence in Real Estate Consultancy (2025)",
    summary: "ET Leadership Excellence Awards (North)",
    details: "The leadership awards highlight the contribution of our advisory teams across North India and their work with first-time buyers and experienced investors.",
  },
  {
    id: "proptech", type: "Award", photo: "award3", source: "Economic Times",
    title: "Emerging Proptech Brand of the Year",
    summary: "ET Young Industry Leaders Awards 2025",
    details: "This category recognises the role of technology in helping buyers discover projects, compare homes and connect with local advisors.",
  },
  {
    id: "advisory", type: "Media Coverage", photo: "award4", source: "Times Realty",
    title: "Excellence in Real Estate Advisory Services (2024)",
    summary: "Times Realty & Infrastructure Conclave",
    details: "This recognition focuses on the support buyers receive throughout the home-buying journey, including project research, paperwork and post-sale assistance.",
  },
];

export default function Awards() {
  return (
    <section className="bg-[#eaf1f6] pt-14 pb-7 lg:pt-24">
      <div className="container-page">
        <p className="eyebrow">AWARD &amp; RECOGNITION</p>
        <h2 className="section-title">A Decade of Trust. A Legacy of Excellence.</h2>
        <p className="description max-w-lg">Our achievements are a reflection of the trust of our clients, the strength of our partnerships, and our commitment to raising industry standards.</p>
        <div className="mobile-row my-6 grid gap-6 lg:grid-cols-2 lg:gap-9">
          {awards.map(award => <NewsCard key={award.id} item={award} />)}
        </div>
        <a className="action w-full shadow-lg" href="https://www.investoxpert.com/about-us">Click Here To View All</a>
      </div>
    </section>
  );
}
