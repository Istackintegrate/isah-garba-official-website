// Database access for partnership requests (Prisma only, no raw SQL).
import { withDb } from "./prisma";
import { makeRef, makeToken, isPartnership } from "./partner-rules";

export async function createPartnerRequest(data, userAgent) {
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      return await withDb((db) =>
        db.partnerRequest.create({
          data: {
            ref: makeRef(),
            reviewToken: makeToken(),
            statusToken: makeToken(),
            fullName: data.fullName,
            email: data.email,
            phone: data.phone,
            role: data.role || null,
            organisation: data.organisation,
            orgType: data.orgType,
            website: data.website || null,
            location: data.location || null,
            interests: data.interests,
            budget: data.budget || null,
            timeline: data.timeline || null,
            heardFrom: data.heardFrom || null,
            message: data.message,
            userAgent: userAgent ? String(userAgent).slice(0, 400) : null,
          },
        })
      );
    } catch (err) {
      if (err?.code === "P2002" && attempt < 4) continue; // reference collision, try a new code
      throw err;
    }
  }
}

export const findByReviewToken = (token) => withDb((db) => db.partnerRequest.findUnique({ where: { reviewToken: token } }));
export const findByStatusToken = (token) => withDb((db) => db.partnerRequest.findUnique({ where: { statusToken: token } }));

// Returns { request, changed }. `changed` is false when the status was already the same.
export async function decide(token, status, note, showPublic = false) {
  const current = await findByReviewToken(token);
  if (!current) return { request: null, changed: false };
  if (current.status === status && (current.ownerNote || "") === (note || "") && current.showPublic === (status === "APPROVED" && showPublic && isPartnership(current.interests))) return { request: current, changed: false };
  const request = await withDb((db) =>
    db.partnerRequest.update({
      where: { reviewToken: token },
      data: { status, ownerNote: note || null, decidedAt: new Date(), showPublic: status === "APPROVED" && showPublic && isPartnership(current.interests) },
    })
  );
  return { request, changed: current.status !== status };
}

export const listPartnerRequests = (status) =>
  withDb((db) => db.partnerRequest.findMany({ where: status ? { status } : undefined, orderBy: { createdAt: "desc" }, take: 200 }));

// Approved partners the owner chose to show publicly. Never selects the logo bytes.
export const listPublicPartners = () =>
  withDb((db) =>
    db.partnerRequest.findMany({
      where: { status: "APPROVED", showPublic: true, interests: { has: "Partnership" } },
      select: { id: true, organisation: true, publicName: true, logoType: true, website: true },
      orderBy: { decidedAt: "asc" },
      take: 60,
    })
  );

export const saveLogo = (statusToken, { logo, logoType, publicName }) =>
  withDb((db) =>
    db.partnerRequest.update({
      where: { statusToken },
      data: { logo, logoType, ...(publicName ? { publicName } : {}) },
      select: { id: true },
    })
  );

export const getLogo = (id) =>
  withDb((db) => db.partnerRequest.findFirst({ where: { id, status: "APPROVED", showPublic: true, interests: { has: "Partnership" }, logo: { not: null } }, select: { logo: true, logoType: true } }));
