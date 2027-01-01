// Set this to an owner-verified mailto: address or HTTPS contact page before publication.
export const contactDestination = '';

export function contactUrl(value) {
  if (typeof value !== 'string' || !value.trim()) return null;
  try {
    const url = new URL(value.trim());
    if (url.protocol === 'mailto:' && /^[^\s@?]+@[^\s@?]+\.[^\s@?]+$/.test(url.pathname) && !url.search && !url.hash) {
      url.searchParams.set('subject', 'Rukfox Code pre-release testing access');
      return url.href;
    }
    if (url.protocol === 'https:' && url.hostname && !url.username && !url.password) return url.href;
  } catch {}
  return null;
}

if (typeof document !== 'undefined') {
  const destination = contactUrl(contactDestination);
  const link = document.querySelector('#contact-link');
  const message = document.querySelector('#contact-message');
  if (destination && link && message) {
    link.href = destination;
    link.hidden = false;
    message.textContent = 'Request access to internal testing using the contact link below.';
  }
}
