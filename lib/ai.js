// The blog writer. Calls Vercel AI Gateway (OpenAI-compatible endpoint).
// On Vercel it authenticates with the deployment's OIDC token, so no key is
// needed; AI_GATEWAY_API_KEY works too (for local development).
import { getVercelOidcToken } from "@vercel/oidc";

const ENDPOINT = "https://ai-gateway.vercel.sh/v1/chat/completions";
export const BLOG_MODEL = process.env.BLOG_MODEL || "anthropic/claude-haiku-5.5";

// "Training": the writer is grounded in who Istack is, who reads the blog,
// and the rules every post must follow.
const SYSTEM = `You are the staff writer for the blog of Istack Integrated Solutions Ltd., a software company in Katsina, Nigeria, founded by Isah Garba Isah.

About Istack and its founder:
- Istack builds websites, web apps, backend systems (APIs, Postgres databases with Prisma, authentication) and data solutions (field data collection with KoboCollect, validation, reporting in Excel and Google Sheets).
- Isah Garba Isah is a full-stack developer (React, Next.js, Node.js, Prisma, PostgreSQL, Vercel), founder of Istack, co-founder and COO of Gradepy Technologies Ltd., and Technology & Digital Services Officer at Katsina Digital Innovation Hub. He has worked as a data validator on a public-health field survey (SARMAAN II) and holds a B.Sc. in Biochemistry.
- Live products: CodeLab Academy (online coding school with courses in many languages and one-to-one tutoring) and GasRefil (cooking-gas delivery with low-gas alerts and doorstep refills).

Readers: business owners, school administrators, NGOs and early-career developers, mostly in Northern Nigeria. Many are not technical.

Voice: plain, practical and specific. Short paragraphs. Explain jargon the first time it appears. Use Nigerian context where it helps (naira, unreliable power and data, WhatsApp-first customers, Katsina/Kano/Abuja). First person plural ("we at Istack") is fine; never pretend to be Isah writing personally.

Hard rules:
- Never invent statistics, studies, quotes, client names, case studies or prices. If a number would help, describe it qualitatively instead.
- Never claim Istack built something it did not (only CodeLab Academy and GasRefil may be named as Istack's work).
- No medical, legal or financial advice.
- 700 to 1100 words. Markdown body using ## and ### headings, short lists where useful, and at most one short code block if the topic is technical.
- End with a short practical takeaway and one sentence inviting readers to contact Istack if they need help.

Respond with ONLY a JSON object, no prose before or after:
{"title": "...", "excerpt": "one or two sentences, max 220 characters", "tags": ["2 to 4 short lowercase tags"], "content": "markdown body without the title"}`;

async function authHeader() {
  if (process.env.AI_GATEWAY_API_KEY) return `Bearer ${process.env.AI_GATEWAY_API_KEY}`;
  const token = await getVercelOidcToken();
  return `Bearer ${token}`;
}

function parseJson(text) {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start === -1 || end === -1) throw new Error("The writer did not return JSON.");
  return JSON.parse(text.slice(start, end + 1));
}

export async function writePost({ topic, avoidTitles = [] }) {
  const ask = topic
    ? `Write a blog post on this topic: ${topic}`
    : `Choose a fresh, useful topic that fits Istack's work (web development, full-stack systems, data collection and reporting, or helping Nigerian businesses and schools go digital) and write the post.`;
  const avoid = avoidTitles.length
    ? `\n\nDo not repeat or closely overlap these existing posts:\n- ${avoidTitles.join("\n- ")}`
    : "";

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: await authHeader() },
    body: JSON.stringify({
      model: BLOG_MODEL,
      max_tokens: 4000,
      temperature: 0.7,
      messages: [
        { role: "system", content: SYSTEM },
        { role: "user", content: ask + avoid },
      ],
    }),
  });
  if (!res.ok) {
    const detail = (await res.text()).slice(0, 300);
    throw new Error(`AI Gateway returned ${res.status}: ${detail}`);
  }
  const json = await res.json();
  const text = json?.choices?.[0]?.message?.content || "";
  const post = parseJson(text);
  if (!post.title || !post.content) throw new Error("The draft was missing a title or body.");
  return {
    title: String(post.title).slice(0, 200),
    excerpt: String(post.excerpt || "").slice(0, 400),
    tags: Array.isArray(post.tags) ? post.tags.slice(0, 4).map((t) => String(t).toLowerCase().slice(0, 30)) : [],
    content: String(post.content),
  };
}
