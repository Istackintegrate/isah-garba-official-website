import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { JsonLd, breadcrumbJsonLd } from "@/lib/seo";
import Label from "../components/Label";
import HireForm from "../components/HireForm";
import { network } from "@/lib/istack";
import { person, hireOptions } from "@/lib/content";

export const metadata = {
  alternates: { canonical: "/partners" },
  title: "Partners · Istack Integrated Solutions Ltd.",
  description: "Partner with Istack Integrated Solutions on websites, software, data and digital projects across Nigeria.",
};

const partnerOptions = {
  ...hireOptions,
  services: ["Partnership", ...hireOptions.services],
};

export default function Partners() {
  return (
    <>
      <Nav />
      <main className="page">
        <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Partners", path: "/partners" }])} />
        <section className="page-hero">
          <div className="container">
            <p className="crumb">
              <a href="/">Home</a> / Partners
            </p>
            <h1>Our partners and network</h1>
            <p className="page-intro">
              We work with organisations that want dependable technology: companies, schools, hubs and development
              programmes. These are organisations our team works with and has worked with.
            </p>
          </div>
        </section>
        <section className="section section-tight">
          <div className="container partner-grid">
            {network.map((n) => (
              <div key={n.name} className="partner-tile">
                <img src={n.logo} alt={`${n.name} logo`} width={n.w} height={n.h} loading="lazy" />
                <span>{n.name}</span>
              </div>
            ))}
          </div>
        </section>
        <section id="request" className="section section-soft">
          <div className="container request-grid">
            <div>
              <Label>Become a partner</Label>
              <h2>Request a partnership</h2>
              <p className="lead">
                Tell us about your organisation and what you have in mind. We reply within one working day.
              </p>
              <div className="contact-lines">
                <a href={person.whatsapp} target="_blank" rel="noopener noreferrer">
                  <span>WhatsApp</span>
                  {person.phone}
                </a>
                <a href={`mailto:${person.email}`}>
                  <span>Email</span>
                  {person.email}
                </a>
              </div>
            </div>
            <HireForm options={partnerOptions} email={person.email} whatsapp={person.whatsappNumber} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
