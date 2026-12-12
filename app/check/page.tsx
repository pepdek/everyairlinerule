import { Checker } from "@/components/Checker";
export const metadata = { title: "Check my flight" };
export default function Page() {
  return (<><h1>Check my flight</h1><p className="mt-2 mb-6 text-muted">Free result. No email. About 30 seconds.</p><Checker /></>);
}
