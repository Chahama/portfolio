import { z } from "zod";

export const contactLimits = {
  name: 100,
  email: 200,
  subject: 150,
  messageMin: 20,
  messageMax: 5000,
} as const;

/** Shared by the contact form (client) and the /api/contact route (server). */
export const contactSchema = z.object({
  name: z
    .string({ required_error: "Enter your name.", invalid_type_error: "Enter your name." })
    .trim()
    .min(2, "Enter your name.")
    .max(contactLimits.name, `Keep your name under ${contactLimits.name} characters.`),
  email: z
    .string({
      required_error: "Enter your email address.",
      invalid_type_error: "Enter your email address.",
    })
    .trim()
    .min(1, "Enter your email address.")
    .max(contactLimits.email, "This email address is too long.")
    .email("Enter a valid email address, like name@company.com."),
  subject: z
    .string()
    .trim()
    .max(contactLimits.subject, `Keep the subject under ${contactLimits.subject} characters.`)
    .optional(),
  message: z
    .string({ required_error: "Write a message.", invalid_type_error: "Write a message." })
    .trim()
    .min(
      contactLimits.messageMin,
      `Write at least ${contactLimits.messageMin} characters so I know how I can help.`,
    )
    .max(
      contactLimits.messageMax,
      `Keep your message under ${contactLimits.messageMax.toLocaleString("en-US")} characters.`,
    ),
});

export type ContactInput = z.infer<typeof contactSchema>;

export type ContactResponse =
  | { ok: true }
  | {
      ok: false;
      error: string;
      code?: "invalid" | "rate_limited" | "not_configured" | "delivery_failed";
    };
