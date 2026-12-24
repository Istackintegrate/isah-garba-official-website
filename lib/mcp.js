// MCP (Model Context Protocol) server for the Istack blog.
// Lets Claude (or any MCP client) list, write and edit blog drafts.
// Publishing is deliberately NOT a tool: every draft is emailed to the
// approver and only goes live when they press Publish.
import { getPrisma } from "./prisma";
import { submitDraft, createDraft, emailForApproval } from "./blog";
import { siteUrl, APPROVER_EMAIL } from "./site";

const SUPPORTED = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];

const INSTRUCTIONS = `This connector manages the blog of Istack Integrated Solutions Ltd. (Katsina, Nigeria), founded by Isah Garba Isah.
Readers are business owners, school administrators, NGOs and early-career developers in Northern Nigeria. Write plainly and practically, 700-1100 words, Markdown with ## headings, no invented statistics, quotes, clients or prices, and end with a short takeaway inviting readers to contact Istack.
Drafts you submit are never published directly: each one is emailed to ${APPROVER_EMAIL} for approval. Tell the user to check their email (or /admin/blog) to publish.`;

const TOOLS = [
  {
    name: "list_posts",
    description: "List blog posts with their status (pending, published or rejected), newest first.",
    inputSchema: {
      type: "object",
      properties: {
        status: { type: "string", enum: ["pending", "published", "rejected", "all"], description: "Filter by status. Default: all." },
        limit: { type: "integer", minimum: 1, maximum: 50, description: "Maximum posts to return. Default 20." },
      },
    },
    annotations: { readOnlyHint: true },
  },
  {
    name: "get_post",
    description: "Read one blog post in full (title, excerpt, Markdown body, status), by id or slug.",
    inputSchema: {
      type: "object",
      properties: { id: { type: "string" }, slug: { type: "string" } },
    },
    annotations: { readOnlyHint: true },
  },
  {
    name: "submit_draft",
    description:
      "Submit a blog post you have written as a draft. It is saved as pending and emailed to the site owner for approval; it is NOT published until they approve it.",
    inputSchema: {
      type: "object",
      required: ["title", "excerpt", "content"],
      properties: {
        title: { type: "string", description: "Post title, under 90 characters." },
        excerpt: { type: "string", description: "One or two sentences, under 220 characters." },
        content: { type: "string", description: "Markdown body without the title. Use ## and ### headings." },
        tags: { type: "array", items: { type: "string" }, maxItems: 4, description: "2 to 4 short lowercase tags." },
        topic: { type: "string", description: "Optional note on what the post was requested to cover." },
        titleHa: { type: "string", description: "Optional Hausa title. When given with contentHa, readers get an English/Hausa switch." },
        excerptHa: { type: "string", description: "Optional Hausa excerpt." },
        contentHa: { type: "string", description: "Optional Hausa Markdown body, same structure as content." },
      },
    },
  },
  {
    name: "generate_draft",
    description:
      "Ask the website's own AI writer to draft a post (optionally on a topic) and email it for approval. Takes about 30 seconds. Requires AI Gateway to be enabled on the Vercel account.",
    inputSchema: {
      type: "object",
      properties: { topic: { type: "string", description: "Optional topic. Leave empty to let the writer choose." } },
    },
  },
  {
    name: "update_draft",
    description: "Edit a pending draft (title, excerpt, content or tags). Only pending drafts can be edited. Optionally re-send the approval email.",
    inputSchema: {
      type: "object",
      required: ["id"],
      properties: {
        id: { type: "string" },
        title: { type: "string" },
        excerpt: { type: "string" },
        content: { type: "string" },
        titleHa: { type: "string" },
        excerptHa: { type: "string" },
        contentHa: { type: "string" },
        tags: { type: "array", items: { type: "string" }, maxItems: 4 },
        resend_email: { type: "boolean", description: "Send a fresh approval email after editing. Default true." },
      },
    },
  },
  {
    name: "resend_approval_email",
    description: "Send the approval email for a pending draft again.",
    inputSchema: { type: "object", required: ["id"], properties: { id: { type: "string" } } },
  },
  {
    name: "delete_draft",
    description: "Delete a pending or rejected draft. Published posts cannot be deleted here.",
    inputSchema: { type: "object", required: ["id"], properties: { id: { type: "string" } } },
    annotations: { destructiveHint: true },
  },
];

const text = (t) => ({ content: [{ type: "text", text: t }] });
const fail = (t) => ({ content: [{ type: "text", text: t }], isError: true });
const show = (p) =>
  `- ${p.title}\n  id: ${p.id} · status: ${p.status.toLowerCase()} · ${p.status === "PUBLISHED" ? `${siteUrl()}/blog/${p.slug}` : `review: ${siteUrl()}/blog/review/${p.reviewToken}`}`;

function draftResult(post, verb) {
  const mail = post.emailSent
    ? `The approval email was sent to ${APPROVER_EMAIL}.`
    : `The approval email was NOT sent (${post.emailError || "email not configured"}). It can be approved at ${siteUrl()}/admin/blog.`;
  return text(`${verb} "${post.title}" as a pending draft (id ${post.id}). It is not public yet. ${mail}\nPreview: ${siteUrl()}/blog/review/${post.reviewToken}`);
}

