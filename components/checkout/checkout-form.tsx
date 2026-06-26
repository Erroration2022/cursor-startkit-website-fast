"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/components/cart/cart-provider";
import { paymentProviders, type PaymentProviderId } from "@/lib/cart-types";

function MockField({
  label,
  placeholder,
  half,
}: {
  label: string;
  placeholder: string;
  half?: boolean;
}) {
  return (
    <label className={`block ${half ? "" : "sm:col-span-2"}`}>
      <span className="mb-1.5 block text-xs font-medium text-muted">{label}</span>
      <input
        type="text"
        placeholder={placeholder}
        disabled
        className="w-full cursor-not-allowed rounded-lg border border-border bg-stone-100 px-3 py-2.5 text-sm text-muted"
      />
    </label>
  );
}

function SquarePaymentDemo() {
  return (
    <div className="rounded-xl border border-[#006aff]/20 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-black text-sm font-bold text-white">
          ■
        </div>
        <div>
          <p className="font-semibold text-[#006aff]">Square Web Payments</p>
          <p className="text-xs text-muted">Sandbox UI preview — SDK not loaded</p>
        </div>
      </div>
      <div className="space-y-3 rounded-lg border border-dashed border-[#006aff]/30 bg-[#006aff]/5 p-4">
        <MockField label="Card number" placeholder="4111 4111 4111 4111" />
        <div className="grid gap-3 sm:grid-cols-2">
          <MockField label="Expiration" placeholder="MM / YY" half />
          <MockField label="CVV" placeholder="123" half />
        </div>
        <MockField label="Postal code" placeholder="10001" />
      </div>
      <p className="mt-3 text-xs leading-relaxed text-muted">
        Real flow: load the Square Web Payments SDK with your application ID,
        tokenize the card in-browser, then POST the token to your backend for
        the Payments API charge.
      </p>
    </div>
  );
}

