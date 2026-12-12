"""Regenerates data/rules.json. Edit entries here, then run: python3 scripts/build-data.py"""
import json, pathlib

T = {"cancellations-changes":"Canceled & significantly changed flights","delays-and-tarmac":"Flight delays & tarmac waits",
"involuntary-bumping":"Involuntary bumping & oversales","voluntary-bumping":"Voluntary bumping & vouchers",
"baggage-claims":"Delayed, lost & damaged bags","ancillary-fees":"Ancillary & add-on fee refunds",
"rebooking-rerouting":"Rebooking & rerouting rights","24-hour-rule":"24-hour hold & cancellation rule",
"downgrades":"Cabin & seat downgrades","eu261-international":"EU261 & international compensation",
"awards-and-codeshares":"Award tickets & codeshares","otas-and-agents":"Online travel agencies (OTAs)",
"escalation-complaints":"Escalation & regulatory complaints","special-cases":"Special cases"}

U = {
"2602":"https://www.law.cornell.edu/cfr/text/14/260.2","2606":"https://www.law.cornell.edu/cfr/text/14/260.6",
"2605":"https://www.law.cornell.edu/cfr/text/14/260.5","2604":"https://www.law.cornell.edu/cfr/text/14/260.4",
"2505":"https://www.law.cornell.edu/cfr/text/14/250.5","2506":"https://www.law.cornell.edu/cfr/text/14/250.6",
"2594":"https://www.law.cornell.edu/cfr/text/14/259.4","2595":"https://www.law.cornell.edu/cfr/text/14/259.5",
"2597":"https://www.law.cornell.edu/cfr/text/14/259.7",
"refunds":"https://www.transportation.gov/individuals/aviation-consumer-protection/refunds",
"bags":"https://www.transportation.gov/lost-delayed-or-damaged-baggage",
"eu":"https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32004R0261",
"uk":"https://www.caa.co.uk/air-passengers/travel-problems-and-rights/flight-delays-and-cancellations/delays/",
"mc":"https://www.icao.int/sites/default/files/secretariat/legal/Administrative%20Packages/mtl99_en.pdf",
"fcba":"https://consumer.ftc.gov/articles/sample-letter-disputing-credit-and-debit-card-charges",
"complain":"https://www.transportation.gov/airconsumer/file-consumer-complaint",
"dash":"https://www.flightrights.gov",
}

CLOCK = "7 business days by card / 20 calendar days otherwise"
EU_NOTE = "Regulation (EU) 2026/2202 amends EU261 and applies from 23 October 2027. Flights before then follow the current rules."
RENUM = "DOT is not enforcing the refund rule for flights that are only renumbered (rebooked on the new number with no significant change) until July 7, 2027."

rules = []
def R(slug,title,topic,clock,juris,headline,summary,claim,nots,you,cite,url,note=None,special=False):
    e = dict(slug=slug,title=title,topicSlug=topic,topicName=T[topic],clockSlug=clock,isSpecialCase=special,
      jurisdiction=juris,headlineNumber=headline,plainEnglishSummary=summary,whatYouCanClaim=claim,whatNotToDo=nots,
      doneByYou=you,
      doneByAgentPrompt=(f"Help me with: {title}. Use https://everyairlinerule.com/{'special-cases' if special else 'rules'}/{slug}.md "
        f"(rule: {cite}). Ask me for my flight number, date, route, ticket price, how I paid and what the airline offered. "
        "Check whether I meet each condition, say plainly if I do not, then draft a short written claim and a dated timeline. "
        "Do not send anything or accept any offer without my approval."),
      sourceCitation=cite,sourceUrl=url,lastVerified="2026-12-12")
    if note: e["effectiveNote"]=note
    rules.append(e)
def S(*a,**k): R(*a,special=True,**k)

