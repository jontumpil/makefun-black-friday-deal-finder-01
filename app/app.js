// DealRadar app wiring: search, filters, sorting and hash routing.
// State can also be staged from the query string (?cat=TVs&sort=pct&min=40),
// which is how the maker's screenshots were taken and how a shared link can
// land on a pre-filtered view.

import { DEALS, CHECKED } from './deals.js';
import { pctOff, saved, score } from './format.js';
import { card, detail } from './render.js';

const state = { q: '', cat: 'All', store: 'All', min: 0, verdict: 'All', sort: 'score' };

const grid = document.getElementById('grid');
const detailBox = document.getElementById('detail');
const count = document.getElementById('count');
const chips = document.getElementById('chips');
const storeSel = document.getElementById('store');
const minSel = document.getElementById('min');
const verdictSel = document.getElementById('verdict');
const sortSel = document.getElementById('sort');
const search = document.getElementById('q');

const SORTERS = {
  score: (a, b) => score(b) - score(a),
  pct: (a, b) => pctOff(b) - pctOff(a),
  saving: (a, b) => saved(b) - saved(a),
  price: (a, b) => a.sale - b.sale,
};

function visible() {
  const q = state.q.trim().toLowerCase();
  return DEALS.filter((d) =>
    (state.cat === 'All' || d.cat === state.cat) &&
    (state.store === 'All' || d.store === state.store) &&
    (state.verdict === 'All' || d.verdict === state.verdict) &&
    pctOff(d) >= state.min &&
    (!q || (d.name + ' ' + d.store + ' ' + d.cat).toLowerCase().includes(q)),
  ).sort(SORTERS[state.sort]);
}

function renderGrid() {
  const list = visible();
  grid.innerHTML = list.length
    ? list.map(card).join('')
    : '<p class="empty">No deals match those filters. Loosen the discount or pick another category.</p>';
  count.textContent = list.length + ' of ' + DEALS.length + ' checked deals · prices checked ' + CHECKED;
  chips.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.cat === state.cat));
}

function route() {
  const m = location.hash.match(/^#\/deal\/(.+)$/);
  if (m) {
    const deal = DEALS.find((d) => d.id === m[1]);
    if (deal) {
      detailBox.innerHTML = detail(deal);
      detailBox.hidden = false;
      document.getElementById('browser').hidden = true;
      window.scrollTo(0, 0);
      return;
    }
  }
  detailBox.hidden = true;
  document.getElementById('browser').hidden = false;
  renderGrid();
}

function buildControls() {
  const cats = ['All', ...new Set(DEALS.map((d) => d.cat))];
  chips.innerHTML = cats.map((c) => '<button type="button" data-cat="' + c + '">' + c + '</button>').join('');
  chips.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b) { state.cat = b.dataset.cat; renderGrid(); }
  });
  const stores = ['All', ...new Set(DEALS.map((d) => d.store))].sort();
  storeSel.innerHTML = stores.map((s) => '<option>' + s + '</option>').join('');
  storeSel.addEventListener('change', () => { state.store = storeSel.value; renderGrid(); });
  minSel.addEventListener('change', () => { state.min = Number(minSel.value); renderGrid(); });
  verdictSel.addEventListener('change', () => { state.verdict = verdictSel.value; renderGrid(); });
  sortSel.addEventListener('change', () => { state.sort = sortSel.value; renderGrid(); });
  search.addEventListener('input', () => { state.q = search.value; renderGrid(); });
}

function stageFromQuery() {
  const p = new URLSearchParams(location.search);
  if (p.get('cat')) state.cat = p.get('cat');
  if (p.get('store')) state.store = p.get('store');
  if (p.get('min')) state.min = Number(p.get('min'));
  if (p.get('verdict')) state.verdict = p.get('verdict');
  if (p.get('sort')) state.sort = p.get('sort');
  if (p.get('q')) { state.q = p.get('q'); search.value = state.q; }
  storeSel.value = state.store;
  minSel.value = String(state.min);
  verdictSel.value = state.verdict;
  sortSel.value = state.sort;
}

buildControls();
stageFromQuery();
window.addEventListener('hashchange', route);
route();
