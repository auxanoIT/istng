import { solarSummary } from "@/lib/solar-assessment";
import { NextResponse } from "next/server";

import {
  buildHubSpotConsentOptions,
  getRequestIpAddress,
  submitToHubSpot,
  verifyTurnstile,
} from "@/lib/integrations";
import { leadSchema } from "@/lib/schemas";
import { formErrors } from "@/lib/form-errors";
import { consultationHubSpotDestination, heroHubSpotDestination, enquiryHubSpotFields } from "@/lib/consultation-hubspot";
import { sendEnquiryEmails } from "@/lib/enquiry-email";
import { isSolarService } from "@/lib/payment-preference";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(request: Request) {
  const payload = await request.json().catch(() => null);
  const parsed = leadSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json(
      formErrors(parsed.error.issues),
      { status: 400 },
    );
  }

  // A visitor may change services after selecting a solar payment preference.
  // Never label a non-solar enquiry as a financing request.
  const { solar, paymentPreference, ...lead } = parsed.data;
  const includeSolar = lead.context !== "contact" && isSolarService(lead.serviceInterest);
  const details = {
    ...lead,
    paymentPreference: includeSolar ? paymentPreference : undefined,
    solar: includeSolar ? solar : undefined,
    notes: lead.message,
    message: includeSolar && solar ? [solarSummary(solar), lead.message].join("\n\n") : lead.message,
  };

  let isHuman: boolean;
  try {
    isHuman = await verifyTurnstile(parsed.data.turnstileToken);
  } catch {
    return NextResponse.json({ error: "Verification is temporarily unavailable. Please try again or contact us directly." }, { status: 503 });
  }

  if (!isHuman) {
    return NextResponse.json({ error: "Verification failed. Please complete the check again and resubmit." }, { status: 400 });
  }

  const hubSpotSuccess = await submitToHubSpot({
    ...(parsed.data.context === "hero" ? heroHubSpotDestination() : consultationHubSpotDestination()),
    fields: enquiryHubSpotFields(details),
    pageUri: new URL(parsed.data.context === "hero" ? "/" : "/book-consultation", request.url).href,
    pageName: parsed.data.context === "hero" ? "Homepage Energy Enquiry" : "Book Consultation",
    hutk: parsed.data.hubspotTrackingCookie,
    ipAddress: getRequestIpAddress(request),
    legalConsentOptions: buildHubSpotConsentOptions(),
  });

  const delivery = await sendEnquiryEmails(details, hubSpotSuccess);
  if (!hubSpotSuccess && !delivery.storedByEmail) {
    return NextResponse.json({error:"Your enquiry could not be delivered. Please try again or contact us directly."},{status:503});
  }

  return NextResponse.json({ ok: true, acknowledgementSent: delivery.acknowledgementSent });
}
