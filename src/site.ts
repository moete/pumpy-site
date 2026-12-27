/**
 * Site-wide facts. They appear on the Support and Privacy pages, which App Store review reads.
 */
// The site's domain (custom domain on the Cloudflare Worker).
export const SITE_URL = 'https://heypumpy.com';
// Public support address (App Store support and privacy contact).
export const CONTACT_EMAIL = 'support@heypumpy.com';
// Shown as "made by" on the privacy policy and in the © line.
export const OWNER_NAME = 'Moetez Boubakri';
// Date of the privacy policy's current text.
export const PRIVACY_UPDATED = '2026-12-17';

export const TESTFLIGHT_URL = 'https://testflight.apple.com/join/TrayaeUg';
export const APP_STORE_ID = '6847191180';
// Opens the visitor's own store. Not available in the EU yet: the home page also offers the beta.
export const APP_STORE_URL = `https://apps.apple.com/app/id${APP_STORE_ID}`;
// Instagram profile. Placeholder handle: it must match the account the owner registers.
export const INSTAGRAM_URL = 'https://www.instagram.com/hey.pumpy/';
