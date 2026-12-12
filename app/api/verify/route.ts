// Confirms a Stripe Checkout Session was paid before the claim pack unlocks.
export async function GET(req: Request) {
  const id = new URL(req.url).searchParams.get("session_id") ?? "";
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key || !/^cs_[A-Za-z0-9_]{10,200}$/.test(id)) return Response.json({ paid: false }, { status: 400 });
  const res = await fetch(`https://api.stripe.com/v1/checkout/sessions/${id}`, {
    headers: { authorization: `Bearer ${key}` }, cache: "no-store",
  });
  if (!res.ok) return Response.json({ paid: false }, { status: 402 });
  const s = await res.json();
  const paid = s.payment_status === "paid" && s.amount_total === 1900 && s.currency === "usd";
  return Response.json({ paid }, { status: paid ? 200 : 402 });
}
