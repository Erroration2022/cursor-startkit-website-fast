import type { Metadata } from "next";
import { CheckoutForm } from "@/components/checkout/checkout-form";

export const metadata: Metadata = {
  title: "Checkout",
  description:
    "Sample online checkout with cart, fulfillment options, and Square/Clover payment UI demos.",
};

export default function CheckoutPage() {
  return <CheckoutForm />;
}
