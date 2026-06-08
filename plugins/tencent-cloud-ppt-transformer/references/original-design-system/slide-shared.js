/* slide-shared.js — Dev-only "source-page" badge + auto-sort.
 * ----------------------------------------------------------------
 * Renders an amber chip in the bottom-left corner of every slide
 * that lets you tag the slide with the matching page number in
 * the source PPT/PBC. Click the chip to edit; press Enter (or
 * click away) to save. Values persist in localStorage so they
 * survive reloads. The chip is invisible in the exported PNGs
 * — scripts/export-png.js sets data-export="" on <deck-stage>,
 * which is what slide-shared.css uses to hide the badge.
 *
 * Auto-sort: after the page loads (and after every badge edit),
 * slides are re-ordered in the DOM by data-source-page ascending,
 * and data-screen-label prefixes are renumbered 01..NN to match
 * the new order. Slides with no data-source-page sink to the end.
 * deck-stage's slotchange handler picks up the DOM mutation and
 * refreshes the rail / nav state automatically.
 *
 * Manual sort: from devtools console, call __sortSlides().
 *
 * Storage:
 *   localStorage key:  "tc-deck:source-pages"
 *   value:             JSON object { "<screen-label>": "<page #>" }
 *
 * Bootstrap: if a slide already has a `data-source-page` attribute
 * in the HTML and no localStorage entry yet, the attribute value is
 * copied into storage on first load, so HTML-baked values survive.
 *
 * Note on key stability: storage keys are screen-labels. The
 * renumber step migrates keys so persisted values follow the
 * slide through reorders.
 */

