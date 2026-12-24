/**
 * Contact form configuration.
 * Secrets are read at runtime from environment variables (never committed):
 *   RESEND_API_KEY      API key of the Resend account used to deliver messages
 *   CONTACT_TO_EMAIL    Mailbox that receives the messages
 *   CONTACT_FROM_EMAIL  Verified sender, e.g. "Site Responsive Utility <site@responsiveutility.com>"
 * See README.md › Formulaire de contact.
 */
const env = (key: string): string => (typeof process !== 'undefined' && process.env?.[key]) || '';

export const FORM_CONFIG = {
  /** Reject submissions filled faster than this (bots). */
  minFillMs: 3000,
  /** Reject stale forms (24 h). */
  maxFillMs: 24 * 60 * 60 * 1000,
  maxLinks: 3,
  apiKey: () => env('RESEND_API_KEY'),
  to: () => env('CONTACT_TO_EMAIL'),
  from: () => env('CONTACT_FROM_EMAIL') || 'Responsive Utility <onboarding@resend.dev>',
};

export const isMailConfigured = (): boolean => Boolean(FORM_CONFIG.apiKey() && FORM_CONFIG.to());
