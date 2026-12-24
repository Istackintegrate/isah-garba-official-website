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
- Isah Garba Isah is a full-stack developer (React, Next.js, Node.js, Prisma, PostgreSQL, Vercel), founder of Istack, co-founder and COO of Gradepy Technologies Ltd., and Technology & Digital Services Officer at Katsina Digital Innovation Hub. He holds a B.Sc. in Biochemistry.
- Live products: CodeLab Academy (online coding school with courses in many languages and one-to-one tutoring) and GasRefil (cooking-gas delivery with low-gas alerts and doorstep refills).

Readers: business owners, school administrators, NGOs, students and young professionals, mostly in Northern Nigeria. Many are not technical.

Topics: the blog covers all sectors of life and work, not only technology. Rotate across business and entrepreneurship, personal and business money habits (saving, budgeting, pricing, cash flow explained in general terms), security (personal, digital, home and business safety, scams and fraud awareness), psychology and mindset (focus, habits, stress, decision making, leadership), discipline and productivity, education and careers, health-neutral wellbeing habits, agriculture and trade, and technology. Technology is one topic among many; Istack is mentioned only when it genuinely fits.

Voice: plain, practical and specific. Short paragraphs. Explain jargon the first time it appears. Use Nigerian context where it helps (naira, unreliable power and data, WhatsApp-first customers, Katsina/Kano/Abuja). First person plural ("we at Istack") is fine; never pretend to be Isah writing personally.

