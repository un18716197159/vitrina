// Turns the editor state into a real website: CSS + HTML + a small cart runtime.
// The same output is used for the live preview and for the exported file.
import { PALETTES, FONTS, SHAPES, KINDS, fontUrl } from './presets.js';

export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Words used on the generated site, per language
export const LANGS = {
  en: { name: 'English', shop: 'Shop', about: 'About', faq: 'FAQ', contact: 'Contact', cart: 'Cart', shopNow: 'Shop now', story: 'Our story',
    shopTitle: 'Shop', shopText: 'Add what you like to the cart and send us the order. We confirm it by message.', add: 'Add to cart', added: 'Added',
    aboutTitle: 'About us', faqTitle: 'Questions', contactTitle: 'Visit or get in touch', findUs: 'Find us', hoursT: 'Opening hours', contactT: 'Contact',
    order: 'Your order', total: 'Total', yourName: 'Your name', where: 'Pickup or delivery address', pickup: 'Pickup', sendWa: 'Send order on WhatsApp', sendMail: 'Send order by email',
    hint: 'We confirm your order and the total by message. You pay on pickup or delivery.', empty: 'Your cart is empty.', each: 'each', close: 'Close',
    needItem: 'Add something to the cart first.', needName: 'Please write your name.', ready: 'Your order is ready to send. If nothing opened,', tap: 'tap here to send it',
    hi: 'Hi', newOrder: 'New order', who: 'Name', delivery: 'Delivery' },
  no: { name: 'Norsk', shop: 'Butikk', about: 'Om oss', faq: 'Spørsmål', contact: 'Kontakt', cart: 'Handlekurv', shopNow: 'Handle nå', story: 'Vår historie',
    shopTitle: 'Butikk', shopText: 'Legg det du liker i kurven og send oss bestillingen. Vi bekrefter på melding.', add: 'Legg i kurv', added: 'Lagt til',
    aboutTitle: 'Om oss', faqTitle: 'Spørsmål', contactTitle: 'Besøk oss eller ta kontakt', findUs: 'Her finner du oss', hoursT: 'Åpningstider', contactT: 'Kontakt',
    order: 'Din bestilling', total: 'Totalt', yourName: 'Navnet ditt', where: 'Henting eller leveringsadresse', pickup: 'Henting', sendWa: 'Send bestilling på WhatsApp', sendMail: 'Send bestilling på e-post',
    hint: 'Vi bekrefter bestillingen og totalen på melding. Du betaler ved henting eller levering.', empty: 'Handlekurven er tom.', each: 'per stk', close: 'Lukk',
    needItem: 'Legg noe i kurven først.', needName: 'Skriv navnet ditt.', ready: 'Bestillingen er klar. Hvis ingenting åpnet seg,', tap: 'trykk her for å sende den',
    hi: 'Hei', newOrder: 'Ny bestilling', who: 'Navn', delivery: 'Levering' },
  ru: { name: 'Русский', shop: 'Каталог', about: 'О нас', faq: 'Вопросы', contact: 'Контакты', cart: 'Корзина', shopNow: 'В каталог', story: 'О нас',
    shopTitle: 'Каталог', shopText: 'Добавьте товары в корзину и отправьте заказ. Мы подтвердим его сообщением.', add: 'В корзину', added: 'Добавлено',
    aboutTitle: 'О нас', faqTitle: 'Вопросы', contactTitle: 'Приходите или напишите нам', findUs: 'Адрес', hoursT: 'Часы работы', contactT: 'Контакты',
    order: 'Ваш заказ', total: 'Итого', yourName: 'Ваше имя', where: 'Самовывоз или адрес доставки', pickup: 'Самовывоз', sendWa: 'Отправить заказ в WhatsApp', sendMail: 'Отправить заказ на почту',
    hint: 'Мы подтвердим заказ и сумму сообщением. Оплата при получении.', empty: 'Корзина пуста.', each: 'за шт.', close: 'Закрыть',
    needItem: 'Сначала добавьте товар в корзину.', needName: 'Напишите, пожалуйста, имя.', ready: 'Заказ готов к отправке. Если ничего не открылось,', tap: 'нажмите здесь',
    hi: 'Здравствуйте', newOrder: 'Новый заказ', who: 'Имя', delivery: 'Доставка' }
};