async function callTool(name, args = {}) {
  const prisma = getPrisma();
  if (!prisma) return fail("The website has no database connected.");

  switch (name) {
    case "list_posts": {
      const status = args.status && args.status !== "all" ? args.status.toUpperCase() : undefined;
      const posts = await prisma.blogPost.findMany({
        where: status ? { status } : undefined,
        orderBy: { createdAt: "desc" },
        take: Math.min(Math.max(Number(args.limit) || 20, 1), 50),
      });
      return text(posts.length ? posts.map(show).join("\n") : "No posts found.");
    }
    case "get_post": {
      if (!args.id && !args.slug) return fail("Give an id or a slug.");
      const post = await prisma.blogPost.findFirst({ where: args.id ? { id: String(args.id) } : { slug: String(args.slug) } });
      if (!post) return fail("No post found.");
      return text(`${show(post)}\n\nTitle: ${post.title}\nExcerpt: ${post.excerpt}\nTags: ${post.tags.join(", ")}\n\n${post.content}`);
    }
    case "submit_draft": {
      const post = await submitDraft({ title: args.title, excerpt: args.excerpt, content: args.content, tags: args.tags, topic: args.topic, titleHa: args.titleHa, excerptHa: args.excerptHa, contentHa: args.contentHa });
      return draftResult(post, "Saved");
    }
    case "generate_draft": {
      const post = await createDraft({ topic: args.topic });
      return draftResult(post, "The AI writer drafted");
    }
    case "update_draft": {
      const post = await prisma.blogPost.findUnique({ where: { id: String(args.id || "") } });
      if (!post) return fail("No draft with that id.");
      if (post.status !== "PENDING") return fail(`Only pending drafts can be edited; this one is ${post.status.toLowerCase()}.`);
      const data = {};
      if (args.title) data.title = String(args.title).slice(0, 200);
      if (args.excerpt) data.excerpt = String(args.excerpt).slice(0, 400);
      if (args.content) {
        data.content = String(args.content);
        data.readingMinutes = Math.max(1, Math.round(data.content.split(/\s+/).filter(Boolean).length / 220));
      }
      if (args.titleHa) data.titleHa = String(args.titleHa).slice(0, 300);
      if (args.excerptHa) data.excerptHa = String(args.excerptHa).slice(0, 600);
      if (args.contentHa) data.contentHa = String(args.contentHa);
      if (Array.isArray(args.tags)) data.tags = args.tags.slice(0, 4).map((t) => String(t).toLowerCase().slice(0, 30));
      await prisma.blogPost.update({ where: { id: post.id }, data });
      const updated = args.resend_email === false ? await prisma.blogPost.findUnique({ where: { id: post.id } }) : await emailForApproval(post.id);
      return draftResult(updated, "Updated");
    }
    case "resend_approval_email": {
      const post = await prisma.blogPost.findUnique({ where: { id: String(args.id || "") } });
      if (!post) return fail("No draft with that id.");
      if (post.status !== "PENDING") return fail("Only pending drafts need approval.");
      return draftResult(await emailForApproval(post.id), "Re-sent the approval email for");
    }
    case "delete_draft": {
      const post = await prisma.blogPost.findUnique({ where: { id: String(args.id || "") } });
      if (!post) return fail("No draft with that id.");
      if (post.status === "PUBLISHED") return fail("Published posts can't be deleted from here. Unpublish them in /admin/blog first.");
      await prisma.blogPost.delete({ where: { id: post.id } });
      return text(`Deleted "${post.title}".`);
    }
    default:
      return null;
  }
}

// Handle one JSON-RPC message. Returns a response object, or null for notifications.
export async function handleMessage(msg) {
  const { id, method, params } = msg || {};
  const isNotification = id === undefined || id === null;
  const reply = (result) => ({ jsonrpc: "2.0", id, result });
  const error = (code, message) => ({ jsonrpc: "2.0", id: id ?? null, error: { code, message } });

  if (!method) return error(-32600, "Invalid request");
  if (isNotification) return null;

  try {
    switch (method) {
      case "initialize": {
        const requested = params?.protocolVersion;
        return reply({
          protocolVersion: SUPPORTED.includes(requested) ? requested : SUPPORTED[0],
          capabilities: { tools: { listChanged: false } },
          serverInfo: { name: "istack-blog", title: "Istack blog", version: "1.0.0" },
          instructions: INSTRUCTIONS,
        });
      }
      case "ping":
        return reply({});
      case "tools/list":
        return reply({ tools: TOOLS });
      case "tools/call": {
        const result = await callTool(params?.name, params?.arguments || {});
        if (!result) return error(-32602, `Unknown tool: ${params?.name}`);
        return reply(result);
      }
      case "resources/list":
        return reply({ resources: [] });
      case "prompts/list":
        return reply({ prompts: [] });
      default:
        return error(-32601, `Method not found: ${method}`);
    }
  } catch (err) {
    console.error("mcp error", err);
    if (method === "tools/call") return reply(fail(String(err.message || err).slice(0, 400)));
    return error(-32603, "Internal error");
  }
}
