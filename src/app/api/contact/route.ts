import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import fs from "fs";
import path from "path";

interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
  clientIp: string;
  deliveryStatus: "email_sent" | "saved_locally";
}

function saveSubmissionLocally(submission: ContactSubmission): void {
  try {
    const dataDir = path.join(process.cwd(), "data");
    const filePath = path.join(dataDir, "contact_messages.json");

    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    let messages: ContactSubmission[] = [];
    if (fs.existsSync(filePath)) {
      try {
        const fileContent = fs.readFileSync(filePath, "utf-8");
        messages = JSON.parse(fileContent);
        if (!Array.isArray(messages)) messages = [];
      } catch {
        messages = [];
      }
    }

    messages.unshift(submission);
    fs.writeFileSync(filePath, JSON.stringify(messages, null, 2), "utf-8");
    console.log(
      `[Contact API] Saved message from "${submission.name}" <${submission.email}> to data/contact_messages.json`
    );
  } catch (err) {
    console.error("[Contact API] Failed to save submission locally:", err);
  }
}


// Basic in-memory rate limiting map: IP -> { count, expiresAt }
const rateLimitMap = new Map<string, { count: number; expiresAt: number }>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5; // Max 5 submissions per window

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(ip);

  // Clean up expired entry or create new
  if (!record || now > record.expiresAt) {
    rateLimitMap.set(ip, { count: 1, expiresAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (record.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  record.count += 1;
  return false;
}

// RFC 5322 compliant regex for standard email validation
const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function generateEmailTemplate(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
  ip: string;
  timestamp: string;
}): string {
  const safeName = escapeHtml(data.name);
  const safeEmail = escapeHtml(data.email);
  const safeSubject = escapeHtml(data.subject);
  const safeMessage = escapeHtml(data.message);
  const safeIp = escapeHtml(data.ip);
  const safeTimestamp = escapeHtml(data.timestamp);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Contact Submission</title>
  <style>
    body {
      margin: 0;
      padding: 0;
      background-color: #0b0f19;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      color: #f1f5f9;
      -webkit-font-smoothing: antialiased;
    }
    .wrapper {
      width: 100%;
      background-color: #0b0f19;
      padding: 40px 16px;
    }
    .container {
      max-width: 600px;
      margin: 0 auto;
      background-color: #111827;
      border: 1px solid #1e293b;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.5);
    }
    .header {
      background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
      padding: 24px 32px;
      border-bottom: 1px solid #1e293b;
    }
    .badge {
      display: inline-block;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: #3b82f6;
      background: rgba(59, 130, 246, 0.15);
      border: 1px solid rgba(59, 130, 246, 0.3);
      padding: 4px 10px;
      border-radius: 9999px;
      margin-bottom: 10px;
    }
    .title {
      font-size: 20px;
      font-weight: 700;
      color: #ffffff;
      margin: 0;
    }
    .content {
      padding: 32px;
    }
    .info-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 24px;
    }
    .info-table td {
      padding: 10px 0;
      border-bottom: 1px solid #1e293b;
      font-size: 14px;
      vertical-align: top;
    }
    .info-label {
      width: 90px;
      color: #94a3b8;
      font-weight: 600;
    }
    .info-value {
      color: #f8fafc;
      font-weight: 500;
    }
    .info-value a {
      color: #3b82f6;
      text-decoration: none;
    }
    .message-card {
      background-color: #0b0f19;
      border: 1px solid #1e293b;
      border-radius: 8px;
      padding: 20px;
      margin-top: 20px;
    }
    .message-title {
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #94a3b8;
      margin: 0 0 12px 0;
    }
    .message-body {
      color: #e2e8f0;
      font-size: 14px;
      line-height: 1.6;
      white-space: pre-wrap;
      word-break: break-word;
      margin: 0;
    }
    .footer {
      background-color: #0b0f19;
      padding: 20px 32px;
      border-top: 1px solid #1e293b;
      font-size: 12px;
      color: #64748b;
      display: flex;
      justify-content: space-between;
    }
  </style>
</head>
<body>
  <div class="wrapper">
    <div class="container">
      <div class="header">
        <span class="badge">Contact Submission</span>
        <h1 class="title">${safeSubject}</h1>
      </div>
      <div class="content">
        <table class="info-table">
          <tr>
            <td class="info-label">From:</td>
            <td class="info-value"><strong>${safeName}</strong></td>
          </tr>
          <tr>
            <td class="info-label">Email:</td>
            <td class="info-value"><a href="mailto:${safeEmail}">${safeEmail}</a></td>
          </tr>
          <tr>
            <td class="info-label">Subject:</td>
            <td class="info-value">${safeSubject}</td>
          </tr>
          <tr>
            <td class="info-label">Received:</td>
            <td class="info-value">${safeTimestamp}</td>
          </tr>
        </table>

        <div class="message-card">
          <p class="message-title">Message Body</p>
          <div class="message-body">${safeMessage}</div>
        </div>
      </div>
      <div class="footer">
        <span>Sender IP: ${safeIp}</span>
        <span>Secure Serverless Email Dispatcher</span>
      </div>
    </div>
  </div>
</body>
</html>`;
}

export async function POST(req: NextRequest) {
  try {
    // 1. Parse JSON body
    let body: Record<string, unknown>;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { success: false, error: "Invalid JSON format in request body." },
        { status: 400 }
      );
    }

    const {
      name,
      email,
      subject,
      message,
      _gotcha,
      honeypot,
    } = body as {
      name?: unknown;
      email?: unknown;
      subject?: unknown;
      message?: unknown;
      _gotcha?: unknown;
      honeypot?: unknown;
    };

    // 2. Anti-Spam Honeypot Check
    // If a bot filled out the hidden honeypot fields, drop the payload silently with a 200 OK
    if (
      (typeof _gotcha === "string" && _gotcha.trim() !== "") ||
      (typeof honeypot === "string" && honeypot.trim() !== "")
    ) {
      return NextResponse.json(
        { success: true, message: "Message sent successfully." },
        { status: 200 }
      );
    }

    // 3. Rate Limiting Check
    const forwarded = req.headers.get("x-forwarded-for");
    const clientIp = forwarded
      ? forwarded.split(",")[0].trim()
      : req.headers.get("x-real-ip") || "127.0.0.1";

    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        {
          success: false,
          error: "Too many requests. Please wait a few minutes before submitting again.",
        },
        { status: 429 }
      );
    }

    // 4. Input Validation
    const validationErrors: string[] = [];

    const trimmedName = typeof name === "string" ? name.trim() : "";
    const trimmedEmail = typeof email === "string" ? email.trim() : "";
    const trimmedSubject = typeof subject === "string" ? subject.trim() : "";
    const trimmedMessage = typeof message === "string" ? message.trim() : "";

    if (!trimmedName) {
      validationErrors.push("The 'name' field is required.");
    } else if (trimmedName.length > 100) {
      validationErrors.push("The 'name' field must be less than 100 characters.");
    }

    if (!trimmedEmail) {
      validationErrors.push("The 'email' field is required.");
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      validationErrors.push("The 'email' format is invalid.");
    } else if (trimmedEmail.length > 254) {
      validationErrors.push("The 'email' field must be less than 254 characters.");
    }

    if (!trimmedSubject) {
      validationErrors.push("The 'subject' field is required.");
    } else if (trimmedSubject.length > 200) {
      validationErrors.push("The 'subject' field must be less than 200 characters.");
    }

    if (!trimmedMessage) {
      validationErrors.push("The 'message' field is required.");
    } else if (trimmedMessage.length > 5000) {
      validationErrors.push("The 'message' field must be less than 5000 characters.");
    }

    if (validationErrors.length > 0) {
      return NextResponse.json(
        {
          success: false,
          error: "Validation failed.",
          details: validationErrors,
        },
        { status: 400 }
      );
    }

    // 5. Setup Email Delivery and Fallback Storage
    const {
      SMTP_HOST,
      SMTP_PORT,
      SMTP_USER,
      SMTP_PASS,
      RECIPIENT_EMAIL,
      WEB3FORMS_ACCESS_KEY,
      RESEND_API_KEY,
    } = process.env;

    const targetRecipient = RECIPIENT_EMAIL || "udayrajdps2005@gmail.com";
    const hasSmtpConfig = Boolean(
      SMTP_HOST && SMTP_USER && SMTP_PASS
    );

    const timestamp =
      new Date().toLocaleString("en-US", {
        dateStyle: "medium",
        timeStyle: "short",
        timeZone: "UTC",
      }) + " UTC";

    const submissionRecord: ContactSubmission = {
      id: Date.now().toString(36) + Math.random().toString(36).substring(2, 7),
      name: trimmedName,
      email: trimmedEmail,
      subject: trimmedSubject,
      message: trimmedMessage,
      timestamp,
      clientIp,
      deliveryStatus: "saved_locally",
    };

    const htmlContent = generateEmailTemplate({
      name: trimmedName,
      email: trimmedEmail,
      subject: trimmedSubject,
      message: trimmedMessage,
      ip: clientIp,
      timestamp: timestamp,
    });

    const plainTextContent = `New Contact Form Submission
---------------------------------------
From: ${trimmedName}
Email: ${trimmedEmail}
Subject: ${trimmedSubject}
Date: ${timestamp}
IP: ${clientIp}

Message:
${trimmedMessage}
`;

    let emailDispatched = false;

    // A. Web3Forms Free API (No credit card or setup needed; delivers directly to email)
    if (WEB3FORMS_ACCESS_KEY) {
      try {
        const web3Response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: WEB3FORMS_ACCESS_KEY,
            name: trimmedName,
            email: trimmedEmail,
            subject: `[Portfolio Inquiry] ${trimmedSubject}`,
            message: trimmedMessage,
            from_name: "Portfolio Contact Form",
          }),
        });

        const web3Data = await web3Response.json();
        if (web3Response.ok && web3Data.success) {
          emailDispatched = true;
          submissionRecord.deliveryStatus = "email_sent";
          console.log(`[Contact API] Email dispatched via Web3Forms to inbox`);
        } else {
          console.warn("[Contact API] Web3Forms dispatch failed:", web3Data);
        }
      } catch (web3Err) {
        console.warn("[Contact API] Web3Forms network error:", web3Err);
      }
    }

    // B. Resend Free API (Generous free tier with developer-first API)
    if (!emailDispatched && RESEND_API_KEY) {
      try {
        const resendResponse = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${RESEND_API_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: "Portfolio Contact <onboarding@resend.dev>",
            to: [targetRecipient],
            reply_to: trimmedEmail,
            subject: `[Contact Form] ${trimmedSubject}`,
            html: htmlContent,
          }),
        });

        const resendData = await resendResponse.json();
        if (resendResponse.ok && resendData.id) {
          emailDispatched = true;
          submissionRecord.deliveryStatus = "email_sent";
          console.log(`[Contact API] Email dispatched via Resend to ${targetRecipient}`);
        } else {
          console.warn("[Contact API] Resend API returned error:", resendData);
        }
      } catch (resendErr) {
        console.warn("[Contact API] Resend request failed:", resendErr);
      }
    }

    // C. Traditional Nodemailer SMTP Dispatch
    if (!emailDispatched && hasSmtpConfig) {
      try {
        const port = Number(SMTP_PORT) || 587;
        const isSecure = port === 465;

        const transporter = nodemailer.createTransport({
          host: SMTP_HOST,
          port: port,
          secure: isSecure,
          auth: {
            user: SMTP_USER,
            pass: SMTP_PASS,
          },
        });

        await transporter.sendMail({
          from: `"${trimmedName}" <${SMTP_USER}>`,
          replyTo: trimmedEmail,
          to: targetRecipient,
          subject: `[Contact Form] ${trimmedSubject}`,
          text: plainTextContent,
          html: htmlContent,
        });

        emailDispatched = true;
        submissionRecord.deliveryStatus = "email_sent";
        console.log(`[Contact API] Email successfully dispatched via SMTP to ${targetRecipient}`);
      } catch (mailError) {
        console.warn(
          "[Contact API] SMTP dispatch failed; recording submission locally:",
          mailError
        );
      }
    }

    if (!emailDispatched) {
      console.log(
        `[Contact API] Notice: Email API or SMTP not configured in environment. Message saved to data/contact_messages.json.`
      );
    }

    // Always store message locally so that inquiries are never lost
    saveSubmissionLocally(submissionRecord);

    return NextResponse.json(
      {
        success: true,
        message: "Your message has been received successfully! I will get back to you shortly.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[Contact API] Error processing request:", error);
    return NextResponse.json(
      {
        success: false,
        error: "An unexpected error occurred while processing your request. Please try again later.",
      },
      { status: 500 }
    );
  }
}
