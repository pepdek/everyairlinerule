export const AIRHELP = process.env.NEXT_PUBLIC_AIRHELP_LINK || "";

export function AirHelp() {
  if (!AIRHELP.startsWith("https://")) return null;
  return (
    <section className="mt-14 panel max-w-2xl" aria-labelledby="airhelp">
      <h2 id="airhelp" style={{ marginTop: 0 }}>Rather have someone file it?</h2>
      <p>Filing yourself is free and you keep every euro or pound. AirHelp files EU261 and UK261 claims for you and takes about 35% of what you win, more if it goes to court.</p>
      <a href={AIRHELP} className="btn mt-4 inline-block" rel="sponsored noopener" target="_blank" data-event="affiliate_click" data-label="airhelp">Check my claim with AirHelp</a>
      <p className="text-sm text-muted mt-3">Ad: we earn a commission if you use this link and AirHelp wins your claim.</p>
    </section>
  );
}
