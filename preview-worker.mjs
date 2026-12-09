import handler from "vinext/server/fetch-handler";
import { forwardInquiry } from "./lib/inquiry-proxy.ts";

const noIndex = { "X-Robots-Tag": "noindex, nofollow, noarchive", "Cache-Control": "private, no-store" };

function validKey(expected, authorization) {
  if (!expected || expected.length < 24 || expected.length > 128) return false;
  const wanted = `Basic ${btoa(`preview:${expected}`)}`;
  if (authorization?.length !== wanted.length) return false;
  let difference = 0;
  for (let i = 0; i < wanted.length; i++) difference |= authorization.charCodeAt(i) ^ wanted.charCodeAt(i);
  return difference === 0;
}

export default {
  async fetch(request, env, context) {
    const url = new URL(request.url);
    const path = url.pathname;
    // Vinext prerenders via a private loopback Node server. Workerd (including
    // the hosted preview) always has WebSocketPair and stays behind the gate.
    if (typeof WebSocketPair === "undefined" && url.hostname === "127.0.0.1"
      && request.method === "GET" && request.headers.has("x-vinext-prerender-secret")
      && !path.startsWith("/api/")) {
      return handler.fetch(request, env, context);
    }
    if (path === "/robots.txt") {
      return new Response("User-agent: *\nDisallow: /\n", {
        headers: { ...noIndex, "Content-Type": "text/plain; charset=utf-8" },
      });
    }
    if (!env.VISIBLY_PREVIEW_KEY) {
      return new Response("Náhled zatím není zpřístupněný.", { status: 503, headers: noIndex });
    }
    if (!validKey(env.VISIBLY_PREVIEW_KEY, request.headers.get("authorization"))) {
      return new Response("Přístup k náhledu vyžaduje přihlášení.", {
        status: 401,
        headers: { ...noIndex, "WWW-Authenticate": 'Basic realm="Visibly preview", charset="UTF-8"' },
      });
    }
    if (path === "/api/poptavka/inbox" || path === "/api/poptavka/mereni") {
      return Response.json({ code: "not_found" }, { status: 404, headers: noIndex });
    }
    if (path === "/api/poptavka") {
      if (request.method !== "POST") {
        return Response.json({ code: "method_not_allowed" }, { status: 405, headers: { ...noIndex, Allow: "POST" } });
      }
      if (!env.VISIBLY_LEADS_API || !env.VISIBLY_LEADS_WRITE_TOKEN) {
        return Response.json({ code: "unavailable" }, { status: 503, headers: noIndex });
      }
      const response = await forwardInquiry(request, "submit", {
        writeToken: env.VISIBLY_LEADS_WRITE_TOKEN,
        fetch: (outgoing) => env.VISIBLY_LEADS_API.fetch(outgoing),
      });
      const headers = new Headers(response.headers);
      for (const [name, value] of Object.entries(noIndex)) headers.set(name, value);
      return new Response(response.body, { status: response.status, headers });
    }

    const response = await handler.fetch(request, env, context);
    const headers = new Headers(response.headers);
    headers.set("X-Robots-Tag", noIndex["X-Robots-Tag"]);
    headers.set("Cache-Control", noIndex["Cache-Control"]);
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  },
};
