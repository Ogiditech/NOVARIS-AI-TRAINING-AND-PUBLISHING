// Where each eBook is sold. Paste the book's Selar product link between the quotes to open sales:
// the app then swaps "Coming soon" for a "Buy" button everywhere. Empty = still coming soon.
export const storeLinks = {
  'ai-for-business': '',
  'ai-for-beginners': '',
  'ai-for-job-seekers': '',
  'prompt-engineering-for-everyone': '',
  'ai-for-teachers': '',
  'ai-for-real-estate-agents': '',
};

/** The link if it is a real https Selar address, otherwise null — a typo can never send a buyer to the wrong site. */
export function selarLink(value) {
  try {
    const url = new URL(String(value || '').trim());
    const host = url.hostname.toLowerCase();
    const isSelar = ['selar.com', 'selar.co'].some((d) => host === d || host.endsWith(`.${d}`));
    return url.protocol === 'https:' && isSelar && url.pathname.length > 1 ? url.href : null;
  } catch {
    return null;
  }
}
