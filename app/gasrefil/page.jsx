import Image from "next/image";
import GasNav from "./GasNav";
import { GasMark } from "./GasLogo";
import NewsletterForm from "../components/NewsletterForm";
import { FlowMark } from "../components/Logo";
import GasBg from "../components/GasBg";
import GasScene from "../components/GasScene";
import { person } from "@/lib/content";
import { founder, coreServices } from "@/lib/istack";

const ISTACK = "https://istackintegrated.com";

export const metadata = {
  title: "GasRefil · Never run out of cooking gas again",
  description:
    "GasRefil is smart cooking-gas delivery for Nigerian homes and businesses: track your gas level, get low-gas alerts and order a refill to your door with one tap. Built by Istack Integrated Solutions Ltd.",
  openGraph: {
    title: "GasRefil · Never run out of cooking gas again",
    description: "Smart gas-level monitoring, low-gas alerts and doorstep refills. Built by Istack Integrated Solutions Ltd.",
    type: "website",
    images: [{ url: "https://gasrefil.ng/og-gasrefil.png", width: 1200, height: 630, alt: "GasRefil" }],
  },
  twitter: { card: "summary_large_image", images: ["https://gasrefil.ng/og-gasrefil.png"] },
  icons: { icon: "/gasrefil-icon.svg" },
  alternates: { canonical: "https://gasrefil.ng" },
};

const features = [
  ["Smart gas-level monitoring", "See how much gas is left and when you'll likely need a refill, so you can plan instead of guess."],
  ["Low-gas alerts", "Get a reminder before your cylinder runs low, not when the pot is already on the fire."],
  ["One-tap ordering", "Order a refill in seconds and choose a delivery time that suits you."],
  ["Verified delivery agents", "Verified agents bring your cylinder to your doorstep with live tracking, plus an express option for emergencies."],
  ["Flexible, secure payments", "Pay from your wallet, by card or by bank transfer, with every payment encrypted."],
  ["Auto-refill subscriptions", "Set it once and refills happen on schedule, with savings for regular customers."],
];

const steps = [
  ["Sign up and add your cylinder", "Create an account and register your cylinder size and details."],
  ["Monitor your gas level", "Track usage and receive an alert when it's time to refill."],
  ["Order with one tap", "Place your refill order instantly and pick a delivery slot."],
  ["Doorstep delivery", "A verified agent delivers your gas safely to your door."],
];

const audiences = [
  ["Homes and families", "No more surprise outages in the middle of cooking."],
  ["Restaurants and food businesses", "Keep kitchens running with alerts and scheduled refills."],
  ["Gas retailers (merchants)", "Receive orders, manage stock and reach more customers from a merchant dashboard."],
  ["Delivery agents", "Get delivery jobs, follow routes and track earnings from a driver dashboard."],
];

