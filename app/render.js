// Rendering for DealRadar: deal cards for the grid and the detail page.
// Verdict metadata lives here so the badge wording stays consistent.

import { money, pctOff, saved, score } from './format.js';
import { CHECKED } from './deals.js';

export const VERDICTS = {
  low: { label: 'Lowest ever', cls: 'v-low' },
  strong: { label: 'Strong deal', cls: 'v-strong' },
  fair: { label: 'Fair price', cls: 'v-fair' },
  weak: { label: 'Weak — skip it', cls: 'v-weak' },
};

const ICONS = {
  Audio: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="7" rx="1.6"/><rect x="17" y="14" width="4" height="7" rx="1.6"/>',
  TVs: '<rect x="3" y="5" width="18" height="12" rx="1.5"/><path d="M9 21h6"/>',
  Computers: '<rect x="4" y="5" width="16" height="10" rx="1.2"/><path d="M2.5 19h19l-1.8-2.6H4.3L2.5 19z"/>',
  Phones: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 17.8h2"/>',
  Wearables: '<rect x="6.5" y="7" width="11" height="10" rx="3"/><path d="M9.5 7l.8-3.4h3.4L14.5 7M9.5 17l.8 3.4h3.4l.8-3.4"/>',
  'Smart Home': '<path d="M4 11l8-6.5L20 11"/><path d="M6 9.8V20h12V9.8"/><circle cx="12" cy="14" r="2"/>',
  Tablets: '<rect x="5" y="3.5" width="14" height="17" rx="2"/><path d="M11 17.4h2"/>',
  Home: '<rect x="6" y="3" width="12" height="18" rx="1.6"/><path d="M6 10h12M15.4 6.4v1.4M15.4 13.4v2"/>',
};

export function icon(cat) {
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[cat] || ICONS.Home) + '</svg>';
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

export function card(deal) {
  const v = VERDICTS[deal.verdict];
  return (
    '<article class="card">' +
    '<a class="card-main" href="#/deal/' + deal.id + '">' +
    '<div class="card-top"><span class="card-icon">' + icon(deal.cat) + '</span>' +
    '<span class="verdict ' + v.cls + '">' + v.label + '</span></div>' +
    '<h3>' + esc(deal.name) + '</h3>' +
    '<p class="store">' + esc(deal.store) + ' · ' + esc(deal.cat) + '</p>' +
    '<p class="prices"><span class="sale">' + money(deal.sale) + '</span> ' +
    '<span class="usual">' + money(deal.usual) + '</span> ' +
    '<span class="off">-' + pctOff(deal) + '%</span></p>' +
    '<p class="save">You save ' + money(saved(deal)) + ' · Score ' + score(deal) + '/100</p>' +
    '<p class="checked">Checked ' + CHECKED + '</p>' +
    '</a>' +
    '<a class="buy" href="' + deal.url + '" target="_blank" rel="noopener">View at ' + esc(deal.store) + ' →</a>' +
    '</article>'
  );
}

export function detail(deal) {
  const v = VERDICTS[deal.verdict];
  return (
    '<a class="back" href="#/">← All deals</a>' +
    '<article class="detail">' +
    '<div class="card-top"><span class="card-icon big">' + icon(deal.cat) + '</span>' +
    '<span class="verdict ' + v.cls + '">' + v.label + '</span></div>' +
    '<h2>' + esc(deal.name) + '</h2>' +
    '<p class="store">' + esc(deal.store) + ' · ' + esc(deal.cat) + '</p>' +
    '<p class="prices big"><span class="sale">' + money(deal.sale) + '</span> ' +
    '<span class="usual">' + money(deal.usual) + '</span> ' +
    '<span class="off">-' + pctOff(deal) + '%</span></p>' +
    '<p class="save">You save ' + money(saved(deal)) + ' · DealRadar score ' + score(deal) + '/100</p>' +
    '<h4>Is it really a deal?</h4><p class="why">' + esc(deal.why) + '</p>' +
    '<h4>How this price was checked</h4>' +
    '<p class="why">Read in ' + esc(deal.source) + ', a deals source that names the store, and checked on ' + CHECKED + ' (WIB). Prices during Black Friday move by the hour — confirm on the store page before you pay.</p>' +
    '<a class="buy big" href="' + deal.url + '" target="_blank" rel="noopener">View this deal at ' + esc(deal.store) + ' →</a>' +
    '</article>'
  );
}
