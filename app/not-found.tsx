import Link from "next/link";
export default function NotFound() {
  return (<><h1>No rule at this address</h1><p className="mt-4">Start from the <Link className="u" href="/all">full list of rules</Link> or <Link className="u" href="/check">check your flight</Link>.</p></>);
}
