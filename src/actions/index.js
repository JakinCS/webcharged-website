import { ActionError, defineAction } from "astro:actions";
import { z } from "astro/zod";
import { env } from "cloudflare:workers";

const honeypotSchema = z.looseObject({ nickname: z.string().optional() });

const estimateSchema = z.object({
  website_type: z.string().trim().min(1, "Website type is required."),
  number_of_pages: z.string().trim().min(1, "Number of pages is required."),
  features: z.array(z.string()).default([]),
  name: z.string().trim().min(1, "Name is required."),
  email: z.email({ error: "Invalid email address." }),
  business_name: z.string().trim().min(1, "Business name is required."),
  current_website: z.string().optional().default(""),
  message: z.string().optional().default(""),
  nickname: z.string().optional().default(""),
});

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export const server = {
  submitEstimate: defineAction({
    input: honeypotSchema,
    handler: async (input) => {
      if (input.nickname) return { success: true };

      const parsed = estimateSchema.safeParse(input);
      if (!parsed.success) {
        throw new ActionError({
          code: "BAD_REQUEST",
          message: "Please check your form and try again.",
        });
      }

      const { website_type, number_of_pages, features, name, email, business_name, current_website, message } = parsed.data;
      const apiKey = env.BREVO_API_KEY;
      const toEmail = env.TO_EMAIL;

      if (typeof apiKey !== "string" || !apiKey || typeof toEmail !== "string" || !toEmail) {
        console.error("Estimate form email service is not configured.");
        // throw new ActionError({
        //   code: "INTERNAL_SERVER_ERROR",
        //   message: "Failed to send. Please try again.",
        // });
        throw new ActionError({
          code: "INTERNAL_SERVER_ERROR",
          message: `DEBUG: Missing env vars (hasApiKey=${Boolean(apiKey)}, hasToEmail=${Boolean(toEmail)})`,
        });
      }

      const safeName = name.replace(/[\r\n]/g, " ");
      const htmlContent = `
        <h2>New Estimate Form Submission</h2>
        <p><strong>Website Type:</strong> ${escapeHtml(website_type)}</p>
        <p><strong>Number of Pages:</strong> ${escapeHtml(number_of_pages)}</p>
        <p><strong>Features:</strong> ${features.map(escapeHtml).join(", ")}</p>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Business Name:</strong> ${escapeHtml(business_name)}</p>
        <p><strong>Current Website:</strong> ${escapeHtml(current_website)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message).replace(/\r?\n/g, "<br>")}</p>
      `;

      let response;
      try {
        response = await fetch("https://api.brevo.com/v3/smtp/email", {
          method: "POST",
          headers: {
            accept: "application/json",
            "api-key": apiKey,
            "content-type": "application/json",
          },
          body: JSON.stringify({
            sender: { name: "Contact Form", email: "noreply@webchargedsolutions.com" },
            to: [{ email: toEmail }],
            replyTo: { email, name },
            subject: `New estimate form submission from ${safeName}`,
            htmlContent,
          }),
        });
      } catch (error) {
        console.error("Brevo email request failed:", error);
        // throw new ActionError({
        //   code: "INTERNAL_SERVER_ERROR",
        //   message: "Failed to send. Please try again.",
        // });
        throw new ActionError({
          code: "INTERNAL_SERVER_ERROR",
          message: `DEBUG: Fetch threw: ${error instanceof Error ? error.message : String(error)}`,
        });
      }

      if (!response.ok) {
        console.error("Brevo email request failed with status:", response.status, await response.text());
        // throw new ActionError({
        //   code: "INTERNAL_SERVER_ERROR",
        //   message: "Failed to send. Please try again.",
        // });
        const errText = await response.text();
        throw new ActionError({
          code: "INTERNAL_SERVER_ERROR",
          message: `DEBUG: Brevo ${response.status}: ${errText}`,
        });
      }

      return { success: true };
    },
  }),
};
