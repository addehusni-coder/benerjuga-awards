// Klien kecil untuk Upstash Redis lewat REST API (tanpa dependency).
// Env yang dibaca (otomatis diisi kalau pakai integrasi Upstash di Vercel):
//   KV_REST_API_URL / KV_REST_API_TOKEN  atau
//   UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN

const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

export function redisReady() {
  return Boolean(URL_ && TOKEN);
}

// commands: [["HINCRBY","k","f",1], ...] -> array of results
export async function pipeline(commands) {
  const res = await fetch(`${URL_}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(commands),
  });
  if (!res.ok) throw new Error(`Redis HTTP ${res.status}`);
  const out = await res.json();
  return out.map((r) => {
    if (r.error) throw new Error(r.error);
    return r.result;
  });
}

export const PREFIX = "bja26:";
