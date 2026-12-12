import ClaimPack from "@/components/ClaimPack";
export const metadata = { title: "Your claim pack", robots: { index: false } };
export const dynamic = "force-dynamic";
export default function Page() {
  return <ClaimPack locked={Boolean(process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK)} />;
}
