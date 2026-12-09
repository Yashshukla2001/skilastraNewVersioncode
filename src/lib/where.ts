import { site } from "@/content/site";

/**
 * Where you can study today, worded from `site.centres`. While Dewas is the only centre the
 * lines say "our first centre in Dewas"; add a city to `site.centres` when the next centre
 * opens and every one of these lines becomes a list ("our centres in Dewas and Indore").
 * Brand lines (who Skilastra is) use `site.ambition` instead and don't depend on this.
 */
const list = (xs: string[]) => (xs.length <= 1 ? (xs[0] ?? "") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);
const centres = () => (site.centres.length ? site.centres : [site.location.city]);

/** "our first centre in Dewas" → "our centres in Dewas and Indore". */
export function atCentres() {
  const c = centres();
  return c.length === 1 ? `our first centre in ${c[0]}` : `our centres in ${list(c)}`;
}

/** "First centre: Dewas" → "Centres: Dewas and Indore" (short labels, ticker, tape). */
export function centresLabel() {
  const c = centres();
  return c.length === 1 ? `First centre: ${c[0]}` : `Centres: ${list(c)}`;
}

/** "First centre now open in Dewas" → "Centres open in Dewas and Indore". */
export function centresOpen() {
  const c = centres();
  return c.length === 1 ? `First centre now open in ${c[0]}` : `Centres open in ${list(c)}`;
}
