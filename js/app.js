import { PALETTES, FONTS, HEROES, SHAPES, KINDS, FONT_URL, blank } from './presets.js';
import { renderSite, cartRuntime, exportHtml, art, esc, LANGS } from './render.js';

const $ = id => document.getElementById(id);
const KEY = 'vitrina-state-v1';

// ---------- State, history, saving ----------
let S;
try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
const firstVisit = !S;
if (!S) S = blank('flowers');

const past = [], future = [];
let lastSnap = JSON.stringify(S), typing = null;
const snapshot = () => {
  const now = JSON.stringify(S);
  if (now === lastSnap) return;
  past.push(lastSnap); if (past.length > 80) past.shift();
  future.length = 0; lastSnap = now; drawHistory();
};
const save = () => {
  try { localStorage.setItem(KEY, JSON.stringify(S)); $('saved').textContent = 'Saved'; }
  catch (e) { $('saved').textContent = 'Not saved: photos too big'; }
};
// change(fn, soft): soft = typing, groups keystrokes into one undo step
const change = (fn, soft) => {
  fn(S);
  if (soft) { clearTimeout(typing); typing = setTimeout(snapshot, 600); } else snapshot();
  save(); schedule();
};
const restore = json => { S = JSON.parse(json); lastSnap = json; save(); fillForm(); schedule(); drawHistory(); };
const drawHistory = () => { $('undo').disabled = !past.length; $('redo').disabled = !future.length; };
$('undo').onclick = () => { if (!past.length) return; clearTimeout(typing); snapshot(); if (!past.length) return; future.push(lastSnap); restore(past.pop()); };
$('redo').onclick = () => { if (!future.length) return; past.push(lastSnap); restore(future.pop()); };
addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
    e.preventDefault(); (e.shiftKey ? $('redo') : $('undo')).click();
  }
  if (e.key === 'Escape') { closeModal('exp'); if (!$('w-close').hidden) closeModal('welcome'); }
});

const toast = t => { const el = $('toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('on'), 2200); };

// ---------- Preview ----------
$('site-fonts').href = FONT_URL;
const shadow = $('host').attachShadow({ mode: 'open' });
let timer = null;
const schedule = () => { clearTimeout(timer); timer = setTimeout(renderPreview, 90); };
function renderPreview() {
  const r = renderSite(S);
  const top = $('screen').scrollTop;
  shadow.innerHTML = `<style>:host{display:block}${r.css}</style>${r.html}`;
  cartRuntime(shadow.querySelector('.site'), r.cfg);
  $('screen').scrollTop = top;
  $('url').textContent = (S.name || 'yourshop').toLowerCase().replace(/[^a-z0-9]+/g, '') + '.com';
}

const setDevice = phone => {
  $('device').classList.toggle('phone', phone);
  $('dev-phone').classList.toggle('on', phone); $('dev-phone').setAttribute('aria-pressed', phone);
  $('dev-desk').classList.toggle('on', !phone); $('dev-desk').setAttribute('aria-pressed', !phone);
};
$('dev-desk').onclick = () => setDevice(false);
$('dev-phone').onclick = () => setDevice(true);

// ---------- Tabs ----------
document.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => {
  document.querySelectorAll('[data-tab]').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); });
  document.querySelectorAll('[data-pane]').forEach(p => { p.hidden = p.dataset.pane !== b.dataset.tab; });
});

// ---------- Business ----------
const kindCards = (big) => Object.entries(KINDS).map(([id, k]) => {
  const pal = PALETTES.find(p => p.id === k.palette);
  return `<button type="button" class="kind${S.kind === id && !big ? ' on' : ''}" data-kind="${id}">${art(k.motif, pal, 0)}<span>${esc(k.label)}</span></button>`;
}).join('');
const drawKinds = () => { $('kinds').innerHTML = kindCards(false); };
const pickKind = id => change(s => {
  const fresh = blank(id);
  // keep the owner's contact details when switching type
  for (const k of ['lang', 'order', 'phone', 'email', 'address', 'hours', 'instagram']) fresh[k] = s[k];
  Object.assign(s, fresh);
});
document.addEventListener('click', e => {
  const k = e.target.closest('[data-kind]');
  if (!k) return;
  pickKind(k.dataset.kind); fillForm();
  if (k.closest('#welcome')) { closeModal('welcome'); toast('Your shop is ready. Change anything in the editor.'); }
  else toast(`Switched to ${KINDS[k.dataset.kind].label.toLowerCase()}. Undo brings your old text back.`);
});
for (const id of ['name', 'tagline', 'about', 'currency', 'phone', 'email', 'address', 'hours', 'instagram']) {
  $(id).addEventListener('input', e => change(s => { s[id] = e.target.value; }, true));
}

