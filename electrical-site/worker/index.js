// Cloudflare Worker: handles the contact form at /api/contact.
// Every other request is served from the static site in the "out" folder.

// The client's Gmail. It must be added and verified as a destination address
// in Cloudflare Email Routing first. You can list more than one address.
const NOTIFY_TO = ["bb572998ss@outlook.com"];

// Must be an address on bensheilla.com (the domain with Email Routing enabled).
const FROM = { email: "sales@bensheilla.com", name: "Bensheilla website" };

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

// Single-line text: removes line breaks (prevents email header tricks) and caps length.
const clean = (value, max) =>
  String(value ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, max);

async function handleContact(request, env) {
  // Only accept submissions that come from this same website.
  const origin = request.headers.get("Origin");
  if (origin && new URL(origin).host !== new URL(request.url).host) {
    return json({ error: "Not allowed." }, 403);
  }

  let data;
  try {
    data = await request.json();
  } catch {
    return json({ error: "Invalid request." }, 400);
  }

  // Honeypot: real visitors never fill this hidden field, bots often do.
  if (data.company) return json({ ok: true });

  const name = clean(data.name, 100);
  const email = clean(data.email, 150);
  const phone = clean(data.phone, 40);
  const product = clean(data.product, 150);
  const message = String(data.message ?? "").trim().slice(0, 3000);

  if (!name || !message) {
    return json({ error: "Please enter your name and message." }, 400);
  }
  if (!email && !phone) {
    return json({ error: "Please give an email address or phone number." }, 400);
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ error: "Please enter a valid email address." }, 400);
  }

  const text = [
    "New enquiry from the website",
    "",
    `Name: ${name}`,
    `Email: ${email || "not given"}`,
    `Phone: ${phone || "not given"}`,
    product ? `Product: ${product}` : "",
    "",
    "Message:",
    message,
  ]
    .filter((line, i) => line !== "" || i > 0)
    .join("\n");

  try {
    await env.EMAIL.send({
      to: NOTIFY_TO,
      from: FROM,
      subject: `New website enquiry from ${name}`,
      text,
      ...(email ? { replyTo: email } : {}),
    });
  } catch (err) {
    console.error("Email send failed:", err && err.code, err && err.message);
    return json({ error: "We could not send your message. Please try again shortly." }, 500);
  }

  return json({ ok: true });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/contact") {
      if (request.method !== "POST") return json({ error: "Method not allowed." }, 405);
      return handleContact(request, env);
    }

    return env.ASSETS.fetch(request);
  },
};