function CloverPaymentDemo() {
  return (
    <div className="rounded-xl border border-[#228800]/20 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#228800] text-sm font-bold text-white">
          C
        </div>
        <div>
          <p className="font-semibold text-[#228800]">Clover iframe</p>
          <p className="text-xs text-muted">Tokenizer UI preview — iframe not loaded</p>
        </div>
      </div>
      <div className="space-y-3 rounded-lg border-2 border-[#228800]/20 bg-[#228800]/5 p-4">
        <div className="rounded-md border border-[#228800]/30 bg-white px-3 py-2.5 text-sm text-muted">
          Card number · iframe field placeholder
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-md border border-[#228800]/30 bg-white px-3 py-2.5 text-sm text-muted">
            MM / YY · iframe
          </div>
          <div className="rounded-md border border-[#228800]/30 bg-white px-3 py-2.5 text-sm text-muted">
            CVV · iframe
          </div>
        </div>
        <div className="rounded-md border border-[#228800]/30 bg-white px-3 py-2.5 text-sm text-muted">
          ZIP · iframe field placeholder
        </div>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-muted">
        Real flow: Clover iframe returns a <code className="text-[#228800]">clv_</code>{" "}
        token; your server calls <code>/v1/charges</code> with that token.
      </p>
    </div>
  );
}

function DemoCardPayment() {
  return (
    <div className="rounded-xl border border-indigo/20 bg-white p-5 shadow-sm">
      <p className="font-semibold text-indigo">Generic demo card form</p>
      <p className="mt-1 text-xs text-muted">For layout prototyping only</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <MockField label="Name on card" placeholder="Sample Guest" />
        <MockField label="Card number" placeholder="4000 0000 0000 0002" />
        <MockField label="Expiration" placeholder="12 / 29" half />
        <MockField label="CVC" placeholder="456" half />
      </div>
    </div>
  );
}

function PaymentPanel({ provider }: { provider: PaymentProviderId }) {
  if (provider === "square") return <SquarePaymentDemo />;
  if (provider === "clover") return <CloverPaymentDemo />;
  return <DemoCardPayment />;
}

export function CheckoutForm() {
  const {
    items,
    subtotalCents,
    taxCents,
    feeCents,
    totalCents,
    fulfillment,
    setFulfillment,
    formatCents,
    clearCart,
  } = useCart();

  const [provider, setProvider] = useState<PaymentProviderId>("square");
  const [name, setName] = useState("Sample Guest");
  const [phone, setPhone] = useState("(555) 000-DEMO");
  const [notes, setNotes] = useState("");
  const [orderId, setOrderId] = useState<string | null>(null);

  if (items.length === 0 && !orderId) {
    return (
      <div className="mx-auto max-w-lg px-6 py-24 text-center">
        <h1 className="font-serif text-3xl font-semibold">Cart is empty</h1>
        <p className="mt-4 text-muted">
          Add items from the menu to try the sample checkout experience.
        </p>
        <Link
          href="/menu"
          className="mt-8 inline-flex rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white hover:bg-accent-dark"
        >
          Browse menu
        </Link>
      </div>
    );
  }

  if (orderId) {
    return (
      <div className="mx-auto max-w-lg px-6 py-24 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-2xl text-emerald-700">
          ✓
        </div>
        <h1 className="mt-6 font-serif text-3xl font-semibold">Order placed!</h1>
        <p className="mt-3 text-muted">
          This is a demo confirmation — no payment was processed and no kitchen
          was notified.
        </p>
        <p className="mt-6 rounded-xl border border-border bg-surface px-4 py-3 font-mono text-sm">
          {orderId}
        </p>
        <Link
          href="/menu"
          className="mt-8 inline-flex rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white hover:bg-accent-dark"
        >
          Order again
        </Link>
      </div>
    );
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const id = `DEMO-${Date.now().toString().slice(-8)}`;
    clearCart();
    setOrderId(id);
  }

  const selectedProvider = paymentProviders.find((p) => p.id === provider)!;

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 lg:grid-cols-[1fr_1.1fr]">
      <section>
        <h1 className="font-serif text-3xl font-semibold">Checkout</h1>
        <p className="mt-2 text-muted">
          Full ordering flow works locally. Payment UI is displayed for demo
          purposes only — connect Square, Clover, or Stripe on a backend to go
          live.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-8">
          <fieldset className="space-y-4">
            <legend className="text-sm font-semibold uppercase tracking-wide">
              Guest details
            </legend>
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium text-muted">Name</span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm"
                required
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium text-muted">Phone</span>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm"
                required
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium text-muted">
                Special instructions
              </span>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
                className="w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-sm"
                placeholder="Extra spicy, no cilantro, etc."
              />
            </label>
          </fieldset>

          <fieldset className="space-y-3">
            <legend className="text-sm font-semibold uppercase tracking-wide">
              Fulfillment
            </legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {(["pickup", "delivery"] as const).map((method) => (
                <button
                  key={method}
                  type="button"
                  onClick={() => setFulfillment(method)}
                  className={`rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
                    fulfillment === method
                      ? "border-accent bg-accent-soft"
                      : "border-border bg-surface hover:border-accent/40"
                  }`}
                >
                  <span className="font-medium capitalize">{method}</span>
                  <span className="mt-1 block text-xs text-muted">
                    {method === "pickup"
                      ? "Ready in ~25 min (sample)"
                      : "+$4.99 delivery fee (sample)"}
                  </span>
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="space-y-4">
            <legend className="text-sm font-semibold uppercase tracking-wide">
              Payment provider (UI demo)
            </legend>
            <div className="grid gap-3 sm:grid-cols-3">
              {paymentProviders.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setProvider(option.id)}
                  className={`rounded-xl border px-3 py-3 text-left transition-all ${
                    provider === option.id
                      ? "border-2 shadow-md"
                      : "border-border bg-surface hover:shadow-sm"
                  }`}
                  style={
                    provider === option.id
                      ? { borderColor: option.accent }
                      : undefined
                  }
                >
                  <span className="text-sm font-semibold">{option.name}</span>
                  <span className="mt-1 block text-[10px] text-muted">
                    {option.badge}
                  </span>
                </button>
              ))}
            </div>
            <p className="text-xs leading-relaxed text-muted">
              {selectedProvider.description}{" "}
              <a
                href={selectedProvider.docsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent underline"
              >
                Provider docs
              </a>
            </p>
            <PaymentPanel provider={provider} />
          </fieldset>

          <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
            <strong>Demo only:</strong> Submitting places a fake order. Real
            Square/Clover integrations require merchant accounts, API keys on
            the server, and PCI-compliant tokenization — not raw card storage.
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
          >
            Place demo order · {formatCents(totalCents)}
          </button>
        </form>
      </section>

      <aside className="h-fit rounded-2xl border border-border bg-surface p-6 shadow-sm lg:sticky lg:top-28">
        <h2 className="font-serif text-xl font-semibold">Order summary</h2>
        <ul className="mt-6 space-y-4">
          {items.map((line) => (
            <li key={line.id} className="flex justify-between gap-4 text-sm">
              <span>
                {line.quantity}× {line.name}
              </span>
              <span className="font-medium">
                {formatCents(line.priceCents * line.quantity)}
              </span>
            </li>
          ))}
        </ul>
        <dl className="mt-6 space-y-2 border-t border-border pt-4 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted">Subtotal</dt>
            <dd>{formatCents(subtotalCents)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted">Fees</dt>
            <dd>{formatCents(feeCents)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted">Tax</dt>
            <dd>{formatCents(taxCents)}</dd>
          </div>
          <div className="flex justify-between text-base font-semibold">
            <dt>Total</dt>
            <dd className="text-accent">{formatCents(totalCents)}</dd>
          </div>
        </dl>
      </aside>
    </div>
  );
}