// ---------- Design ----------
const drawDesign = () => {
  $('palettes').innerHTML = PALETTES.map(p => `<button type="button" class="pal${S.palette === p.id ? ' on' : ''}" data-pal="${p.id}" aria-pressed="${S.palette === p.id}">
    <span style="background:${p.bg}"></span><span style="background:${p.main}"></span><span style="background:${p.accent}"></span><em>${p.name}</em></button>`).join('');
  $('fonts').innerHTML = FONTS.map(f => `<button type="button" class="font${S.font === f.id ? ' on' : ''}" data-font="${f.id}" aria-pressed="${S.font === f.id}">
    <b style="font-family:'${f.head}';font-weight:${f.w}">Aa</b><span>${f.name}<small>${f.head} + ${f.body}</small></span></button>`).join('');
  $('heroes').innerHTML = HEROES.map(h => `<button type="button" class="hero h-${h.id}${S.hero === h.id ? ' on' : ''}" data-hero="${h.id}" aria-pressed="${S.hero === h.id}"><i></i><span>${h.name}</span></button>`).join('');
  $('shapes').innerHTML = SHAPES.map(x => `<button type="button" class="shape${S.shape === x.id ? ' on' : ''}" data-shape="${x.id}" aria-pressed="${S.shape === x.id}"><i style="border-radius:${Math.min(x.r, 16)}px"></i>${x.name}</button>`).join('');
};
document.addEventListener('click', e => {
  const t = e.target.closest('[data-pal],[data-font],[data-hero],[data-shape]');
  if (!t) return;
  const [k, v] = Object.entries(t.dataset)[0];
  const field = { pal: 'palette', font: 'font', hero: 'hero', shape: 'shape' }[k];
  change(s => { s[field] = v; }); drawDesign();
});
$('shuffle').onclick = () => {
  const r = a => a[Math.floor(Math.random() * a.length)].id;
  change(s => { s.palette = r(PALETTES); s.font = r(FONTS); s.hero = r(HEROES); s.shape = r(SHAPES); });
  drawDesign(); toast('New look. Press undo to go back.');
};

// ---------- Products ----------
const drawProducts = () => {
  const pal = PALETTES.find(p => p.id === S.palette);
  $('plist').innerHTML = S.products.map((p, i) => `
    <li class="prod" draggable="true" data-i="${i}">
      <span class="grip" aria-hidden="true">⋮⋮</span>
      <label class="thumb" title="Upload photo">${p.img ? `<img src="${esc(p.img)}" alt="">` : art(KINDS[S.kind].motif, pal, i)}
        <input type="file" accept="image/*" data-img="${i}" aria-label="Photo for ${esc(p.name)}"></label>
      <div class="pf">
        <input value="${esc(p.name)}" data-pf="name" data-i="${i}" aria-label="Product name" placeholder="Product name">
        <input value="${esc(p.text)}" data-pf="text" data-i="${i}" aria-label="Short description" placeholder="Short description" class="sub">
      </div>
      <input class="price" value="${esc(p.price)}" inputmode="decimal" data-pf="price" data-i="${i}" aria-label="Price">
      <div class="pbtns">
        ${p.img ? `<button type="button" data-noimg="${i}" aria-label="Remove photo" title="Remove photo">⟲</button>` : ''}
        <button type="button" data-del="${i}" aria-label="Delete ${esc(p.name)}" title="Delete">×</button>
      </div>
    </li>`).join('');
};
$('plist').addEventListener('input', e => {
  const t = e.target; if (!t.dataset.pf) return;
  change(s => { s.products[t.dataset.i][t.dataset.pf] = t.dataset.pf === 'price' ? t.value.replace(/[^\d.]/g, '') : t.value; }, true);
});
$('plist').addEventListener('click', e => {
  const t = e.target.closest('button'); if (!t) return;
  if (t.dataset.del) { const n = S.products[t.dataset.del].name; change(s => { s.products.splice(t.dataset.del, 1); }); drawProducts(); toast(`Deleted ${n}. Undo brings it back.`); }
  if (t.dataset.noimg) { change(s => { s.products[t.dataset.noimg].img = ''; }); drawProducts(); }
});
$('plist').addEventListener('change', async e => {
  const t = e.target; if (!t.dataset.img || !t.files[0]) return;
  try {
    const url = await shrink(t.files[0], 720);
    change(s => { s.products[t.dataset.img].img = url; }); drawProducts();
  } catch (x) { toast('That file is not a picture we can read.'); }
});
// Make photos small enough to keep in the browser and in the exported file
const shrink = (file, max) => new Promise((ok, bad) => {
  const img = new Image(), u = URL.createObjectURL(file);
  img.onload = () => {
    const k = Math.min(1, max / Math.max(img.width, img.height));
    const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(u);
    ok(c.toDataURL('image/jpeg', .82));
  };
  img.onerror = bad; img.src = u;
});
// Drag to reorder
let dragI = null;
$('plist').addEventListener('dragstart', e => { const li = e.target.closest('.prod'); if (li) { dragI = +li.dataset.i; li.classList.add('drag'); } });
$('plist').addEventListener('dragover', e => { e.preventDefault(); });
$('plist').addEventListener('drop', e => {
  e.preventDefault(); const li = e.target.closest('.prod'); if (!li || dragI === null) return;
  const to = +li.dataset.i; if (to === dragI) return;
  change(s => { const [m] = s.products.splice(dragI, 1); s.products.splice(to, 0, m); }); dragI = null; drawProducts();
});
$('plist').addEventListener('dragend', () => { dragI = null; document.querySelectorAll('.prod.drag').forEach(x => x.classList.remove('drag')); });
$('add-prod').onclick = () => {
  change(s => { s.products.push({ id: 'p' + Date.now().toString(36), name: 'New product', price: 199, text: 'A few words about it', img: '' }); });
  drawProducts(); const ins = $('plist').querySelectorAll('[data-pf="name"]'); const last = ins[ins.length - 1]; last.focus(); last.select();
};

