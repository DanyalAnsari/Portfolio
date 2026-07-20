import { Resend } from "resend";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const resend = new Resend(process.env.RESEND_API_KEY);

const schema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  email: z.string().email("Invalid email address"),
  project: z.string().max(200).optional(),
  message: z.string().min(10, "Message too short").max(2000),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 422 }
      );
    }

    const { name, email, project, message } = parsed.data;

    const { error } = await resend.emails.send({
      from: `Danyal Ansari Portfolio <${process.env.CONTACT_FROM}>`,
      to: process.env.CONTACT_TO!,
      replyTo: email,
      subject: `New message from ${name}${project ? ` — ${project}` : ""}`,
      html: `
        <!DOCTYPE html>
        <html lang="en">
          <head>
            <meta charset="UTF-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          </head>
          <body style="margin:0;padding:0;background:#0d0d0d;font-family:'Inter',system-ui,sans-serif;">
            <table width="100%" cellpadding="0" cellspacing="0" style="padding:40px 20px;">
              <tr>
                <td align="center">
                  <table width="560" cellpadding="0" cellspacing="0" style="background:#141414;border:1px solid #222;border-radius:16px;overflow:hidden;">

                    <!-- Header -->
                    <tr>
                      <td style="padding:32px 40px 24px;border-bottom:1px solid #222;">
                        <p style="margin:0;font-size:11px;letter-spacing:0.2em;text-transform:uppercase;color:#555;font-family:monospace;">
                          portfolio · contact form
                        </p>
                        <h1 style="margin:8px 0 0;font-size:22px;font-weight:600;color:#f5f5f5;letter-spacing:-0.02em;">
                          New message from ${name}
                        </h1>
                      </td>
                    </tr>

                    <!-- Body -->
                    <tr>
                      <td style="padding:32px 40px;">

                        <!-- Meta row -->
                        <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:28px;">
                          <tr>
                            <td style="padding:12px 16px;background:#1a1a1a;border:1px solid #222;border-radius:10px;">
                              <table width="100%" cellpadding="0" cellspacing="0">
                                <tr>
                                  <td style="padding:6px 0;border-bottom:1px solid #222;">
                                    <span style="font-size:10px;letter-spacing:0.15em;text-transform:uppercase;color:#555;font-family:monospace;">From</span>
                                    <p style="margin:4px 0 0;font-size:14px;color:#d4d4d4;">${name}</p>
                                  </td>
                                </tr>
                                <tr>
                                  <td style="padding:6px 0;border-bottom:1px solid #222;">
                                    <span style="font-size:10px;letter-spacing:0.15em;text-transform:uppercase;color:#555;font-family:monospace;">Email</span>
                                    <p style="margin:4px 0 0;font-size:14px;color:#d4d4d4;">
                                      <a href="mailto:${email}" style="color:#6366f1;text-decoration:none;">${email}</a>
                                    </p>
                                  </td>
                                </tr>
                                ${
                                  project
                                    ? `
                                <tr>
                                  <td style="padding:6px 0;">
                                    <span style="font-size:10px;letter-spacing:0.15em;text-transform:uppercase;color:#555;font-family:monospace;">Building</span>
                                    <p style="margin:4px 0 0;font-size:14px;color:#d4d4d4;">${project}</p>
                                  </td>
                                </tr>`
                                    : ""
                                }
                              </table>
                            </td>
                          </tr>
                        </table>

                        <!-- Message -->
                        <p style="margin:0 0 10px;font-size:10px;letter-spacing:0.15em;text-transform:uppercase;color:#555;font-family:monospace;">
                          Message
                        </p>
                        <div style="background:#1a1a1a;border:1px solid #222;border-radius:10px;padding:20px 24px;">
                          <p style="margin:0;font-size:14px;line-height:1.8;color:#a3a3a3;white-space:pre-wrap;">${message}</p>
                        </div>

                        <!-- Reply CTA -->
                        <table width="100%" cellpadding="0" cellspacing="0" style="margin-top:28px;">
                          <tr>
                            <td>
                              <a
                                href="mailto:${email}"
                                style="display:inline-block;background:#f5f5f5;color:#0d0d0d;font-size:13px;font-weight:600;padding:12px 28px;border-radius:9999px;text-decoration:none;letter-spacing:-0.01em;"
                              >
                                Reply to ${name} →
                              </a>
                            </td>
                          </tr>
                        </table>

                      </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                      <td style="padding:20px 40px;border-top:1px solid #222;">
                        <p style="margin:0;font-size:11px;color:#444;font-family:monospace;">
                          sent via danyalansari.dev · ${new Date().toUTCString()}
                        </p>
                      </td>
                    </tr>

                  </table>
                </td>
              </tr>
            </table>
          </body>
        </html>
      `,
    });

    if (error) {
      console.error("[contact] resend error:", error);
      return NextResponse.json(
        { error: "Failed to send email" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err) {
    console.error("[contact] unexpected error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
