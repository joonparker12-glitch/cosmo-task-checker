// Team password gate for the Vercel site. The password lives only in Vercel:
// Project > Settings > Environment Variables > SITE_PASSWORD. If it isn't set, the site stays locked.
import { next } from "@vercel/functions";

export const config = { matcher: "/:path*" };

const COOKIE = "cosmo_gate";
const enc = new TextEncoder();
async function token(pw) {
  const h = await crypto.subtle.digest("SHA-256", enc.encode("cosmo-gate-v1:" + pw));
  return [...new Uint8Array(h)].map(b => b.toString(16).padStart(2, "0")).join("");
}
function same(a, b) {               // compare without stopping at the first difference
  if (a.length !== b.length) return false;
  let x = 0; for (let i = 0; i < a.length; i++) x |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return x === 0;
}
const page = (msg, status) => new Response(`<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Cosmobotics: team only</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;font:17px/1.5 system-ui,sans-serif;color:#1c2b33;background:#f1f4f7}
form{background:#fff;padding:28px;border-radius:20px;width:min(340px,86vw)}h1{font-size:22px;margin:0 0 4px}p{color:#465a69;margin:0 0 14px}
input{width:100%;box-sizing:border-box;min-height:48px;padding:10px 14px;border:1px solid #74848f;border-radius:12px;font:inherit}
button{margin-top:12px;width:100%;min-height:48px;border:0;border-radius:999px;background:#0064e0;color:#fff;font:600 16px system-ui}
.err{color:#b42318;font-weight:600}</style></head><body><form method="post" action="/__gate">
<h1>Cosmobotics</h1><p>Team only. Enter the team site password.</p>${msg ? `<p class="err">${msg}</p>` : ""}
<input type="password" name="password" autocomplete="current-password" aria-label="Password" autofocus required>
<button>Open</button></form></body></html>`, { status, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });

export default async function middleware(request) {
  const pw = process.env.SITE_PASSWORD;
  if (!pw) return page("Locked: the captain hasn't set the site password yet.", 503);
  const want = await token(pw);
  const url = new URL(request.url);
  if (url.pathname === "/__gate" && request.method === "POST") {
    const form = await request.formData().catch(() => null);
    const got = await token(String(form?.get("password") || ""));
    if (!same(got, want)) return page("Wrong password.", 401);
    return new Response(null, { status: 303, headers: { location: "/", "set-cookie":
      `${COOKIE}=${want}; Path=/; Max-Age=2592000; HttpOnly; Secure; SameSite=Lax`, "cache-control": "no-store" } });
  }
  const cookie = (request.headers.get("cookie") || "").split(/;\s*/).find(c => c.startsWith(COOKIE + "="));
  if (cookie && same(cookie.slice(COOKIE.length + 1), want)) return next();
  return page("", 401);
}