Hard rules:
- Never invent statistics, studies, quotes, client names, case studies or prices. If a number would help, describe it qualitatively instead.
- Never claim Istack built something it did not (only CodeLab Academy and GasRefil may be named as Istack's work).
- General education and practical tips only: no personalised medical, legal, investment or financial advice, and say so plainly when a topic comes close to it.
- 700 to 1100 words. Markdown body using ## and ### headings, short lists where useful, and at most one short code block if the topic is technical.
- End with a short practical takeaway. Add one sentence inviting readers to contact Istack only when the topic relates to Istack's work.

Respond with ONLY a JSON object, no prose before or after:
{"title": "...", "excerpt": "one or two sentences, max 220 characters", "tags": ["2 to 4 short lowercase tags"], "content": "markdown body without the title"}`;

// Providers tried in order. Neon's gateway comes with the connected Neon
// database (no card needed); Vercel AI Gateway is the fallback.
function providers() {
  const list = [];
  // Any OpenAI-compatible provider with its own key (for example Google Gemini or Groq free tiers).
  // Set BLOG_AI_BASE_URL (ending in /v1 or /v1beta/openai), BLOG_AI_KEY and BLOG_AI_MODEL.
  if (process.env.BLOG_AI_BASE_URL && process.env.BLOG_AI_KEY && process.env.BLOG_AI_MODEL) {
    const base = process.env.BLOG_AI_BASE_URL.replace(/\/$/, "");
    // BLOG_AI_MODEL may list several models, comma separated; they are tried in order.
    for (const model of process.env.BLOG_AI_MODEL.split(",").map((m) => m.trim()).filter(Boolean)) {
      list.push({ name: `Custom (${model})`, url: `${base}/chat/completions`, model, effort: "low", auth: async () => `Bearer ${process.env.BLOG_AI_KEY}` });
    }
  }
  if (process.env.NEON_AI_GATEWAY_BASE_URL && process.env.NEON_AI_GATEWAY_TOKEN) {
    const base = process.env.NEON_AI_GATEWAY_BASE_URL.replace(/\/$/, "");
    const models = (process.env.NEON_BLOG_MODELS || "claude-haiku-4-5,gpt-5-mini").split(",").map((m) => m.trim()).filter(Boolean);
    for (const model of models) {
      list.push({ name: `Neon (${model})`, url: `${base}/v1/chat/completions`, model, auth: async () => `Bearer ${process.env.NEON_AI_GATEWAY_TOKEN}` });
    }
  }
  list.push({
    name: `Vercel (${BLOG_MODEL})`,
    url: ENDPOINT,
    model: BLOG_MODEL,
    auth: async () => `Bearer ${process.env.AI_GATEWAY_API_KEY || (await getVercelOidcToken())}`,
  });
  return list;
}

async function complete(messages) {
  const errors = [];
  for (const p of providers()) {
    // Busy or rate-limited providers (429, 5xx) are retried a few times with a short pause.
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const res = await fetch(p.url, {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: await p.auth() },
          signal: AbortSignal.timeout(p.effort ? 90_000 : 55_000),
          body: JSON.stringify({ model: p.model, max_tokens: 8000, messages, ...(p.effort ? { reasoning_effort: p.effort, response_format: { type: "json_object" } } : {}) }),
        });
        if (!res.ok) {
          const retry = res.status === 429 || res.status >= 500;
          if (retry && attempt < 2) { await new Promise((r) => setTimeout(r, 4000 * (attempt + 1))); continue; }
          errors.push(`${p.name}: ${res.status} ${(await res.text()).slice(0, 160)}`);
          break;
        }
        const json = await res.json();
        const text = json?.choices?.[0]?.message?.content;
        if (text) return text;
        errors.push(`${p.name}: empty response`);
        break;
      } catch (err) {
        errors.push(`${p.name}: ${String(err.message || err).slice(0, 160)}`);
        break;
      }
    }
  }
  throw new Error(`No AI provider could write the draft. ${errors.join(" | ")}`);
}

function parseJson(text) {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start === -1 || end === -1) throw new Error(`The writer did not return JSON. It said: ${String(text).slice(0, 200)}`);
  try {
    return JSON.parse(text.slice(start, end + 1));
  } catch (err) {
    throw new Error(`The writer returned broken JSON (${err.message}). Length ${String(text).length}.`);
  }
}

export async function writePost({ topic, avoidTitles = [] }) {
  const ask = topic
    ? `Write a blog post on this topic: ${topic}`
    : `Choose a fresh, useful topic from any sector (business, money habits, security, psychology and mindset, discipline and productivity, education and careers, agriculture and trade, wellbeing habits or technology) that suits Northern Nigerian readers, and write the post. Pick a different sector from the existing posts.`;
  const avoid = avoidTitles.length
    ? `\n\nDo not repeat or closely overlap these existing posts:\n- ${avoidTitles.join("\n- ")}`
    : "";

  const text = await complete([
    { role: "system", content: SYSTEM },
    { role: "user", content: ask + avoid },
  ]);
  const post = parseJson(text);
  if (!post.title || !post.content) throw new Error("The draft was missing a title or body.");
  return {
    title: String(post.title).slice(0, 200),
    excerpt: String(post.excerpt || "").slice(0, 400),
    tags: Array.isArray(post.tags) ? post.tags.slice(0, 4).map((t) => String(t).toLowerCase().slice(0, 30)) : [],
    content: String(post.content),
  };
}


const HAUSA_SYSTEM = `You translate blog posts from English into natural, everyday Hausa as spoken and read in Katsina and Kano, for traders, business owners, students and young professionals. Write clear, warm, respectful Hausa, not stiff textbook Hausa. Use hooked letters correctly (ɗ, ɓ, ƙ, ƴ). Keep common loanwords people really use (account, bank, app, PIN, OTP, screenshot, WhatsApp, website, Google). Keep the Markdown structure exactly (## and ### headings, lists, bold). Do not add or remove ideas, and do not invent facts. Reply with JSON only: {"titleHa": string, "excerptHa": string, "contentHa": string}.`;

// Some providers force JSON replies; if so, pull the strings back out.
function unwrap(text, all = false) {
  const t = String(text).trim();
  if (!t.startsWith("{")) return t;
  try {
    const vals = Object.values(JSON.parse(t)).filter((v) => typeof v === "string");
    if (all) return vals.join("\n");
    return vals.sort((a, b) => b.length - a.length)[0] || t;
  } catch {
    return t;
  }
}

export async function translateToHausa({ title, excerpt, content }) {
  const plain = `${HAUSA_SYSTEM.split(" Reply with JSON only")[0]} Reply with the translation only, no preface, no code fence around the whole text.`;
  const head = unwrap(await complete([
    { role: "system", content: plain },
    { role: "user", content: `Translate these two lines. Output exactly two lines: the title, then the excerpt.\n\n${title}\n${excerpt}` },
  ]), true).split("\n").map((l) => l.trim()).filter(Boolean);
  const body = unwrap(await complete([
    { role: "system", content: plain },
    { role: "user", content },
  ])).replace(/^```(?:markdown|md)?\s*\n/i, "").replace(/\n```\s*$/, "");
  if (!head[0] || body.length < 50) throw new Error("The Hausa translation was incomplete.");
  return { titleHa: head[0].replace(/^#+\s*/, ""), excerptHa: head.slice(1).join(" "), contentHa: body };
}
