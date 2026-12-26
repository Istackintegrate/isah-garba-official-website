import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { JsonLd, breadcrumbJsonLd, servicesJsonLd } from "@/lib/seo";
import { coreServices } from "@/lib/istack";
import { services, steps, sectors } from "@/lib/content";

export const metadata = {
  alternates: { canonical: "/services" },
  title: "Services · Istack Integrated Solutions Ltd.",
  description: "Websites, custom software, school and organisation systems, data collection, ICT training and tech consulting from Istack in Katsina, Nigeria.",
};

export default function Services() {
  return (
    <>
      <Nav />
      <main className="page">
        <JsonLd data={servicesJsonLd(coreServices)} />
        <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])} />
        <section className="page-hero">
          <div className="container">
            <p className="crumb">
              <a href="/">Home</a> / Services
            </p>
            <h1>Services built around your organisation</h1>
            <p className="page-intro">
              From a website this month to a complete management system this year, we handle the design, build, training
              and support.
            </p>
          </div>
        </section>
        <section className="section">
          <div className="container svc-list">
            {coreServices.map((s, i) => (
              <article key={s.num} className="svc-row">
                <div className="svc-top">
                  <span className="svc-num">{s.num}</span>
                  <span className="svc-cat">{s.cat}</span>
                </div>
                <div>
                  <h2>{services[i]?.title || s.title}</h2>
                  <p>{services[i]?.body || s.body}</p>
                </div>
                <ul className="ticks">
                  {(services[i]?.gets || []).map((g) => (
                    <li key={g}>{g}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
        <section className="section section-soft">
          <div className="container">
            <h2 className="how-title">How we work</h2>
            <p className="how-intro">Four clear steps, so you always know what happens next.</p>
            <ol className="how-steps">
              {steps.map((st, i) => (
                <li key={st.title}>
                  <span className="how-num">{i + 1}</span>
                  <h3>{st.title}</h3>
                  <p>{st.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section className="section">
          <div className="container">
            <h2 className="how-title">Who we work with</h2>
            <ul className="how-sectors">
              {sectors.map((sc) => (
                <li key={sc.name}>
                  <h3>{sc.name}</h3>
                  <p>{sc.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="section section-soft">
          <div className="container cta-band">
            <h2>Not sure which service you need?</h2>
            <p>Tell us what you&apos;re trying to achieve and we&apos;ll recommend the right approach.</p>
            <a href="/partners#request" className="btn btn-cyan">
              Talk to us
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