R("canceled-flight-cash-refund","Canceled flight: cash refund","cancellations-changes","refund-clock","US DOT",CLOCK,
"If your flight to, from or within the U.S. is canceled and you do not take the rebooking or voucher, you get your money back. This applies to nonrefundable tickets too, whatever the reason for the cancellation.",
["Full airfare, taxes and unused add-on fees for the part you did not fly","Money back to the original form of payment"],
["Do not accept a travel credit if you want cash","Do not take the rebooked flight if you want a refund"],
["Screenshot the cancellation notice","Decline the voucher and rebooking in writing","Ask for a refund to your original payment"],
"14 CFR 260.2, 260.6",U["2606"],note=RENUM)
R("significant-schedule-change-refund","Big schedule change: cash refund","cancellations-changes","refund-clock","US DOT","3h+ domestic / 6h+ intl",
"A departure moved 3+ hours earlier or arrival 3+ hours later (6+ hours for international) lets you reject the trip and get a refund. So do a new airport, an added connection or a lower cabin.",
["Refund of the unused ticket, taxes and add-on fees if you do not fly"],
["Do not tap Accept on the new itinerary","Do not check in for the changed flight if you want a refund"],
["Save the old and new itineraries","Tell the airline in writing that you reject the change"],
"14 CFR 260.2, 260.6",U["2602"])
R("tarmac-delay-limits","Stuck on the tarmac","delays-and-tarmac","before-accepting-voucher","US DOT","3h domestic / 4h intl",
"At U.S. airports, airlines must give you a chance to get off before 3 hours (domestic) or 4 hours (international). Safety, security and air traffic control exceptions apply.",
["Food and water within 2 hours","Working toilets and medical care if needed","A status update once the delay passes 30 minutes"],
["Do not assume this rule pays cash. It does not set a payment to you"],
["Note the time the door closed or the plane landed","Note when food and water arrived"],
"14 CFR 259.4",U["2594"])
R("us-delay-meals-hotels","Meals and hotels during a U.S. delay","delays-and-tarmac","before-accepting-voucher","US DOT","No federal cash for delays",
"U.S. law does not make airlines pay you for a delay. Meals and hotels depend on each airline's own promises, usually only when the airline caused the delay.",
["Whatever your airline promises in its customer service plan","A refund instead, if the delay is 3h+ (6h+ intl) and you do not fly"],
["Do not leave without asking what the delay cause is","Do not throw away receipts"],
["Check the airline's row on FlightRights.gov","Ask for meal or hotel vouchers at the desk"],
"DOT airline commitments dashboard; 14 CFR 260.2",U["dash"],
note="A DOT reporting rule effective February 1, 2027 moves 10 delay causes out of the airline-caused category. Airline care promises may cover less after that. Refund rules are unchanged.")
R("involuntary-bumping-compensation","Bumped from an oversold flight","involuntary-bumping","before-accepting-voucher","US DOT","Up to $2,150",
"If you are bumped against your will, U.S. rules set cash pay based on your one-way fare and how late you arrive. Under 1 hour late: nothing. 1-2 hours (1-4 international from the U.S.): 200% of fare, up to $1,075. Later: 400%, up to $2,150.",
["200% of one-way fare, up to $1,075","400% of one-way fare, up to $2,150","Refunds of unused add-on fees"],
["Do not volunteer if you want the federal payment","Do not take flight credit without asking for the cash amount first"],
["Ask for the written denied boarding notice","Ask to be paid by check or cash","Keep your boarding pass"],
"14 CFR 250.5, 250.6",U["2505"],note="Exceptions include late check-in, smaller replacement aircraft and arrival within 1 hour. Dollar limits are reviewed every two years.")
R("voluntary-bumping-deal","Volunteering to give up your seat","voluntary-bumping","before-accepting-voucher","US DOT","No set minimum",
"If you volunteer, the deal is whatever you agree to. There is no federal minimum or maximum, so negotiate before you say yes.",
["Whatever you negotiate: cash-like value, confirmed new seat, meals, hotel"],
["Do not agree before you have a confirmed new flight","Do not accept a voucher without reading expiry and blackout terms"],
["Ask for the offer in writing","Ask what you would get if they bumped you involuntarily"],
"14 CFR 250.2b",U["2505"])
R("delayed-bag-fee-refund","Late checked bag: fee refund","baggage-claims","bag-fee-window","US DOT","12h domestic / 15-30h intl",
"You get your bag fee back if your bag is more than 12 hours late (domestic), 15 hours (international flight of 12 hours or less) or 30 hours (international flight over 12 hours). You must file a Mishandled Baggage Report.",
["Refund of the checked bag fee","Same refund if the bag is declared lost"],
["Do not leave the airport without filing a report","Do not assume the refund starts without a report"],
["File the report with the airline that flew your last flight","Record when you got off the plane and when you got the bag"],
"14 CFR 260.2, 260.5",U["2605"])
R("delayed-bag-expenses","Late bag: buy essentials, claim it back","baggage-claims","at-baggage-office","US & International","$4,700 U.S. / 1,519 SDR intl",
"Airlines must repay reasonable, real expenses while your bag is missing. DOT says they cannot set an arbitrary daily cap. Total liability is limited.",
["Reasonable toiletries, clothes and other essentials","Up to $4,700 per passenger on U.S. domestic trips","Up to 1,519 SDR on international trips under the Montreal Convention"],
["Do not buy luxury replacements","Do not miss the 21-day written claim limit on international trips"],
["Keep every receipt","Claim in writing within 21 days of getting the bag back (international)"],
"14 CFR Part 254; Montreal Convention art. 19, 22, 31",U["bags"])
R("lost-or-damaged-bag","Lost or damaged bag","baggage-claims","at-baggage-office","US & International","7 days to report damage (intl)",
"Airlines owe you for lost or damaged bags and contents, minus depreciation, up to a limit. On international trips, damage must be reported in writing within 7 days of getting the bag.",
["Value of contents and bag, up to $4,700 domestic or 1,519 SDR international","Checked bag fee refund if the bag is lost"],
["Do not walk away from a damaged bag without reporting it","Do not inflate values"],
["Photograph the damage at the airport","File the report, then a written claim","List contents with proof of value"],
"Montreal Convention art. 17, 22, 31; 14 CFR Part 254",U["bags"])
R("unused-ancillary-fee-refund","Paid for an extra you did not get","ancillary-fees","refund-clock","US DOT",CLOCK,
"Seat fees, Wi-Fi and other extras must be refunded if the airline does not deliver them and it is not your fault.",
["Refund of the fee for the service you did not get"],
["Do not let the fee turn into a credit unless you want one"],
["Note what failed and when","Tell the operating airline; your notice counts as a refund request"],
"14 CFR 260.4",U["2604"])
R("rebooking-rights","Rebooking after a cancellation","rebooking-rerouting","before-accepting-voucher","US DOT","Refund or rebook: you choose",
"U.S. law protects your refund. It does not force an airline to put you on another carrier. Rebooking terms come from the airline's own promises.",
["A refund if you do not accept the new flight","Whatever rebooking your airline has committed to"],
["Do not accept the first auto-rebooking before checking other flights","Do not cancel the booking yourself before the airline's change shows"],
["Search other flights first","Ask the agent for partner airline options","Check FlightRights.gov"],
"14 CFR 260.6; DOT airline commitments dashboard",U["refunds"])
R("24-hour-rule","The 24-hour rule","24-hour-rule","24-hour-window","US DOT","24 hours",
"If you book 7 or more days before departure, the airline must either hold the fare for 24 hours without payment or let you cancel for a full refund within 24 hours. It only has to offer one of the two.",
["Full refund within 24 hours, or a free 24-hour hold, depending on the airline"],
["Do not assume changes are free. The rule does not require that","Do not assume an OTA follows the same rule"],
["Check which option your airline uses","Cancel online and screenshot the time"],
"14 CFR 259.5(b)(4)",U["2595"])
R("cabin-downgrade","Moved to a lower cabin","downgrades","refund-clock","US DOT","Refund the difference",
"If you are downgraded and do not fly, you get a full refund. If you do fly, DOT says the airline must refund the fare difference.",
["Full refund if you decline to travel","Fare difference if you fly in the lower cabin"],
["Do not accept miles or a voucher if you want money"],
["Keep both boarding passes or seat maps","Ask for the fare difference in writing"],
"14 CFR 260.2, 260.6",U["refunds"])
R("eu261-compensation","EU261 cash compensation","eu261-international","carrier-claim-window","EU261","Up to €600",
"Flights leaving the EU on any airline, or arriving in the EU on an EU airline, pay fixed cash for cancellations on short notice, denied boarding, or arrival 3+ hours late. Extraordinary circumstances are an exception for delays and cancellations.",
["€250 up to 1,500 km","€400 for 1,500-3,500 km and longer flights within the EU","€600 for other flights over 3,500 km","Halved if rerouting arrives within 2, 3 or 4 hours (by distance band)"],
["Do not sign for a voucher if you want cash","Do not accept 'operational reasons' as a full answer"],
["Note the actual arrival time at your final destination","Claim from the airline that operated the flight"],
"Regulation (EC) No 261/2004 art. 5, 6, 7; CJEU C-402/07 (Sturgeon) for delays",U["eu"],note=EU_NOTE)
R("eu261-care-and-rerouting","EU261 care, rerouting and refunds","eu261-international","before-accepting-voucher","EU261","Meals from 2-4 hours",
"During long waits the airline owes meals, calls and, if needed, a hotel. This applies even when the cause is out of its control. From 5 hours late you may give up and get a refund.",
["Meals and refreshments from 2, 3 or 4 hours (by distance)","Hotel and transport for overnight waits","Refund within 7 days or rerouting"],
["Do not buy costly meals or rooms; keep claims reasonable"],
["Ask the airline for care first","Keep receipts if you pay yourself"],
"Regulation (EC) No 261/2004 art. 6, 8, 9",U["eu"],note=EU_NOTE)
R("uk261-compensation","UK261 compensation","eu261-international","carrier-claim-window","UK261","Up to £520",
"Flights leaving the UK on any airline, or arriving in the UK on a UK or EU airline, follow UK261. It mirrors EU261 with amounts in pounds.",
["£220 under 1,500 km","£350 for 1,500-3,500 km","£520 above that, subject to reductions and exceptions"],
["Do not quote euro amounts for a UK261 claim"],
["Claim from the operating airline in writing","In England and Wales the court time limit is 6 years; 5 in Scotland"],
"Assimilated Regulation (EC) No 261/2004 (UK261)",U["uk"])
R("award-ticket-refunds","Award tickets: miles back","awards-and-codeshares","refund-clock","US DOT","Original form of payment",
"Refunds go back the way you paid. On an award ticket that means your miles and any cash taxes and fees.",
["Miles redeposited","Cash taxes and fees returned"],
["Do not accept a travel credit in place of your miles unless you want it"],
["Screenshot your mileage balance before and after"],
"14 CFR 260.6; DOT refunds guidance",U["refunds"])
R("ota-refunds","Booked through an online travel agency","otas-and-agents","refund-clock","US DOT","Check who charged your card",
"If the agency is the merchant of record (its name is on your card statement), it must refund airfare when the airline cancels or significantly changes the flight. Bag and extra fees come from the airline.",
["Airfare refund from the merchant of record","Bag and extra fee refunds from the airline"],
["Do not accept an agency credit if you want cash","Do not assume the 24-hour airline rule applies to agency bookings"],
["Find the merchant name on your statement","Send the same written request to agency and airline"],
"14 CFR 260.6(d)-(e), 399.80(l)",U["refunds"])
R("dot-complaint","File a DOT complaint","escalation-complaints","carrier-claim-window","US DOT","30-day reply / 60-day answer",
"Airlines must acknowledge written complaints within 30 days and answer them within 60 days. You can also file with DOT, which forwards it to the airline.",
["A written answer from the airline","A DOT record of the complaint"],
["Do not file without your dates, flight numbers and documents","Do not expect DOT to act as your lawyer or set damages"],
["Write to the airline first","File the DOT form and attach proof"],
"14 CFR 259.7",U["complain"])
R("regulator-complaint-eu-uk","Escalate an EU or UK claim","escalation-complaints","carrier-claim-window","US & International","Time limits vary",
"If the airline refuses or goes quiet, go to the national enforcement body where the incident happened, an approved dispute scheme, or court. In the UK, check the CAA and ADR routes.",
["A regulator or dispute-scheme review","Court claim within national time limits"],
["Do not wait until the time limit is close"],
["Keep your written claim and any reply","Find your national enforcement body"],
"Regulation (EC) No 261/2004 art. 16",
"https://transport.ec.europa.eu/transport-themes/passenger-rights/national-enforcement-bodies-neb_en")
R("credit-card-chargeback","Dispute the charge with your card","escalation-complaints","carrier-claim-window","US DOT","60 days",
"If you paid by credit card and did not get the service, you can dispute the charge in writing. The notice must reach your card issuer within 60 days of the first statement showing it.",
["Reversal of a charge for a service not delivered"],
["Do not wait for the airline past your 60 days","Do not dispute if you accepted a voucher for the same money"],
["Write to the billing-dispute address","Attach the cancellation notice and your refund request"],
"Fair Credit Billing Act, 15 U.S.C. 1666; 12 CFR 1026.13",U["fcba"])
R("travel-voucher-expiration","Voucher and credit expiry","cancellations-changes","voucher-expiration","US DOT","5 years minimum (refund alternative)",
"A voucher offered instead of a refund that you were owed must stay valid for at least 5 years, and the offer must say you can take a refund. Other goodwill or volunteer vouchers have no such minimum.",
["A voucher valid 5+ years when offered in place of a refund","Disclosure of all material limits"],
["Do not assume every voucher lasts 5 years"],
["Save the voucher terms","Set a reminder before the expiry date"],
"14 CFR 260.6(c), 260.8",U["2606"])

