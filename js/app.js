// ── Helpers ──────────────────────────────────────────────
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

// ── State ─────────────────────────────────────────────────
let activeSection = 'hist-timeline';
let activeHistFilter = 'all';
let activeCatFilter = 'all';
let bookSearch = '';
let openHistEvent = null;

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
  const events = filterEra === 'all'
    ? [...HISTORICAL_EVENTS]
    : HISTORICAL_EVENTS.filter(e => e.era === filterEra);

  if (events.length === 0) {
    container.innerHTML = '<p style="color:var(--text-dim);padding:20px 0;">Δεν βρέθηκαν γεγονότα.</p>';
    return;
  }

  // Group by era
  const byEra = {};
  for (const e of events) {
    if (!byEra[e.era]) byEra[e.era] = [];
    byEra[e.era].push(e);
  }
  const orderedEras = ERAS_ORDER.filter(e => byEra[e]);

  let html = '<div class="timeline-line"></div>';
  let globalIdx = 0;

  for (const era of orderedEras) {
    html += `<div class="era-header"><span class="era-label" style="color:${byEra[era][0].eraColor}">${esc(era)}</span></div>`;
    for (const ev of byEra[era]) {
      const side = globalIdx % 2 === 0 ? 'left' : 'right';
      const bookLinks = ev.books.map(bid => {
        const b = BOOKS.find(x => x.id === bid);
        return b ? `<a href="#" class="open-book-link" data-book="${bid}" style="color:var(--gold-dark)">${esc(b.greekName)}</a>` : bid;
      }).join(', ');

      if (side === 'left') {
        html += `<div class="timeline-event" id="hev-${ev.id}" data-id="${ev.id}">
          <div class="t-content">
            <div class="t-card" onclick="toggleHistEvent('${ev.id}')">
              <div class="t-date">${esc(ev.dateLabel)}</div>
              <div class="t-title">${esc(ev.title)}</div>
              <div class="t-refs">${esc(ev.references)}</div>
            </div>
            <div class="t-detail">
              <strong>Περιγραφή</strong>${esc(ev.description)}
              <div class="significance">✦ ${esc(ev.significance)}</div>
              ${ev.books.length ? `<div style="margin-top:10px;font-size:.78rem">Βιβλία: ${bookLinks}</div>` : ''}
            </div>
          </div>
          <div class="t-spacer"><div class="t-dot" onclick="toggleHistEvent('${ev.id}')"></div></div>
          <div class="t-empty"></div>
        </div>`;
      } else {
        html += `<div class="timeline-event" id="hev-${ev.id}" data-id="${ev.id}">
          <div class="t-empty"></div>
          <div class="t-spacer"><div class="t-dot" onclick="toggleHistEvent('${ev.id}')"></div></div>
          <div class="t-content">
            <div class="t-card" onclick="toggleHistEvent('${ev.id}')">
              <div class="t-date">${esc(ev.dateLabel)}</div>
              <div class="t-title">${esc(ev.title)}</div>
              <div class="t-refs">${esc(ev.references)}</div>
            </div>
            <div class="t-detail">
              <strong>Περιγραφή</strong>${esc(ev.description)}
              <div class="significance">✦ ${esc(ev.significance)}</div>
              ${ev.books.length ? `<div style="margin-top:10px;font-size:.78rem">Βιβλία: ${bookLinks}</div>` : ''}
            </div>
          </div>
        </div>`;
      }
      globalIdx++;
    }
  }

  container.innerHTML = html;

  // re-attach open-book-link listeners
  $$('.open-book-link').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      openBookModal(a.dataset.book);
    });
  });
}

