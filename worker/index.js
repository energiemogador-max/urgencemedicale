/**
 * Worker entry point.
 *
 * The site is a static export; everything except the two /api and /admin paths
 * below falls straight through to the assets binding.
 *
 * WHY THIS EXISTS: the conversion on this site is a phone tap. The visitor
 * leaves the browser and dials, which every analytics product records as a
 * bounce. Cloudflare Web Analytics is cookie-less by design and has no
 * custom-event API at all, so taps are recorded here instead.
 *
 * The operator's stated need is sharper than analytics: they want to check
 * whether calls that were placed were actually answered. That means the tap
 * record has to be a DURABLE, TIMESTAMPED LIST they can read back and compare
 * against the phone log — not a counter, and not a stream that ages out. So a
 * tap writes a row to D1 when the binding exists, and always logs a line.
 *
 * SAFETY: this Worker sits in front of an emergency medical service. Every
 * unknown path falls through to ASSETS, and every tracking branch is wrapped
 * so a failure inside it can never take the site down. A broken counter must
 * never become a broken phone number.
 */

import { CHAT_PATH, handleChat } from "./chat.js";

const GEO_PATH = "/api/geo";
const STATS_PATH = "/admin/stats";
const PHONE_NUDGE_PATH = "/api/phone-nudge";
const REPO = "energiemogador-max/urgencemedicale";
const OWN_HOSTS = new Set(["urgencemedicale.ma", "www.urgencemedicale.ma", "urgencemedicale.lhakem3chine.workers.dev"]);

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
}

/**
 * Starts the GitHub workflow "Numéro de téléphone" now.
 *
 * The dashboard's "Modifier" button stores the new number in the database;
 * that workflow writes it into content/phone.json and pushes, which rebuilds
 * the site. It is scheduled every 5 minutes, but GitHub was starting this
 * repository's scheduled runs 5 to 8 hours late in November 2026, and this
 * one not at all in its first 3 hours. A run started through the API begins
 * within seconds, so the dashboard calls this route right after saving.
 *
 * Needs the Worker secret GITHUB_DISPATCH_TOKEN: a fine-grained GitHub token
 * for this repository only, with "Actions: Read and write" and nothing else.
 * It can start a workflow, not change code. Without it, GET and POST answer
 * { configured: false } and the dashboard says the update waits for the
 * schedule.
 *
 * No sign-in check here, deliberately: starting the workflow is harmless.
 * It applies only a request stored at site_config/phone, which the database
 * rules let administrators alone write. Anyone calling this route can at most
 * start a run that finds nothing to do, and the lock below keeps that to one
 * run a minute.
 */
async function phoneNudge(request, env) {
  const configured = Boolean(env.GITHUB_DISPATCH_TOKEN);
  if (request.method === "GET") return json({ configured });
  if (request.method !== "POST") return json({ error: "method" }, 405);

  let host = "";
  try {
    host = new URL(request.headers.get("origin") ?? "").hostname;
  } catch {
    host = "";
  }
  if (!OWN_HOSTS.has(host)) return json({ error: "origin" }, 403);
  if (!configured) return json({ configured });

  const lock = new Request("https://urgencemedicale.ma/__phone-nudge-lock");
  if (await caches.default.match(lock)) return json({ configured, started: false, throttled: true });

  const res = await fetch(`https://api.github.com/repos/${REPO}/actions/workflows/numero-telephone.yml/dispatches`, {
    method: "POST",
    headers: {
      authorization: `Bearer ${env.GITHUB_DISPATCH_TOKEN}`,
      accept: "application/vnd.github+json",
      "x-github-api-version": "2022-11-28",
      "user-agent": "urgencemedicale-worker",
      "content-type": "application/json",
    },
    body: JSON.stringify({ ref: "main" }),
  });
  if (res.status !== 204) {
    console.error("phone-nudge: GitHub", res.status, (await res.text()).slice(0, 300));
    return json({ configured, started: false, status: res.status }, 502);
  }
  await caches.default.put(lock, new Response("1", { headers: { "cache-control": "max-age=60" } }));
  return json({ configured, started: true });
}

