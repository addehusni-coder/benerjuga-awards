import { CATEGORIES } from "../data.js";
import { pipeline, redisReady, PREFIX } from "./_redis.js";

function send(res, status, body) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(body));
}

export default async function handler(req, res) {
  const key = req.headers["x-admin-key"];
  if (!process.env.ADMIN_KEY || key !== process.env.ADMIN_KEY) return send(res, 401, { error: "unauthorized" });
  if (!redisReady()) return send(res, 500, { error: "db_not_configured" });

  try {
    const cmds = CATEGORIES.map((c) => ["HGETALL", PREFIX + "votes:" + c.id]);
    cmds.push(["GET", PREFIX + "total"]);
    const out = await pipeline(cmds);
    const totalVoters = Number(out.pop() || 0);

    const categories = CATEGORIES.map((c, ci) => {
      const flat = out[ci] || []; // [field, value, field, value, ...]
      const counts = new Array(c.nominees.length).fill(0);
      for (let i = 0; i < flat.length; i += 2) {
        const idx = Number(flat[i]);
        if (idx >= 0 && idx < counts.length) counts[idx] = Number(flat[i + 1]) || 0;
      }
      return { id: c.id, counts };
    });

    return send(res, 200, { totalVoters, categories, at: Date.now(), closed: process.env.VOTING_CLOSED === "1" });
  } catch (e) {
    return send(res, 500, { error: "db_error" });
  }
}
