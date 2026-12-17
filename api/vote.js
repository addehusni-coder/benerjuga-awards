import { createHash } from "node:crypto";
import { CATEGORIES } from "../data.js";
import { pipeline, redisReady, PREFIX } from "./_redis.js";

// Maksimal kiriman vote dari satu alamat IP per 24 jam
// (biar satu orang nggak spam, tapi satu kantor/kos tetap bisa vote).
const MAX_PER_IP = Number(process.env.MAX_VOTES_PER_IP || 30);

function send(res, status, body) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(body));
}

async function readBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") return JSON.parse(req.body);
  let raw = "";
  for await (const chunk of req) raw += chunk;
  return raw ? JSON.parse(raw) : {};
}

export default async function handler(req, res) {
  if (req.method !== "POST") return send(res, 405, { error: "method" });
  if (process.env.VOTING_CLOSED === "1") return send(res, 403, { error: "closed" });
  if (!redisReady()) return send(res, 500, { error: "db_not_configured" });

  let body;
  try { body = await readBody(req); } catch { return send(res, 400, { error: "bad_json" }); }

  const voterId = String(body.voterId || "");
  if (!/^[a-zA-Z0-9-]{16,64}$/.test(voterId)) return send(res, 400, { error: "bad_voter" });

  // Validasi pilihan: { kategoriId: indexNominasi }
  const picks = [];
  for (const cat of CATEGORIES) {
    const v = body.votes?.[cat.id];
    if (v === undefined || v === null) continue;
    const i = Number(v);
    if (!Number.isInteger(i) || i < 0 || i >= cat.nominees.length) return send(res, 400, { error: "bad_vote" });
    picks.push([cat.id, i]);
  }
  if (!picks.length) return send(res, 400, { error: "empty" });

  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "unknown";
  const ipKey = PREFIX + "ip:" + createHash("sha256").update(ip + (process.env.ADMIN_KEY || "")).digest("hex").slice(0, 24);

  try {
    // 1 vote per perangkat (voterId) + batas per IP
    const [isNew, ipCount] = await pipeline([
      ["SET", PREFIX + "voter:" + voterId, "1", "NX"],
      ["INCR", ipKey],
      ["EXPIRE", ipKey, 86400, "NX"],
    ]);
    if (isNew !== "OK") return send(res, 409, { error: "already_voted" });
    if (Number(ipCount) > MAX_PER_IP) return send(res, 429, { error: "too_many" });

    const cmds = picks.map(([cid, i]) => ["HINCRBY", PREFIX + "votes:" + cid, String(i), 1]);
    cmds.push(["INCR", PREFIX + "total"]);
    await pipeline(cmds);
    return send(res, 200, { ok: true });
  } catch (e) {
    return send(res, 500, { error: "db_error" });
  }
}
