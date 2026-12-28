// Webinar registration: saves the attendee to Brevo (list #3) with their answers.
// The Brevo key lives in the Cloudflare Pages secret BREVO_API_KEY, never in this code.
const LIST_ID = 3;
const FIELDS = {
  business_name: "BUSINESS_NAME",
  business_type: "BUSINESS_TYPE",
  role: "ROLE",
  instagram: "INSTAGRAM",
  followers: "IG_FOLLOWERS",
  monthly_sales: "MONTHLY_SALES",
  find_customers: "FIND_CUSTOMERS",
  has_website: "HAS_WEBSITE",
  challenge: "CHALLENGE",
  whatsapp: "WA_NUMBER",
};

const clean = (v, max = 300) => String(v ?? "").replace(/[\u0000-\u001f]/g, " ").trim().slice(0, max);

export async function onRequestPost({ request, env }) {
  let data;
  const type = request.headers.get("content-type") || "";
  if (type.includes("application/json")) data = await request.json().catch(() => ({}));
  else data = Object.fromEntries(await request.formData());

  // Honeypot: bots fill the hidden "company" field.
  if (clean(data.company)) return json({ ok: true });

  const email = clean(data.email, 120).toLowerCase();
  const name = clean(data.name, 80);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !name) {
    return json({ ok: false, error: "Please add your name and a valid email." }, 400);
  }
  const [first, ...rest] = name.split(/\s+/);
  const attributes = { FIRSTNAME: first, LASTNAME: rest.join(" "), SOURCE: clean(data.source, 60) || "webinar-page" };
  for (const [k, attr] of Object.entries(FIELDS)) attributes[attr] = clean(data[k]);
  const owner = /owner|decision/i.test(attributes.ROLE);
  const selling = !/just starting|below/i.test(attributes.MONTHLY_SALES);
  attributes.QUALIFIED = owner && selling ? "yes" : "no";

  const res = await fetch("https://api.brevo.com/v3/contacts", {
    method: "POST",
    headers: { "api-key": env.BREVO_API_KEY, "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({ email, attributes, listIds: [LIST_ID], updateEnabled: true }),
  });
  if (!res.ok && res.status !== 204) {
    const detail = await res.text();
    console.log("brevo error", res.status, detail);
    return json({ ok: false, error: "Something went wrong. Please try again, or message us on WhatsApp." }, 502);
  }
  return json({ ok: true });
}

function json(body, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
}
