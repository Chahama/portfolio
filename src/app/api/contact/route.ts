import { NextResponse } from "next/server";
import { Resend } from "resend";

import { profile } from "@/content/profile";
import { contactSchema, type ContactResponse } from "@/lib/contact-schema";
import { clientIp, createRateLimiter } from "@/lib/rate-limit";

// TODO: replace with an address on a domain you verified in Resend (e.g. "Portfolio <hello@your-domain.com>").
// onboarding@resend.dev works without a domain, but then Resend only delivers to the
// email address of your Resend account, so CONTACT_TO_EMAIL must be that address.
const FROM_ADDRESS = "Portfolio <onboarding@resend.dev>";

// 3 messages per IP every 10 minutes. TODO: see src/lib/rate-limit.ts to make it durable.
const checkRateLimit = createRateLimiter({ limit: 3, windowMs: 10 * 60 * 1000 });

function reply(body: ContactResponse, status = 200, headers?: HeadersInit) {
  return NextResponse.json(body, { status, headers });
}

const deliveryFailed = () =>
  reply(
    {
      ok: false,
      code: "delivery_failed",
      error: `The message couldn't be delivered. Try again in a few minutes, or email me at ${profile.email}.`,
    },
    502,
  );

export async function POST(request: Request) {
  const limit = checkRateLimit(clientIp(request));
  if (!limit.ok) {
    const minutes = Math.ceil(limit.retryAfterSeconds / 60);
    return reply(
      {
        ok: false,
        code: "rate_limited",
        error: `Too many messages sent from your connection. Try again in ${minutes} minute${minutes === 1 ? "" : "s"}, or email me at ${profile.email}.`,
      },
      429,
      { "Retry-After": String(limit.retryAfterSeconds) },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return reply({ ok: false, code: "invalid", error: "The request body must be JSON." }, 400);
  }

  // Spam trap: bots fill the hidden "website" field. Pretend it worked and drop it.
  if (
    typeof payload === "object" &&
    payload !== null &&
    "website" in payload &&
    typeof payload.website === "string" &&
    payload.website.trim() !== ""
  ) {
    return reply({ ok: true });
  }

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return reply(
      { ok: false, code: "invalid", error: first?.message ?? "Check the form and try again." },
      400,
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    console.error("Contact form: RESEND_API_KEY or CONTACT_TO_EMAIL is not set.");
    return reply(
      {
        ok: false,
        code: "not_configured",
        error: `The contact form isn't set up yet. Email me directly at ${profile.email}.`,
      },
      503,
    );
  }

  const { name, email, subject, message } = parsed.data;
  const text = [
    `From: ${name} <${email}>`,
    subject ? `Subject: ${subject}` : null,
    "",
    message,
    "",
    "Sent from the contact form on your portfolio.",
  ]
    .filter((line) => line !== null)
    .join("\n");

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: FROM_ADDRESS,
      to: [to],
      replyTo: email,
      subject: subject ? `Portfolio: ${subject}` : `Portfolio: message from ${name}`,
      text,
    });

    if (error) {
      console.error(`Resend rejected the message: ${error.name}: ${error.message}`);
      return deliveryFailed();
    }
  } catch (error) {
    console.error("Contact form delivery failed", error);
    return deliveryFailed();
  }

  return reply({ ok: true });
}