S("voucher-instead-of-cash","Offered a voucher instead of a refund","cancellations-changes","before-accepting-voucher","US DOT",CLOCK,
"When a refund is due, a voucher is only an option. The airline must tell you that you can take money instead. Say no to the voucher and ask for the refund.",
["Refund to your original payment","If you want the voucher: at least 5 years of validity"],
["Do not tap Accept credit","Do not ignore the offer and then fly the new flight if you want cash"],
["Screenshot the offer","Reply: I decline the voucher and request a refund under 14 CFR Part 260"],
"14 CFR 260.6(c)",U["2606"])
S("rejected-rebooking-refund","Rebooked, then decided not to fly","rebooking-rerouting","refund-clock","US DOT",CLOCK,
"After a cancellation or big change, an auto-rebooking does not end your refund right. Reject it, or do not fly it, and do not accept other compensation.",
["Refund of the unused ticket and add-on fees"],
["Do not board the rebooked flight","Do not accept miles or credit for the disruption if you want cash"],
["Reject the rebooking in writing before departure","Save proof you did not fly"],
"14 CFR 260.6(a)",U["2606"])
S("schedule-change-threshold","Schedule change vs. cancellation","cancellations-changes","refund-clock","US DOT","3h domestic / 6h intl",
"A small retime does not count. The change must move departure earlier or arrival later by 3+ hours (6+ international), or change airports, add a connection or lower your cabin.",
["Refund if a threshold is met and you do not fly"],
["Do not count a 2h59m domestic change as significant"],
["Compare original and new times on your receipt"],
"14 CFR 260.2",U["2602"])
S("weather-delay-vs-refund","Weather or ATC delay","delays-and-tarmac","refund-clock","US DOT","3h+ / 6h+: refund still applies",
"Weather does not erase your refund. If the flight is canceled or changed past the threshold and you do not travel, you get your money back. Weather usually does remove meals, hotels and EU261 cash.",
["Refund if you do not fly","Care under EU261 or UK261 even in bad weather, where those apply"],
["Do not accept 'weather, so no refund'"],
["Ask for the delay cause in writing","Decline the new flight if you want a refund"],
"14 CFR 260.6; Regulation (EC) No 261/2004 art. 9",U["refunds"])
S("eu261-extraordinary-circumstances","EU261 'extraordinary circumstances' pushback","eu261-international","carrier-claim-window","EU261","Airline must prove it",
"The airline avoids compensation only if it proves an extraordinary cause that reasonable measures could not have avoided. Ordinary technical faults usually do not qualify.",
["Compensation if the airline cannot prove the defense","Care and rerouting or refund either way"],
["Do not drop the claim after one form-letter refusal"],
["Ask which event, when, and what measures were taken","Escalate to the national enforcement body"],
"Regulation (EC) No 261/2004 art. 5(3); CJEU C-549/07 (Wallentin-Hermann)",U["eu"],note=EU_NOTE)
S("us-eu-carrier-rule","U.S.-Europe: which airline counts","eu261-international","carrier-claim-window","EU261","Direction + airline",
"EU to U.S.: any airline is covered. U.S. to EU: only EU airlines are covered. A U.S. airline flying you to Europe is outside EU261, though U.S. refund rules still apply.",
["EU261 cash on covered flights","U.S. refunds on flights to or from the U.S."],
["Do not go by the airline that sold the ticket; check who operated it"],
["Find the 'operated by' line on your itinerary"],
"Regulation (EC) No 261/2004 art. 3",U["eu"])
S("bumping-vs-cancellation","Bumped or canceled?","involuntary-bumping","before-accepting-voucher","US DOT","Bumped: up to $2,150",
"Bumping means the flight leaves without you because it is oversold. That can pay cash. A cancellation means the flight does not run. In the U.S. that gives a refund, not bumping pay.",
["Oversale: denied boarding compensation","Cancellation: refund if you do not fly"],
["Do not ask for bumping pay on a canceled flight"],
["Ask the agent: was this flight oversold?"],
"14 CFR 250.5, 260.6",U["2505"])
S("voluntary-bump-vouchers","Voluntary bump voucher traps","voluntary-bumping","voucher-expiration","US DOT","No federal expiry floor",
"A volunteer voucher can have short expiry, blackout dates and no cash value. The 5-year rule for refund vouchers does not cover it.",
["Exactly the terms you agreed to"],
["Do not accept without seeing expiry, transfer and blackout rules"],
["Get the terms in writing before giving up your seat"],
"14 CFR 250.2b",U["2505"])
S("delayed-vs-lost-bag","Delayed bag vs. lost bag","baggage-claims","at-baggage-office","US & International","5-14 days typical; 21 days intl",
"Airlines often call a bag lost after 5 to 14 days. On international trips you can treat it as lost after 21 days, or sooner if the airline admits it.",
["Delayed: expenses and possibly the bag fee","Lost: contents, bag and fee, within limits"],
["Do not stop claiming interim expenses while you wait"],
["File the report at once","Ask the airline when it declares bags lost"],
"Montreal Convention art. 17(3); DOT baggage guidance",U["bags"])
S("bag-expense-receipts","No receipts for bag essentials","baggage-claims","at-baggage-office","US & International","Reasonable and verifiable",
"Airlines repay reasonable expenses you can verify. Without a receipt, use a card statement or order history. Payment without any proof is not guaranteed.",
["Expenses you can prove"],
["Do not make up receipts or amounts"],
["Pull card statements and app receipts","Write a list with date, item and price"],
"14 CFR Part 254; Montreal Convention art. 19",U["bags"])
S("damaged-bag-wear-and-tear","Damage vs. wear and tear","baggage-claims","at-baggage-office","US & International","7 days (intl written notice)",
"Airlines can refuse normal scuffs. DOT says they cannot exclude damage to wheels, handles, straps and other parts.",
["Repair or depreciated value, within liability limits"],
["Do not accept a blanket 'we don't cover wheels'"],
["Photograph before leaving the airport","Get a repair quote"],
"Montreal Convention art. 31; DOT baggage guidance",U["bags"])
S("codeshare-runaround","Codeshare runaround","awards-and-codeshares","carrier-claim-window","US & International","Who operated vs. who sold",
"For bag fees, file with the airline that flew your last flight. For EU261 cash, claim from the operating airline. For a ticket refund, start with whoever charged your card.",
["The same rights as on any covered flight"],
["Do not let each airline point at the other without a written answer"],
["Note marketing and operating airline","Send written claims to the right one and keep replies"],
"14 CFR 260.5, 260.6; Regulation (EC) No 261/2004 art. 2, 5",U["2605"])
S("ota-booking-disputes","Third-party booking dispute","otas-and-agents","carrier-claim-window","US DOT","Merchant of record pays",
"Airline says ask the agency, agency says ask the airline. Look at your card statement. The merchant of record handles the airfare refund.",
["Airfare refund from the merchant of record"],
["Do not accept either side's refusal without it in writing"],
["Send one message to both with your statement line","Use a card dispute if the 60-day window is open"],
"14 CFR 260.6(d)-(e)",U["2606"])
S("award-ticket-disruptions","Award ticket disrupted","awards-and-codeshares","refund-clock","US & International","Miles + cash back",
"Award seats keep refund rights. EU261 also covers frequent-flyer tickets on covered flights.",
["Miles and taxes back if you do not fly","EU261 compensation where the flight qualifies"],
["Do not cancel the award yourself before the airline records its cancellation"],
["Screenshot the award booking and balance"],
"14 CFR 260.6; Regulation (EC) No 261/2004 art. 3(3)",U["refunds"])
S("separate-tickets-missed-connection","Separate tickets, missed connection","rebooking-rerouting","before-accepting-voucher","US & International","Each ticket stands alone",
"On separate tickets, the second airline usually owes you nothing if the first one made you late. Each ticket is judged on its own.",
["Refund or compensation only for the ticket that was itself disrupted","Possible travel insurance or card trip-delay benefit"],
["Do not assume through-ticket protection","Do not no-show the second flight without calling first"],
["Call the second airline before departure","Check your card and insurance benefits"],
"14 CFR 260.2 (itinerary); Regulation (EC) No 261/2004 art. 7",U["2602"])
S("cabin-downgrade-refund","Downgrade: getting a partial refund","downgrades","refund-clock","US & International","EU: 30% / 50% / 75%",
"Under EU261, a downgrade pays back 30%, 50% or 75% of the ticket price by distance, within 7 days. In the U.S., DOT says you get the fare difference if you still fly.",
["EU/UK: 30%, 50% or 75% by distance","U.S.: fare difference, or full refund if you do not fly"],
["Do not accept miles worth less than your refund"],
["Record the seat you paid for and the seat you got"],
"Regulation (EC) No 261/2004 art. 10; 14 CFR 260.6",U["eu"])
S("unused-ancillary-fees","Unused seat or bag fees","ancillary-fees","refund-clock","US DOT",CLOCK,
"Lost your paid seat after a change, or a bag fee for a canceled flight? You did not get the service, so ask for the fee back.",
["The fee for any extra not delivered"],
["Do not count a no-show by choice; that is not covered"],
["List each fee from your receipt","Name the one you did not receive"],
"14 CFR 260.4",U["2604"])
S("24-hour-rule-under-7-days","Booked under 7 days out","24-hour-rule","24-hour-window","US DOT","7-day cutoff",
"The federal 24-hour rule does not cover bookings made less than 7 days before departure. Some airlines still allow free cancellation by their own policy.",
["Only what the airline's policy or your fare allows"],
["Do not assume you have 24 hours"],
["Check the airline's terms before you buy","If the airline later cancels, use the refund rule"],
"14 CFR 259.5(b)(4)",U["2595"])

assert sum(r["isSpecialCase"] for r in rules)==18
assert len({r["slug"] for r in rules})==len(rules)
out=pathlib.Path(__file__).resolve().parent.parent/"data"/"rules.json"
out.write_text(json.dumps(rules,indent=2,ensure_ascii=False)+"\n")
print(len(rules),"entries")
