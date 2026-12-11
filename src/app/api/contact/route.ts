import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

function buildWebhookBody(
  webhookUrl: string,
  payload: { name: string; email: string; subject: string; message: string }
) {
  const formattedText = [
    `New Portfolio Inquiry`,
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Subject: ${payload.subject}`,
    `Message: ${payload.message}`,
  ].join("\n");

  if (
    webhookUrl.includes("discord.com/api/webhooks") ||
    webhookUrl.includes("discordapp.com/api/webhooks")
  ) {
    return { content: formattedText };
  }

  if (webhookUrl.includes("hooks.slack.com")) {
    return { text: formattedText };
  }

  // Compatible with Formspree and standard JSON webhooks
  return {
    name: payload.name,
    email: payload.email,
    subject: payload.subject,
    _subject: `[Portfolio] ${payload.subject}`,
    message: payload.message,
    receivedAt: new Date().toISOString(),
  };
}

/**
 * Validates and processes portfolio contact submissions.
 * Forwards payloads to Formspree, Discord, Slack, or any JSON webhook when CONTACT_WEBHOOK_URL is set.
 */
export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const subject = body.subject?.trim() || "Portfolio Inquiry";
    const message = body.message?.trim() ?? "";

    if (name.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Name must be at least 2 characters." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (message.length < 10) {
      return NextResponse.json(
        { ok: false, error: "Message must be at least 10 characters." },
        { status: 400 }
      );
    }

    const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
    if (webhookUrl) {
      const webhookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(buildWebhookBody(webhookUrl, { name, email, subject, message })),
      });

      if (!webhookRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            error: "Message forwarding service returned an error. Please email me directly.",
          },
          { status: 502 }
        );
      }
    }

    return NextResponse.json({
      ok: true,
      message: `Thank you, ${name}. Your message has been received — I'll respond at ${email} soon.`,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
