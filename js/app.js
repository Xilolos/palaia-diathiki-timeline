// ── Helpers ──────────────────────────────────────────────
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

// ── State ─────────────────────────────────────────────────
let activeSection  = 'hist-timeline';
let activeHistFilter = 'all';
let activeCatFilter  = 'all';
let bookSearch = '';
let zoomDetail = false;   // false = major only, true = all events

// ── Navigation ────────────────────────────────────────────
function setSection(id) {
  activeSection = id;
  $$('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.section === id));
  $$('.section').forEach(s => s.classList.toggle('active', s.id === id));
}

// ── Historical Timeline ───────────────────────────────────
const ERAS_ORDER = [
  'Πρωτοϊστορία','Πατριάρχες','Αίγυπτος','Έρημος',
  'Κατάκτηση','Κριταί','Μοναρχία','Διηρημένη Μοναρχία',
  'Αιχμαλωσία','Μεταιχμαλωσία','Ελληνιστική Περίοδος'
];

function buildHistTimeline(filterEra) {
  const container = $('#hist-timeline-container');
  let events = filterEra === 'all'
    ? [...HISTORICAL_EVENTS]
    : HISTORICAL_EVENTS.filter(e => e.era === filterEra);

  if (!events.length) {
    container.innerHTML = '<p style="color:var(--text-dim);padding:20px 0;">Δεν βρέθηκαν γεγονότα.</p>';
    updateZoomCount(0, 0); return;
  }

  const majorCount = events.filter(e => e.major).length;
  const totalCount = events.length;
  updateZoomCount(majorCount, totalCount);

  // Group by era
  const byEra = {};
  for (const e of events) { if (!byEra[e.era]) byEra[e.era] = []; byEra[e.era].push(e); }
  const orderedEras = ERAS_ORDER.filter(e => byEra[e]);

  let html = '<div class="timeline-line"></div>';
  let gi = 0;

  for (const era of orderedEras) {
    html += `<div class="era-header"><span class="era-label" style="color:${byEra[era][0].eraColor}">${esc(era)}</span></div>`;
    for (const ev of byEra[era]) {
      const isMinor = !ev.major;
      const minorClass = isMinor ? ' minor' + (zoomDetail ? ' show' : '') : '';
      const bookLinks = ev.books.map(bid => {
        const b = BOOKS.find(x => x.id === bid);
        return b ? `<a href="#" class="open-book-link" data-book="${bid}" style="color:var(--gold-dark)">${esc(b.greekName)}</a>` : bid;
      }).join(', ');

      const card = `
        <div class="t-card" onclick="toggleHistEvent('${ev.id}')">
          <div class="t-date">${esc(ev.dateLabel)}</div>
          <div class="t-title">${esc(ev.title)}</div>
          <div class="t-refs">${esc(ev.references)}</div>
        </div>
        <div class="t-detail">
          <strong>Περιγραφή</strong>${esc(ev.description)}
          <div class="significance">✦ ${esc(ev.significance)}</div>
          ${ev.books.length ? `<div style="margin-top:10px;font-size:.78rem">Βιβλία: ${bookLinks}</div>` : ''}
        </div>`;

      if (gi % 2 === 0) {
        html += `<div class="timeline-event${minorClass}" id="hev-${ev.id}" data-id="${ev.id}">
          <div class="t-content">${card}</div>
          <div class="t-spacer"><div class="t-dot" onclick="toggleHistEvent('${ev.id}')"></div></div>
          <div class="t-empty"></div>
        </div>`;
      } else {
        html += `<div class="timeline-event${minorClass}" id="hev-${ev.id}" data-id="${ev.id}">
          <div class="t-empty"></div>
          <div class="t-spacer"><div class="t-dot" onclick="toggleHistEvent('${ev.id}')"></div></div>
          <div class="t-content" style="text-align:left">${card}</div>
        </div>`;
      }
      gi++;
    }
  }

  container.innerHTML = html;
  $$('.open-book-link').forEach(a => {
    a.addEventListener('click', e => { e.preventDefault(); openBookModal(a.dataset.book); });
  });
}

function toggleHistEvent(id) {
  const el = $(`#hev-${id}`);
  if (!el) return;
  const wasOpen = el.classList.contains('open');
  $$('.timeline-event.open').forEach(e => e.classList.remove('open'));
  if (!wasOpen) el.classList.add('open');
}

function buildHistFilters() {
  const eras = ERAS_ORDER.filter(e => HISTORICAL_EVENTS.some(ev => ev.era === e));
  const bar = $('#hist-filter-bar');
  bar.innerHTML = `<button class="chip active" data-era="all" onclick="setHistFilter('all')">Όλα</button>` +
    eras.map(e => `<button class="chip" data-era="${esc(e)}" onclick="setHistFilter('${esc(e)}')">${esc(e)}</button>`).join('');
}

function setHistFilter(era) {
  activeHistFilter = era;
  $$('#hist-filter-bar .chip').forEach(c => c.classList.toggle('active', c.dataset.era === era));
  buildHistTimeline(era);
}

// ── Zoom toggle ───────────────────────────────────────────
function setZoom(detail) {
  zoomDetail = detail;
  $('#zoom-basic').classList.toggle('active', !detail);
  $('#zoom-detail').classList.toggle('active', detail);
  // Show/hide minor events without full rebuild
  $$('.timeline-event.minor').forEach(el => el.classList.toggle('show', detail));
}

function updateZoomCount(major, total) {
  const el = $('#zoom-count');
  if (el) el.textContent = `${major} κύρια · ${total} συνολικά`;
}

// ── Gantt Writing Timeline ────────────────────────────────
const GANTT_YEAR_START = -1500;
const GANTT_YEAR_END   =  -50;
const GANTT_RANGE = GANTT_YEAR_END - GANTT_YEAR_START;
const GANTT_TICKS = [-1400, -1200, -1000, -800, -600, -400, -200];

function yearToPct(y) {
  return Math.max(0, Math.min(100, ((y - GANTT_YEAR_START) / GANTT_RANGE) * 100));
}

function buildGantt(filterCat) {
  const container = $('#gantt-container');
  const books = filterCat === 'all' ? [...BOOKS] : BOOKS.filter(b => b.category === filterCat);
  if (!books.length) { container.innerHTML = ''; return; }

  const cats = [...new Set(BOOKS.map(b => b.category))].filter(c => books.some(b => b.category === c));
  const catColors = {};
  BOOKS.forEach(b => { catColors[b.category] = b.categoryColor; });

  // Period background bands (rendered behind each track)
  const periodBands = WRITING_PERIODS.map(p => {
    const l = yearToPct(Math.max(p.yearMin, GANTT_YEAR_START));
    const w = yearToPct(Math.min(p.yearMax, GANTT_YEAR_END)) - l;
    return { l, w, color: p.color };
  }).filter(p => p.w > 0);

  // Axis row
  const axisTrack = GANTT_TICKS.map(t => {
    const pct = yearToPct(t);
    return `<span class="gantt-tick" style="left:${pct}%">${Math.abs(t)} π.Χ.</span>`;
  }).join('') + periodBands.map(p =>
    `<div class="gantt-gridline" style="left:${p.l}%"></div>`
  ).join('');

  let html = `
    <div class="gantt-axis-row">
      <div class="gantt-label-col"></div>
      <div class="gantt-track-col" style="position:relative;height:28px">${axisTrack}</div>
    </div>`;

  for (const cat of cats) {
    const color = catColors[cat];
    const catBooks = books.filter(b => b.category === cat)
      .sort((a,b) => (a.writingYearMin + a.writingYearMax)/2 - (b.writingYearMin + b.writingYearMax)/2);

    html += `<div class="gantt-cat-header">
      <span class="gantt-cat-label" style="color:${color}">${esc(cat)}</span>
      <div class="gantt-cat-line"></div>
    </div>`;

    for (const b of catBooks) {
      const l = yearToPct(Math.max(b.writingYearMin, GANTT_YEAR_START));
      const r = yearToPct(Math.min(b.writingYearMax, GANTT_YEAR_END));
      const w = Math.max(r - l, 0.6);
      const bgAlpha = color + 'aa';

      // Period backgrounds behind this row
      const bands = periodBands.map(p =>
        `<div class="gantt-period-bg" style="left:${p.l}%;width:${p.w}%;border-color:${p.color};background:${p.color}08"></div>`
      ).join('');

      html += `<div class="gantt-row" onclick="openBookModal('${b.id}')" title="${esc(b.greekName)}">
        <div class="gantt-row-label">${esc(b.greekName)}</div>
        <div class="gantt-row-track">
          ${bands}
          <div class="gantt-bar"
            style="left:${l}%;width:${w}%;background:${bgAlpha};border-color:${color}"
            onmouseenter="showWtTooltip(event,'${b.id}')"
            onmouseleave="hideWtTooltip()">
          </div>
        </div>
      </div>`;
    }
  }

  container.innerHTML = html;
}

function buildWritingFilters() {
  const cats = [...new Set(BOOKS.map(b => b.category))];
  const bar = $('#writing-filter-bar');
  bar.innerHTML = `<button class="chip active" data-cat="all" onclick="setWritingFilter('all')">Όλα</button>` +
    cats.map(c => {
      const color = BOOKS.find(b => b.category === c)?.categoryColor || '#888';
      return `<button class="chip" data-cat="${esc(c)}" onclick="setWritingFilter('${esc(c)}')" style="border-color:${color};color:${color}">${esc(c)}</button>`;
    }).join('');
}

function setWritingFilter(cat) {
  activeCatFilter = cat;
  $$('#writing-filter-bar .chip').forEach(c => c.classList.toggle('active', c.dataset.cat === cat));
  buildGantt(cat);
}

// ── Tooltip ───────────────────────────────────────────────
const tooltip = document.createElement('div');
tooltip.className = 'wt-tooltip';
document.body.appendChild(tooltip);

function showWtTooltip(event, bookId) {
  const b = BOOKS.find(x => x.id === bookId);
  if (!b) return;
  tooltip.innerHTML = `
    <h4>${esc(b.greekName)} <span style="color:var(--text-dim);font-style:italic;font-size:.8rem">${esc(b.latinName)}</span></h4>
    <div class="dates">📝 Παράδοση: ${esc(b.traditionalDate)}</div>
    <div class="dates">🔬 Επιστήμη: ${esc(b.scholarlyDate)}</div>
    <p style="margin-top:6px">${esc(b.description)}</p>`;
  tooltip.classList.add('show');
  moveTooltip(event);
}
function hideWtTooltip() { tooltip.classList.remove('show'); }
function moveTooltip(e) {
  const x = e.clientX + 14, y = e.clientY - 20;
  tooltip.style.left = Math.min(x, window.innerWidth - 300) + 'px';
  tooltip.style.top  = Math.max(y, 10) + 'px';
}
document.addEventListener('mousemove', e => { if (tooltip.classList.contains('show')) moveTooltip(e); });

// ── Books Grid ────────────────────────────────────────────
function buildBooksGrid() {
  const grid = $('#books-grid');
  const query = bookSearch.trim().toLowerCase();
  const cats = [...new Set(BOOKS.map(b => b.category))];
  let html = '';

  for (const cat of cats) {
    const catBooks = BOOKS.filter(b => {
      if (b.category !== cat) return false;
      if (!query) return true;
      return (b.greekName + b.latinName + b.traditionalAuthor + b.description).toLowerCase().includes(query);
    });
    if (!catBooks.length) continue;
    const color = catBooks[0].categoryColor;
    html += `<div style="grid-column:1/-1;display:flex;align-items:center;gap:12px;margin-top:10px">
      <span style="font-size:.7rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:${color}">${esc(cat)}</span>
      <div style="flex:1;height:1px;background:var(--border)"></div>
    </div>`;
    catBooks.forEach((b, i) => { html += bookCardHtml(b, i + 1); });
  }

  if (!html) html = '<p style="color:var(--text-dim);padding:20px 0;grid-column:1/-1">Δεν βρέθηκαν αποτελέσματα.</p>';
  grid.innerHTML = html;
}

function bookCardHtml(b, idx) {
  const color = b.categoryColor;
  const themes = b.keyThemes.map(t => `<span class="theme-tag">${esc(t)}</span>`).join('');
  return `<div class="book-card" onclick="openBookModal('${b.id}')">
    <div class="book-card-header">
      <span class="book-number">${idx}</span>
      <div class="book-name">
        <h3>${esc(b.greekName)}</h3>
        <div class="latin">${esc(b.latinName)}</div>
      </div>
      <span class="category-pill" style="background:${color}22;color:${color};border:1px solid ${color}44">${esc(b.category)}</span>
    </div>
    <div class="book-card-body">
      <div class="book-meta">
        <div class="book-meta-item"><label>Συγγραφέας</label><span>${esc(b.traditionalAuthor)}</span></div>
        <div class="book-meta-item"><label>Χρονολογία (παράδοση)</label><span>${esc(b.traditionalDate)}</span></div>
      </div>
      <p class="book-desc">${esc(b.description)}</p>
      <div class="book-themes">${themes}</div>
    </div>
    <div class="book-card-footer">
      <span class="chapters-info">📖 ${b.chapters} κεφάλαια</span>
      <span class="read-link">Διάβασε στο bibles.gr →</span>
    </div>
  </div>`;
}

// ── Book Modal ────────────────────────────────────────────
function openBookModal(bookId) {
  const b = BOOKS.find(x => x.id === bookId);
  if (!b) return;
  const color = b.categoryColor;
  const themes = b.keyThemes.map(t => `<span class="theme-tag">${esc(t)}</span>`).join('');
  $('#book-modal').innerHTML = `
    <div class="modal-header">
      <div>
        <h2>${esc(b.greekName)}</h2>
        <div style="font-size:.8rem;color:var(--text-dim);font-style:italic">${esc(b.latinName)}</div>
        <span class="category-pill" style="margin-top:6px;display:inline-block;background:${color}22;color:${color};border:1px solid ${color}44">${esc(b.category)}</span>
      </div>
      <button class="modal-close" onclick="closeModal()">✕</button>
    </div>
    <div class="modal-body">
      <div class="modal-section"><p>${esc(b.description)}</p></div>
      <div class="modal-section">
        <h4>Στοιχεία Βιβλίου</h4>
        <div class="info-grid">
          <div class="info-block"><label>Κεφάλαια</label><p>${b.chapters}</p></div>
          <div class="info-block"><label>Κατηγορία</label><p>${esc(b.category)}</p></div>
          <div class="info-block"><label>Παραδοσιακός Συγγραφέας</label><p>${esc(b.traditionalAuthor)}</p></div>
          <div class="info-block"><label>Χρονολόγηση (Παράδοση)</label><p>${esc(b.traditionalDate)}</p></div>
          <div class="info-block"><label>Κριτική Απόδοση</label><p>${esc(b.scholarlyAuthor)}</p></div>
          <div class="info-block"><label>Χρονολόγηση (Επιστήμη)</label><p>${esc(b.scholarlyDate)}</p></div>
        </div>
      </div>
      <div class="modal-section">
        <h4>Κύρια Θέματα</h4>
        <div class="book-themes">${themes}</div>
      </div>
    </div>
    <div class="modal-footer">
      <a href="${esc(b.biblesGrUrl)}" target="_blank" rel="noopener" class="btn-primary">📖 Διάβασε στο bibles.gr</a>
    </div>`;
  $('#modal-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  $('#modal-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

// ── Init ──────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  buildHistFilters();
  buildHistTimeline('all');
  buildWritingFilters();
  buildGantt('all');
  buildBooksGrid();

  // Period legend
  const legend = $('#wt-period-legend');
  if (legend) {
    legend.innerHTML = WRITING_PERIODS.map(p =>
      `<span class="wt-period-label" style="background:${p.color}22;color:${p.color};border:1px solid ${p.color}44">${p.label}</span>`
    ).join('');
  }

  $$('.nav-btn').forEach(btn => btn.addEventListener('click', () => setSection(btn.dataset.section)));
  $('#modal-overlay').addEventListener('click', e => { if (e.target === $('#modal-overlay')) closeModal(); });
  $('#book-search').addEventListener('input', e => { bookSearch = e.target.value; buildBooksGrid(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
});
