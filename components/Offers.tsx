import { AIRHELP, AirHelp } from "./AirHelp";
import { Offer } from "./Offer";

/** US results get the $19 pack. EU and UK results get AirHelp, or the pack until the link is set. */
export function Offers({ us, europe }: { us: boolean; europe: boolean }) {
  const partner = europe && AIRHELP.startsWith("https://");
  return <>{partner && <AirHelp />}{(us || (europe && !partner)) && <Offer />}</>;
}
