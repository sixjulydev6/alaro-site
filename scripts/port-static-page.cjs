/* Regenerates the For Family / For Business pages from ../_original-static-site: node scripts/port-static-page.cjs family|business
   Writes app/components/{family,business}/markup.ts + behaviours.ts and app/styles/{family,business}.css; prints the assets used. */
const fs = require('fs'), path = require('path');
const ROOT = require('path').resolve(__dirname, '../..');
const SF = require('path').resolve(__dirname, '..');
const postcss = require(SF + '/node_modules/postcss');
const CFG = {
  family: {file: 'for-home.html', cls: 'fam', dir: 'family', A: 'FAMILY_A', B: 'FAMILY_B', css: 'family.css', keepA: [0, 1, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17], patches: [
    /* story cards: open on real mouse movement only, so a card sliding under a still pointer while the row animates
       doesn't open in turn (that made the row flicker) */
    ["card.addEventListener('mouseenter', open);", "let hoverT = 0; card.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || (!e.movementX && !e.movementY) || card.classList.contains('on')) return; clearTimeout(hoverT); hoverT = setTimeout(open, 60); }); card.addEventListener('pointerleave', () => clearTimeout(hoverT));"],
    /* the Ask film is as wide as the hero picture once it has settled into its frame (as on For Business) */
    ['    return { rw, rh, rx: (W - rw) / 2, ry: top + extra, rr: mob ? 36 : 56, mob, tf, gap };', "    if (track.dataset.w1 !== String(rw)) { track.dataset.w1 = String(rw); track.dispatchEvent(new Event('bh:w1')); }\n    return { rw, rh, rx: (W - rw) / 2, ry: top + extra, rr: mob ? 36 : 56, mob, tf, gap };"],
    ['const bw = Math.min(980, W - 48, Math.max(320, (VH - 200) * 16 / 9)), bh', "const heroW = +(document.getElementById('top')?.dataset.w1 || 0);\n    const bw = heroW ? Math.min(heroW, W) : Math.min(980, W - 48, Math.max(320, (VH - 200) * 16 / 9)), bh"],
    ["addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); rest(); ask();", "addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); rest(); ask();\n  document.getElementById('top')?.addEventListener('bh:w1', ask);"],
  ]},
  business: {file: 'for-business.html', cls: 'biz', dir: 'business', A: 'BUSINESS_A', B: 'BUSINESS_B', css: 'business.css', keepA: [0, 1, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17], patches: [
    /* story cards: open on real mouse movement only, so a card sliding under a still pointer while the row animates
       doesn't open in turn (that made the row flicker) */
    ["card.addEventListener('mouseenter', open);", "let hoverT = 0; card.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || (!e.movementX && !e.movementY) || card.classList.contains('on')) return; clearTimeout(hoverT); hoverT = setTimeout(open, 60); }); card.addEventListener('pointerleave', () => clearTimeout(hoverT));"],
    /* the Ask film is as wide as the hero picture once it has settled into its card (asked for on the storefront) */
    ['    const l1 = (W - w1) / 2;\n', "    const l1 = (W - w1) / 2;\n    if (sec.dataset.w1 !== String(w1)) { sec.dataset.w1 = String(w1); sec.dispatchEvent(new Event('bh:w1')); }\n"],
    ['const bw = Math.min(980, W - 48, Math.max(320, (VH - 200) * 16 / 9)), bh', "const heroW = +(document.getElementById('top')?.dataset.w1 || 0);\n    const bw = heroW ? Math.min(heroW, W) : Math.min(980, W - 48, Math.max(320, (VH - 200) * 16 / 9)), bh"],
    ["addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); rest(); ask();", "addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); rest(); ask();\n  document.getElementById('top')?.addEventListener('bh:w1', ask);"],
  ]},
  story: {file: 'about.html', cls: 'sto', dir: 'story', A: 'STORY_A', B: 'STORY_B', css: 'story.css', keepA: [2, 3, 4], keepB: [], whole: true, patches: [
    /* the page is capped at 1920px (layout-edges.css): the fly-in film starts from that column's edges, not the screen's */
    ['l0 = M - st.left, r0 = M - (W - st.right);', 'colL = Math.max(0, (W - 1920) / 2), l0 = colL + M - st.left, r0 = M - (W - colL - st.right);'],
    ['const bw = W - 2 * Math.min(gx, W * .08), M = 10;', 'const cw = Math.min(W, 1920), bw = cw - 2 * Math.min(gx, cw * .08), M = 10;'],
  ]},
  contact: {file: 'contact.html', cls: 'ctc', dir: 'contact', A: 'CONTACT_A', B: 'CONTACT_B', css: 'contact.css', keepA: [2], keepB: [], whole: true,
    /* the enquiry form's dialog sits after </main> in the original: taken along so its script finds it */
    extra: ['<dialog id="ct-dialog"', '</dialog>']},
}[process.argv[2] || 'family'];
const html = fs.readFileSync(ROOT + '/_original-static-site/' + CFG.file, 'utf8');
const assets = s => s.replace(/(["'(\s])(images|fhp|videos|bz|hero5)\//g, '$1/$2/');

// ---- markup: <main> contents, split around #product and #faq
const mOpen = html.match(/<main\b[^>]*>/);
let main = html.slice(mOpen.index + mOpen[0].length, html.indexOf('</main>'));
const styles = [], scripts = [];
if (CFG.extra) { const i = html.indexOf(CFG.extra[0]), j = html.indexOf(CFG.extra[1], i) + CFG.extra[1].length; if (i < 0) throw new Error('extra not found'); main += '\n' + html.slice(i, j); }
main = main.replace(/<style>([\s\S]*?)<\/style>/g, (_, c) => (styles.push(c), ''));
const mainScripts = [];
main = main.replace(/<script>([\s\S]*?)<\/script>/g, (_, c) => (mainScripts.push(c), ''));
main = main.replace(/<!--[\s\S]*?-->/g, '');
const iP = main.indexOf('<section class="pv v1-colour" id="product"');
const iPe = main.indexOf('</section>', iP) + 10;
const iF = main.indexOf('<section class="sec fq wrap" id="faq"');
/* images the page's script fills in at load (img[data-im] from its IMGS map): written into the markup instead, so they
   show without the script and also in the second part of the page, where that script does not run */
const imgsMatch = html.match(/const IMGS = (\{[^}]*\});/);
const IMGS = imgsMatch ? JSON.parse(imgsMatch[1]) : {};
const fillImgs = part => part.replace(/(<img\b[^>]*?\bdata-im="([^"]+)"[^>]*?\bsrc=")data:image\/gif;base64,[^"]*"/g, (m, head, key) => (IMGS[key] ? head + IMGS[key] + '"' : m));
const A = assets(fillImgs(CFG.whole ? main : main.slice(0, iP))).trim();
const B = CFG.whole ? '' : assets(fillImgs(main.slice(iPe, iF))).trim();
// links to the static pages
const links = s => s.replace(/href="index\.html#product"/g, 'href="/products/alaro-indoor-cam"').replace(/href="for-home\.html"/g, 'href="/for-family"').replace(/href="for-business\.html"/g, 'href="/for-business"').replace(/href="about\.html"/g, 'href="/our-story"').replace(/href="contact\.html"/g, 'href="/contact"').replace(/href="cart\.html"/g, 'href="/cart"').replace(/href="index\.html[^"]*"/g, 'href="/"');
fs.mkdirSync(SF + '/app/components/' + CFG.dir + '', {recursive: true});
fs.writeFileSync(SF + '/app/components/' + CFG.dir + '/markup.ts',
  '/* The ' + CFG.dir + ' page sections, from ../_original-static-site/' + CFG.file + ' (generated; asset paths made absolute).\n   A: hero to install. B: stories. The colour picker and FAQ between/after them are the storefront components. */\n' +
  `export const ${CFG.A} = ${JSON.stringify(links(A))};\n\nexport const ${CFG.B} = ${JSON.stringify(links(B))};\n`);

// ---- CSS: every <style> (in order) + shared/site-chrome.css, scoped under .fam
const all = [];
html.replace(/<style>([\s\S]*?)<\/style>/g, (_, c) => (all.push(c), ''));
let css = all.join('\n') + '\n' + fs.readFileSync(ROOT + '/_original-static-site/shared/site-chrome.css', 'utf8');
css = css.replace(/url\((['"]?)(\.\.\/)?(images|fhp|videos|bz)\//g, 'url($1/$3/');
const scopeSel = s => {
  s = s.trim();
  let m;
  if ((m = s.match(/^(html|:root)((?:[.:\[][^\s>+~]*)?)(?:\s+body\b((?:[.:\[][^\s>+~]*)?))?(.*)$/))) {
    const [, , hcls, bcls, rest] = m;
    const head = hcls ? `html${hcls} .${CFG.cls}${bcls || ''}` : `.${CFG.cls}${bcls || ''}`;
    return head + rest;
  }
  if ((m = s.match(/^\.js((?:[.:\[][^\s>+~]*)?)(\s.*)$/))) return `.js${m[1]} .${CFG.cls}${m[2]}`;
  if ((m = s.match(/^body((?:[.:\[][^\s>+~]*)?)(.*)$/))) return `.${CFG.cls}${m[1]}${m[2]}`;
  return `.${CFG.cls} ${s}`;
};
const root = postcss.parse(css);
root.walkAtRules('font-face', a => a.remove()); // the site already loads these fonts (alaro.css)
root.walkRules(r => {
  if (r.parent && r.parent.type === 'atrule' && /keyframes/i.test(r.parent.name)) return;
  r.selectors = r.selectors.map(scopeSel);
  /* split pages: the sections sit straight inside the .fam / .biz wrapper, not inside <main> */
  if (!CFG.whole) r.selectors = r.selectors.map(x => x.replace(new RegExp('^\\.' + CFG.cls + ' (?:main|#main)(?:#main)?(?=\\s*>)'), '.' + CFG.cls));
  /* html/body rules now sit on the wrapper <div>: overflow hidden there would make it a scroll container and break
     every position: sticky inside (on <body> it went to the viewport instead). clip cuts the same without that. */
  if (r.selectors.every(x => x === '.' + CFG.cls)) r.walkDecls(/^overflow(-[xy])?$/, d => { if (d.value.trim() === 'hidden') d.value = 'clip'; });
});
fs.writeFileSync(SF + '/app/styles/' + CFG.css, '/* ' + CFG.dir + ' page: every <style> of ../_original-static-site/' + CFG.file + ' and shared/site-chrome.css, in order, scoped under .' + CFG.cls + ' (generated). */\n' + root.toString());

// ---- JS
const sc = [];
html.replace(/<script>([\s\S]*?)<\/script>/g, (_, c) => (sc.push(c), ''));
// sc indices follow list.mjs minus src scripts: 0 more-tile,1 main,2 stories,3 nav,4 qty,5 nav,6 uses,7 day,8 snd,9 ask,10 night,11 family cards,12 hero,13 uses gsap,14 care,15 door,16 ask clip,17 top
let mainJs = sc[1] || '';
const cut = (s, from, to) => { const a = s.indexOf(from), b = s.indexOf(to); if (a < 0 || b < 0) throw new Error('cut ' + from); return s.slice(0, a) + s.slice(b); };
if (!CFG.whole) mainJs = cut(mainJs, '/* ---------- 04 Product: colour, bundle, price', '/* ---------- Reveal on scroll');
if (!CFG.whole) mainJs = cut(mainJs, '/* ---------- Footer: back to top', '})();');
const keepA = CFG.keepA, keepB = CFG.keepB || [2];
const body = i => assets(i === 1 ? mainJs : sc[i]);
const wrap = i => `  // script ${i}\n  (dom) => {\n    const {document, window, setTimeout, clearTimeout, setInterval, clearInterval, requestAnimationFrame, cancelAnimationFrame, IntersectionObserver, ResizeObserver, MutationObserver} = dom;\n    const addEventListener = (t, f, o) => dom.on(globalThis.window, t, f, o);\n    const removeEventListener = (t, f, o) => dom.off(globalThis.window, t, f, o);\n${body(i)}\n  }`;
let behavioursOut = `// @ts-nocheck
/* The ${CFG.dir} page scripts, from ../_original-static-site/${CFG.file} (generated), each run through useDomBehaviour():
   \`document\` only sees the section's own markup, and every listener, timer, frame and observer is removed on unmount.
   Left out: the old nav, cart, sticky bar, pre-book sheet, colour picker and FAQ (the storefront has its own). */
import type {DomBehaviour} from '~/lib/useDomBehaviour';

export const ${CFG.A}_BEHAVIOURS: DomBehaviour[] = [
${keepA.map(wrap).join(',\n')}
];

export const ${CFG.B}_BEHAVIOURS: DomBehaviour[] = [
${keepB.map(wrap).join(',\n')}
];
`;
for (const [from, to] of CFG.patches || []) {
  const n = behavioursOut.split(from).length - 1;
  if (n !== 1) throw new Error(`patch matched ${n} times: ${from.slice(0, 60)}`);
  behavioursOut = behavioursOut.replace(from, () => to);
}
fs.writeFileSync(SF + '/app/components/' + CFG.dir + '/behaviours.ts', behavioursOut);
// assets used
const used = new Set();
(A + B + css + keepA.map(body).join('') + keepB.map(body).join('')).replace(/\/(images|fhp|videos|bz)\/[\w.\-]+/g, u => used.add(u));
console.log([...used].join('\n'));
