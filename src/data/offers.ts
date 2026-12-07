// Detail pages for the offers that have one (/offers/[slug]). The offers
// themselves live in `tiers` in data/practice.ts; this file holds the longer
// page for the ones that earn it. No em dashes anywhere in this file.
// Durations are totals only; no step carries its own time.

export type OfferDetail = {
  slug: string; // matches a slug in `tiers`
  title: string;
  headline: string;
  lead: string;
  forWhom: string[];
  question: string;
  gets: { t: string; d: string }[];
  steps: { name: string; d: string }[];
  duration: string;
  supply: string[];
  monday: { who: string; d: string }[];
  proofIntro: string;
  proof: { label: string; href: string; d: string }[];
  proofNote: string;
  price: string;
  related: { label: string; href: string; d: string }[];
  description: string;
};

// Slugs that have a detail page. The accordion on /practice and the stage
// lists on /approach use this to decide where "The full offer" points.
export const offerPageSlugs = ["partner-measurement", "market-entry"];

export function offerHref(slug: string): string {
  return offerPageSlugs.includes(slug) ? `/offers/${slug}` : `/practice#offer-${slug}`;
}

export const offers: OfferDetail[] = [
  {
    slug: "partner-measurement",
    title: "Partner Measurement Design",
    headline: "Agree how a partnership will be measured before the partnership starts.",
    lead:
      "A sponsor renewal goes badly when the rights holder and the sponsor each arrive with a different number. I design the measurement with both sides before the first activation runs: which metrics, which method, what counts as a result and what each party may see.",
    forWhom: [
      "A rights holder's commercial director with a sponsor renewal inside the next two quarters and only a reach figure to show.",
      "A sponsor's measurement or brand lead who has to justify the rights fee to a finance director.",
    ],
    question:
      "Which measures will the rights holder and the sponsor both accept as the result, and what has to be true in the data before either side can use them?",
    gets: [
      { t: "A workflow map", d: "One page showing who on each side uses which data for which decision, and who signs the renewal. It comes out of the discovery step and every later choice refers back to it." },
      { t: "Four metrics defined in writing", d: "Each with its method and the threshold that counts as a result, agreed by both parties before the pilot runs." },
      { t: "The method and the evidence standard", d: "How each metric is read, and what the two parties do when two methods give different answers." },
      { t: "The data rules", d: "What may leave each party's systems, consent checked by purpose, and the group-size floor below which a result is withheld." },
      { t: "The report the sponsor receives", d: "A template with every figure labelled by how it was produced, so the sponsor's finance director can see which numbers were measured and which were modelled." },
    ],
    steps: [
      { name: "Workflow discovery, paid on its own", d: "I map who uses which data for which decision on both sides: who reads the report, who owns the data each metric needs, who signs the renewal. Nothing is built before this step ends. It finishes with a go or no-go from the commercial director and a named sponsor contact." },
      { name: "Metric definition", d: "The commercial director, the sponsor's measurement lead and I agree four metrics and write down the method and the pass line for each." },
      { name: "Method and data rules", d: "I set the evidence standard and the rules for what may leave each side. Your legal team reviews the data terms." },
      { name: "Pilot read and report", d: "The pilot runs against the agreed metrics and I produce the report in the agreed template. Both parties receive it at the same moment." },
    ],
    duration: "Four to six weeks from the first discovery session to the report.",
    supply: [
      "One sponsor willing to pilot, with a named measurement contact on its side.",
      "The commercial director's time for the discovery step, and a decision on go or no-go at its end.",
      "Your legal team for the data terms. No fan records leave your systems.",
      "Read access to the campaign and sales data the four metrics need, or an analyst who can run the queries.",
    ],
    monday: [
      { who: "The commercial director", d: "Stops sending a reach figure at renewal and sends the agreed report in its place." },
      { who: "The sponsor's measurement lead", d: "Signs the four metrics before the activation runs, and reads the same report the rights holder reads." },
      { who: "The analyst on each side", d: "Owns one data feed and its refresh date, both named in the metric definitions." },
      { who: "The commercial director and the sponsor's brand lead", d: "Open the renewal meeting with the report and decide the tier from it." },
    ],
    proofIntro: "Four live pages on the rankings site show the method in use.",
    proof: [
      { label: "Three measures, one known lift", href: "https://rankings.citizenofnowhere.org/studio/measurement/three-measures", d: "One campaign read three ways against a known true lift." },
      { label: "The proof page", href: "https://rankings.citizenofnowhere.org/studio/proof", d: "Four metrics defined before a pilot, every figure labelled MEASURED or SYNTHETIC." },
      { label: "A sample sponsor report", href: "https://rankings.citizenofnowhere.org/studio/proof/report", d: "A sample of the report a sponsor receives." },
      { label: "An opt-out, hop by hop", href: "https://rankings.citizenofnowhere.org/studio/consent/enforcement", d: "An opt-out followed through each system it has to reach." },
    ],
    proofNote:
      "The figures on those four pages are synthetic. They come from a synthetic club in the Studio and show the method. No client result sits behind them.",
    price:
      "Fixed fee, agreed as one number before the work starts, as set out on the pricing page. The discovery step is paid on its own.",
    related: [
      { label: "Clean Room & Partner Measurement", href: "/practice#offer-cleanroom", d: "Where the two-party match itself has to be built, that engagement carries on from this design." },
      { label: "Measurement in The Stack Decision", href: "/approach#stack-measurement", d: "The six-step decision workflow I use when the question is which channels earn their budget." },
    ],
    description:
      "Partner Measurement Design: agree the metrics, the method and the data rules between a rights holder and a sponsor before the pilot runs. Starts with a paid workflow discovery step.",
  },
  {
    slug: "market-entry",
    title: "Market Entry Brief",
    headline: "Choose the market before you build for it.",
    lead:
      "A brand, a vendor or an investor deciding where to enter sport usually has a list of markets and a view of each from somewhere else. I write the brief the decision-maker needs: which market, through which property, by which partner route, and what has to be true for the choice to hold.",
    forWhom: [
      "A strategy or commercial lead at a brand, vendor or sports-technology company with a board date for a market decision.",
      "An investor or new owner comparing a short list of markets before committing capital.",
    ],
    question:
      "Which market should we enter first, through which property, and what has to be true for that choice to hold?",
    gets: [
      { t: "A workflow map", d: "One page showing who makes the market decision, which data each person relies on and what has already been ruled out. It comes out of the discovery step." },
      { t: "A comparison of the shortlisted markets", d: "Built on metro and audience data, with each source and its as-of date stated beside the figure." },
      { t: "A property and partner shortlist for the leading market", d: "With the person who decides at each property named, so you know whom to approach first." },
      { t: "The entry path", d: "The first use case, the first introductions, and what the buyer has in place before the first conversation." },
      { t: "The decision memo", d: "My recommendation, the strongest case against it, and what would change my mind. The limits of the review are stated in line." },
    ],
    steps: [
      { name: "Workflow discovery, paid on its own", d: "I map who makes the market decision, who feeds it and which data each person uses. I record the markets already ruled out and why. Nothing is built before this step ends." },
      { name: "Shortlist", d: "The decision-maker and I fix the criteria and cut the list to the markets worth a full comparison." },
      { name: "Comparison and property shortlist", d: "I build the comparison and identify the properties and partners in the leading market." },
      { name: "Brief and decision session", d: "I deliver the memo and take the decision-maker and the board sponsor through it in one session." },
    ],
    duration: "Four to six weeks from the first discovery session to the decision session.",
    supply: [
      "A named decision-maker and the date the decision is due.",
      "The markets already ruled out, with the reasons.",
      "Access to the commercial lead who will own entry, for the discovery step and the decision session.",
      "Any market data you already trust, so I can say where mine agrees with it and where it differs.",
    ],
    monday: [
      { who: "The decision-maker", d: "Rules markets out in writing before I start, and keeps to the agreed criteria through the comparison." },
      { who: "The regional or country head", d: "Names one person who owns the first partner introduction." },
      { who: "The board sponsor", d: "Reads the memo before the decision session and records the decision and its reasons." },
      { who: "The commercial lead", d: "Replaces the in-house market list with the agreed comparison as the single reference." },
    ],
    proofIntro: "No Market Entry Brief is published on this site yet.",
    proof: [
      { label: "The Global Metro Power Rankings", href: "https://rankings.citizenofnowhere.org", d: "The metro data I work from when I compare markets." },
    ],
    proofNote:
      "The rankings are a public dataset. They are the starting material for the comparison, and no client brief sits behind this page yet.",
    price:
      "Fixed fee, agreed as one number before the work starts, as set out on the pricing page. The discovery step is paid on its own.",
    related: [
      { label: "Sport-to-Enterprise Sprint", href: "/practice#offer-sprint", d: "Where the chosen property needs one live use case built, that sprint follows the brief." },
      { label: "Investor Technical Diligence", href: "/practice#offer-diligence", d: "Where the decision is a purchase and the fan data sits inside the price." },
    ],
    description:
      "Market Entry Brief: a decision memo on which sports market to enter, through which property and partner route, for brands, vendors and investors. Starts with a paid workflow discovery step.",
  },
];