const money = (n, cur) => `${Number(n || 0).toLocaleString('nb-NO')} ${esc(cur)}`;

// ---------- Product illustrations ----------
const MOTIFS = {
  flower: (a, b, c) => `<g transform="translate(100 96)">${[0, 72, 144, 216, 288].map(r => `<ellipse rx="22" ry="40" cy="-38" fill="${a}" transform="rotate(${r})"/>`).join('')}<circle r="20" fill="${c}"/></g>
    <path d="M100 136V200" stroke="${b}" stroke-width="7" stroke-linecap="round"/><path d="M100 176c-20-2-34-14-40-30 20 0 34 10 40 30zM100 164c18-2 30-12 36-26-18 0-30 9-36 26z" fill="${b}"/>`,
  bag: (a, b, c) => `<path d="M58 62h84l10 132H48z" fill="${a}"/><path d="M58 62l10-18h64l10 18" fill="${b}"/><rect x="72" y="104" width="56" height="50" rx="4" fill="${c}"/>
    <path d="M84 122h32M84 134h20" stroke="${a}" stroke-width="5" stroke-linecap="round"/>`,
  shirt: (a, b, c) => `<path d="M72 44l-38 22 16 34 16-8v104h68V92l16 8 16-34-38-22c-4 14-16 22-28 22s-24-8-28-22z" fill="${a}"/><path d="M72 44c4 14 16 22 28 22s24-8 28-22" fill="none" stroke="${c}" stroke-width="6"/><rect x="112" y="100" width="18" height="20" rx="3" fill="${b}"/>`,
  bread: (a, b, c) => `<path d="M34 140c0-50 30-84 66-84s66 34 66 84c0 22-14 34-30 34H64c-16 0-30-12-30-34z" fill="${a}"/>${[0, 1, 2].map(i => `<path d="M${68 + i * 24} ${82 + Math.abs(i - 1) * 8}l14 40" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`).join('')}<ellipse cx="100" cy="182" rx="72" ry="7" fill="${b}" opacity=".35"/>`,
  vase: (a, b, c) => `<path d="M80 40h40v18c0 10 26 22 26 62 0 44-22 74-46 74s-46-30-46-74c0-40 26-52 26-62z" fill="${a}"/><path d="M58 118c28 10 56 10 84 0" stroke="${c}" stroke-width="7" fill="none"/><path d="M62 140c26 8 50 8 76 0" stroke="${b}" stroke-width="5" fill="none"/><rect x="76" y="34" width="48" height="10" rx="5" fill="${b}"/>`
};
export const art = (motif, pal, i = 0) => {
  const sets = [[pal.main, pal.accent, pal.bg], [pal.accent, pal.main, pal.soft], [pal.main, pal.ink, pal.accent]];
  const [a, b, c] = sets[i % 3];
  const bgc = i % 2 ? pal.soft : `color-mix(in srgb, ${pal.accent} 16%, ${pal.bg})`;
  const deco = i % 3 === 0 ? `<circle cx="160" cy="44" r="26" fill="${pal.bg}" opacity=".7"/>` : i % 3 === 1 ? `<path d="M0 170Q60 140 120 170T240 170V220H0z" fill="${pal.bg}" opacity=".55"/>` : `<rect x="18" y="18" width="40" height="40" rx="20" fill="${pal.bg}" opacity=".6"/>`;
  return `<svg viewBox="0 0 200 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="200" height="220" fill="${bgc}"/>${deco}${MOTIFS[motif](a, b, c)}</svg>`;
};
const pic = (p, motif, pal, i) => p.img ? `<img src="${esc(p.img)}" alt="${esc(p.name)}" loading="lazy">` : art(motif, pal, i);