/** Conversions — a tap on the number or on WhatsApp. */
const CONVERSIONS = new Set(["call", "whatsapp"]);
/** Presence — arrival and the 30s heartbeat. */
const PRESENCE = new Set(["view", "ping"]);

const SCHEMA = `CREATE TABLE IF NOT EXISTS taps (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  at TEXT NOT NULL,
  event TEXT NOT NULL,
  page TEXT,
  visitor TEXT,
  country TEXT,
  city TEXT,
  region TEXT,
  timezone TEXT,
  isp TEXT,
  device TEXT,
  source TEXT,
  referer TEXT
)`;

/**
 * Location, free, from Cloudflare's edge.
 *
 * `request.cf` carries city-level geo on every request at no cost and with no
 * third-party script — this is the part Firebase or a analytics vendor would
 * charge for and would need a client-side SDK to approximate. Deliberately NOT
 * stored: the IP address, and the latitude/longitude (which are a city
 * centroid anyway, so they add precision this log has no business keeping).
 */
function geoOf(request) {
  const cf = request.cf ?? {};
  return {
    country: request.headers.get("cf-ipcountry") ?? cf.country ?? null,
    city: cf.city ?? null,
    region: cf.region ?? null,
    timezone: cf.timezone ?? null,
    isp: cf.asOrganization ?? null,
    dc: DATACENTER_ASNS.has(Number(cf.asn)),
  };
}

/**
 * Networks of cloud and hosting providers. A browser on one of these is a
 * server — a scraper, an SEO crawler, a headless renderer — not a family in
 * Casablanca: people in Morocco browse from Maroc Telecom (36903), Orange
 * (36925) or inwi (36884). The tracker reads `dc` from /api/geo and records
 * nothing for these. Cloudflare's own network (13335) is NOT listed: real
 * people browse through its WARP / 1.1.1.1 app.
 */
const DATACENTER_ASNS = new Set([
  16509, 14618, 8987, // Amazon / AWS
  15169, 396982, 19527, // Google, Google Cloud
  8075, 8068, // Microsoft / Azure
  14061, // DigitalOcean
  16276, // OVH
  24940, 213230, // Hetzner
  63949, // Linode / Akamai cloud
  20473, // Vultr / Choopa
  51167, // Contabo
  31898, // Oracle Cloud
  45102, 37963, // Alibaba
  132203, // Tencent
  12876, // Scaleway
  60781, 28753, // Leaseweb
  9009, // M247
  32934, // Meta (crawlers)
  212238, // Datacamp
]);

/** Rough device class, so "mobile at 2am" is distinguishable from a desktop browse. */
function deviceOf(request) {
  const ua = request.headers.get("user-agent") ?? "";
  if (/iPhone|Android.*Mobile|Windows Phone/i.test(ua)) return "mobile";
  if (/iPad|Android/i.test(ua)) return "tablet";
  if (!ua) return null;
  return "desktop";
}

/** Where the visitor came from, collapsed to something readable. */
function sourceOf(referer) {
  if (!referer) return "direct";
  try {
    const host = new URL(referer).hostname.replace(/^www\./, "");
    if (host.endsWith("urgencemedicale.ma")) return "interne";
    if (/google\./.test(host)) return "Google";
    if (/bing\./.test(host)) return "Bing";
    if (/facebook|instagram|fb\./.test(host)) return "Facebook/Instagram";
    if (/whatsapp/.test(host)) return "WhatsApp";
    return host;
  } catch {
    return "direct";
  }
}

/**
 * NOTE — the Worker no longer writes to Firebase, and must not.
 *
 * It used to: /api/track received a beacon and POSTed it to the Realtime
 * Database. That worked from *.workers.dev and failed on urgencemedicale.ma
 * with HTTP 525 (SSL handshake failed), deterministically, 5 tries out of 5.
 * A Worker's outgoing fetch() inherits the SSL/TLS mode of the zone it runs
 * on, so on the custom domain every write was refused by Cloudflare before it
 * ever reached Google. Every view, heartbeat and tap since launch was dropped,
 * silently, while /api/track answered 204.
 *
 * The fix is the model novastyle.ma has been using all along: the browser
 * writes to the Realtime Database REST API directly. No Worker subrequest, so
 * no zone TLS setting can break it. See lib/analytics.ts.
 *
 * What is left here is /api/geo, which reads Cloudflare's own edge geolocation
 * off the inbound request. It makes NO outbound request, so it cannot fail the
 * same way — and it keeps visitor IPs from being handed to a third-party
 * geo-IP service, which is what Nova does and what this site should not, being
 * medical.
 */

