import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { person } from "@/lib/content";

export const metadata = {
  alternates: { canonical: "/privacy" },
  title: "Privacy and terms · Istack Integrated Solutions Ltd.",
  description: "How Istack Integrated Solutions in Katsina, Nigeria handles the information you send through its website forms, and the terms for using the site.",
};

export default function Privacy() {
  return (
    <>
      <Nav />
      <main className="page">
        <article className="article container">
          <h1 className="article-title">Privacy Policy</h1>
          <div className="prose">
            <p>This page explains what information Istack Integrated Solutions Ltd. collects through this website and how we use it.</p>
            <h2>What we collect</h2>
            <ul>
              <li>Details you send through our project or partnership forms: your name, email, phone number, organisation and message.</li>
              <li>Your email address if you subscribe to updates.</li>
            </ul>
            <h2>How we use it</h2>
            <p>We use it only to reply to you, prepare proposals and send the updates you asked for. We do not sell or share your information with third parties for marketing.</p>
            <h2>Your choices</h2>
            <p>You can ask us to update or delete your information, or unsubscribe, at any time by emailing <a href={`mailto:${person.email}`}>{person.email}</a>.</p>
            <h2 id="terms">Terms of Service</h2>
            <p>Content on this website is provided for general information. Project work is governed by the written agreement we sign with each client. Product names and logos belong to Istack Integrated Solutions Ltd.</p>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
