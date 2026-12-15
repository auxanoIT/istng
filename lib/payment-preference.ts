export const paymentPreferences = {
  full_payment: "Full payment",
  instalments: "Instalment financing",
  advice: "Not sure yet — advise me",
} as const;

export type PaymentPreference = keyof typeof paymentPreferences;

export function isSolarService(service: string) {
  return /solar|inverter|battery|^energy solutions for /i.test(service);
}

export function paymentEnquiryLabel(preference?: PaymentPreference) {
  if (preference === "instalments") return "Financing requested";
  if (preference === "full_payment") return "Full payment";
  if (preference === "advice") return "Advice requested";
  return undefined;
}