export default function GasRefilSite() {
  return (
    <div className="g">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "GasRefil",
            url: "https://gasrefil.ng",
            description: "Smart cooking-gas delivery for Nigerian homes and businesses.",
            founder: { "@type": "Person", name: "Isah Garba Isah", alternateName: "Isah Garba", url: `${ISTACK}/isah` },
            parentOrganization: { "@type": "Organization", name: "Istack Integrated Solutions Ltd.", url: ISTACK },
          }),
        }}
      />
      <GasNav />
      <main id="top">
        {/* HERO */}
        <section className="g-hero">
          <GasBg />
          <div className="container g-hero-grid">
            <div>
              <p className="g-pill"><span className="g-dot" /> Smart gas delivery for Nigeria</p>
              <h1>Never run out of cooking gas again</h1>
              <p className="g-lead">
                GasRefil tracks your gas level, alerts you before it runs out and delivers a refill to your doorstep
                with one tap. Made for Nigerian homes, restaurants and gas retailers.
              </p>
              <div className="g-cta">
                <a href="#waitlist" className="g-btn">Get early access</a>
                <a href="#how" className="g-btn g-btn-ghost">See how it works</a>
              </div>
              <p className="g-built">
                <FlowMark size={20} tones={["#34d399", "#059669", "#065f46"]} />
                <span>
                  Built by <a href="#istack">Istack Integrated Solutions Ltd.</a>
                </span>
              </p>
            </div>
            <div className="g-visual" aria-hidden="true">
              <span className="g-chip gc-1"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3c3 4 6 6.5 6 11a6 6 0 0 1-12 0c0-2 1-3.500 2-5 .5 1.500 1.500 2.500 2.500 3C11 9.500 11 6 12 3z"/></svg></span>
              <span className="g-chip gc-2"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="7" y="7" width="10" height="14" rx="4"/><path d="M10 7V4h4v3"/></svg></span>
              <span className="g-chip gc-3"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 17V6h11v11M14 9h4l3 4v4h-7M3 17h2m10 0h2"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg></span>
              <span className="g-chip gc-4"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h14M8 8h4M15 10h2a2 2 0 0 1 2 2v5a1.500 1.500 0 0 0 3 0V9l-3-3"/></svg></span>
              <div className="g-phone">
                <div className="g-phone-top">
                  <GasMark size={28} />
                  <span>My cylinder · 12.5 kg</span>
                </div>
                <div className="g-gauge">
                  <svg viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="48" fill="none" stroke="#e7f5ef" strokeWidth="12" />
                    <circle cx="60" cy="60" r="48" fill="none" stroke="#10b981" strokeWidth="12" strokeDasharray="60 302" strokeLinecap="round" transform="rotate(-90 60 60)" />
                  </svg>
                  <div>
                    <strong>20%</strong>
                    <span>about 3 days left</span>
                  </div>
                </div>
                <p className="g-alert">Low gas: time to refill</p>
                <span className="g-order">Order refill</span>
                <div className="g-track">
                  <span className="g-track-dot" />
                  <div>
                    <strong>Agent on the way</strong>
                    <span>Arriving in about 25 minutes</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <GasScene />
        </section>

        {/* PROBLEM */}
        <section className="g-section">
          <div className="container g-problem">
            <h2>Running out of gas shouldn&apos;t stop your day</h2>
            <p>
              Most people only find out the cylinder is empty when the flame dies. Then comes the trip to the refill
              station, the queue and the wait. GasRefil turns that into a quick tap, with a warning in advance.
            </p>
          </div>
        </section>

        {/* HOW */}
        <section id="how" className="g-section g-soft">
          <div className="container">
            <p className="g-kicker">How it works</p>
            <h2 className="g-h2">Four simple steps</h2>
            <ol className="g-steps">
              {steps.map(([t, b], i) => (
                <li key={t}>
                  <span className="g-step-num">{i + 1}</span>
                  <h3>{t}</h3>
                  <p>{b}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* FEATURES */}
        <section id="features" className="g-section">
          <div className="container">
            <p className="g-kicker">Features</p>
            <h2 className="g-h2">From monitoring to delivery, it&apos;s all in one app</h2>
            <div className="g-features">
              {features.map(([t, b]) => (
                <article key={t} className="g-feature">
                  <span className="g-feature-icon" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 20 20"><path d="M5 10.5l3 3 7-7" fill="none" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </span>
                  <h3>{t}</h3>
                  <p>{b}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* BUSINESS */}
        <section id="business" className="g-section g-soft">
          <div className="container">
            <p className="g-kicker">Who it&apos;s for</p>
            <h2 className="g-h2">One platform for everyone in the gas chain</h2>
            <div className="g-audiences">
              {audiences.map(([t, b]) => (
                <div key={t} className="g-aud">
                  <h3>{t}</h3>
                  <p>{b}</p>
                </div>
              ))}
            </div>
            <p className="g-partner">
              Are you a gas retailer or delivery agent?{" "}
              <a href={person.whatsapp} target="_blank" rel="noopener noreferrer">Talk to us about partnering</a>.
            </p>
          </div>
        </section>

        {/* FOUNDER */}
        <section id="founder" className="g-section">
          <div className="container g-founder">
            <div className="g-founder-photo">
              <Image src={person.photo} alt={`${founder.name}, founder of GasRefil`} width={640} height={640} sizes="(max-width: 900px) 70vw, 340px" />
            </div>
            <div>
              <p className="g-kicker">Meet the founder</p>
              <h2 className="g-h2">{founder.name}</h2>
              <p className="g-role">Founder of GasRefil · Founder &amp; CEO, Istack Integrated Solutions Ltd.</p>
              <p className="g-bio">{founder.bio}</p>
              <p className="g-bio">
                He started GasRefil to solve a problem almost every Nigerian household knows: running out of cooking gas
                at the worst possible moment.
              </p>
              <a href={`${ISTACK}/isah`} className="g-site-card">
                <span>{founder.name}: personal website</span>
                <svg width="20" height="20" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </a>
            </div>
          </div>
        </section>

        {/* ISTACK */}
        <section id="istack" className="g-section g-istack">
          <div className="container g-istack-grid">
            <div>
              <div className="g-istack-logo">
                <FlowMark size={44} tones={["#6ee7b7", "#d1fae5", "#a7f3d0"]} />
                <span>
                  <strong>Istack</strong>
                  <em>Integrated Solutions</em>
                </span>
              </div>
              <h2>Designed and built by Istack Integrated Solutions Ltd.</h2>
              <p>
                GasRefil is a product of Istack Integrated Solutions, a Nigerian technology company in Katsina. Istack
                designs and builds complete digital systems: websites, custom software, school and organisation systems,
                data collection and reporting, ICT training, and tech consulting.
              </p>
              <a href={ISTACK} className="g-btn g-btn-light">Visit Istack Integrated Solutions</a>
            </div>
            <ul className="g-istack-services">
              {coreServices.map((s) => (
                <li key={s.num}>
                  <span>{s.num}</span>
                  {s.title}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* WAITLIST */}
        <section id="waitlist" className="g-section">
          <div className="container g-wait">
            <div>
              <h2>Be first to try GasRefil</h2>
              <p>Leave your email and your city, and we&apos;ll tell you when GasRefil is available in your area.</p>
            </div>
            <NewsletterForm source="gasrefil" button="Get early access" placeholder="Your email address" askCity />
          </div>
        </section>
      </main>

      <footer className="g-foot">
        <div className="container g-foot-inner">
          <div className="g-brand g-brand-light">
            <GasMark size={32} />
            <span>Gas<span className="g-em">Refil</span></span>
          </div>
          <div className="g-foot-links">
            <a href={`mailto:${person.email}`}>{person.email}</a>
            <a href={person.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp {person.phone}</a>
          </div>
        </div>
        <div className="container g-foot-bottom">
          <span>© {new Date().getFullYear()} GasRefil. A product of Istack Integrated Solutions Ltd.</span>
          <a href={`${ISTACK}/privacy`}>Privacy Policy</a>
        </div>
      </footer>
    </div>
  );
}
