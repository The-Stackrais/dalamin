export const gaId = process.env.NEXT_PUBLIC_GA_ID || null;

type Gtag = (command: 'event', name: string) => void;

/** Records a sent form in GA4. Does nothing when analytics is off. */
export function trackLead() {
  (window as { gtag?: Gtag }).gtag?.('event', 'generate_lead');
}