(function () {
  'use strict';

  // ---- Cache buster ----------------------------------------------------
  // Python's http.server (and most static dev servers) don't send cache
  // headers, so the browser holds onto the old slide-shared.css after we
  // edit CSS rules. Append a timestamp to every same-origin stylesheet
  // link so reloads always pick up the latest. This runs once on script
  // load — production builds with hashed filenames don't need it.
  try {
    document.querySelectorAll('link[rel="stylesheet"]').forEach((l) => {
      if (!l.href || l.href.startsWith('http') === false) return;
      const u = new URL(l.href);
      if (u.origin !== location.origin) return;
      if (u.searchParams.has('v')) return;
      u.searchParams.set('v', Date.now());
      l.href = u.toString();
    });
  } catch (e) {
    // No-op — falling back to whatever the browser cached is fine.
  }

  const STORAGE_KEY = 'tc-deck:source-pages';

  const load = () => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
    catch { return {}; }
  };
  const save = (obj) => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(obj)); }
    catch (e) { console.warn('source-page badge: localStorage write failed', e); }
  };

  // ---- Auto-sort: order DOM by data-source-page, renumber screen-labels.
  //
  // Returns { changed, count } so callers (e.g. the badge edit handler) can
  // tell whether they need to repaint anything that depends on slide order.
  function sortAndRenumber() {
    const stage = document.querySelector('deck-stage');
    if (!stage) return { changed: false, count: 0 };

    // Only consider top-level slide sections — nested <section>s elsewhere
    // (if any) are not part of the deck.
    const sections = [...stage.children].filter(
      (n) => n.nodeType === 1 && n.matches && n.matches('section.slide')
    );
    if (!sections.length) return { changed: false, count: 0 };

    const indexed = sections.map((s, i) => {
      const raw = s.getAttribute('data-source-page');
      const n = raw == null || raw === '' ? NaN : parseInt(raw, 10);
      return {
        section: s,
        page: Number.isFinite(n) ? n : Infinity,
        origIdx: i,
        oldLabel: s.dataset.screenLabel || '',
      };
    });

    // Stable sort: ascending by page; ties keep original order;
    // empty/missing page sinks to the end.
    indexed.sort((a, b) => (a.page - b.page) || (a.origIdx - b.origIdx));

    const orderChanged = indexed.some((it, i) => it.section !== sections[i]);

    // Build the new screen-label per slide (preserve suffix after the
    // leading "NN " number). Track label remap for storage migration.
    const labelRemap = {};
    indexed.forEach((it, i) => {
      const suffix = it.oldLabel.replace(/^\d+\s+/, '');
      const newLabel = `${String(i + 1).padStart(2, '0')} ${suffix}`;
      it.newLabel = newLabel;
      if (it.oldLabel && it.oldLabel !== newLabel) {
        labelRemap[it.oldLabel] = newLabel;
      }
    });

    // Migrate localStorage keys so badge values follow their slides.
    if (Object.keys(labelRemap).length) {
      const stored = load();
      const migrated = { ...stored };
      // Two-pass to avoid clobbering: first stash old values into a holding
      // map by NEW key, then assign. (Direct swap is safe here because
      // we never reuse an old key as a new key for a different slide.)
      const newVals = {};
      for (const [oldK, newK] of Object.entries(labelRemap)) {
        if (stored[oldK] !== undefined) {
          newVals[newK] = stored[oldK];
          delete migrated[oldK];
        }
      }
      Object.assign(migrated, newVals);
      save(migrated);
    }

    // Apply new screen-labels.
    indexed.forEach((it) => {
      if (it.section.dataset.screenLabel !== it.newLabel) {
        it.section.dataset.screenLabel = it.newLabel;
      }
    });

    // Reorder DOM (only if needed; appendChild moves nodes in place).
    if (orderChanged) {
      // Detach all, then re-attach in sorted order. Doing them in a single
      // pass lets the browser batch the layout work.
      const frag = document.createDocumentFragment();
      indexed.forEach((it) => frag.appendChild(it.section));
      stage.appendChild(frag);
    }

    return { changed: orderChanged || Object.keys(labelRemap).length > 0, count: sections.length };
  }

  // Expose for manual use from devtools: __sortSlides()
  try { window.__sortSlides = sortAndRenumber; } catch (e) {}

  // ---- Cross-environment sync: export page-number map as JSON.
  //
  // Why this exists: badge-UI edits persist only to browser localStorage
  // scoped to the current origin. If you edit page numbers on the Vercel
  // deploy and want them in your local HTML, run __exportPages() in the
  // Vercel browser, save the JSON, and feed it to scripts/import-pages.py
  // locally.
  //
  // The JSON shape matches localStorage exactly:
  //   { "<label-suffix>": "<source-page>" }
  // We also include any slide whose DOM data-source-page is set but
  // doesn't have a matching localStorage entry, so the export is the
  // full source of truth for the current rendered deck.
  //
  // Side effects: writes to clipboard (if granted) and triggers a
  // download of `tc-deck-source-pages.json`. Returns the map too, so
  // callers can do their own thing with it.
  function exportPages() {
    const out = { ...load() };
    document.querySelectorAll('section.slide').forEach((slide) => {
      const fullLabel = slide.dataset.screenLabel || '';
      const suffix = fullLabel.replace(/^\d+\s+/, '');
      const page = (slide.getAttribute('data-source-page') || '').trim();
      if (suffix && page) out[suffix] = page;
    });
    const json = JSON.stringify(out, null, 2);

    // Clipboard (best-effort — may be blocked without a user gesture)
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(json).catch(() => {});
      }
    } catch (e) {}

    // Download
    try {
      const blob = new Blob([json], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'tc-deck-source-pages.json';
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        URL.revokeObjectURL(a.href);
        a.remove();
      }, 0);
    } catch (e) {
      console.warn('__exportPages: download failed', e);
    }

    console.log(`__exportPages: ${Object.keys(out).length} entries (also copied to clipboard, downloaded as tc-deck-source-pages.json)`);
    return out;
  }
  try { window.__exportPages = exportPages; } catch (e) {}

  // ---- Clear local edits and reload from HTML.
  //
  // Useful after pulling in fresh `data-source-page` values from a commit
  // (via scripts/import-pages.py) — without this, the per-browser
  // localStorage values would keep overriding the freshly imported HTML.
  function resetPages() {
    try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
    console.log('__resetPages: localStorage cleared. Reloading…');
    location.reload();
  }
  try { window.__resetPages = resetPages; } catch (e) {}

  // ---- Persist a drag-reorder from the rail.
  //
  // After deck-stage._moveSlide runs (driven by the thumbnail rail's HTML5
  // drag-and-drop), the DOM is in the new order but the `data-source-page`
  // attributes still hold the *previous* values. On the next sortAndRenumber
  // (e.g. on reload) the slides would jump back to the page-number order
  // and the drag would be undone.
  //
  // Fix: after every 'move' event, walk slides in their current DOM order
  // and renumber data-source-page to 1..N. Persist to localStorage under
  // the stable label-suffix keys. After this, sortAndRenumber() is order-
  // preserving (pages already match DOM) and only refreshes label prefixes.
  let _moveSquelch = false;
  function persistDeckOrderFromDom() {
    if (_moveSquelch) return;
    const stage = document.querySelector('deck-stage');
    if (!stage) return;
    const sections = [...stage.children].filter(
      (n) => n.nodeType === 1 && n.matches && n.matches('section.slide')
    );
    if (!sections.length) return;
    const stored = load();
    sections.forEach((s, i) => {
      const newPg = String(i + 1);
      const suffix = (s.dataset.screenLabel || '').replace(/^\d+\s+/, '');
      if (suffix) stored[suffix] = newPg;
      s.setAttribute('data-source-page', newPg);
    });
    save(stored);
    // Refresh on-slide badges (text only — DOM order is already correct).
    sections.forEach((slide, i) => {
      const badge = slide.querySelector('.source-page-badge');
      if (!badge) return;
      badge.classList.remove('empty');
      badge.textContent = `PPT pg. ${i + 1}`;
    });
    // Renumber screen-label prefixes (sort is order-preserving here).
    _moveSquelch = true;
    try { sortAndRenumber(); } finally { _moveSquelch = false; }
  }

  function init() {
    // Step 1: hydrate `data-source-page` from localStorage.
    //
    // Priority order (highest to lowest):
    //   1. localStorage entry under label-suffix key — captures in-browser
    //      drag-reorders and badge edits made during a prior session.
    //   2. localStorage entry under legacy full-label key — pre-suffix
    //      migration.
    //   3. HTML `data-source-page` attribute — the value baked into the
    //      committed source.
    //
    // localStorage wins so the user's drag-and-drop / badge edits survive
    // reloads. To pick up fresh HTML values (e.g. after `git pull` or
    // `scripts/import-pages.py`), call `__resetPages()` from devtools.
    const initialStored = load();
    document.querySelectorAll('section.slide').forEach((slide) => {
      const fullLabel = slide.dataset.screenLabel || '';
      const suffixKey = fullLabel.replace(/^\d+\s+/, '');
      if (!suffixKey) return;
      const stashed = initialStored[suffixKey] !== undefined
        ? initialStored[suffixKey]
        : initialStored[fullLabel];
      if (stashed) {
        slide.setAttribute('data-source-page', stashed);
        return;
      }
      // No localStorage value — leave HTML attr as-is (acts as bootstrap).
    });

    // Step 2: sort + renumber. Now uses combined HTML + restored values.
    sortAndRenumber();

    // Step 3: per-slide badge setup (re-read storage in case sort migrated keys).
    const stored = load();
    const slides = document.querySelectorAll('section.slide');

    slides.forEach((slide) => {
      // Storage key is the LABEL SUFFIX (label text minus the leading
      // "NN " prefix) — stable across sortAndRenumber so badge-UI edits
      // survive the renumber that fires right after the edit.
      // We also migrate any pre-existing entry stored under the full
      // label so old badge edits aren't lost.
      const getKey = () => (slide.dataset.screenLabel || '').replace(/^\d+\s+/, '');
      const initKey = getKey();
      const fullLabel = slide.dataset.screenLabel || '';
      if (!initKey) return;
      // Migrate from old full-label key if found (run once per slide)
      if (stored[initKey] === undefined && stored[fullLabel] !== undefined) {
        stored[initKey] = stored[fullLabel];
        delete stored[fullLabel];
        save(stored);
      }

      // localStorage is now the source of truth (see init step 1). HTML
      // values are only used to bootstrap suffix-keys that aren't in
      // storage yet. Seed any missing entries here so __exportPages() is
      // complete on first load.
      const htmlVal = (slide.getAttribute('data-source-page') || '').trim();
      if (htmlVal && stored[initKey] === undefined) {
        stored[initKey] = htmlVal;
        save(stored);
      }

      const badge = document.createElement('div');
      badge.className = 'source-page-badge empty';
      badge.title = 'Click to set the page number in the source PPT';
      slide.appendChild(badge);

      const render = (val) => {
        if (val) {
          badge.classList.remove('empty');
          badge.textContent = `PPT pg. ${val}`;
          slide.setAttribute('data-source-page', val);
        } else {
          badge.classList.add('empty');
          badge.textContent = '+ add page #';
          slide.removeAttribute('data-source-page');
        }
      };

      const startEdit = () => {
        const k = getKey();
        const current = (load()[k]) || '';
        badge.textContent = '';
        badge.classList.remove('empty');
        badge.appendChild(document.createTextNode('PPT pg. '));

        const input = document.createElement('input');
        input.type = 'text';
        input.value = current;
        input.placeholder = '#';
        input.maxLength = 6;
        input.spellcheck = false;
        input.autocomplete = 'off';
        badge.appendChild(input);

        // Defer focus to avoid the same click immediately blurring.
        requestAnimationFrame(() => { input.focus(); input.select(); });

        let done = false;
        const finish = (cancel = false) => {
          if (done) return;
          done = true;
          const v = cancel ? current : input.value.trim();
          const storeNow = load();
          const k2 = getKey();
          if (v) storeNow[k2] = v;
          else delete storeNow[k2];
          save(storeNow);
          render(v);
          if (!cancel && v !== current) {
            // Source-page actually changed → re-sort. The renumber may
            // shift this slide's screen-label; getKey() will pick up
            // the new label on the next interaction.
            sortAndRenumber();
          }
        };
        input.addEventListener('blur', () => finish(false));
        input.addEventListener('keydown', (e) => {
          if (e.key === 'Enter')      { e.preventDefault(); finish(false); }
          else if (e.key === 'Escape') { e.preventDefault(); finish(true);  }
          // Stop arrows from triggering deck-stage navigation.
          else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            e.stopPropagation();
          }
        });
      };

      badge.addEventListener('click', (e) => {
        e.stopPropagation();
        if (badge.querySelector('input')) return;
        startEdit();
      });

      render(htmlVal || stored[initKey] || '');
    });

    // Step 4: enable the thumbnail rail (deck-stage gates it behind an
    // internal feature flag; opt in here so the sidebar is visible by
    // default). Posting after the badges are wired means the initial
    // rail render already shows the right page numbers via the badge
    // refresh. Done with a small delay so deck-stage finishes its own
    // mount-time slot collection first.
    setTimeout(() => {
      try { window.postMessage({ type: '__omelette_rail_enabled' }, '*'); } catch (e) {}
      try { window.postMessage({ type: '__deck_rail_visible', on: true }, '*'); } catch (e) {}
    }, 0);

    // Step 5: listen for drag-reorders from the rail's thumbnails and
    // persist them by renumbering data-source-page. Bubbles + composed,
    // so the event escapes deck-stage's shadow DOM and reaches us here.
    document.addEventListener('deckchange', (e) => {
      const d = e.detail || {};
      if (d.action === 'move') persistDeckOrderFromDom();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
