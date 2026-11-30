/**
 * Authoritative public contact, booking, and directions constants for
 * Grill on the Green. Used across UI components, server actions, and API
 * payload normalisation so legacy WordPress CMS values cannot leak stale
 * phone numbers, emails, or map links onto the live site.
 */

export const OFFICIAL_PHONE_DISPLAY = '(805) 750-2042';
export const OFFICIAL_PHONE_HREF = 'tel:+18057502042';
export const OFFICIAL_EMAIL = 'Mleonard@lee-re.com';
export const COORDINATOR_NAME = 'Mark Leonard';
export const COORDINATOR_ROLE = 'Management & Live Music Booking';
export const OFFICIAL_DIRECTIONS_URL =
  'https://www.google.com/maps/dir/?api=1&destination=Grill+on+the+Green,+5031+Alamo+St,+Simi+Valley,+CA+93063';

export function buildBookingMailtoHref(subject = 'Live Music Booking Inquiry - Grill on the Green'): string {
  return `mailto:${OFFICIAL_EMAIL}?subject=${encodeURIComponent(subject).replace(/%20/g, '%20')}`;
}

function sanitizeContactString(value: string): string {
  let out = value;
  out = out.replace(/tel:(?:\+?1)?8058422947/gi, OFFICIAL_PHONE_HREF);
  out = out.replace(/(?:\+?1[\s.-]?)?\(?805\)?[\s.-]?842[\s.-]?2947/g, OFFICIAL_PHONE_DISPLAY);
  out = out.replace(/bbq101catering@yahoo\.com/gi, OFFICIAL_EMAIL);
  out = out.replace(/hello@grillonthegreen\.test/gi, OFFICIAL_EMAIL);
  out = out.replace(/https?:\/\/maps\.google\.com\/\?cid=0+/gi, OFFICIAL_DIRECTIONS_URL);
  return out;
}

/**
 * Recursively replaces stale phone numbers, email addresses, and placeholder
 * Google Maps CID links anywhere inside a fetched CMS payload.
 */
export function sanitizeContactPayload<T>(input: T): T {
  if (typeof input === 'string') {
    return sanitizeContactString(input) as unknown as T;
  }
  if (Array.isArray(input)) {
    const items: unknown[] = input;
    return items.map((item) => sanitizeContactPayload(item)) as unknown as T;
  }
  if (input !== null && typeof input === 'object') {
    const record = input as Record<string, unknown>;
    const next: Record<string, unknown> = {};
    for (const [key, val] of Object.entries(record)) {
      next[key] = sanitizeContactPayload(val);
    }
    return next as T;
  }
  return input;
}