function esc(s) {
  return String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
}

/**
 * A plain HTML list of recent taps, so the operator can open one URL on a
 * phone and read it. Gated by a shared secret held as a Worker secret, never
 * in the repo; without ADMIN_KEY set the route does not exist at all. It sits
 * under /admin, which robots.txt already disallows.
 */
async function statsPage(env, url) {
  if (!env.ADMIN_KEY || url.searchParams.get("key") !== env.ADMIN_KEY) return null;
  if (!env.DB) {
    return new Response("No D1 database bound yet — taps are going to Workers Logs only.", {
      status: 200,
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  }
  await env.DB.prepare(SCHEMA).run();
  const { results } = await env.DB.prepare(
    "SELECT at, event, page, visitor, city, region, country, device, source FROM taps ORDER BY id DESC LIMIT 300"
  ).all();

  const rows = (results ?? [])
    .map(
      (r) =>
        `<tr><td>${esc(r.at)}</td><td>${esc(r.event)}</td><td>${esc(r.page)}</td>` +
        `<td>${esc([r.city, r.region, r.country].filter(Boolean).join(", "))}</td>` +
        `<td>${esc(r.device)}</td><td>${esc(r.source)}</td><td>${esc(r.visitor)}</td></tr>`
    )
    .join("");

  return new Response(
    `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>Appels — ${results?.length ?? 0} derniers</title>
<style>body{font:15px system-ui;margin:0;padding:16px;background:#eef3f7;color:#0b1c33}
h1{font-size:18px}table{border-collapse:collapse;width:100%;background:#fff;font-size:14px}
th,td{border-bottom:1px solid #c9d9e6;padding:8px;text-align:left}th{background:#002454;color:#fff}
td:nth-child(2){font-weight:700}</style>
<h1>Derniers appels déclenchés depuis le site (${results?.length ?? 0})</h1>
<p>Chaque ligne = un visiteur qui a appuyé sur le numéro. Comparez avec le journal du téléphone.</p>
<table><tr><th>Date (UTC)</th><th>Type</th><th>Page</th><th>Localisation</th><th>Appareil</th><th>Source</th><th>Visiteur</th></tr>${rows}</table>`,
    { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } }
  );
}


/**
 * Single Content-Security-Policy for /admin.
 *
 * This MUST be applied here rather than in public/_headers. Cloudflare's
 * _headers ADDS a header when a more specific rule repeats one — it does not
 * replace it — so a `/admin/*` CSP alongside the site-wide `/*` CSP results in
 * two policies on the response. Browsers then enforce the INTERSECTION, and
 * the intersection of "allow gstatic" and "allow cloudflareinsights" permits
 * neither. Both the Firebase SDK and Cloudflare's own beacon were blocked.
 *
 * Serving it from the Worker means exactly one policy reaches the browser, and
 * the strict site-wide policy is left untouched for the public pages.
 */
const ADMIN_CSP = [
  "default-src 'self'",

  // script-src needs the database host as well as gstatic. Realtime Database
  // prefers a WebSocket, but when one is unavailable it falls back to long
  // polling, which works by INJECTING <script> tags pointing at the database
  // domain (the /.lp? requests). Without this the dashboard silently retries
  // forever on any network that blocks WebSockets.
  // static.cloudflareinsights.com is the beacon Cloudflare injects itself.
  "script-src 'self' 'unsafe-inline' https://www.gstatic.com https://static.cloudflareinsights.com " +
    "https://*.firebasedatabase.app https://*.firebaseio.com",

  // connect-src MUST list the wss: origins explicitly. CSP matches on scheme,
  // and an https: source does NOT authorise a wss: connection — that mismatch
  // is what blocked the socket and forced the long-polling fallback above.
  // gstatic is here only so devtools can fetch the SDK source maps.
  "connect-src 'self' " +
    "wss://*.firebasedatabase.app wss://*.firebaseio.com " +
    "https://*.firebasedatabase.app https://*.firebaseio.com " +
    "https://identitytoolkit.googleapis.com https://securetoken.googleapis.com " +
    "https://cloudflareinsights.com https://www.gstatic.com " +
    // The "Soins à domicile" tab checks that the patient app answers before framing it.
    "https://soins.urgencemedicale.ma",

  // Realtime Database opens a hidden iframe to a regional shard host
  // (s-gke-euw1-*.firebasedatabase.app) during its connection handshake, and
  // Auth uses one on the authDomain for some flows. Without frame-src these
  // fall back to default-src 'self' and are blocked, which shows up as
  // reconnect churn even when the socket itself is fine.
  "frame-src 'self' https://*.firebasedatabase.app https://*.firebaseio.com " +
    "https://urgencemedicale-8b903.firebaseapp.com " +
    // The "Soins à domicile" tab: the patient app (separate Worker), in a frame.
    "https://soins.urgencemedicale.ma",

  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  // frame-ancestors stays 'none': nothing may embed the dashboard itself.
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "object-src 'none'",
].join("; ");

/** Serves an /admin asset with exactly one CSP, replacing whatever _headers set. */
async function serveAdmin(request, env) {
  const upstream = await env.ASSETS.fetch(request);
  const headers = new Headers(upstream.headers);
  headers.delete("content-security-policy");
  headers.set("content-security-policy", ADMIN_CSP);
  headers.set("x-robots-tag", "noindex, nofollow");
  headers.set("cache-control", "no-store");
  return new Response(upstream.body, { status: upstream.status, statusText: upstream.statusText, headers });
}

export default {
  async fetch(request, env) {
    let url;
    try {
      url = new URL(request.url);
    } catch {
      return env.ASSETS.fetch(request);
    }

    if (url.pathname === STATS_PATH) {
      try {
        const page = await statsPage(env, url);
        if (page) return page;
      } catch (error) {
        console.error("stats failed", error instanceof Error ? error.message : String(error));
      }
      return env.ASSETS.fetch(request); // wrong/absent key: behave as if the route does not exist
    }

    if (url.pathname === "/admin" || url.pathname.startsWith("/admin/")) {
      return serveAdmin(request, env);
    }

    if (url.pathname === CHAT_PATH) {
      /*
       * L'assistant. Enveloppé comme tout le reste : ce Worker est devant un
       * service d'urgence, et un assistant en panne ne doit jamais devenir un
       * site en panne. En cas d'échec la page affiche son message de repli et
       * son bouton d'appel, qui est de toute façon la vraie conversion.
       */
      try {
        return await handleChat(request, env);
      } catch (error) {
        console.error("chat failed", error instanceof Error ? error.message : String(error));
        return new Response(JSON.stringify({ error: "failed" }), {
          status: 502,
          headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
        });
      }
    }

    if (url.pathname === PHONE_NUDGE_PATH) {
      try {
        return await phoneNudge(request, env);
      } catch (error) {
        console.error("phone-nudge failed", error instanceof Error ? error.message : String(error));
        return json({ error: "failed" }, 502);
      }
    }

    if (url.pathname !== GEO_PATH) return env.ASSETS.fetch(request);

    /*
     * Edge geolocation for the client-side tracker.
     *
     * Cloudflare already knows the city and country of the inbound request, so
     * the browser never has to ask a third party — and the visitor's IP is
     * never sent anywhere. `request.cf` is read from the request that is
     * already here; nothing is fetched.
     *
     * Cached for a day at the edge and in the browser: a visitor's city does
     * not change between page views, and this must never sit on the critical
     * path of a page whose job is a phone number.
     */
    const geo = geoOf(request);
    return new Response(JSON.stringify(geo), {
      headers: {
        "content-type": "application/json; charset=utf-8",
        "cache-control": "public, max-age=86400",
        "access-control-allow-origin": "*",
      },
    });
  },
};