function toggleHistEvent(id) {
  const el = $(`#hev-${id}`);
  if (!el) return;
  const wasOpen = el.classList.contains('open');
  // close all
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

// ── Writing Timeline ──────────────────────────────────────
const YEAR_START = -1500;
const YEAR_END   =  -50;
const RANGE = YEAR_END - YEAR_START; // 1450

function yearToPercent(year) {
  return ((year - YEAR_START) / RANGE) * 100;
}

function buildWritingTimeline(filterCat) {
  const container = $('#writing-timeline-container');
  const books = filterCat === 'all'
    ? [...BOOKS]
    : BOOKS.filter(b => b.category === filterCat);

  // Sort by midpoint year
  books.sort((a, b) => ((a.writingYearMin + a.writingYearMax) / 2) - ((b.writingYearMin + b.writingYearMax) / 2));

  // Build axis ticks
  const ticks = [-1400, -1200, -1000, -800, -600, -400, -200];
  const axisH = 40;
  let axisHtml = `<div style="position:relative;height:${axisH}px;margin-bottom:8px;border-bottom:1px solid var(--border-light)">`;
  for (const t of ticks) {
    if (t >= YEAR_START && t <= YEAR_END) {
      const pct = yearToPercent(t);
      const label = Math.abs(t) + ' π.Χ.';
      axisHtml += `<span class="wt-tick" style="left:${pct}%">${label}</span>`;
    }
  }
  axisHtml += '</div>';

  // Period backgrounds
  let periodBg = '';
  for (const p of WRITING_PERIODS) {
    const l = yearToPercent(Math.max(p.yearMin, YEAR_START));
    const r = yearToPercent(Math.min(p.yearMax, YEAR_END));
    const w = r - l;
    if (w > 0) {
      periodBg += `<div style="position:absolute;top:0;bottom:0;left:${l}%;width:${w}%;background:${p.color}18;border-left:1px dashed ${p.color}44;z-index:0;pointer-events:none"></div>`;
    }
  }

  // Category color map
  const catColors = {};
  for (const b of BOOKS) catColors[b.category] = b.categoryColor;

  // Lane packing: assign each bar to a lane so they don't overlap
  const lanes = [];
  const barData = books.map(b => {
    const l = yearToPercent(Math.max(b.writingYearMin, YEAR_START));
    const r = yearToPercent(Math.min(b.writingYearMax, YEAR_END));
    return { b, l, w: Math.max(r - l, 0.5) };
  });

  const assigned = barData.map(({ b, l, w }) => {
    let lane = 0;
    while (true) {
      if (!lanes[lane]) { lanes[lane] = l + w; break; }
      if (lanes[lane] <= l + 0.3) { lanes[lane] = l + w; break; }
      lane++;
    }
    return { b, l, w, lane };
  });

  const totalLanes = Math.max(...assigned.map(x => x.lane)) + 1;
  const laneH = 30;
  const totalH = totalLanes * laneH + 10;

  let barsHtml = '';
  for (const { b, l, w, lane } of assigned) {
    const color = catColors[b.category] || '#888';
    const opacity = 0.75;
    const bg = color + 'aa';
    const top = lane * laneH + 4;
    barsHtml += `<div class="wt-bar"
      style="left:${l}%;width:${w}%;background:${bg};border-color:${color};top:${top}px;opacity:${opacity}"
      data-book="${b.id}"
      onmouseenter="showWtTooltip(event,'${b.id}')"
      onmouseleave="hideWtTooltip()"
      onclick="openBookModal('${b.id}')">
      <span>${esc(b.greekName)}</span>
    </div>`;
  }

  container.innerHTML = `
    <div class="writing-timeline" style="height:${totalH + axisH + 20}px;position:relative">
      ${periodBg}
      ${axisHtml}
      <div style="position:relative;height:${totalH}px">
        ${barsHtml}
      </div>
    </div>`;
}

function buildWritingFilters() {
  const cats = [...new Set(BOOKS.map(b => b.category))];
  const bar = $('#writing-filter-bar');
  bar.innerHTML = `<button class="chip active" data-cat="all" onclick="setWritingFilter('all')" style="border-color:var(--border)">Όλα</button>` +
    cats.map(c => {
      const color = BOOKS.find(b => b.category === c)?.categoryColor || '#888';
      return `<button class="chip" data-cat="${esc(c)}" onclick="setWritingFilter('${esc(c)}')" style="border-color:${color};color:${color}">${esc(c)}</button>`;
    }).join('');
}

function setWritingFilter(cat) {
  activeCatFilter = cat;
  $$('#writing-filter-bar .chip').forEach(c => c.classList.toggle('active', c.dataset.cat === cat));
  buildWritingTimeline(cat);
}

// Tooltip
const tooltip = document.createElement('div');
tooltip.className = 'wt-tooltip';
document.body.appendChild(tooltip);

function showWtTooltip(event, bookId) {
  const b = BOOKS.find(x => x.id === bookId);
  if (!b) return;
  tooltip.innerHTML = `
    <h4>${esc(b.greekName)} <span style="color:var(--text-dim);font-size:.8rem;font-style:italic">${esc(b.latinName)}</span></h4>
    <div class="dates">📝 Παράδοση: ${esc(b.traditionalDate)} | Επιστήμη: ${esc(b.scholarlyDate)}</div>
    <p>${esc(b.description)}</p>`;
  tooltip.classList.add('show');
  moveTooltip(event);
}
function hideWtTooltip() { tooltip.classList.remove('show'); }
function moveTooltip(e) {
  const x = e.clientX + 14;
  const y = e.clientY - 20;
  tooltip.style.left = Math.min(x, window.innerWidth - 300) + 'px';
  tooltip.style.top = Math.max(y, 10) + 'px';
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
    if (catBooks.length === 0) continue;
    const color = catBooks[0].categoryColor;
    html += `<div style="grid-column:1/-1;display:flex;align-items:center;gap:12px;margin-top:10px">
      <span style="font-size:.7rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:${color}">${esc(cat)}</span>
      <div style="flex:1;height:1px;background:var(--border)"></div>
    </div>`;

    let idx = 0;
    for (const b of catBooks) {
      idx++;
      html += bookCardHtml(b, idx);
    }
  }

  if (!html) {
    html = '<p style="color:var(--text-dim);padding:20px 0;grid-column:1/-1">Δεν βρέθηκαν αποτελέσματα.</p>';
  }
  grid.innerHTML = html;
}

