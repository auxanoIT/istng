import nodemailer from "nodemailer";
import { siteIdentity } from "../data/site-identity";
import { paymentEnquiryLabel, paymentPreferences, type PaymentPreference } from "./payment-preference";
import type { Solar } from "./solar-assessment";

export type EnquiryEmailDetails = {
  name: string;
  company: string;
  email: string;
  phone: string;
  serviceInterest: string;
  message: string;
  context: "hero" | "contact" | "consultation";
  paymentPreference?: PaymentPreference;
  solar?: Solar;
  notes?: string;
};

// This mailbox forwards internally; sending to its aliases as well duplicates alerts.
const recipients = ["ask@istng.com"];
const safeEmailPattern = /^[^\s<>"'\\]+@[^\s<>"'\\]+$/;
const escapeHtml = (value: string) => value.replace(/[&<>"']/g, character =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]!);

const sourceBadges: Record<EnquiryEmailDetails["context"], string> = {
  hero: "Homepage solar enquiry",
  consultation: "Book consultation",
  contact: "Contact form",
};

const sourceLabels: Record<EnquiryEmailDetails["context"], string> = {
  hero: "Homepage solar enquiry (hero)",
  consultation: "Consultation form (consultation)",
  contact: "Contact form (contact)",
};

function getSafeMailto(email: string) {
  const trimmed = email.trim();
  return safeEmailPattern.test(trimmed) ? trimmed : undefined;
}

function formatEmailCell(email: string) {
  const safeEmail = getSafeMailto(email);
  if (!safeEmail) return escapeHtml(email);
  const escaped = escapeHtml(safeEmail);
  return `<a href="mailto:${escaped}" style="color:#002A3E;text-decoration:underline;font-weight:600;">${escaped}</a>`;
}

function formatPhoneCell(phone: string) {
  const telHref = phone.trim().replace(/(?!^\+)[^\d]/g, "");
  const escaped = escapeHtml(phone);
  if (telHref.replace(/\D/g, "").length < 5) return escaped;
  return `<a href="tel:${telHref}" style="color:#002A3E;text-decoration:underline;font-weight:600;">${escaped}</a>`;
}

function renderKeyValueRows(rows: Array<[string, string, boolean?]>) {
  return rows.map(([label, value, isRawHtml], index) => {
    const borderTop = index === 0 ? "none" : "1px solid #E3E8EB";
    const renderedValue = isRawHtml ? value : escapeHtml(value);
    return `<tr>
      <td style="padding:10px 14px;border-top:${borderTop};width:36%;font-size:13px;font-weight:600;color:#526574;vertical-align:top;">${escapeHtml(label)}</td>
      <td style="padding:10px 14px;border-top:${borderTop};font-size:14px;line-height:1.5;color:#002A3E;vertical-align:top;word-break:break-word;">${renderedValue}</td>
    </tr>`;
  }).join("");
}

function renderSolarSection(solar: Solar) {
  const rows: Array<[string, string]> = [
    ["Preferred contact", solar.contact],
    ["Location", `${solar.area}, ${solar.state}`],
    ["Property", solar.property],
    ["Floors including ground", String(solar.levels)],
    ["Occupancy", solar.occupied],
    ["Backup duration", solar.backup],
    ["Usage", solar.usage],
  ];

  const appliancesHtml = solar.appliances.length > 0
    ? `<div style="margin-top:14px;">
        <p style="margin:0 0 8px;font-size:13px;font-weight:700;color:#002A3E;">Appliances</p>
        <ul style="margin:0;padding:0 0 0 18px;font-size:14px;line-height:1.6;color:#002A3E;">
          ${solar.appliances.map((appliance) => {
            const name = appliance.name === "Other" ? appliance.custom : appliance.name;
            const rating = appliance.rating ? ` (${appliance.rating})` : "";
            return `<li style="margin:0 0 4px;">${escapeHtml(`${appliance.quantity} × ${name}${rating}`)}</li>`;
          }).join("")}
        </ul>
      </div>`
    : "";

  const helpBannerHtml = solar.help
    ? `<div style="margin-top:14px;padding:12px 14px;background:#FFF4E8;border-left:4px solid #FF9A48;border-radius:4px;font-size:13px;font-weight:600;color:#002A3E;">
        Customer needs help identifying loads.
      </div>`
    : "";

  return `<div style="margin-top:24px;">
    <h2 style="margin:0 0 12px;font-size:15px;font-weight:700;letter-spacing:0.2px;color:#002A3E;">Solar Project Assessment</h2>
    <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;border:1px solid #E3E8EB;border-radius:6px;background:#FFFFFF;">
      ${renderKeyValueRows(rows)}
    </table>
    ${appliancesHtml}
    ${helpBannerHtml}
  </div>`;
}

function renderProjectDetails(bodyText: string) {
  const trimmed = bodyText.trim();
  if (!trimmed) return "";

  const paragraphs = trimmed
    .split(/\n\n/)
    .map((paragraph) => `<p style="margin:0 0 10px;font-size:14px;line-height:1.65;color:#002A3E;">${escapeHtml(paragraph).replace(/\n/g, "<br>")}</p>`)
    .join("");

  return `<div style="margin-top:24px;">
    <h2 style="margin:0 0 10px;font-size:15px;font-weight:700;letter-spacing:0.2px;color:#002A3E;">Project Details</h2>
    <div style="padding:14px 16px;background:#F5F7F8;border-left:4px solid #FF9A48;border-radius:4px;">
      ${paragraphs}
    </div>
  </div>`;
}

function buildNotificationHtml(
  details: EnquiryEmailDetails,
  kind: string,
  paymentLabel?: string,
  enquiryLabel?: string,
) {
  const summaryRows: Array<[string, string, boolean?]> = [
    ["Name", details.name],
    ["Company / Household", details.company],
    ["Email", formatEmailCell(details.email), true],
    ["Phone", formatPhoneCell(details.phone), true],
    ["Service", details.serviceInterest],
    ...(paymentLabel ? [["Payment preference", paymentLabel] as [string, string]] : []),
    ["Source", sourceLabels[details.context]],
  ];

  const badges = [
    ...(enquiryLabel
      ? [`<span style="display:inline-block;margin:0 8px 6px 0;padding:4px 10px;border-radius:999px;background:#FF9A48;color:#002A3E;font-size:12px;font-weight:700;">${escapeHtml(enquiryLabel)}</span>`]
      : []),
    `<span style="display:inline-block;margin:0 8px 6px 0;padding:4px 10px;border-radius:999px;background:#344B58;color:#FFFFFF;font-size:12px;font-weight:600;">${escapeHtml(sourceBadges[details.context])}</span>`,
  ].join("");

  const solarSection = details.solar ? renderSolarSection(details.solar) : "";
  const projectBody = details.solar ? (details.notes ?? details.message) : details.message;
  const projectDetailsSection = renderProjectDetails(projectBody);
  const safeReplyEmail = getSafeMailto(details.email);
  const replyAction = safeReplyEmail
    ? `<div style="margin-top:24px;">
        <a href="mailto:${escapeHtml(safeReplyEmail)}" style="display:inline-block;padding:11px 20px;background:#002A3E;color:#FFFFFF;text-decoration:none;border-radius:6px;font-size:14px;font-weight:700;">Reply to ${escapeHtml(details.name)}</a>
      </div>`
    : "";

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"></head>
<body style="margin:0;padding:0;background:#F5F7F8;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#002A3E;">
  <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background:#F5F7F8;padding:28px 14px;">
    <tr>
      <td align="center">
        <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:620px;background:#FFFFFF;border:1px solid #E3E8EB;border-top:4px solid #FF9A48;border-radius:8px;overflow:hidden;">
          <tr>
            <td style="background:#002A3E;padding:24px 28px;color:#FFFFFF;">
              <p style="margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:1.2px;color:#FF9A48;">INTEGRATED SOLUTIONS TECHNOLOGY</p>
              <h1 style="margin:0 0 12px;font-size:22px;line-height:1.3;font-weight:700;color:#FFFFFF;">${escapeHtml(`New ${kind.toLowerCase()}`)}</h1>
              <div>${badges}</div>
            </td>
          </tr>
          <tr>
            <td style="padding:24px 28px;">
              <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;border:1px solid #E3E8EB;border-radius:6px;background:#FFFFFF;">
                ${renderKeyValueRows(summaryRows)}
              </table>
              ${solarSection}
              ${projectDetailsSection}
              ${replyAction}
            </td>
          </tr>
          <tr>
            <td style="padding:16px 28px;background:#F5F7F8;border-top:1px solid #E3E8EB;font-size:12px;line-height:1.6;color:#526574;">
              <p style="margin:0;font-weight:600;color:#002A3E;">Sent from istng.com &middot; ${escapeHtml(siteIdentity.name)}</p>
              <p style="margin:2px 0 0;">${escapeHtml(siteIdentity.address)} &middot; ${escapeHtml(siteIdentity.phone)}</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function buildEnquiryEmails(details: EnquiryEmailDetails) {
  const kind = details.context === "hero" ? "Solar energy enquiry" : "Booking & discussion enquiry";
  const paymentLabel = details.paymentPreference ? paymentPreferences[details.paymentPreference] : undefined;
  const enquiryLabel = paymentEnquiryLabel(details.paymentPreference);
  const footer = `Integrated Solutions Technology\n${siteIdentity.address}\n${siteIdentity.email} | ${siteIdentity.phone}\nhttps://istng.com`;
  const acknowledgement = [
    `Hello ${details.name},`, "",
    "Thank you for contacting Integrated Solutions Technology. We have received your enquiry.", "",
    details.context === "hero"
      ? "Our team will review your energy needs and contact you to discuss a suitable next step."
      : "Our team will review your requirements and contact you to discuss the next steps. If you requested a consultation, we will agree a date and time with you before confirming an appointment.",
    "", `Your area of interest: ${details.serviceInterest}`,
    ...(paymentLabel ? [`Payment preference: ${paymentLabel}`] : []),
    ...(details.paymentPreference === "instalments" ? ["Financing is subject to eligibility, credit approval and lender terms. Our team will explain the next steps."] : []), "",
    "If you need to add anything, reply to this email or call 08050274481.", "",
    "Kind regards,", "The Integrated Solutions Technology Team", "", footer,
  ].join("\n");
  return {
    notification: {
      to: recipients,
      replyTo: details.email,
      subject: enquiryLabel ? `Solar enquiry — ${enquiryLabel} — Integrated Solutions` : `New ${kind.toLowerCase()} — Integrated Solutions`,
      text: [`${kind} received via istng.com`, "", `Name: ${details.name}`, `Company: ${details.company}`,
        `Email: ${details.email}`, `Phone: ${details.phone}`, `Service: ${details.serviceInterest}`,
        ...(paymentLabel ? [`Payment preference: ${paymentLabel}`] : []),
        `Source: ${details.context}`, "", "Project details:", details.message].join("\n"),
      html: buildNotificationHtml(details, kind, paymentLabel, enquiryLabel),
    },
    acknowledgement: {
      to: details.email,
      replyTo: siteIdentity.email,
      subject: "We’ve received your enquiry — Integrated Solutions Technology",
      text: acknowledgement,
      html: `<div style="background:#f7f8f8;padding:32px 16px;font-family:Arial,sans-serif;color:#002b3b"><div style="max-width:600px;margin:auto;background:white;border-top:4px solid #ff9944;padding:32px"><p style="font-size:13px;font-weight:700;letter-spacing:1px">INTEGRATED SOLUTIONS</p><h1 style="font-size:26px;line-height:1.25">Thank you. Your enquiry is with us.</h1>${acknowledgement.split("\n\n").map(paragraph => `<p style="font-size:15px;line-height:1.7">${escapeHtml(paragraph).replace(/\n/g, "<br>")}</p>`).join("")}</div></div>`,
    },
  };
}

export async function sendEnquiryEmails(details: EnquiryEmailDetails, savedInHubSpot: boolean) {
  const user = process.env.ZOHO_SMTP_USER;
  const pass = process.env.ZOHO_SMTP_PASSWORD;
  if (!user || !pass) return { notificationSent: false, storedByEmail: false, acknowledgementSent: false };
  const port = Number(process.env.ZOHO_SMTP_PORT || "465");
  if (![465, 587].includes(port)) return { notificationSent: false, storedByEmail: false, acknowledgementSent: false };
  const transport = nodemailer.createTransport({
    host: process.env.ZOHO_SMTP_HOST || "smtppro.zoho.com",
    port,
    secure: port === 465,
    requireTLS: port === 587,
    auth: { user, pass },
    connectionTimeout: 8_000,
    greetingTimeout: 8_000,
    socketTimeout: 12_000,
    tls: { minVersion: "TLSv1.2" },
  });
  const from = { name: "Integrated Solutions Technology", address: process.env.ZOHO_SMTP_FROM || user };
  const messages = buildEnquiryEmails(details);
  let notificationSent = false;
  let storedByEmail = false;
  let acknowledgementSent = false;
  try {
    const result = await transport.sendMail({ from, ...messages.notification, disableFileAccess: true, disableUrlAccess: true });
    storedByEmail = result.accepted.length > 0;
    notificationSent = recipients.every(recipient => result.accepted.some((address: string | { address: string }) =>
      (typeof address === "string" ? address : address.address).toLowerCase() === recipient));
  } catch {
    console.error("Enquiry notification email was not accepted by the mail provider.");
  }
  // An acknowledgement must never claim receipt when neither destination saved the enquiry.
  if (savedInHubSpot || storedByEmail) {
    try {
      const result = await transport.sendMail({ from, ...messages.acknowledgement, disableFileAccess: true, disableUrlAccess: true });
      acknowledgementSent = result.accepted.length > 0;
    } catch {
      console.error("Enquiry acknowledgement email was not accepted by the mail provider.");
    }
  }
  transport.close();
  return { notificationSent, storedByEmail, acknowledgementSent };
}