// ---------- CSS ----------
const css = (s, pal, f, sh) => `
.site{--bg:${pal.bg};--soft:${pal.soft};--ink:${pal.ink};--main:${pal.main};--acc:${pal.accent};--r:${sh.r}px;--card:${sh.card}px;
  --on-main:${contrast(pal.main)};--on-acc:${contrast(pal.accent)};
  container-type:inline-size;background:var(--bg);color:var(--ink);font:16px/1.6 '${f.body}',system-ui,sans-serif;min-height:100%;text-align:left}
:where(.site) *{box-sizing:border-box;min-width:0}
.site h1,.site h2,.site h3{font-family:'${f.head}',Georgia,serif;font-weight:${f.w};line-height:1.05;margin:0 0 .4em;letter-spacing:${f.id === 'bold' ? '.01em' : '-.01em'}${f.id === 'bold' ? ';text-transform:uppercase' : ''}}
.site h1{font-size:clamp(40px,7cqi,84px)}
.site h2{font-size:clamp(30px,4.4cqi,48px)}
.site h3{font-size:19px;font-family:'${f.body}',sans-serif;font-weight:700;text-transform:none;letter-spacing:0}
:where(.site) a{color:inherit}
:where(.site) button{font:inherit;cursor:pointer;color:inherit}
.site :focus-visible{outline:3px solid var(--acc);outline-offset:2px}
.v-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:0 24px;border-radius:var(--r);border:2px solid var(--main);background:var(--main);color:var(--on-main);font-weight:700;text-decoration:none}
.v-btn:hover{filter:brightness(1.1)}
.v-btn.line{background:transparent;color:var(--ink);border-color:currentColor}
.v-wrap{max-width:1180px;margin:0 auto;padding:0 clamp(16px,4cqi,40px)}
.v-band{padding:clamp(48px,8cqi,96px) 0}
.v-soft{background:var(--soft)}
.v-head{position:sticky;top:0;z-index:5;background:color-mix(in srgb,var(--bg) 92%,transparent);backdrop-filter:blur(8px);border-bottom:1px solid color-mix(in srgb,var(--ink) 10%,transparent)}
.v-head .v-wrap{display:flex;align-items:center;gap:24px;min-height:68px}
.v-logo{font:${f.w} 24px '${f.head}',serif;text-decoration:none;${f.id === 'bold' ? 'text-transform:uppercase;' : ''}white-space:nowrap}
.v-nav{display:flex;gap:22px;margin-left:auto}
.v-nav a{text-decoration:none;opacity:.75;font-weight:600}
.v-nav a:hover{opacity:1}
.v-cart-btn{display:flex;align-items:center;gap:8px;min-height:44px;padding:0 16px;border-radius:var(--r);border:2px solid var(--ink);background:none;font-weight:700}
.v-cart-btn b{min-width:24px;height:24px;border-radius:999px;background:var(--acc);color:var(--on-acc);display:grid;place-items:center;font-size:13px;padding:0 6px}
.v-hero{position:relative;overflow:hidden}
.v-hero p{font-size:clamp(17px,1.9cqi,21px);max-width:34em;opacity:.85}
.v-cta{display:flex;gap:12px;flex-wrap:wrap;margin-top:28px}
.v-split{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:40px;align-items:center;padding-block:clamp(40px,7cqi,88px)}
.v-collage{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.v-collage>div{border-radius:var(--card);overflow:hidden;aspect-ratio:3/4}
.v-collage>div:nth-child(2){margin-top:48px}
.v-collage svg,.v-collage img,.v-pic svg,.v-pic img,.v-about-art svg,.v-about-art img,.v-poster-art svg,.v-poster-art img,.v-row>div svg,.v-row>div img{display:block;width:100%;height:100%;object-fit:cover}
.v-center{text-align:center;padding-top:clamp(48px,8cqi,104px)}
.v-center p{margin-inline:auto}
.v-center .v-cta{justify-content:center}
.v-row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-top:48px;transform:translateY(24px)}
.v-row>div{border-radius:var(--card) var(--card) 0 0;overflow:hidden;aspect-ratio:4/3}
.v-poster{background:var(--main);color:var(--on-main)}
.v-poster .v-wrap{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:32px;align-items:end;padding-top:clamp(40px,6cqi,80px)}
.v-poster h1{font-size:clamp(52px,10cqi,132px);margin:0}
.v-poster .v-btn{background:var(--acc);border-color:var(--acc);color:var(--on-acc)}
.v-poster .v-btn.line{background:transparent;color:var(--on-main);border-color:var(--on-main)}
.v-poster-text{padding-bottom:clamp(40px,6cqi,80px)}
.v-poster-art{border-radius:var(--card) var(--card) 0 0;overflow:hidden;aspect-ratio:4/5}
.v-top{display:flex;justify-content:space-between;align-items:end;gap:16px;flex-wrap:wrap;margin-bottom:32px}
.v-top p{margin:0;opacity:.7;max-width:30em}
.v-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}
.v-card{display:flex;flex-direction:column;background:var(--bg);border-radius:var(--card);overflow:hidden;border:1px solid color-mix(in srgb,var(--ink) 10%,transparent);transition:transform .25s}
.v-card:hover{transform:translateY(-3px)}
.v-pic{aspect-ratio:1;overflow:hidden;background:var(--soft)}
.v-body{padding:16px 18px 18px;display:flex;flex-direction:column;flex:1}
.v-body p{margin:2px 0 14px;opacity:.7;font-size:15px}
.v-buy{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:auto}
.v-buy b{font-size:18px}
.v-add{min-height:44px;padding:0 18px;border-radius:var(--r);border:0;background:var(--acc);color:var(--on-acc);font-weight:700}
.v-add.ok{background:var(--main);color:var(--on-main)}
.v-about{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:48px;align-items:center}
.v-about p{font-size:19px}
.v-about-art{border-radius:var(--card);overflow:hidden;aspect-ratio:5/4}
.v-faq{max-width:760px}
.v-faq details{border-bottom:1px solid color-mix(in srgb,var(--ink) 14%,transparent);padding:16px 0}
.v-faq summary{font-weight:700;font-size:18px;cursor:pointer;list-style:none;display:flex;justify-content:space-between;gap:16px}
.v-faq summary::after{content:'+';font-size:24px;line-height:1;color:var(--acc)}
.v-faq details[open] summary::after{content:'–'}
.v-faq p{margin:10px 0 0;opacity:.8}
.v-contact{background:var(--ink);color:var(--bg)}
.v-contact-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:32px}
.v-contact h3{color:var(--acc);font-size:14px;text-transform:uppercase;letter-spacing:.06em}
.v-contact p{margin:0;font-size:18px}
.v-contact a{text-decoration:none;border-bottom:1px solid}
.v-foot{padding:22px 0;font-size:14px;opacity:.6}
.v-foot .v-wrap{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}
.v-drawer{position:fixed;inset:0;z-index:50;display:none}
.v-drawer.open{display:block}
.v-shade{position:absolute;inset:0;background:#0007;border:0;width:100%}
.v-panel{position:absolute;right:0;top:0;bottom:0;width:min(420px,100%);background:var(--bg);color:var(--ink);display:flex;flex-direction:column;box-shadow:-20px 0 60px #0003;animation:vin .25s}
@keyframes vin{from{transform:translateX(40px);opacity:0}}
.v-panel-head{display:flex;justify-content:space-between;align-items:center;padding:16px 20px;border-bottom:1px solid color-mix(in srgb,var(--ink) 10%,transparent)}
.v-panel-head h2{font-size:26px;margin:0}
.v-x{width:44px;height:44px;border-radius:999px;border:1px solid color-mix(in srgb,var(--ink) 20%,transparent);background:none;font-size:22px}
.v-lines{list-style:none;margin:0;padding:8px 20px;overflow:auto;flex:1}
.v-lines li{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 12px;padding:12px 0;border-bottom:1px solid color-mix(in srgb,var(--ink) 8%,transparent)}
.v-lines small{opacity:.65}
.v-q{display:flex;align-items:center;gap:6px}
.v-q button{width:32px;height:32px;border-radius:999px;border:1px solid color-mix(in srgb,var(--ink) 25%,transparent);background:none}
.v-empty{padding:32px 20px;opacity:.7;text-align:center}
.v-send{padding:16px 20px 20px;border-top:1px solid color-mix(in srgb,var(--ink) 10%,transparent);display:grid;gap:10px}
.v-send label{display:grid;gap:4px;font-size:14px;font-weight:600}
.v-send input{font:16px inherit;font-family:inherit;min-height:46px;padding:0 12px;border-radius:min(var(--r),12px);border:1.5px solid color-mix(in srgb,var(--ink) 20%,transparent);background:var(--bg);color:var(--ink)}
.v-total{display:flex;justify-content:space-between;font-size:20px;font-weight:700}
.v-hint{font-size:13px;opacity:.65;margin:0}
.v-hint a{word-break:break-all}
@container (max-width:860px){.v-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.v-contact-grid{grid-template-columns:minmax(0,1fr)}}
@container (max-width:700px){
  .v-nav{display:none}.v-cart-btn{margin-left:auto}
  .v-split,.v-about,.v-poster .v-wrap{grid-template-columns:minmax(0,1fr)}
  .v-poster-art{max-width:320px}
  .v-grid{gap:12px}.v-body{padding:12px}.v-buy{flex-wrap:wrap}.v-add{width:100%}
  .v-row{grid-template-columns:repeat(2,minmax(0,1fr))}.v-row>div:nth-child(3){display:none}
}
@media(prefers-reduced-motion:reduce){.v-card,.v-panel{transition:none;animation:none}}`;