function bookCardHtml(b, idx) {
  const color = b.categoryColor;
  const bgColor = color + '22';
  const themes = b.keyThemes.map(t => `<span class="theme-tag">${esc(t)}</span>`).join('');
  return `<div class="book-card" onclick="openBookModal('${b.id}')">
    <div class="book-card-header">
      <span class="book-number">${idx}</span>
      <div class="book-name">
        <h3>${esc(b.greekName)}</h3>
        <div class="latin">${esc(b.latinName)}</div>
      </div>
      <span class="category-pill" style="background:${bgColor};color:${color};border:1px solid ${color}44">${esc(b.category)}</span>
    </div>
    <div class="book-card-body">
      <div class="book-meta">
        <div class="book-meta-item">
          <label>Συγγραφέας</label>
          <span>${esc(b.traditionalAuthor)}</span>
        </div>
        <div class="book-meta-item">
          <label>Χρονολογία (παράδοση)</label>
          <span>${esc(b.traditionalDate)}</span>
        </div>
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
  const modal = $('#book-modal');
  const color = b.categoryColor;
  const themes = b.keyThemes.map(t => `<span class="theme-tag">${esc(t)}</span>`).join('');

  modal.innerHTML = `
    <div class="modal-header">
      <div>
        <h2>${esc(b.greekName)}</h2>
        <div style="font-size:.8rem;color:var(--text-dim);font-style:italic">${esc(b.latinName)}</div>
        <span class="category-pill" style="margin-top:6px;display:inline-block;background:${color}22;color:${color};border:1px solid ${color}44">${esc(b.category)}</span>
      </div>
      <button class="modal-close" onclick="closeModal()">✕</button>
    </div>
    <div class="modal-body">
      <div class="modal-section">
        <p>${esc(b.description)}</p>
      </div>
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
  buildWritingTimeline('all');
  buildBooksGrid();

  // Nav buttons
  $$('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => setSection(btn.dataset.section));
  });

  // Modal overlay click to close
  $('#modal-overlay').addEventListener('click', e => {
    if (e.target === $('#modal-overlay')) closeModal();
  });

  // Book search
  $('#book-search').addEventListener('input', e => {
    bookSearch = e.target.value;
    buildBooksGrid();
  });

  // Keyboard close
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });
});
