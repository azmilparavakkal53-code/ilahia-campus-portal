const crypto = require('node:crypto');

const SOURCES = [
  { name: 'Ernakulam District', url: 'https://ernakulam.nic.in/en/' },
  { name: 'Ernakulam orders', url: 'https://ernakulam.nic.in/en/notice/announcements-and-orders/' },
  { name: 'Kerala SDMA', url: 'https://sdma.kerala.gov.in/' }
];
const relevant = /holiday|closure|closed|school|college|educational institutions|exam|postpon|rain|flood|red alert|orange alert|warning|അവധി|വിദ്യാഭ്യാസ സ്ഥാപന|പരീക്ഷ|മഴ|വെള്ളപ്പൊക്കം|ജാഗ്രത/i;
function clean(value) {
  return String(value).replace(/<[^>]*>/g, ' ').replace(/&amp;/gi, '&').replace(/&#8217;|&#39;|&rsquo;/gi, "'").replace(/&nbsp;/gi, ' ').replace(/\s+/g, ' ').trim();
}
function candidates(html, source) {
  const found = new Map();
  if (source.name === 'Kerala SDMA') {
    const section = String(html).split(/<h2[^>]*>\s*(?:<[^>]+>\s*)*Warnings/i)[1]?.split(/<h2\b/i)[0] || '';
    for (const match of section.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)) {
      const title = clean(match[1]).slice(0, 240);
      if (title.length < 15 || !relevant.test(title)) continue;
      const id = crypto.createHash('sha256').update(source.url + '\n' + title).digest('hex').slice(0, 32);
      found.set(id, { id, title, url: source.url, source: source.name });
    }
  }
  for (const match of String(html).matchAll(/<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)) {
    const title = clean(match[2]).slice(0, 240);
    if (title.length < 12 || !relevant.test(title)) continue;
    let url;
    try { url = new URL(match[1], source.url); } catch { continue; }
    if (url.protocol !== 'https:' || url.hostname !== new URL(source.url).hostname || url.href === source.url) continue;
    // Ignore navigation links to generic topic pages.
    if (/^(schools|colleges|education|rainfall|lightning|flood|strong wind)$/i.test(title)) continue;
    const id = crypto.createHash('sha256').update(url.href + '\n' + title).digest('hex').slice(0, 32);
    found.set(id, { id, title, url: url.href, source: source.name });
  }
  return [...found.values()].slice(0, 40);
}
module.exports = { SOURCES, candidates };