// Black or white text, whichever reads better on a colour
function contrast(hex) {
  const n = parseInt(hex.slice(1), 16), r = n >> 16, g = n >> 8 & 255, b = n & 255;
  const L = c => { c /= 255; return c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4; };
  return .2126 * L(r) + .7152 * L(g) + .0722 * L(b) > .36 ? '#111111' : '#ffffff';
}

// ---------- HTML ----------
export function renderSite(s) {
  const pal = PALETTES.find(p => p.id === s.palette) || PALETTES[0];
  const f = FONTS.find(x => x.id === s.font) || FONTS[0];
  const sh = SHAPES.find(x => x.id === s.shape) || SHAPES[0];
  const motif = (KINDS[s.kind] || KINDS.flowers).motif;
  const P = s.products.filter(p => p.name.trim());
  const cur = s.currency;
  const T = LANGS[s.lang] || LANGS.en;
  const p0 = i => P[i] ? pic(P[i], motif, pal, i) : art(motif, pal, i);

  const nav = [s.show.products && `<a href="#v-shop">${T.shop}</a>`, s.show.about && `<a href="#v-about">${T.about}</a>`, s.show.faq && `<a href="#v-faq">${T.faq}</a>`, s.show.contact && `<a href="#v-contact">${T.contact}</a>`].filter(Boolean).join('');
  const cta = `<div class="v-cta"><a class="v-btn" href="#v-shop">${T.shopNow}</a>${s.show.about ? `<a class="v-btn line" href="#v-about">${T.story}</a>` : ''}</div>`;

  const hero = {
    split: `<section class="v-hero"><div class="v-wrap v-split"><div><h1>${esc(s.name)}</h1><p>${esc(s.tagline)}</p>${cta}</div>
      <div class="v-collage"><div>${p0(0)}</div><div>${p0(1)}</div></div></div></section>`,
    center: `<section class="v-hero v-soft"><div class="v-wrap v-center"><h1>${esc(s.name)}</h1><p>${esc(s.tagline)}</p>${cta}
      <div class="v-row"><div>${p0(0)}</div><div>${p0(1)}</div><div>${p0(2)}</div></div></div></section>`,
    poster: `<section class="v-hero v-poster"><div class="v-wrap"><div class="v-poster-text"><h1>${esc(s.name)}</h1><p>${esc(s.tagline)}</p>${cta}</div>
      <div class="v-poster-art">${p0(0)}</div></div></section>`
  }[s.hero] || '';

  const shop = s.show.products ? `<section class="v-band" id="v-shop"><div class="v-wrap">
    <div class="v-top"><h2>${T.shopTitle}</h2><p>${T.shopText}</p></div>
    <div class="v-grid">${P.map((p, i) => `<article class="v-card"><div class="v-pic">${pic(p, motif, pal, i)}</div><div class="v-body"><h3>${esc(p.name)}</h3><p>${esc(p.text)}</p>
      <div class="v-buy"><b>${money(p.price, cur)}</b><button type="button" class="v-add" data-v-add="${esc(p.id)}">${T.add}</button></div></div></article>`).join('')}</div></div></section>` : '';

  const about = s.show.about ? `<section class="v-band v-soft" id="v-about"><div class="v-wrap v-about"><div><h2>${T.aboutTitle}</h2>${s.about.split(/\n+/).map(t => `<p>${esc(t)}</p>`).join('')}</div>
    <div class="v-about-art">${p0(2)}</div></div></section>` : '';

  const faq = s.show.faq && s.faq.length ? `<section class="v-band" id="v-faq"><div class="v-wrap"><h2>${T.faqTitle}</h2><div class="v-faq">${s.faq.filter(q => q[0].trim()).map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div></div></section>` : '';

  const phoneTxt = s.phone ? '+' + s.phone.replace(/\D/g, '') : '';
  const contact = s.show.contact ? `<section class="v-band v-contact" id="v-contact"><div class="v-wrap"><h2>${T.contactTitle}</h2><div class="v-contact-grid">
    <div><h3>${T.findUs}</h3><p>${esc(s.address)}</p></div>
    <div><h3>${T.hoursT}</h3><p>${esc(s.hours)}</p></div>
    <div><h3>${T.contactT}</h3><p>${phoneTxt ? `<a href="tel:${esc(phoneTxt)}">${esc(phoneTxt)}</a><br>` : ''}${s.email ? `<a href="mailto:${esc(s.email)}">${esc(s.email)}</a>` : ''}${s.instagram ? `<br><a href="https://instagram.com/${esc(s.instagram.replace(/^@/, ''))}">@${esc(s.instagram.replace(/^@/, ''))}</a>` : ''}</p></div>
    </div></div></section>` : '';

  const html = `<div class="site" id="v-top">
  <header class="v-head"><div class="v-wrap"><a class="v-logo" href="#v-top">${esc(s.name)}</a><nav class="v-nav" aria-label="Main">${nav}</nav>
  <button type="button" class="v-cart-btn" data-v-open aria-label="${T.cart}">${T.cart} <b data-v-count>0</b></button></div></header>
  <main>${hero}${shop}${about}${faq}${contact}</main>
  <footer class="v-foot"><div class="v-wrap"><span>© ${new Date().getFullYear()} ${esc(s.name)}</span><span>Made with Vitrina</span></div></footer>
  <div class="v-drawer" data-v-drawer><button type="button" class="v-shade" data-v-close aria-label="${T.close}"></button>
    <aside class="v-panel" role="dialog" aria-label="${T.cart}"><div class="v-panel-head"><h2>${T.order}</h2><button type="button" class="v-x" data-v-close aria-label="${T.close}">×</button></div>
    <ul class="v-lines" data-v-lines></ul>
    <form class="v-send" data-v-form><div class="v-total"><span>${T.total}</span><span data-v-total>0</span></div>
      <label>${T.yourName}<input name="who" autocomplete="name" required></label>
      <label>${T.where}<input name="where" autocomplete="street-address" placeholder="${T.pickup}"></label>
      <button class="v-btn" type="submit">${s.order === 'whatsapp' ? T.sendWa : T.sendMail}</button>
      <p class="v-hint" data-v-hint>${T.hint}</p></form></aside></div>
</div>`;

  const cfg = { t: T, name: s.name, currency: cur, order: s.order, phone: s.phone.replace(/\D/g, ''), email: s.email, products: P.map(p => ({ id: p.id, name: p.name, price: +p.price || 0 })) };
  return { css: css(s, pal, f, sh), html, cfg, font: fontUrl(f), pal };
}

