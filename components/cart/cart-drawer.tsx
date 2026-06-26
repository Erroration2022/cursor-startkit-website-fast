"use client";

import Link from "next/link";
import { useCart } from "@/components/cart/cart-provider";

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    subtotalCents,
    taxCents,
    feeCents,
    totalCents,
    formatCents,
  } = useCart();

  return (
    <>
      <div
        className={`fixed inset-0 z-[60] bg-stone-950/40 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={closeCart}
        aria-hidden
      />

      <aside
        className={`fixed top-0 right-0 z-[70] flex h-full w-full max-w-md flex-col border-l border-border bg-surface shadow-2xl transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="Shopping cart"
        aria-hidden={!isOpen}
      >
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <div>
            <h2 className="font-serif text-xl font-semibold">Your order</h2>
            <p className="text-sm text-muted">Sample cart — no payment processed</p>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="rounded-full p-2 text-muted transition-colors hover:bg-background hover:text-foreground"
            aria-label="Close cart"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="font-serif text-lg">Cart is empty</p>
              <p className="mt-2 text-sm text-muted">
                Browse the menu and add dishes to try the online ordering flow.
              </p>
              <Link
                href="/menu"
                onClick={closeCart}
                className="mt-6 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-dark"
              >
                Order online
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((line) => (
                <li
                  key={line.id}
                  className="rounded-xl border border-border bg-background p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-medium">{line.name}</p>
                      <p className="text-xs text-muted">{line.nameJa}</p>
                      <p className="mt-1 text-sm text-accent">
                        {line.priceDisplay}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(line.id)}
                      className="text-xs text-muted hover:text-accent"
                    >
                      Remove
                    </button>
                  </div>

                  <div className="mt-3 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(line.id, line.quantity - 1)
                      }
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-border hover:bg-surface"
                      aria-label={`Decrease ${line.name} quantity`}
                    >
                      −
                    </button>
                    <span className="w-6 text-center text-sm font-medium">
                      {line.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(line.id, line.quantity + 1)
                      }
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-border hover:bg-surface"
                      aria-label={`Increase ${line.name} quantity`}
                    >
                      +
                    </button>
                    <span className="ml-auto text-sm font-medium">
                      {formatCents(line.priceCents * line.quantity)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 ? (
          <div className="border-t border-border px-6 py-5">
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted">Subtotal</dt>
                <dd>{formatCents(subtotalCents)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Fees</dt>
                <dd>{formatCents(feeCents)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Tax (sample)</dt>
                <dd>{formatCents(taxCents)}</dd>
              </div>
              <div className="divider-wave my-3" />
              <div className="flex justify-between text-base font-semibold">
                <dt>Total</dt>
                <dd className="text-accent">{formatCents(totalCents)}</dd>
              </div>
            </dl>

            <Link
              href="/checkout"
              onClick={closeCart}
              className="mt-5 flex w-full items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
            >
              Proceed to checkout
            </Link>
          </div>
        ) : null}
      </aside>
    </>
  );
}
