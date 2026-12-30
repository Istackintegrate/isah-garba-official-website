import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { JsonLd, breadcrumbJsonLd } from "@/lib/seo";
import Label from "../components/Label";
import PartnerWizard from "../components/PartnerWizard";
import { network } from "@/lib/istack";
import { person } from "@/lib/content";
import { listPublicPartners } from "@/lib/partner";

export const revalidate = 300;

export const metadata = {
  alternates: { canonical: "/partners" },
  title: "Partners · Istack Integrated Solutions Ltd.",
  description: "Partner with Istack Integrated Solutions on websites, software, data and digital projects across Nigeria.",
};

export default async function Partners() {
  const approved = await listPublicPartners().catch(() => []);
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
              <a key={n.name} href={n.url} target="_blank" rel="noopener noreferrer" className="partner-tile" aria-label={`Visit ${n.name}`}>
                <img src={n.logo} alt={`${n.name} logo`} width={n.w} height={n.h} loading="lazy" />
                <span>{n.name}</span>
              </a>
            ))}
            {approved.map((a) => {
              const name = a.publicName || a.organisation;
              return (
                <div key={a.id} className="partner-tile">
                  {a.logoType ? (
                    <img src={`/api/partner/logo/${a.id}`} alt={`${name} logo`} loading="lazy" style={{ height: 80, width: 80, borderRadius: 18, objectFit: "cover" }} />
                  ) : (
                    <b className="partner-initials" aria-hidden="true">{name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()}</b>
                  )}
                  <span>{name}</span>
                </div>
              );
            })}
          </div>
        </section>
        <section id="request" className="section section-soft">
          <div className="container">
            <div className="pw-intro">
              <Label>Become a partner</Label>
              <h2>Request a partnership</h2>
              <p className="lead">
                Four short steps, about two minutes. Isah reads every request himself and approves it personally. You get a reference code and a private page to follow your request, and no WhatsApp message is needed.
              </p>
            </div>
            <PartnerWizard email={person.email} whatsapp={person.whatsappNumber} />
            <p className="pw-alt">
              Prefer to talk first? <a href={person.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp {person.phone}</a> or <a href={`mailto:${person.email}`}>{person.email}</a>.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