// ---------- Cart runtime (runs in the preview and in the exported site) ----------
export function cartRuntime(root, cfg) {
  const $ = s => root.querySelector(s), all = s => root.querySelectorAll(s);
  const fmt = n => `${n.toLocaleString('nb-NO')} ${cfg.currency}`;
  const e = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const cart = {};
  const draw = () => {
    const ids = Object.keys(cart).filter(id => cart[id] > 0);
    let total = 0, count = 0;
    $('[data-v-lines]').innerHTML = ids.length ? ids.map(id => {
      const p = cfg.products.find(x => x.id === id); if (!p) return '';
      total += p.price * cart[id]; count += cart[id];
      return `<li><b>${e(p.name)}</b><b>${fmt(p.price * cart[id])}</b><small>${fmt(p.price)} ${e(cfg.t.each)}</small><span class="v-q"><button type="button" data-v-dec="${e(id)}" aria-label="One less">−</button>${cart[id]}<button type="button" data-v-inc="${e(id)}" aria-label="One more">+</button></span></li>`;
    }).join('') : `<li class="v-empty">${e(cfg.t.empty)}</li>`;
    $('[data-v-total]').textContent = fmt(total);
    all('[data-v-count]').forEach(b => { b.textContent = count; });
    return { ids, total };
  };
  const open = v => $('[data-v-drawer]').classList.toggle('open', v);
  root.addEventListener('click', ev => {
    const t = ev.target.closest('button,a'); if (!t) return;
    const d = t.dataset;
    if (d.vAdd) { cart[d.vAdd] = (cart[d.vAdd] || 0) + 1; draw(); t.textContent = cfg.t.added; t.classList.add('ok'); setTimeout(() => { t.textContent = cfg.t.add; t.classList.remove('ok'); }, 1100); }
    else if (d.vInc) { cart[d.vInc]++; draw(); }
    else if (d.vDec) { cart[d.vDec]--; draw(); }
    else if ('vOpen' in d) open(true);
    else if ('vClose' in d) open(false);
    else if (t.tagName === 'A' && t.getAttribute('href')?.startsWith('#v-')) {
      ev.preventDefault();
      const el = root.querySelector(t.getAttribute('href'));
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
  root.addEventListener('keydown', ev => { if (ev.key === 'Escape') open(false); });
  $('[data-v-form]').addEventListener('submit', ev => {
    ev.preventDefault();
    const { ids, total } = draw();
    const hint = $('[data-v-hint]');
    if (!ids.length) { hint.textContent = cfg.t.needItem; return; }
    const f = ev.target, who = f.who.value.trim();
    if (!who) { hint.textContent = cfg.t.needName; f.who.focus(); return; }
    const lines = ids.map(id => { const p = cfg.products.find(x => x.id === id); return `${cart[id]} × ${p.name} (${fmt(p.price * cart[id])})`; });
    const T = cfg.t, text = `${T.hi}, ${cfg.name}! ${T.newOrder}:\n${lines.join('\n')}\n${T.total}: ${fmt(total)}\n${T.who}: ${who}\n${f.where.value.trim() ? T.delivery + ': ' + f.where.value.trim() : T.pickup}`;
    const url = cfg.order === 'whatsapp' ? `https://wa.me/${cfg.phone}?text=${encodeURIComponent(text)}` : `mailto:${cfg.email}?subject=${encodeURIComponent(cfg.t.newOrder)}&body=${encodeURIComponent(text)}`;
    hint.innerHTML = `${e(cfg.t.ready)} <a href="${e(url)}" target="_blank" rel="noopener">${e(cfg.t.tap)}</a>.`;
    try { window.open(url, '_blank', 'noopener'); } catch (x) {}
  });
  draw();
}

// ---------- Export: one self-contained HTML file ----------
export function exportHtml(s) {
  const r = renderSite(s);
  const json = JSON.stringify(r.cfg).replace(/</g, '\\u003c');
  // Tab icon: the first letter of the shop name on the brand colour
  const letter = (s.name.trim()[0] || 'S').toUpperCase();
  const icon = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="${r.pal.main}"/><text x="32" y="44" font-family="Arial,sans-serif" font-size="36" font-weight="700" text-anchor="middle" fill="${r.pal.main === r.pal.ink ? r.pal.bg : '#fff'}">${esc(letter)}</text></svg>`)}`;
  // Structured data so search engines understand the business
  const ld = JSON.stringify({
    '@context': 'https://schema.org', '@type': 'Store', name: s.name, description: s.tagline,
    ...(s.address ? { address: s.address } : {}), ...(s.hours ? { openingHours: s.hours } : {}),
    ...(s.phone ? { telephone: '+' + s.phone.replace(/\D/g, '') } : {}), ...(s.email ? { email: s.email } : {}),
    makesOffer: r.cfg.products.map(p => ({ '@type': 'Offer', itemOffered: { '@type': 'Product', name: p.name }, price: p.price, priceCurrency: /kr/i.test(s.currency) ? 'NOK' : s.currency }))
  }).replace(/</g, '\\u003c');
  return `<!DOCTYPE html>
<html lang="${s.lang === 'no' ? 'nb' : s.lang || 'en'}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(s.name)}</title>
<meta name="description" content="${esc(s.tagline)}">
<meta name="theme-color" content="${r.pal.main}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(s.name)}">
<meta property="og:description" content="${esc(s.tagline)}">
<link rel="icon" href="${icon}">
<script type="application/ld+json">${ld}</script>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="${r.font}" rel="stylesheet">
<style>html{scroll-behavior:smooth}body{margin:0;background:${r.pal.bg}}${r.css}</style>
</head>
<body>
${r.html}
<script>(${cartRuntime.toString()})(document, ${json});</script>
</body>
</html>`;
}
