export type CartLineItem = {
  id: string;
  name: string;
  nameJa: string;
  priceCents: number;
  priceDisplay: string;
  category: string;
  quantity: number;
};

export type FulfillmentMethod = "pickup" | "delivery";

export type PaymentProviderId = "square" | "clover" | "demo-card";

export const paymentProviders = [
  {
    id: "square" as const,
    name: "Square",
    subtitle: "Web Payments SDK (UI demo)",
    description:
      "Square's real Web Payments SDK tokenizes card data in the browser, then your server calls the Payments API. This sample renders a Square-style form only — no tokens are created.",
    docsUrl: "https://developer.squareup.com/docs/web-payments/overview",
    accent: "#006aff",
    badge: "Sandbox UI",
  },
  {
    id: "clover" as const,
    name: "Clover",
    subtitle: "Hosted iframe (UI demo)",
    description:
      "Clover's iframe SDK embeds secure card fields and returns a clv_ token to your backend for charges. This sample mimics the layout — iframe scripts are not loaded.",
    docsUrl: "https://docs.clover.com/dev/docs/using-the-clover-hosted-iframe",
    accent: "#228800",
    badge: "Tokenizer UI",
  },
  {
    id: "demo-card" as const,
    name: "Demo Card",
    subtitle: "Generic checkout (UI demo)",
    description:
      "A simple card form for prototyping. In production, never send raw card numbers to your own server — always use a PCI-compliant provider.",
    docsUrl: "https://developer.squareup.com/docs/online-payment-options",
    accent: "#1e3a5f",
    badge: "Prototype",
  },
] as const;
