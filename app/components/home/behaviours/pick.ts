// @ts-nocheck
/* Ported from the static site's vanilla JS (Pick: the Family/Business moments carousel and its tabs).
   Runs inside useDomBehaviour(): `document` is the component-scoped document (queries only see this component),
   and every listener, timer, frame and observer goes through `dom`, so it is all removed when the component unmounts. */
import type {DomScope} from '~/lib/dom-scope';
import {IMG, BIMG} from '~/components/home/behaviours/assets';

export default function initPick(dom: DomScope) {
  const {document, window} = dom;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  /* ---------- Slides ---------- */
  // panels: [image, object-position]; fx: the small moment that plays when the slide comes into view.
  // box: the people in the first panel's photo, as fractions of the image (for the focus ring).
  /* the scene pill icon, as supplied: a solid alaro-colour square, a small white sparkle and a soft white inner glow */
  let pillN = 0;
  function pillIcon(c) {
    const id = 'pcg' + ++pillN;
    return `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><g filter="url(#${id})"><rect width="24" height="24" rx="8" fill="${c}"/><path d="M15.49 10.52L15.05 10.33 14.39 10.26 14.19 10.16 14.07 9.96 13.98 9.23 13.78 8.80 13.41 8.38 12.89 8.08 12.30 7.98 11.70 8.08 11.18 8.38 10.80 8.81 11.90 11.18 12.29 10.79 13.14 11.64ZM9.10 13.54L9.54 13.73 10.20 13.80 10.40 13.89 10.52 14.10 10.61 14.83 10.80 15.26 11.18 15.68 11.70 15.97 12.29 16.08 12.89 15.98 13.41 15.68 13.79 15.24 12.69 12.87 12.29 13.27 11.45 12.42Z" fill="white"/><path d="M10.53 9.89L10.45 10.10 10.30 10.23 9.58 10.32 9.03 10.56 8.64 10.91 8.38 11.36 8.25 11.94 8.33 12.58 8.62 13.11 9.08 13.53 11.45 12.42 11.06 12.03 11.90 11.18 10.80 8.81 10.58 9.32ZM13.81 15.22L13.99 14.78 14.06 14.12 14.16 13.92 14.37 13.80 15.09 13.72 15.52 13.52 15.95 13.14 16.24 12.62 16.34 12.03 16.24 11.44 15.95 10.91 15.51 10.53 13.14 11.64 13.53 12.03 12.69 12.87Z" fill="white" fill-opacity=".72"/></g><defs><filter id="${id}" x="0" y="0" width="24" height="24" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/><feMorphology radius="3.8752" operator="erode" in="SourceAlpha" result="e"/><feOffset/><feGaussianBlur stdDeviation="3"/><feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/><feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0"/><feBlend mode="normal" in2="shape" result="e"/></filter></defs></svg>`;
  }
  const SETS = {
    family: [{
      title: 'Not worth a call? Just say it.',
      body: 'Say it into the alaro app and your voice plays from the camera at home. They can talk right back.',
      panels: [['talkL', '62% 40%'], ['talkR', '62% 50%']],
      fx: 'talk',
      chip: 'Playing on Bedroom camera \u00b7 Live',
      pc: '#FF6400',
      flow: {
        kind: 'talk',
        title: 'Not worth a call? Just say it.',
        side: 'talkL',
        sidePos: '62% 40%',
        img: 'talkR',
        pos: '62% 50%',
        cam: [0.625, 0.59],
        chip: 'Playing on Bedroom camera',
        say: 'Hi Papa, don\u2019t forget your evening medicine!'
      }
    }, {
      title: 'Check in on your grandparents.',
      body: 'Alaro tells you when your parents or grandparents are up and moving around, in the living room or out on the lawn. A calm update, so you can get on with your day. It shows everyday activity and only you choose who sees it.',
      panels: [['gp2', '48% 45%'], ['gp1', '62% 40%']],
      fx: 'face',
      box: [0.575, 0.19, 0.705, 0.67],
      boxPanel: 1,
      chip: 'Grandpa is up \u00b7 7.10 AM',
      pc: '#64AEFF',
      flow: {
        kind: 'alert',
        img: 'gp1',
        pos: '91.5% 50%',
        place: 'Living room',
        ago: '7:45 AM',
        answer: 'Dadaji woke up and walked in the living room.',
        body: 'Alaro tells you when your parents or grandparents are up and moving around, in the living room or out on the lawn. A calm update, so you can get on with your day. It shows everyday activity and only you choose who sees it.'
      }
    }, {
      title: 'Know the kids are home safe.',
      body: 'Alaro recognises each of your kids and tells you the moment they’re home. Or ask about their day, and it answers with what they’re up to and the moment that goes with it.',
      panels: [['kids2', '50% 50%'], ['kids1', '50% 50%']],
      fx: 'face',
      box: [0.405, 0.27, 0.645, 0.8],
      boxPanel: 1,
      chip: 'The kids are home \u00b7 3.40 PM',
      pc: '#00E16C',
      flow: {
        q: 'Are Arav and Mira fighting? Who ruined the sofas?',
        think: 'Checking for moments with the kids',
        place: 'Living room',
        ago: '4:32 PM',
        answer: 'Arav and Mira did not fight, and Arav messed up the living room.',
        img: 'kids1',
        pos: '50% 50%',
        box: [0.402, 0.244, 0.670, 0.840],
        body1: 'Alaro recognises each of your kids and tells you the moment they’re home. Or ask about their day, and it answers with what they’re up to and the moment that goes with it.',
        body2: ''
      }
    }, {
      title: 'Keep an eye on the pets.',
      body: 'Alaro learns what your pet looks like, so it knows your dog from the neighbour’s dog, a stray or any other animal. It tells you when yours wakes up, plays or naps.',
      panels: [['pet1', '60% 55%'], ['pet2', '66% 55%']],
      fx: 'face',
      box: [0.6, 0.42, 0.78, 0.61],
      boxPanel: 1,
      chip: 'Cat napping on the sofa \u00b7 3.30 PM',
      pc: '#FFD034',
      flow: {
        kind: 'video',
        src: "/videos/pet-follow.mp4",
        pos: '50% 28%',
        chip: 'Following the pup around \u00b7 Live'
      }
    }],
    business: [{
      title: 'Focus on selling. alaro keeps watch.',
      body: 'alaro records everything in the background, so you can give every customer your full attention and enjoy a calmer day at the counter.',
      panels: [['shop', '50% 45%']],
      fx: 'rec',
      lens: [817 / 1563, 185 / 1006, 18 / 1563],
      chip: 'Recording all day',
      pc: '#FF424B'
    }, {
      title: 'Team’s attendance, with a single click.',
      body: 'Whether you’re at the bank or still at home, you’ll see when your staff arrived. No sign-in sheet, and no checking up by phone.',
      panels: [['cafe', '50% 50%']],
      fx: 'highlight',
      box: [0.485, 0.335, 0.625, 0.52],
      notification: {
        place: 'Cafe door',
        ago: '9:02 AM',
        answer: 'Imran opened the café. At the counter since 9:05 AM.'
      },
      pc: '#69352E'
    }, {
      title: 'Keep a track of your warehouse.',
      body: 'Know when a delivery arrived, who received it and when they finished, all in one place. No calls, no waiting, no guessing.',
      panels: [['godown', '50% 50%']],
      fx: 'ask',
      ask: 'Who went into the warehouse today?',
      notification: {
        place: 'Warehouse',
        ago: 'Today',
        answer: 'Sonu at 10:20 AM, Deepak at 10:35 AM. Both were there till 12:10 PM.'
      },
      pc: '#64AEFF'
    }]
  };
  SETS.family.splice(1, 0, SETS.family.splice(2, 1)[0]); // the kids come second
  const NATURAL = {
    kids1: [1671, 941],
    kids2: [1670, 941],
    corner: [900, 1200],
    corner2: [1086, 1448],
    shop: [1500, 965],
    kitchen: [900, 1350],
    dog: [900, 1350],
    tickle: [900, 1337],
    puzzle: [829, 1094],
    grandpa: [735, 970],
    camroom: [1672, 941],
    wide: [1500, 996],
    gp1: [1400, 788],
    gp2: [1400, 935],
    pet1: [1400, 933],
    pet2: [1400, 788],
    close: [1500, 996],
    cafe: [1254, 1254],
    godown: [1498, 1050],
    talkL: [1200, 800],
    talkR: [1774, 887]
  };
  IMG.talkL = '/images/ta-lady.jpg';
  IMG.talkR = '/images/ta-cam.jpg';
  IMG.godown = "/images/godown-deliveries-clean.png"; /* the loading dock: deliveries coming in (no camera in the picture) */
  IMG.cafe = "/images/uc-staff-cafe-2.png"; /* the For Business attendance café, reused as is */
  const SEND = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/></svg>';
  const REPLAY = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4.5h4.5"/></svg>';
  const track = document.getElementById('track');
  const dotsEl = document.getElementById('dots');
  const infoText = document.getElementById('info-text');
  const infoTitle = document.getElementById('info-title');
  const infoBody = document.getElementById('info-body');
  let slides = [],
    data = [],
    active = -1,
    run = 0,
    jumpTimer = 0;
  // The carousel loops: a copy of the last slide sits before the first, and a copy of the first after the last.
  // `active` and `go` use positions in that list; `real` maps a position to its slide in the data.
  const real = pos => ((pos - 1) % data.length + data.length) % data.length;
  const isClone = pos => pos === 0 || pos === slides.length - 1;

  // Where a box inside an object-fit: cover image lands inside its panel, in px.
  function coverBox(panel, name, pos, box) {
    const W = panel.clientWidth,
      H = panel.clientHeight;
    const [iw, ih] = NATURAL[name];
    const s = Math.max(W / iw, H / ih),
      dw = iw * s,
      dh = ih * s;
    const [px, py] = pos.split(' ').map(v => parseFloat(v) / 100);
    const ox = (W - dw) * px,
      oy = (H - dh) * py;
    return {
      x: ox + box[0] * dw,
      y: oy + box[1] * dh,
      w: (box[2] - box[0]) * dw,
      h: (box[3] - box[1]) * dh,
      s: dw
    };
  }

  /* the AI bubble, as Figma renders it: a solid colour square (9px corners on 24) with a thin soft white inner rim and the white sparkle */
  const aiIcon = c => `<span class="ai-b" style="--c:${c}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.2 9.8L16.6 9.5 15.6 9.4 15.3 9.2 15.1 8.9 15.0 7.8 14.7 7.2 14.1 6.5 13.3 6.1 12.4 5.9 11.6 6.1 10.8 6.5 10.2 7.2 11.8 10.8 12.4 10.2 13.7 11.4ZM7.6 14.3L8.3 14.6 9.3 14.7 9.6 14.8 9.8 15.2 9.9 16.3 10.2 16.9 10.8 17.5 11.5 18.0 12.4 18.1 13.3 18.0 14.1 17.5 14.7 16.9 13.0 13.3 12.4 13.9 11.2 12.6Z" fill="#fff"/><path d="M9.8 8.8L9.7 9.1 9.4 9.3 8.3 9.5 7.5 9.8 6.9 10.4 6.5 11.0 6.3 11.9 6.5 12.9 6.9 13.7 7.6 14.3 11.2 12.6 10.6 12.0 11.8 10.8 10.2 7.2 9.9 8.0ZM14.7 16.8L15.0 16.2 15.1 15.2 15.3 14.9 15.6 14.7 16.7 14.6 17.3 14.3 17.9 13.7 18.4 12.9 18.5 12.0 18.4 11.2 17.9 10.4 17.3 9.8 13.7 11.4 14.3 12.0 13.0 13.3Z" fill="#fff" fill-opacity=".72"/></svg></span>`;
  const kfOn = () => {
    const c = document.documentElement.classList;
    return c.contains('v2') || !['v3', 'v4', 'v5', 'v6'].some(v => c.contains(v));
  };
  let kfTimers = [];
  function kfRun(fig) {
    kfTimers.forEach(dom.clearTimeout);
    kfTimers = [];
    document.querySelectorAll('.slide.kflow').forEach(f => {
      if (f !== fig) f.dataset.st = f.classList.contains('kask') ? 'ask' : 'idle';
    });
    document.querySelectorAll('.slide.kvideo video').forEach(v => {
      if (!fig || !fig.contains(v)) v.pause();
    });
    if (!fig || !fig.classList.contains('kflow')) return;
    const at = (ms, f) => kfTimers.push(dom.setTimeout(f, ms));
    if (fig.classList.contains('kvideo')) {
      const v = fig.querySelector('video');
      if (!reduce.matches) {
        v.currentTime = 0;
        const pr = v.play();
        if (pr && pr.catch) pr.catch(() => {});
      }
      return;
    }
    if (fig.classList.contains('ktalk')) {
      /* she speaks: the words land one by one at the camera while it plays her voice, then it settles and loops */
      const ws = [...fig.querySelectorAll('.kt-t > span')];
      if (reduce.matches) {
        ws.forEach(w => w.classList.add('on'));
        fig.dataset.st = 'said';
        return;
      }
      ws.forEach(w => w.classList.remove('on'));
      fig.dataset.st = 'idle';
      let t = 700;
      at(t, () => {
        fig.dataset.st = 'talk';
      });
      t += 250;
      ws.forEach((w, i) => {
        at(t, () => w.classList.add('on'));
        t += 170 + i % 3 * 30;
      });
      at(t + 900, () => {
        fig.dataset.st = 'said';
      });
      at(t + 900 + 2200, () => {
        fig.dataset.st = 'out';
      });
      at(t + 900 + 2200 + 700, () => {
        if (fig.classList.contains('active')) kfRun(fig);
      });
      return;
    }
    if (fig.classList.contains('kalert') || fig.classList.contains('kkept')) {
      if (reduce.matches) {
        fig.dataset.st = 'done';
        return;
      }
      const kept = fig.classList.contains('kkept');
      fig.dataset.st = 'idle';
      at(kept ? 700 : 600, () => {
        fig.dataset.st = 'ring';
      });
      at(kept ? 2300 : 1500, () => {
        fig.dataset.st = 'done';
      });
      at(kept ? 9500 : 8500, () => {
        if (fig.classList.contains('active')) kfRun(fig);
      });
      return;
    }
    const qt = fig.querySelector('.kf-qt'),
      full = qt.dataset.q;
    if (reduce.matches) {
      qt.textContent = full;
      fig.dataset.st = 'done';
      return;
    }
    /* until the section is in the middle of the screen, hold on the typed question; the story starts once it gets there */
    if (!window.__kfMid) {
      fig.dataset.st = 'ask';
      qt.textContent = full;
      return;
    }
    fig.dataset.st = 'ask';
    qt.textContent = '';
    const T = 46,
      start = 500;
    for (let k = 1; k <= full.length; k++) at(start + k * T, () => {
      qt.textContent = full.slice(0, k);
    });
    const typed = start + full.length * T;
    at(typed + 650, () => {
      fig.dataset.st = 'think';
    });
    at(typed + 650 + 2600, () => {
      fig.dataset.st = 'done';
    });
    at(typed + 650 + 2600 + 7000, () => {
      if (fig.classList.contains('active')) kfRun(fig);
    });
  }
  window.__kfRun = f => kfRun(f);
  function build(set) {
    data = SETS[set];
    if (set === 'family' && kfOn()) {
      const k = data.findIndex(d => d.flow && !d.flow.kind);
      if (k > 0) data = [data[k], ...data.filter((_, j) => j !== k)];
    }
    track.textContent = '';
    dotsEl.textContent = '';
    const order = [data.length - 1, ...data.map((_, k) => k), 0];
    slides = order.map((di, pos) => {
      const d = data[di],
        i = pos,
        clone = pos === 0 || pos === order.length - 1;
      const fig = document.createElement('figure');
      fig.className = 'slide' + (d.panels.length > 1 ? ' split' : '') + (d.fx === 'highlight' ? ' nowipe' : '');
      if (d.notification) fig.classList.add('kteam');
      if (d.title === 'Keep a track of your warehouse.') fig.classList.add('kwarehouse');
      if (d.title === 'Keep an eye on the pets.') fig.classList.add('kpet');
      fig.setAttribute('aria-roledescription', 'slide');
      fig.setAttribute('aria-label', `${di + 1} of ${data.length}: ${d.title}`);
      const kf = d.flow && kfOn(),
        kind = kf ? d.flow.kind || 'ask' : '';
      if (kf) fig.classList.add('kflow', 'k' + kind);
      const pList = !kf ? d.panels : kind === 'kept' || kind === 'talk' ? [[d.flow.side, d.flow.sidePos], [d.flow.img, d.flow.pos]] : kind === 'video' ? [['__video', d.flow.pos]] : [[d.flow.img, d.flow.pos]];
      pList.forEach(([name, pos], i) => {
        const p = document.createElement('div');
        p.className = 'panel';
        p.innerHTML = name === '__video' ? `<video muted loop playsinline preload="auto" src="${d.flow.src}" style="object-position:${pos}"></video>` : `<img alt="" src="${IMG[name]}" style="object-position:${pos}"decoding="sync" loading="eager">`;
        fig.append(p);
      });
      const first = fig.querySelector('.panel'),
        last = [...fig.querySelectorAll('.panel')].pop();
      const note = (F, ic, extra) => `<div class="kn" aria-hidden="true"><div class="kf-nh"><i class="kf-ic">${aiIcon(ic)}</i><div><p class="kf-meta"><span>${F.place}</span><small>${F.ago}</small></p><p class="kf-ans">${F.answer}</p></div></div>${extra || ''}</div>`;
      if (kf && kind === 'alert') {
        last.insertAdjacentHTML('beforeend', `<span class="ka-ring" aria-hidden="true"></span>` + note(d.flow, '#FF8333'));
        fig.dataset.st = 'idle';
      } else if (kf && kind === 'kept') {
        first.insertAdjacentHTML('beforeend', '<div class="lens-rings kk-lens" aria-hidden="true"><i></i><i></i><i></i></div>');
        last.insertAdjacentHTML('beforeend', `<span class="kk-dim" aria-hidden="true"></span><span class="kf-ring kk-ring" aria-hidden="true"></span>` + note(d.flow, '#FF6400', `<span class="kk-th"><img alt="" src="${IMG[d.flow.img]}"></span>`));
        fig.dataset.st = 'idle';
      } else if (kf && kind === 'talk') {
        const F = d.flow,
          bars = '<i></i><i></i><i></i><i></i><i></i>';
        first.insertAdjacentHTML('beforeend', `<span class="kt-speak" aria-hidden="true">${bars}</span>`);
        last.insertAdjacentHTML('beforeend', `<span class="kt-rip" aria-hidden="true"><i></i><i></i><i></i></span><span class="kt-chip" aria-hidden="true"><span class="kt-bars">${bars}</span>${F.chip}</span>` + `<div class="kt-say" aria-hidden="true"><i class="kt-ic">${aiIcon('#FF6400')}</i><span class="kt-t">${F.say.split(' ').map(w => '<span>' + w + '</span>').join(' ')}</span></div>`);
        fig.dataset.st = 'idle';
      } else if (kf && kind === 'video') {} else if (kf) {
        const F = d.flow,
          th = (u, im, pos) => `<span class="kf-th"><img alt="" src="${IMG[im]}" style="object-position:${pos}"></span>`;
        first.insertAdjacentHTML('beforeend', `<video class="kf-vid" muted loop playsinline preload="auto" poster="/videos/kids-play.jpg" aria-hidden="true"><source src="/videos/kids-play.mp4" type="video/mp4"></video><span class="kf-ring" aria-hidden="true"></span>` + `<div class="kf-note" aria-hidden="true"><div class="kf-nh"><i class="kf-ic">${aiIcon('#FF6400')}</i><div><p class="kf-meta"><span>${F.place}</span><small>${F.ago}</small></p><p class="kf-ans">${F.answer}</p></div></div>` + `<div class="kf-ths">${th(0, 'kids1', '40% 40%')}</div></div>` + `<div class="kf-cover" aria-hidden="true"><div class="kf-q"><span class="kf-qt" data-q="${F.q}">${F.q}</span></div>` + `<div class="kf-think"><i class="kf-ic">${aiIcon('#FF6400')}</i><p>${F.think}</p></div></div>`);
        fig.dataset.st = 'ask';
      } else if (d.fx === 'highlight') {
        // A pill ring settles on the people, with the Orbit gradient creeping in from a thin white rim. The photo stays in colour.
        fig.querySelectorAll('.panel')[d.boxPanel || 0].insertAdjacentHTML('beforeend', '<span class="hl-ring" aria-hidden="true"></span>');
      } else if (d.box) fig.querySelectorAll('.panel')[d.boxPanel || 0].insertAdjacentHTML('beforeend', '<span class="ring" aria-hidden="true"></span>');
      if (d.notification) last.insertAdjacentHTML('beforeend', note(d.notification, '#FF8333'));
      if (d.lens) first.insertAdjacentHTML('beforeend', '<div class="lens-rings" aria-hidden="true"><i></i><i></i><i></i></div>');
      if (d.ask) fig.insertAdjacentHTML('beforeend', `<div class="ask" aria-hidden="true"><span class="ask-text"></span><span class="send">${SEND}</span></div>`);
      /* the Figma pill: a coloured alaro badge with a white sparkle, the moment, and its time underneath */
      const parts = ((kind === 'video' ? d.flow.chip : d.chip) || '').split(' \u00b7 '),
        when = parts.length > 1 ? parts.pop() : '',
        what = parts.join(' \u00b7 ');
      const chipInner = `<i class="pc">${pillIcon('#FF6400')}</i>` + `<span class="pt"><b>${what}</b><small>${kind === 'video' ? '<span class="dot rec"></span>Live' : d.fx === 'rec' ? '<span class="dot rec"></span>Live &middot; <span class="t">0:00</span>' : when}</small></span>`;
      fig.insertAdjacentHTML('beforeend', `<span class="chip" data-c="${d.pc || '#FF6400'}" style="--c:${d.pc || '#FF6400'}" aria-hidden="true"${d.chip ? '' : ' hidden'}>${chipInner}</span>`);
      fig.insertAdjacentHTML('beforeend', `<div class="cap-scrim" aria-hidden="true"></div><div class="cap" aria-hidden="true"><h3>${kind === 'kept' || kind === 'talk' ? d.flow.title : d.title}</h3>` + (kind === 'ask' ? `<p class="kf-body"><span class="kf-b1">${d.flow.body1}</span><span class="kf-b2">${d.flow.body2}</span></p>` : kind === 'kept' || kind === 'talk' ? '' : `<p>${kind === 'alert' ? d.flow.body : d.body}</p>`) + `</div>`);
      dom.on(fig, 'click', e => {
        if (i !== active && !e.target.closest('button')) go(i);
      });
      if (clone) {
        fig.setAttribute('aria-hidden', 'true');
        fig.querySelectorAll('button').forEach(b => {
          b.tabIndex = -1;
        });
      }
      track.append(fig);
      return fig;
    });
    data.forEach((d, k) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', `Slide ${k + 1}: ${d.title}`);
      dom.on(dot, 'click', () => go(k + 1));
      dotsEl.append(dot);
    });
    active = -1;
    const start = 1;
    track.style.scrollBehavior = 'auto';
    dom.requestAnimationFrame(() => {
      track.scrollLeft = slides[start].offsetLeft - (track.clientWidth - slides[start].clientWidth) / 2;
      track.style.scrollBehavior = '';
      layoutAll();
      setActive(start);
    });
  }
  function go(i) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    const s = slides[i];
    track.scrollTo({
      left: s.offsetLeft - (track.clientWidth - s.clientWidth) / 2,
      behavior: reduce.matches ? 'auto' : 'smooth'
    });
  }
  function setActive(i) {
    if (i === active) return;
    slides[active]?.classList.remove('active', 'fx');
    active = i;
    slides.forEach((s, k) => s.classList.toggle('active', k === i));
    kfRun(slides[i]);
    const ri = real(i);
    [...dotsEl.children].forEach((d, k) => d.setAttribute('aria-current', String(k === ri)));
    infoText.classList.add('out');
    dom.setTimeout(() => {
      infoTitle.textContent = data[ri].title;
      infoBody.textContent = data[ri].body;
      infoText.classList.remove('out');
    }, reduce.matches ? 0 : 220);
  }
  // Once the track settles on a copy, jump (with no animation) to the identical real slide.
  function settleLoop() {
    if (active < 0 || !isClone(active)) return;
    const c = slides[active],
      mid = track.scrollLeft + track.clientWidth / 2;
    if (Math.abs(c.offsetLeft + c.clientWidth / 2 - mid) > 48) return; // still moving
    const target = active === 0 ? slides.length - 2 : 1,
      s = slides[target];
    track.style.scrollBehavior = 'auto';
    track.scrollLeft = s.offsetLeft - (track.clientWidth - s.clientWidth) / 2;
    track.style.scrollBehavior = '';
    setActive(target);
  }

  // Every moment is drawn in its finished state from the start: the pill focus, the ripples, the chips. Nothing slides in.
  function layout(i) {
    const s = slides[i],
      d = data[real(i)];
    const chip = s.querySelector('.chip'),
      ring = s.querySelector('.ring'),
      ask = s.querySelector('.ask');
    chip.hidden = !d.chip;
    if (s.classList.contains('kvideo')) {
      chip.hidden = true;
      return;
    }
    if (s.classList.contains('kflow')) {
      chip.hidden = true;
      if (s.classList.contains('ktalk')) {
        const p = [...s.querySelectorAll('.panel')].pop(),
          c = coverBox(p, d.flow.img, d.flow.pos, [d.flow.cam[0], d.flow.cam[1], d.flow.cam[0], d.flow.cam[1]]);
        p.style.setProperty('--cx', c.x + 'px');
        p.style.setProperty('--cy', c.y + 'px');
        p.style.setProperty('--cs', c.s + 'px');
      }
      if (s.classList.contains('kkept')) {
        const lp = s.querySelector('.panel'),
          lb = coverBox(lp, d.flow.side, d.flow.sidePos, [d.lens[0], d.lens[1], d.lens[0] + d.lens[2], d.lens[1]]),
          rings = s.querySelector('.kk-lens');
        rings.style.setProperty('--lx', lb.x + 'px');
        rings.style.setProperty('--ly', lb.y + 'px');
        rings.style.setProperty('--lr', Math.max(10, lb.w) + 'px');
        const p = [...s.querySelectorAll('.panel')].pop(),
          b = coverBox(p, d.flow.img, d.flow.pos, d.flow.box);
        Object.assign(s.querySelector('.kk-ring').style, {
          left: b.x + 'px',
          top: b.y + 'px',
          width: b.w + 'px',
          height: b.h + 'px'
        });
      }
      return;
    }
    const first = s.querySelector('.panel');
    const bp = d.boxPanel || 0,
      boxPanel = s.querySelectorAll('.panel')[bp];
    if (ring) {
      const b = coverBox(boxPanel, d.panels[bp][0], d.panels[bp][1], d.box);
      Object.assign(ring.style, {
        left: b.x + 'px',
        top: b.y + 'px',
        width: b.w + 'px',
        height: b.h + 'px'
      });
    }
    if (d.fx === 'highlight') {
      const b = coverBox(boxPanel, d.panels[bp][0], d.panels[bp][1], d.box);
      Object.assign(boxPanel.querySelector('.hl-ring').style, {
        left: b.x + 'px',
        top: b.y + 'px',
        width: b.w + 'px',
        height: b.h + 'px'
      });
    }
    if (d.lens) {
      const b = coverBox(first, d.panels[0][0], d.panels[0][1], [d.lens[0], d.lens[1], d.lens[0] + d.lens[2], d.lens[1]]);
      const rings = s.querySelector('.lens-rings');
      rings.style.setProperty('--lx', b.x + 'px');
      rings.style.setProperty('--ly', b.y + 'px');
      rings.style.setProperty('--lr', Math.max(10, b.w) + 'px');
    }
    const sw = s.clientWidth;
    const mark = ring || (d.fx === 'highlight' ? boxPanel.querySelector('.hl-ring') : null);
    if (mark && d.chip) {
      const sb = s.getBoundingClientRect(),
        pb = boxPanel.getBoundingClientRect();
      const top = parseFloat(mark.style.top) + (pb.top - sb.top);
      const left = parseFloat(mark.style.left) + parseFloat(mark.style.width) / 2 + (pb.left - sb.left);
      const cw = chip.offsetWidth || 170,
        lo = pb.left - sb.left + 12,
        hi = pb.right - sb.left - cw - 12;
      chip.style.cssText = `--c:${chip.dataset.c}; left:${Math.max(lo, Math.min(hi, left - cw / 2))}px; top:${Math.max(pb.top - sb.top + 12, top - 56)}px`;
    } else {
      /* no ring: the pill sits on the photo that shows the scene (the last panel), so it never covers the card's text */
      const sb = s.getBoundingClientRect(),
        ps = s.querySelectorAll('.panel'),
        lp = [...ps].reverse().find(p => p.offsetWidth) || ps[0],
        pr = lp.getBoundingClientRect();
      const inset = Math.max(14, Math.min(26, sw * 0.02));
      chip.style.cssText = d.fx === 'notify' ? `--c:${chip.dataset.c}; left:${pr.left - sb.left + pr.width / 2}px; top:${pr.top - sb.top + inset}px; translate:-50% 0` : `--c:${chip.dataset.c}; left:${pr.left - sb.left + inset}px; top:${pr.top - sb.top + inset}px`;
    }
    if (d.fx === 'ask') {
      ask.firstChild.textContent = d.ask;
      ask.classList.add('full');
      chip.style.cssText = `--c:${chip.dataset.c}; ` + (sw < 700 ? 'left:16px; top:72px' : 'right:clamp(86px, 8vw, 100px); bottom:calc(clamp(14px, 2vw, 26px) + 68px)');
    }
  }
  const layoutAll = () => slides.forEach((_, i) => layout(i));
  // The recording clock ticks on every slide that has one.
  const t0 = performance.now();
  const tickRec = () => document.querySelectorAll('.chip .t').forEach(t => {
    t.textContent = '0:' + String(12 + Math.floor((performance.now() - t0) / 1000) % 48).padStart(2, '0');
  });
  tickRec();
  if (!reduce.matches) dom.setInterval(tickRec, 500);
  // Decode every slide photo up front so no slide shows up late.
  Object.values(SETS).flat().forEach(d => d.panels.forEach(([n]) => {
    const im = new Image();
    im.src = IMG[n];
    im.decode?.().catch(() => {});
  }));

  // Track which slide is centred while scrolling or swiping.
  let scrollTick = false;
  dom.on(track, 'scroll', () => {
    if (scrollTick) return;
    scrollTick = true;
    dom.requestAnimationFrame(() => {
      const mid = track.scrollLeft + track.clientWidth / 2;
      let best = 0,
        bd = Infinity;
      slides.forEach((s, k) => {
        const dd = Math.abs(s.offsetLeft + s.clientWidth / 2 - mid);
        if (dd < bd) {
          bd = dd;
          best = k;
        }
      });
      setActive(best);
      scrollTick = false;
    });
    dom.clearTimeout(jumpTimer);
    jumpTimer = dom.setTimeout(settleLoop, 160);
  }, {
    passive: true
  });
  dom.on(document.getElementById('prev'), 'click', () => go(active - 1));
  dom.on(document.getElementById('next'), 'click', () => go(active + 1));
  dom.on(track, 'keydown', e => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      go(active + 1);
    }
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(active - 1);
    }
  });
  dom.on(window, 'resize', () => {
    if (active >= 0) {
      go(active);
      layoutAll();
    }
  });
  dom.on(window, 'alaro-variation', () => {
    const t = document.querySelector('.tab[aria-selected="true"]');
    if (t && SETS.family.some(d => d.flow)) build(t.dataset.set);
  });
  /* ---------- Tabs ---------- */
  const tabs = [...document.querySelectorAll('.tab')];
  function selectTab(tab) {
    if (tab.getAttribute('aria-selected') === 'true') return;
    tabs.forEach(t => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
    });
    track.setAttribute('aria-labelledby', tab.id);
    build(tab.dataset.set);
  }
  tabs.forEach((tab, i) => {
    dom.on(tab, 'click', () => selectTab(tab));
    dom.on(tab, 'keydown', e => {
      const step = {
        ArrowRight: 1,
        ArrowLeft: -1
      }[e.key];
      if (step) {
        e.preventDefault();
        const t = tabs[(i + step + tabs.length) % tabs.length];
        t.focus();
        selectTab(t);
      }
    });
  });
  build('family');
  /* (from a later script) the kids story waits until the slides are in the middle of the screen: then the question types and the film plays from the start */
  (() => {
    const play = v => {
      const p = v.play();
      if (p) p.catch(() => {});
    };
    const cur = () => {
      const act = track.querySelector('.slide.active');
      return {
        act,
        v: act && act.querySelector('.kf-vid')
      };
    };
    new dom.IntersectionObserver(es => es.forEach(e => {
      const mid = e.isIntersecting;
      if (mid === !!window.__kfMid) return;
      window.__kfMid = mid;
      track.querySelectorAll('.kf-vid').forEach(v => {
        v.pause();
        try {
          v.currentTime = 0;
        } catch (x) {}
      });
      const {
        act,
        v
      } = cur();
      if (mid && v) play(v);
      if (act) kfRun(act);
    }), {
      rootMargin: '-30% 0px -30% 0px',
      threshold: 0
    }).observe(track);
  })();
  /* tell the hero's talking camera when the reader has reached this section */
  new dom.IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) dispatchEvent(new CustomEvent('alaro:reached', {
      detail: 'pick'
    }));
  }), {
    rootMargin: '0px 0px -50% 0px'
  }).observe(document.getElementById('pick'));
}
