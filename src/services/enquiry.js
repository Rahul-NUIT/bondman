/**
 * Contact form submission — integration point.
 *
 * To connect a real form backend, set VITE_FORM_ENDPOINT in a `.env` file (see `.env.example`)
 * to any endpoint that accepts a JSON POST and returns a 2xx status on success
 * (e.g. Formspree, Getform, Basin, or your own API).
 *
 * When no endpoint is configured, the form falls back to opening the visitor's email
 * app with a pre-filled message addressed to Bondman. In that case the site never claims
 * the enquiry was "sent" — the visitor must send the email themselves.
 */
import { contact } from '../config/site';

export const FORM_ENDPOINT = (import.meta.env.VITE_FORM_ENDPOINT || '').trim();

export const hasFormBackend = () => FORM_ENDPOINT.length > 0;

/** POSTs the enquiry to the configured endpoint. Throws on failure. */
export async function submitEnquiry(data) {
  if (!hasFormBackend()) {
    throw new Error('No form endpoint configured.');
  }
  const response = await fetch(FORM_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      ...data,
      _subject: `Website enquiry from ${data.name}`,
      source: 'bondman.in contact form',
    }),
  });
  if (!response.ok) {
    throw new Error(`Submission failed with status ${response.status}`);
  }
  return true;
}

/** Builds a mailto: link containing the enquiry, used as the fallback. */
export function buildMailtoLink(data) {
  const subject = `Website enquiry from ${data.name || 'a visitor'}`;
  const body = [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Mobile: ${data.mobile}`,
    `City: ${data.city}`,
    '',
    data.message,
  ].join('\n');
  return `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
