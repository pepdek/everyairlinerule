import "server-only";

export const paymentsOn = () => Boolean(process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK);

/** True only for a Checkout Session that Stripe reports as a paid $19. */
export async function isPaid(id: string): Promise<boolean> {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key || !/^cs_[A-Za-z0-9_]{10,200}$/.test(id)) return false;
  const res = await fetch(`https://api.stripe.com/v1/checkout/sessions/${id}`, { headers: { authorization: `Bearer ${key}` }, cache: "no-store" });
  if (!res.ok) return false;
  const s = await res.json();
  return s.payment_status === "paid" && s.amount_total === 1900 && s.currency === "usd";
}
