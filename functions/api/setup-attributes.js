// One-time helper: creates the custom contact fields in Brevo. Safe to run twice.
// Remove this file after it has run.
const NAMES = ["BUSINESS_NAME", "BUSINESS_TYPE", "ROLE", "INSTAGRAM", "IG_FOLLOWERS", "MONTHLY_SALES",
  "FIND_CUSTOMERS", "HAS_WEBSITE", "CHALLENGE", "WA_NUMBER", "SOURCE", "QUALIFIED"];

export async function onRequestGet({ request, env }) {
  if (new URL(request.url).searchParams.get("go") !== "omw-setup-2812") return new Response("Not found", { status: 404 });
  const out = [];
  for (const n of NAMES) {
    const r = await fetch(`https://api.brevo.com/v3/contacts/attributes/normal/${n}`, {
      method: "POST",
      headers: { "api-key": env.BREVO_API_KEY, "content-type": "application/json" },
      body: JSON.stringify({ type: "text" }),
    });
    const t = r.ok ? "" : (await r.text()).slice(0, 120);
    out.push(`${n}: ${r.status} ${t}`);
  }
  return new Response(out.join("\n"), { headers: { "content-type": "text/plain" } });
}