// ---------- Details ----------
const SECTIONS = [['products', 'Shop'], ['about', 'About us'], ['faq', 'Questions'], ['contact', 'Contact and hours']];
const drawDetails = () => {
  $('langs').innerHTML = Object.entries(LANGS).map(([k, l]) => `<label><input type="radio" name="lang" value="${k}" ${(S.lang || 'en') === k ? 'checked' : ''}><span>${l.name}</span></label>`).join('');
  document.querySelectorAll('input[name=order]').forEach(r => { r.checked = r.value === S.order; });
  $('toggles').innerHTML = SECTIONS.map(([k, n]) => `<label class="tog"><input type="checkbox" data-show="${k}" ${S.show[k] ? 'checked' : ''}><span></span>${n}</label>`).join('');
  $('faq').innerHTML = S.faq.map(([q, a], i) => `<li><input value="${esc(q)}" data-fq="0" data-i="${i}" aria-label="Question" placeholder="Question"><textarea rows="2" data-fq="1" data-i="${i}" aria-label="Answer" placeholder="Answer">${esc(a)}</textarea><button type="button" data-fdel="${i}" aria-label="Delete question">×</button></li>`).join('');
};
document.addEventListener('change', e => {
  if (e.target.name === 'order') change(s => { s.order = e.target.value; });
  if (e.target.name === 'lang') change(s => { s.lang = e.target.value; });
  if (e.target.dataset.show) change(s => { s.show[e.target.dataset.show] = e.target.checked; });
});
$('faq').addEventListener('input', e => { const t = e.target; if (t.dataset.fq) change(s => { s.faq[t.dataset.i][t.dataset.fq] = t.value; }, true); });
$('faq').addEventListener('click', e => { const t = e.target.closest('[data-fdel]'); if (t) { change(s => { s.faq.splice(t.dataset.fdel, 1); }); drawDetails(); } });
$('add-faq').onclick = () => { change(s => { s.faq.push(['New question', 'The answer']); }); drawDetails(); };
$('reset').onclick = () => { $('w-close').hidden = false; openModal('welcome'); };
$('w-close').onclick = () => closeModal('welcome');

// ---------- Fill everything from state ----------
function fillForm() {
  for (const id of ['name', 'tagline', 'about', 'currency', 'phone', 'email', 'address', 'hours', 'instagram']) $(id).value = S[id] ?? '';
  drawKinds(); drawDesign(); drawProducts(); drawDetails();
}

// ---------- Modals and export ----------
let lastFocus = null;
function openModal(id) { lastFocus = document.activeElement; $(id).hidden = false; ($(id).querySelector('button,input') || $(id)).focus(); }
function closeModal(id) { if ($(id).hidden) return; $(id).hidden = true; lastFocus?.focus?.(); }
$('w-kinds').innerHTML = kindCards(true);
$('exp-close').onclick = () => closeModal('exp');
$('exp').addEventListener('click', e => { if (e.target === $('exp')) closeModal('exp'); });

let file = '';
$('export').onclick = () => {
  file = exportHtml(S);
  $('e-size').textContent = `Size: ${(new Blob([file]).size / 1024).toFixed(0)} KB.`;
  $('e-msg').textContent = '';
  openModal('exp');
};
$('dl').onclick = () => {
  try {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([file], { type: 'text/html' }));
    a.download = 'index.html'; document.body.appendChild(a); a.click(); a.remove();
    $('e-msg').textContent = 'Downloading index.html. If nothing happens, use Copy HTML and save it as index.html.';
  } catch (x) { $('e-msg').textContent = 'Download is blocked here. Use Copy HTML and save it as index.html.'; }
};
$('copy').onclick = async () => {
  try { await navigator.clipboard.writeText(file); $('e-msg').textContent = 'Copied. Paste it into a file named index.html.'; }
  catch (x) { $('e-msg').textContent = 'Copy is blocked here. Try Download instead.'; }
};
$('open').onclick = () => {
  const w = window.open(URL.createObjectURL(new Blob([file], { type: 'text/html' })), '_blank');
  if (!w) $('e-msg').textContent = 'Your browser blocked the new tab. Use Download instead.';
};

// ---------- Start ----------
fillForm(); drawHistory(); renderPreview();
if (firstVisit) openModal('welcome');
