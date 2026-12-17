import {useEffect} from 'react';
import {useLoaderData} from 'react-router';
import type {Route} from './+types/for-business';
import {SITE} from '~/config/site';
import {loadPortedPage} from '~/lib/load-ported-page';
import {PortedPage, type PortedContent} from '~/components/site/PortedPage';
import {PRIVACY_ITEMS} from '~/components/site/privacy-items';
import {V2Bar} from '~/components/site/PriceBars';
import {Plans} from '~/components/product/Plans';
import {BUSINESS_A, BUSINESS_B} from '~/components/business/markup';
import {BUSINESS_A_BEHAVIOURS, BUSINESS_B_BEHAVIOURS} from '~/components/business/behaviours';
import {useLanguage, type Language} from '~/components/site/Language';
import styles from '~/styles/business.css?url';
import en from '../../src/locales/en.json';
import hi from '../../src/locales/hi.json';

export const links: Route.LinksFunction = () => [{rel: 'stylesheet', href: styles}];

export const meta: Route.MetaFunction = () => {
  const title = `For Business · ${SITE.name}`;
  const description = 'Alaro is an intelligent camera experience that helps businesses stay connected to their spaces and the moments that matter.';
  return [
    {title},
    {name: 'description', content: description},
    {property: 'og:title', content: title},
    {property: 'og:description', content: description},
  ];
};

export async function loader({context, request}: Route.LoaderArgs) {
  return loadPortedPage(context, request);
}

function moveSectionAfter(html: string, movingId: string, anchorId: string) {
  const sectionBounds = (id: string) => {
    const start = html.indexOf(`id="${id}"`);
    const sectionStart = start < 0 ? -1 : html.lastIndexOf('<section', start);
    const openingEnd = sectionStart < 0 ? -1 : html.indexOf('>', start);
    const closingStart = openingEnd < 0 ? -1 : html.indexOf('</section>', openingEnd);

    if (sectionStart < 0 || openingEnd < 0 || closingStart < 0) {
      throw new Error(`Could not find complete section "${id}" in For Business page markup.`);
    }

    return {start: sectionStart, end: closingStart + '</section>'.length};
  };

  const moving = sectionBounds(movingId);
  const anchor = sectionBounds(anchorId);

  if (moving.start > anchor.start) {
    throw new Error(`Section "${movingId}" must appear before "${anchorId}" to be moved after it.`);
  }

  return (
    html.slice(0, moving.start) +
    html.slice(moving.end, anchor.start) +
    html.slice(anchor.start, anchor.end) +
    '\n\n\n\n' +
    html.slice(moving.start, moving.end) +
    html.slice(anchor.end)
  );
}

const HERO_SCENE_CONTROLS = `
    <div class="bh-scene-alt" aria-hidden="true">
      <div class="bh-alt-face"></div>
      <div class="bh-alt-priya"></div>
      <div class="bh-alt-blocklist"><span><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="6" cy="5" r="2.2"></circle><path d="M2.5 13c.3-2.2 1.5-3.4 3.5-3.4 1 0 1.8.3 2.4.9M10 6l3.5 3.5m0-3.5L10 9.5"></path></svg>Blocklist</span><p>Someone on your blocklist just walked in.</p></div>
      <div class="bh-alt-footage"><span><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="6.8" cy="6.8" r="4.3"></circle><path d="m10 10 3.5 3.5M5 6.8h3.6"></path></svg>Footage Search</span><p>Can you tell me who was at<br>the counter between 2–5 PM?</p></div>
      <div class="bh-alt-answer"><i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.28 9.78L16.9 9.59 16.59 9.48 16.15 9.4 15.6 9.38 15.42 9.32 15.3 9.23 15.18 9.09 15.11 8.92 15.09 8.8 15.08 8.27 14.98 7.83 14.87 7.52 14.68 7.18 14.45 6.86 14.12 6.54 13.75 6.29 13.34 6.1 12.9 5.98 12.44 5.94 11.99 5.98 11.55 6.09 11.13 6.28 10.76 6.54 10.43 6.86 10.18 7.2 11.85 10.77 12.44 10.18 13.71 11.45ZM7.6 14.3L7.98 14.49 8.29 14.6 8.73 14.68 9.28 14.7 9.46 14.76 9.58 14.85 9.7 14.99 9.77 15.16 9.79 15.28 9.8 15.81 9.9 16.25 10.01 16.56 10.2 16.9 10.43 17.22 10.76 17.54 11.13 17.8 11.54 17.98 11.98 18.1 12.44 18.14 12.89 18.1 13.33 17.99 13.75 17.8 14.12 17.54 14.45 17.22 14.7 16.88 13.03 13.31 12.44 13.9 11.17 12.63Z" fill="#fff"/><path d="M9.79 8.82L9.76 8.97 9.69 9.11 9.59 9.23 9.43 9.33 9.25 9.38 8.74 9.4 8.35 9.47 7.92 9.61 7.52 9.83 7.21 10.08 6.94 10.36 6.72 10.68 6.54 11.03 6.4 11.46 6.34 11.91 6.36 12.37 6.41 12.63 6.47 12.87 6.65 13.29 6.9 13.68 7.21 14.01 7.6 14.3 11.17 12.63 10.58 12.04 11.85 10.77 10.18 7.2 9.99 7.58 9.86 7.95 9.8 8.34Z" fill="#fff" fill-opacity=".72"/></svg></i><span>Priya was at the counter between 2–5 PM.</span></div>
    </div>
    <div class="bh-scene-switch bh-dots" role="group" aria-label="Hero slides">
      <button type="button" class="bh-dot" data-bh-scene="default" aria-label="Slide 1 of 2: Attendance" aria-pressed="true"><i></i></button>
      <button type="button" class="bh-dot" data-bh-scene="alternate" aria-label="Slide 2 of 2: Footage search" aria-pressed="false"><i></i></button>
      <span class="bh-dot-active" aria-hidden="true"></span>
    </div>`;

const businessContent = moveSectionAfter(BUSINESS_A
  .replace(/<div class="ua-say">[\s\S]*?<span class="ua-wave">[\s\S]*?<\/span><\/div>/, `<span class="ua-tag" aria-hidden="true"><i></i>Shop door · Today, 9:02 AM</span>
<div class="ua-res" aria-hidden="true">
<div class="ua-think"><i class="ua-tic"><svg viewBox="0 0 24 24"><rect width="24" height="24" rx="9"/><path d="M12.4424 6.10327C12.8174 9.16577 15.3174 11.6658 18.3799 12.0408C15.3174 12.4158 12.8174 14.9158 12.4424 17.9783C12.0674 14.9158 9.56738 12.4158 6.50488 12.0408C9.56738 11.6658 12.0674 9.16577 12.4424 6.10327Z" fill="#fff"/></svg></i><p>Finding the moment…</p></div>
<div class="ua-card"><div class="ua-nh"><i class="ua-ic"><span class="ua-aib"><svg viewBox="0 0 24 24"><path d="M12.4424 6.10327C12.8174 9.16577 15.3174 11.6658 18.3799 12.0408C15.3174 12.4158 12.8174 14.9158 12.4424 17.9783C12.0674 14.9158 9.56738 12.4158 6.50488 12.0408C9.56738 11.6658 12.0674 9.16577 12.4424 6.10327Z" fill="#fff"/></svg></span></i><div><p class="ua-meta"><span>Shop door</span><small>Today, 9:02 AM</small></p><p class="ua-ans">Rajesh opened the shop at 9:02 AM today.</p></div></div><div class="ua-ths"><span class="ua-th"><img src="/images/uc-rajesh.jpg" alt="" decoding="async" style="object-position: 72% 42%"><small>9:02 AM</small></span></div></div>
</div>
<i class="ua-cur" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5.5 3.2v15.6c0 .5.6.8 1 .4l3.7-3.6 2.4 5.6c.2.4.6.5 1 .4l2-.9c.4-.2.5-.6.4-1l-2.4-5.5h5.2c.5 0 .8-.6.4-1L6.5 2.8c-.4-.4-1-.1-1 .4Z"/></svg></i>
<div class="ua-say ua-type"><i class="ua-mic"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg></i><span class="ua-txt" data-q="When did Rajesh open the shop today?" data-q-hi="Rajesh ne aaj dukaan kab kholi?"></span><i class="ua-caret"></i></div>`)
  .replace('<section class="bh" id="top"', '<section class="bh bh-static" id="top"')
  .replace('src="/bz/hero-shop2.webp"', 'src="/bz/bh-slide-is-on.webp"')
  .replace(
    '<div class="bh-box bh-glow" aria-hidden="true"></div>',
    '<div class="bh-box bh-glow" aria-hidden="true"></div>' +
      '<div class="bh-attendance-face" aria-hidden="true"></div>' +
      '<div class="bh-callout bh-callout-attendance" aria-hidden="true"><span class="bh-callout-label"><svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3"></circle><path d="M3.5 19c0-3 2.4-5.5 5.5-5.5s5.5 2.5 5.5 5.5M16 11a3 3 0 1 0-1.6-5.5M16 14c2.6.1 4.5 2.2 4.5 5"></path></svg>Attendance</span><p>Ravi just checked in at 9:20 AM.</p></div>' +
      '<div class="bh-callout bh-callout-footfall" aria-hidden="true"><span class="bh-callout-label">Footfall</span><p>How many customers<br>walked in today?</p></div>' +
      '<div class="bh-footfall-answer" aria-hidden="true"><i class="bh-footfall-icon"><svg viewBox="0 0 24 24"><path d="M17.28 9.78L16.90 9.59 16.59 9.48 16.15 9.40 15.60 9.38 15.42 9.32 15.30 9.23 15.18 9.09 15.11 8.92 15.09 8.80 15.08 8.27 14.98 7.83 14.87 7.52 14.68 7.18 14.45 6.86 14.12 6.54 13.75 6.29 13.34 6.10 12.90 5.98 12.44 5.94 11.99 5.98 11.55 6.09 11.13 6.28 10.76 6.54 10.43 6.86 10.18 7.20 11.85 10.77 12.44 10.18 13.71 11.45ZM7.60 14.30L7.98 14.49 8.29 14.60 8.73 14.68 9.28 14.70 9.46 14.76 9.58 14.85 9.70 14.99 9.77 15.16 9.79 15.28 9.80 15.81 9.90 16.25 10.01 16.56 10.20 16.90 10.43 17.22 10.76 17.54 11.13 17.80 11.54 17.98 11.98 18.10 12.44 18.14 12.89 18.10 13.33 17.99 13.75 17.80 14.12 17.54 14.45 17.22 14.70 16.88 13.03 13.31 12.44 13.90 11.17 12.63Z" fill="#fff"/><path d="M9.79 8.82L9.76 8.97 9.69 9.11 9.59 9.23 9.43 9.33 9.25 9.38 8.74 9.40 8.35 9.47 7.92 9.61 7.52 9.83 7.21 10.08 6.94 10.36 6.72 10.68 6.54 11.03 6.40 11.46 6.34 11.91 6.36 12.37 6.41 12.63 6.47 12.87 6.65 13.29 6.90 13.68 7.21 14.01 7.60 14.30 11.17 12.63 10.58 12.04 11.85 10.77 10.18 7.20 9.99 7.58 9.86 7.95 9.80 8.34ZM14.70 16.88L14.89 16.50 15.00 16.19 15.08 15.75 15.10 15.20 15.16 15.02 15.25 14.90 15.39 14.78 15.56 14.71 15.68 14.69 16.21 14.68 16.65 14.58 16.96 14.47 17.30 14.28 17.67 14.01 17.94 13.72 18.20 13.35 18.38 12.94 18.50 12.50 18.54 12.04 18.50 11.59 18.39 11.15 18.20 10.73 17.94 10.36 17.62 10.03 17.28 9.78 13.71 11.45 14.30 12.04 13.03 13.31Z" fill="#fff" fill-opacity=".72"/></svg></i><span>5 customers walked in today.</span></div>',
  )
  .replace('The camera that makes you<br>a smarter business owner.', 'Become a smarter<br>business owner.')
  .replace('<h2 id="uc-title">Made for the way<br>your shop runs.</h2>', '<h2 id="uc-title">Run your business<br>smarter and safer</h2>')
  .replace('<p>Four ways alaro keeps watch for you, so you can step away from the counter.</p>', '')
  .replace('<h3>Everyday activity</h3><p>Stay aware of what’s happening throughout your business day.</p>', '<h3>Keep a track of your warehouse.</h3><p>Know when a delivery arrived, who received it and when they finished, all in one place. No calls, no waiting, no guessing.</p>')
  .replace('<h2 id="mf-title">More ways alaro<br>fits your day.</h2>', '<h2 id="mf-title">Running your business,<br>now even easier.</h2>')
  .replace('<p>Small things that make keeping an eye on your shop effortless.</p>', '<p>Smart app features that make it easy to keep a watch in your absence.</p>')
  .replace('<h3>Personal updates on your customers.</h3>', '<h3>Your regular customer walks in, and you know.</h3>')
  .replace(
    '<p>Set up your regular customers once, and alaro sends you personal updates about them, from the moment they walk in.</p>',
    '<p>Save your regular customers once. Each time they visit, Alaro lets you know, along with when they last came by.</p>',
  )
  .replace('Save a customer straight from any clip', 'Save from a clip: add a customer from any clip')
  .replace('Notes and tags for each customer', 'Notes and tags: keep your own notes on each customer')
  .replace('An update each time they visit', 'Visit updates: a message every time they come in')
  .replace('<h3>An alarm the moment it matters.</h3>', '<h3>Shop closed.<br>Night alarm on.</h3>')
  .replace(
    '<p>After closing, alaro keeps watch and rings an alarm on your phone if anyone enters the shop.</p>',
    '<p>Set your closing time once. If someone unknown comes in after that, your phone rings loud, with the clip.</p>',
  )
  .replace('Set your closing hours once', 'Closing hours: set once')
  .replace('A loud alarm on your phone', 'Phone alarm: loud enough to wake you')
  .replace('The clip of the moment, instantly', 'Clip: see what happened, right there')
  .replace('Shop · after hours · 2:14 AM', 'After hours · 2:14 AM')
  .replace('Urgent WhatsApp alert sent too', 'A WhatsApp message goes out too.')
  .replace(
    '<p>Add anyone to your blocklist, and alaro alerts you as soon as they step into the store.</p>',
    '<p>Find them in a clip, tap their face and add them to your blocklist. If they come back, you’ll know.</p>',
  )
  .replace('Add a person straight from any clip', 'Add from a clip: one tap to add them')
  .replace('An instant alert when they enter', 'Entry update: as soon as they walk in')
  .replace('The list stays private to you', 'Private list: only you see it')
  .replace('Blocklist alert · Shop door', 'Blocklist · Shop door')
  .replace('data-face=".382,.345,.06"', 'data-face=".18,.38,.06"')
  .replace(
    'Easily Install Anywhere',
    '<span class="in-title-desktop">Easily Install<br>Anywhere</span><span class="in-title-mobile">Easily Install Anywhere</span>',
  )
  .replace(
    'Every hour of your shop, <br>right in your pocket.',
    '11:30 PM looks as clear<br>as 11:30 AM.',
  )
  .replace(
    'From the morning rush to the last customer and the quiet hours after, see your shop live from anywhere, day or night.',
    'With IR night vision, the live view stays sharp after the lights go out.',
  )
  .replace(
    '<span class="sd-time">9:05 AM</span>',
    '<span class="sd-time">9:05 AM</span><div class="sd-night-note" aria-hidden="true"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z"/></svg></i><span><b>IR Night Vision</b><small>Clear even in low light.</small></span></div>',
  )
  .replace(/(<div class="pv2">[\s\S]*?<ul>)[\s\S]*?(<\/ul>)/, `$1${PRIVACY_ITEMS}$2`), 'day-view', 'more')
  .replace(
    '</div>\n</section>\n<section class="hx"',
    `${HERO_SCENE_CONTROLS}\n  </div>\n</section>\n<section class="hx"`,
  );

const CONTENT: PortedContent = {cls: 'biz', name: 'For Business', a: businessContent, b: BUSINESS_B, aBehaviours: BUSINESS_A_BEHAVIOURS, bBehaviours: BUSINESS_B_BEHAVIOURS};

function updateHeroCopy(language: Language) {
  const hero = document.querySelector<HTMLElement>('#top.bh-static');
  if (!hero) throw new Error('Could not find the For Business Hero for language update.');

  const copy = language === 'hi' ? hi.sections.hero.approvedHindiCopy : en.sections.hero.languageCopy;
  const heading = hero.querySelector<HTMLElement>('#hero-title');
  const attendanceLabel = hero.querySelector<HTMLElement>('.bh-callout-attendance .bh-callout-label');
  const attendanceMessage = hero.querySelector<HTMLElement>('.bh-callout-attendance p');
  const footfallLabel = hero.querySelector<HTMLElement>('.bh-callout-footfall .bh-callout-label');
  const footfallMessage = hero.querySelector<HTMLElement>('.bh-callout-footfall p');
  const customerCount = hero.querySelector<HTMLElement>('.bh-footfall-answer span');
  const alternateBlocklistMessage = hero.querySelector<HTMLElement>('.bh-alt-blocklist p');
  const alternateFootageQuestion = hero.querySelector<HTMLElement>('.bh-alt-footage p');
  const alternateFootageAnswer = hero.querySelector<HTMLElement>('.bh-alt-answer span');
  const attendanceLabelText = attendanceLabel && [...attendanceLabel.childNodes].find((node) => node.nodeType === Node.TEXT_NODE);

  if (!heading || !attendanceLabelText || !attendanceMessage || !footfallLabel || !footfallMessage || !customerCount || !alternateBlocklistMessage || !alternateFootageQuestion || !alternateFootageAnswer) {
    throw new Error('Could not find all For Business Hero copy elements for language update.');
  }

  heading.innerHTML = language === 'hi' ? 'Ek smart camera,<br>poori business<br>ki samajh.' : copy.heading;
  attendanceLabelText.nodeValue = copy.attendanceNotification.label;
  attendanceMessage.innerHTML = copy.attendanceNotification.message;
  footfallLabel.textContent = copy.footfallNotification.label;
  footfallMessage.innerHTML = copy.footfallNotification.message;
  customerCount.textContent = copy.customerCountNotification;

  if (language === 'hi') {
    const alternateCopy = hi.sections.hero.approvedHindiCopy.alternateScene;
    alternateBlocklistMessage.textContent = alternateCopy.blocklistMessage;
    alternateFootageQuestion.textContent = alternateCopy.footageQuestion;
    alternateFootageAnswer.textContent = alternateCopy.footageAnswer;
    return;
  }

  const englishBlocklistMessage = en.sections.hero.copy[3];
  const englishQuestionFirstLine = en.sections.hero.copy[5];
  const englishQuestionSecondLine = en.sections.hero.copy[6];
  const englishAnswer = en.sections.hero.copy[7];
  if (!englishBlocklistMessage || !englishQuestionFirstLine || !englishQuestionSecondLine || !englishAnswer) {
    throw new Error('Could not find English alternate Hero slide copy.');
  }
  alternateBlocklistMessage.textContent = englishBlocklistMessage;
  alternateFootageQuestion.replaceChildren(
    document.createTextNode(englishQuestionFirstLine),
    document.createElement('br'),
    document.createTextNode(englishQuestionSecondLine),
  );
  alternateFootageAnswer.textContent = englishAnswer;
}

function updateAskAlaroCopy(language: Language) {
  const heading = document.querySelector<HTMLElement>('#ask h2');
  if (!heading) throw new Error('Could not find the Ask Alaro heading for language update.');
  heading.textContent = language === 'hi' ? hi.sections.askAlaro.copy[1] : en.sections.askAlaro.copy[1];
}

function updateTestimonialsCopy(language: Language) {
  const section = document.querySelector<HTMLElement>('#stories');
  const heading = section?.querySelector<HTMLElement>('#fs-title');
  const cards = section?.querySelectorAll<HTMLButtonElement>('.fs-card');
  const copy = language === 'hi' ? hi.sections.testimonials : en.sections.testimonials;

  if (!heading || !cards || cards.length !== 4 || copy.copy.length !== 17 || copy.accessibleLabels.length !== 4) {
    throw new Error('Could not find all For Business testimonial copy elements for language update.');
  }

  heading.textContent = copy.copy[0];
  cards.forEach((card, index) => {
    const offset = index * 4 + 1;
    const title = card.querySelector<HTMLElement>('.fs-title b');
    const label = card.querySelector<HTMLElement>('.fs-title small');
    const quote = card.querySelector<HTMLElement>('.fs-title q');
    const pill = card.querySelector<HTMLElement>('.fs-pill');
    const titleText = copy.copy[offset];
    const labelText = copy.copy[offset + 1];
    const quoteText = copy.copy[offset + 2];
    const pillText = copy.copy[offset + 3];

    if (!title || !label || !quote || !pill || !titleText || !labelText || !quoteText || !pillText) {
      throw new Error(`Could not find all copy for For Business testimonial ${index + 1}.`);
    }

    title.textContent = titleText;
    label.textContent = labelText;
    quote.textContent = quoteText;
    pill.textContent = pillText;
    card.setAttribute('aria-label', copy.accessibleLabels[index] ?? titleText);
  });
}

function updateAppFeaturesCopy(language: Language) {
  const section = document.querySelector<HTMLElement>('#more');
  const heading = section?.querySelector<HTMLElement>('#mf-title');
  const description = heading?.parentElement?.querySelector<HTMLElement>('p');
  const floatCard = section?.querySelector<HTMLElement>('.mf-float');
  const floatHeading = floatCard?.querySelector<HTMLElement>('.mf-txt h3');
  const floatDescription = floatCard?.querySelector<HTMLElement>('.mf-txt p');
  const alertCard = section?.querySelector<HTMLElement>('.mf-sda');
  const alertHeading = alertCard?.querySelector<HTMLElement>('.mf-txt h3');
  const alertDescription = alertCard?.querySelector<HTMLElement>('.mf-txt p');
  const alerts = alertCard?.querySelectorAll<HTMLElement>('.sda-n');
  const recapCard = section?.querySelector<HTMLElement>('.mf-story');
  const recapHeading = recapCard?.querySelector<HTMLElement>('.mf-txt h3');
  const recapDescription = recapCard?.querySelector<HTMLElement>('.mf-txt p');
  const firstStoryTitle = recapCard?.querySelector<HTMLElement>('figure:first-of-type figcaption b');
  const firstStorySchedule = recapCard?.querySelector<HTMLElement>('figure:first-of-type figcaption small');
  const secondStoryTitle = recapCard?.querySelector<HTMLElement>('figure:nth-of-type(2) figcaption b');
  const secondStorySchedule = recapCard?.querySelector<HTMLElement>('figure:nth-of-type(2) figcaption small');
  const thirdStoryTitle = recapCard?.querySelector<HTMLElement>('figure:nth-of-type(3) figcaption b');
  const thirdStorySchedule = recapCard?.querySelector<HTMLElement>('figure:nth-of-type(3) figcaption small');
  const fourthStoryTitle = recapCard?.querySelector<HTMLElement>('figure:nth-of-type(4) figcaption b');
  const fourthStorySchedule = recapCard?.querySelector<HTMLElement>('figure:nth-of-type(4) figcaption small');
  const privacyCard = section?.querySelector<HTMLElement>('.mf-priv');
  const privacyDescription = privacyCard?.querySelector<HTMLElement>('.mf-txt p');
  const cameraOffLabel = privacyCard?.querySelector<HTMLElement>('.mf-off span');

  if (!section || !heading || !description || !floatCard || !floatHeading || !floatDescription || !alertCard || !alertHeading || !alertDescription || !alerts || alerts.length < 3 || !recapCard || !recapHeading || !recapDescription || !firstStoryTitle || !firstStorySchedule || !secondStoryTitle || !secondStorySchedule || !thirdStoryTitle || !thirdStorySchedule || !fourthStoryTitle || !fourthStorySchedule || !privacyCard || !privacyDescription || !cameraOffLabel) {
    throw new Error('Could not find the App Features heading and description for language update.');
  }

  if (language === 'hi') {
    const copy = hi.sections.appFeatures.approvedHindiCopy;
    const commaIndex = copy.heading.indexOf(',');
    if (commaIndex < 0) throw new Error('Hindi App Features heading is missing its expected line break comma.');
    heading.replaceChildren(
      document.createTextNode(copy.heading.slice(0, commaIndex + 1)),
      document.createElement('br'),
      document.createTextNode(copy.heading.slice(commaIndex + 1).trimStart()),
    );
    description.textContent = copy.description;
    floatHeading.textContent = copy.floatCard.heading;
    floatDescription.textContent = copy.floatCard.description;
    recapHeading.textContent = copy.dailyRecap.heading;
    recapDescription.textContent = copy.dailyRecap.description;
    firstStoryTitle.textContent = copy.dailyRecap.firstStory.title;
    firstStorySchedule.textContent = copy.dailyRecap.firstStory.schedule;
    secondStoryTitle.textContent = copy.dailyRecap.secondStory.title;
    secondStorySchedule.textContent = copy.dailyRecap.secondStory.schedule;
    thirdStoryTitle.textContent = copy.dailyRecap.thirdStory.title;
    thirdStorySchedule.textContent = copy.dailyRecap.thirdStory.schedule;
    fourthStoryTitle.textContent = copy.dailyRecap.fourthStory.title;
    fourthStorySchedule.textContent = copy.dailyRecap.fourthStory.schedule;
    privacyDescription.textContent = copy.privacyMode.description;
    cameraOffLabel.textContent = copy.privacyMode.cameraOff;
    const alertCopy = copy.smartAlerts;
    alertHeading.textContent = alertCopy.heading;
    alertDescription.textContent = alertCopy.description;
    alertCopy.notifications.forEach((notification, index) => {
      const alert = alerts[index];
      const label = alert?.querySelector<HTMLElement>('.sda-meta span');
      const message = alert?.querySelector<HTMLElement>('.sda-ans');
      const detail = alert?.querySelector<HTMLElement>('.sda-sub');
      if (!alert || !label || !message) throw new Error(`Could not find Smart Descriptive Alert ${index + 1} copy elements.`);
      label.textContent = notification.label;
      message.textContent = notification.message;
      if (notification.detail) {
        if (!detail) throw new Error(`Could not find Smart Descriptive Alert ${index + 1} detail.`);
        detail.textContent = notification.detail;
      } else if (detail) {
        detail.textContent = '';
      }
    });
    return;
  }

  const copy = en.sections.appFeatures.copy;
  const englishDescription = copy[2];
  if (!englishDescription) throw new Error('Could not find the English App Features description.');
  heading.innerHTML = `${copy[0]}<br>${copy[1]}`;
  description.textContent = englishDescription;
  const floatCardHeading = copy[26];
  const floatCardDescription = copy[27];
  if (!floatCardHeading || !floatCardDescription) throw new Error('Could not find English Watch on float card copy.');
  floatHeading.textContent = floatCardHeading;
  floatDescription.textContent = floatCardDescription;
  const recapHeadingEnglish = copy[52];
  const recapDescriptionEnglish = copy[53];
  const firstStoryTitleEnglish = copy[44];
  const firstStoryScheduleEnglish = copy[45];
  const secondStoryTitleEnglish = copy[46];
  const secondStoryScheduleEnglish = copy[47];
  const thirdStoryTitleEnglish = copy[48];
  const thirdStoryScheduleEnglish = copy[49];
  const fourthStoryTitleEnglish = copy[50];
  const fourthStoryScheduleEnglish = copy[51];
  if (!recapHeadingEnglish || !recapDescriptionEnglish || !firstStoryTitleEnglish || !firstStoryScheduleEnglish || !secondStoryTitleEnglish || !secondStoryScheduleEnglish || !thirdStoryTitleEnglish || !thirdStoryScheduleEnglish || !fourthStoryTitleEnglish || !fourthStoryScheduleEnglish) {
    throw new Error('Could not find English Daily Recap copy.');
  }
  recapHeading.textContent = recapHeadingEnglish;
  recapDescription.textContent = recapDescriptionEnglish;
  firstStoryTitle.textContent = firstStoryTitleEnglish;
  firstStorySchedule.textContent = firstStoryScheduleEnglish;
  secondStoryTitle.textContent = secondStoryTitleEnglish;
  secondStorySchedule.textContent = secondStoryScheduleEnglish;
  thirdStoryTitle.textContent = thirdStoryTitleEnglish;
  thirdStorySchedule.textContent = thirdStoryScheduleEnglish;
  fourthStoryTitle.textContent = fourthStoryTitleEnglish;
  fourthStorySchedule.textContent = fourthStoryScheduleEnglish;
  const cameraOffEnglish = copy[54];
  const privacyDescriptionEnglish = copy[57];
  if (!cameraOffEnglish || !privacyDescriptionEnglish) throw new Error('Could not find English Privacy mode card copy.');
  privacyDescription.textContent = privacyDescriptionEnglish;
  cameraOffLabel.textContent = cameraOffEnglish;
  const alertHeadingEnglish = copy[42];
  const alertDescriptionEnglish = copy[43];
  if (!alertHeadingEnglish || !alertDescriptionEnglish) throw new Error('Could not find English Smart Descriptive Alerts heading and description.');
  alertHeading.textContent = alertHeadingEnglish;
  alertDescription.textContent = alertDescriptionEnglish;
  const englishAlerts = [
    {label: copy[29], message: copy[31], detail: copy[32]},
    {label: copy[34], message: copy[36], detail: copy[37]},
    {label: copy[38], message: copy[40], detail: copy[41]},
  ];
  englishAlerts.forEach((notification, index) => {
    const alert = alerts[index];
    const label = alert?.querySelector<HTMLElement>('.sda-meta span');
    const message = alert?.querySelector<HTMLElement>('.sda-ans');
    const detail = alert?.querySelector<HTMLElement>('.sda-sub');
    if (!alert || !label || !message || !detail || !notification.label || !notification.message || !notification.detail) {
      throw new Error(`Could not find English Smart Descriptive Alert ${index + 1} copy elements.`);
    }
    label.textContent = notification.label;
    message.textContent = notification.message;
    detail.textContent = notification.detail;
  });
}

function updateLiveViewCopy(language: Language) {
  const section = document.querySelector<HTMLElement>('#day-view');
  const heading = section?.querySelector<HTMLElement>('#sd-title');
  const description = heading?.parentElement?.querySelector<HTMLElement>('p');
  const nightVisionNote = section?.querySelector<HTMLElement>('.sd-night-note');
  const nightVisionHeading = nightVisionNote?.querySelector<HTMLElement>('b');
  const nightVisionDescription = nightVisionNote?.querySelector<HTMLElement>('small');
  const privacyPanel = section?.querySelector<HTMLElement>('.pv2-txt');
  const privacyHeading = privacyPanel?.querySelector<HTMLElement>('h3');
  const privacyDescription = privacyPanel?.querySelector<HTMLElement>('p');
  const privacyFeatures = privacyPanel?.querySelectorAll<HTMLElement>('li b');

  if (!section || !heading || !description || !nightVisionNote || !nightVisionHeading || !nightVisionDescription || !privacyPanel || !privacyHeading || !privacyDescription || !privacyFeatures || privacyFeatures.length < 4) {
    throw new Error('Could not find all Live View and Privacy panel copy elements for language update.');
  }

  if (language === 'hi') {
    const copy = hi.sections.liveView.approvedHindiCopy;
    const commaIndex = copy.heading.indexOf(',');
    if (commaIndex < 0) throw new Error('Hindi Live View heading is missing its expected line break comma.');
    heading.replaceChildren(
      document.createTextNode(copy.heading.slice(0, commaIndex + 1)),
      document.createElement('br'),
      document.createTextNode(copy.heading.slice(commaIndex + 1).trimStart()),
    );
    description.textContent = copy.description;
    nightVisionHeading.textContent = copy.videoOverlay.heading;
    nightVisionDescription.textContent = copy.videoOverlay.description;
    privacyHeading.textContent = copy.privacyPanel.heading;
    privacyDescription.textContent = copy.privacyPanel.description;
    copy.privacyPanel.features.forEach((text, index) => {
      const feature = privacyFeatures[index];
      if (!feature) throw new Error(`Could not find Privacy panel feature ${index + 1}.`);
      feature.textContent = text;
    });
    return;
  }

  const copy = en.sections.liveView.copy;
  const firstHeadingLine = copy[0];
  const secondHeadingLine = copy[1];
  const englishDescription = copy[2];
  const englishOverlayHeading = copy[3];
  const englishOverlayDescription = copy[4];
  const privacyHeadingEnglish = copy[8];
  const privacyDescriptionEnglish = copy[9];
  if (!firstHeadingLine || !secondHeadingLine || !englishDescription || !englishOverlayHeading || !englishOverlayDescription || !privacyHeadingEnglish || !privacyDescriptionEnglish) {
    throw new Error('Could not find English Live View heading and description.');
  }
  heading.innerHTML = `${firstHeadingLine}<br>${secondHeadingLine}`;
  description.textContent = englishDescription;
  nightVisionHeading.textContent = englishOverlayHeading;
  nightVisionDescription.textContent = englishOverlayDescription;
  privacyHeading.textContent = privacyHeadingEnglish;
  privacyDescription.textContent = privacyDescriptionEnglish;
  copy.slice(10, 14).forEach((text, index) => {
    const feature = privacyFeatures[index];
    if (!text || !feature) throw new Error(`Could not find English Privacy panel feature ${index + 1}.`);
    feature.textContent = text;
  });
}

function updateInstallationCopy(language: Language) {
  const section = document.querySelector<HTMLElement>('#install');
  const heading = section?.querySelector<HTMLElement>('#in-title');
  const desktopHeading = heading?.querySelector<HTMLElement>('.in-title-desktop');
  const mobileHeading = heading?.querySelector<HTMLElement>('.in-title-mobile');
  const description = section?.querySelector<HTMLElement>('.in-head p');
  const captions = section?.querySelectorAll<HTMLElement>('.in-tile figcaption');

  if (!section || !heading || !desktopHeading || !mobileHeading || !description || !captions || captions.length < 3) {
    throw new Error('Could not find all Installation section copy elements for language update.');
  }

  if (language === 'hi') {
    const copy = hi.sections.installation.approvedHindiCopy;
    desktopHeading.innerHTML = 'Kahin bhi aasaani<br>se lagayein';
    mobileHeading.textContent = copy.heading;
    description.textContent = copy.description;
    copy.placements.forEach((text, index) => {
      const caption = captions[index];
      if (!caption) throw new Error(`Could not find Installation placement ${index + 1}.`);
      caption.textContent = text;
    });
    return;
  }

  const copy = en.sections.installation.copy;
  const firstHeadingLine = copy[0];
  const secondHeadingLine = copy[1];
  const englishDescription = copy[3];
  if (!firstHeadingLine || !secondHeadingLine || !englishDescription) {
    throw new Error('Could not find English Installation heading and description.');
  }
  desktopHeading.innerHTML = `${firstHeadingLine}<br>${secondHeadingLine}`;
  mobileHeading.textContent = copy[2] ?? `${firstHeadingLine} ${secondHeadingLine}`;
  description.textContent = englishDescription;
  copy.slice(4, 7).forEach((text, index) => {
    const caption = captions[index];
    if (!text || !caption) throw new Error(`Could not find English Installation placement ${index + 1}.`);
    caption.textContent = text;
  });
}

function updateAttendanceCopy(language: Language) {
  const section = document.querySelector<HTMLElement>('#uses');
  const card = section?.querySelector<HTMLElement>('#uc-staff');
  const mainHeading = section?.querySelector<HTMLElement>('#uc-title');
  const cardHeading = card?.querySelector<HTMLElement>('.uc-txt h3');
  const description = card?.querySelector<HTMLElement>('.uc-txt p');
  const bullets = card?.querySelectorAll<HTMLElement>('.uc-txt li span');
  const imageOverlay = card?.querySelector<HTMLElement>('.ms-small');
  const scanStatus = card?.querySelector<HTMLElement>('.ms-count .ms-lbl');
  const videoNotification = card?.querySelector<HTMLElement>('.ms-note');
  const videoStatus = videoNotification?.querySelector<HTMLElement>('.tx');
  const staffSummary = videoNotification?.querySelector<HTMLElement>('.sb');
  const action = videoNotification?.querySelector<HTMLElement>('.ms-btn');

  if (!section || !card || !mainHeading || !cardHeading || !description || !bullets || bullets.length < 3 || !imageOverlay || !scanStatus || !videoStatus || !staffSummary || !action) {
    throw new Error('Could not find all Attendance section copy elements for language update.');
  }

  const setAnimatedWords = (element: HTMLElement, text: string) => {
    const words = [...element.querySelectorAll<HTMLElement>('.msw > span')];
    if (!words.length) {
      element.textContent = text;
      return;
    }

    const tokens = text.split(/\s+/);
    let tokenIndex = 0;
    words.forEach((word, index) => {
      const remainingTokens = tokens.length - tokenIndex;
      const remainingWords = words.length - index;
      const count = Math.ceil(remainingTokens / remainingWords);
      word.textContent = tokens.slice(tokenIndex, tokenIndex + count).join(' ');
      tokenIndex += count;
    });
  };

  if (language === 'hi') {
    const copy = hi.sections.shopMoments.approvedHindiAttendanceCopy;
    const commaIndex = copy.mainHeading.indexOf(',');
    if (commaIndex < 0) throw new Error('Hindi Attendance heading is missing its expected line break comma.');
    mainHeading.replaceChildren(
      document.createTextNode(copy.mainHeading.slice(0, commaIndex + 1)),
      document.createElement('br'),
      document.createTextNode(copy.mainHeading.slice(commaIndex + 1).trimStart()),
    );
    cardHeading.textContent = copy.attendanceCard.heading;
    description.textContent = copy.attendanceCard.description;
    copy.attendanceCard.bullets.forEach((text, index) => {
      const bullet = bullets[index];
      if (!bullet) throw new Error(`Could not find Attendance bullet ${index + 1}.`);
      bullet.textContent = text;
    });
    imageOverlay.textContent = copy.attendanceCard.imageOverlay;
    scanStatus.dataset.label = copy.attendanceCard.scanAnimation.status;
    scanStatus.textContent = copy.attendanceCard.scanAnimation.status;
    setAnimatedWords(videoStatus, copy.attendanceCard.videoNotification.status);
    staffSummary.textContent = copy.attendanceCard.videoNotification.staffSummary;
    action.textContent = copy.attendanceCard.videoNotification.action;
    return;
  }

  const copy = en.sections.shopMoments.copy;
  mainHeading.innerHTML = `${copy[0]}<br>${copy[1]}`;
  cardHeading.innerHTML = `${copy[6]}<br>${copy[7]}`;
  description.textContent = copy[8];
  bullets.forEach((bullet, index) => {
    const text = copy[9 + index];
    if (text === undefined) throw new Error(`Could not find English Attendance bullet ${index + 1}.`);
    bullet.textContent = text;
  });
  imageOverlay.textContent = copy[14];
  scanStatus.dataset.label = copy[12];
  scanStatus.textContent = copy[12];
  setAnimatedWords(videoStatus, copy[18]);
  staffSummary.textContent = copy[19];
  action.textContent = copy[20];
}

function updateCustomersCopy(language: Language) {
  const card = document.querySelector<HTMLElement>('#uc-cust');
  const heading = card?.querySelector<HTMLElement>('.uc-txt h3');
  const description = card?.querySelector<HTMLElement>('.uc-txt p');
  const bullets = card?.querySelectorAll<HTMLElement>('.uc-txt li span');
  const overlay = card?.querySelector<HTMLElement>('.ms-sheet');
  const addCustomer = overlay?.querySelector<HTMLElement>('.ms-sh-h');
  const tags = overlay?.querySelectorAll<HTMLElement>('.ms-tags span');
  const personalUpdates = overlay?.querySelector<HTMLElement>('.ms-tog > span');
  const saved = overlay?.querySelector<HTMLElement>('.ms-saved > span');
  const videoNotification = card?.querySelector<HTMLElement>('.ms-note');
  const arrival = videoNotification?.querySelector<HTMLElement>('.tx');
  const lastVisit = videoNotification?.querySelector<HTMLElement>('.sb');

  if (!card || !heading || !description || !bullets || bullets.length < 3 || !addCustomer || !tags || tags.length < 2 || !personalUpdates || !saved || !arrival || !lastVisit) {
    throw new Error('Could not find all Customers card copy elements for language update.');
  }

  if (language === 'hi') {
    const copy = hi.sections.shopMoments.approvedHindiCustomersCopy;
    heading.textContent = copy.heading;
    description.textContent = copy.description;
    copy.bullets.forEach((text, index) => {
      const bullet = bullets[index];
      if (!bullet) throw new Error(`Could not find Customers bullet ${index + 1}.`);
      bullet.textContent = text;
    });
    addCustomer.textContent = copy.customerOverlay.addCustomer;
    tags[0].textContent = copy.customerOverlay.regularTag;
    tags[1].textContent = copy.customerOverlay.frequencyTag;
    personalUpdates.textContent = copy.customerOverlay.personalUpdates;
    saved.textContent = copy.customerOverlay.saved;
    arrival.dataset.arrivalText = copy.videoNotification.arrival;
    arrival.textContent = copy.videoNotification.arrival;
    lastVisit.textContent = copy.videoNotification.lastVisit;
    return;
  }

  const copy = en.sections.shopMoments.copy;
  heading.textContent = copy[21];
  description.textContent = copy[22];
  bullets.forEach((bullet, index) => {
    const text = copy[23 + index];
    if (text === undefined) throw new Error(`Could not find English Customers bullet ${index + 1}.`);
    bullet.textContent = text;
  });
  addCustomer.textContent = copy[26];
  tags[0].textContent = copy[27];
  tags[1].textContent = copy[28];
  personalUpdates.textContent = copy[29];
  saved.textContent = copy[30];
  arrival.dataset.arrivalText = copy[33];
  arrival.textContent = copy[33];
  lastVisit.textContent = copy[34];
}

function updateNightAlarmCopy(language: Language) {
  const card = document.querySelector<HTMLElement>('#uc-alarm');
  const heading = card?.querySelector<HTMLElement>('.uc-txt h3');
  const description = card?.querySelector<HTMLElement>('.uc-txt p');
  const bullets = card?.querySelectorAll<HTMLElement>('.uc-txt li span');
  const clockLabel = card?.querySelector<HTMLElement>('.ms-type .ms-small > span');
  const alertMessage = card?.querySelector<HTMLElement>('.ms-alarm .ms-al-h');
  const afterHours = card?.querySelector<HTMLElement>('.ms-alarm .ms-al-s');
  const alertButtons = card?.querySelectorAll<HTMLElement>('.ms-alarm .ms-al-b .ms-btn');
  const whatsAppNotice = card?.querySelector<HTMLElement>('.ms-alarm .ms-al-wa > span');
  const alarmState = card?.querySelector<HTMLElement>('.ms-arm .ms-lbl');

  if (!card || !heading || !description || !bullets || bullets.length < 3 || !clockLabel || !alertMessage || !afterHours || !alertButtons || alertButtons.length < 2 || !whatsAppNotice || !alarmState) {
    throw new Error('Could not find all Night alarm card copy elements for language update.');
  }

  if (language === 'hi') {
    const copy = hi.sections.shopMoments.approvedHindiNightAlarmCopy;
    const commaIndex = copy.heading.indexOf(',');
    if (commaIndex < 0) throw new Error('Hindi Night alarm heading is missing its expected line break comma.');
    heading.replaceChildren(
      document.createTextNode(copy.heading.slice(0, commaIndex + 1)),
      document.createElement('br'),
      document.createTextNode(copy.heading.slice(commaIndex + 1).trimStart()),
    );
    description.textContent = copy.description;
    copy.bullets.forEach((text, index) => {
      const bullet = bullets[index];
      if (!bullet) throw new Error(`Could not find Night alarm bullet ${index + 1}.`);
      bullet.textContent = text;
    });
    clockLabel.textContent = copy.clockOverlay;
    alertMessage.textContent = copy.videoAlert.message;
    afterHours.textContent = copy.videoAlert.afterHours;
    alertButtons[0].textContent = copy.videoAlert.soundButton;
    alertButtons[1].textContent = copy.videoAlert.liveButton;
    whatsAppNotice.textContent = copy.videoAlert.whatsAppNotice;
    alarmState.dataset.alarmSetText = copy.videoAlert.alarmSet;
    alarmState.textContent = copy.videoAlert.alarmSet;
    return;
  }

  const copy = en.sections.shopMoments.copy;
  heading.innerHTML = `${copy[35]}<br>${copy[36]}`;
  description.textContent = copy[37];
  bullets.forEach((bullet, index) => {
    const text = copy[38 + index];
    if (text === undefined) throw new Error(`Could not find English Night alarm bullet ${index + 1}.`);
    bullet.textContent = text;
  });
  clockLabel.textContent = copy[42];
  alertMessage.textContent = copy[47];
  afterHours.textContent = copy[48];
  alertButtons[0].textContent = copy[49];
  alertButtons[1].textContent = copy[50];
  whatsAppNotice.textContent = copy[51];
  alarmState.dataset.alarmSetText = copy[41];
  alarmState.textContent = copy[41];
}

function updateWarehouseCopy(language: Language) {
  const section = document.querySelector<HTMLElement>('#one-view');
  const cards = section?.querySelectorAll<HTMLElement>('.ov-card');
  const card = cards?.[2];
  const heading = card?.querySelector<HTMLElement>('.ov-txt h3');
  const description = card?.querySelector<HTMLElement>('.ov-txt p');
  if (!heading || !description) throw new Error('Could not find the warehouse card copy elements.');

  if (language === 'hi') {
    heading.textContent = 'Apne godown ko nazar mein rakhein.';
    description.textContent = 'Jaanein ki delivery kab aayi, kisne receive ki aur kab kaam khatam hua, sab ek jagah. Na calls, na intezar, na guesswork.';
  } else {
    heading.textContent = 'Keep a track of your warehouse.';
    description.textContent = 'Know when a delivery arrived, who received it and when they finished, all in one place. No calls, no waiting, no guessing.';
  }
}

function updateBlocklistCopy(language: Language) {
  const card = document.querySelector<HTMLElement>('#uc-block');
  const heading = card?.querySelector<HTMLElement>('.uc-txt h3');
  const description = card?.querySelector<HTMLElement>('.uc-txt p');
  const bullets = card?.querySelectorAll<HTMLElement>('.uc-txt li span');
  const peopleCount = card?.querySelector<HTMLElement>('.ms-list .ms-l-h b');
  const rowLabels = card?.querySelectorAll<HTMLElement>('.ms-list .ms-row b');
  const alertMessage = card?.querySelector<HTMLElement>('.ms-note .tx');
  const alertAction = card?.querySelector<HTMLElement>('.ms-note .ms-btn');

  if (!card || !heading || !description || !bullets || bullets.length < 3 || !peopleCount || !rowLabels || rowLabels.length < 3 || !alertMessage || !alertAction) {
    throw new Error('Could not find all Blocklist card copy elements for language update.');
  }

  if (language === 'hi') {
    const copy = hi.sections.shopMoments.approvedHindiBlocklistCopy;
    heading.textContent = copy.heading;
    description.textContent = copy.description;
    copy.bullets.forEach((text, index) => {
      const bullet = bullets[index];
      if (!bullet) throw new Error(`Could not find Blocklist bullet ${index + 1}.`);
      bullet.textContent = text;
    });
    peopleCount.textContent = copy.peopleCount;
    rowLabels.forEach((label) => {
      label.textContent = copy.addedFromClip;
    });
    alertMessage.textContent = copy.videoAlert.message;
    alertAction.textContent = copy.videoAlert.action;
    return;
  }

  const copy = en.sections.shopMoments.copy;
  heading.textContent = copy[52];
  description.textContent = copy[53];
  bullets.forEach((bullet, index) => {
    const text = copy[54 + index];
    if (text === undefined) throw new Error(`Could not find English Blocklist bullet ${index + 1}.`);
    bullet.textContent = text;
  });
  peopleCount.textContent = copy[58];
  rowLabels.forEach((label) => {
    label.textContent = copy[59];
  });
  alertMessage.textContent = copy[67];
  alertAction.textContent = copy[68];
}

export default function Page() {
  const {product, faq} = useLoaderData<typeof loader>();
  const {language} = useLanguage();
  const faqCopy = language === 'hi' ? hi.businessFaq : en.businessFaq;

  useEffect(() => {
    updateHeroCopy(language);
    updateAskAlaroCopy(language);
    updateTestimonialsCopy(language);
    updateAppFeaturesCopy(language);
    updateLiveViewCopy(language);
    updateInstallationCopy(language);
    updateAttendanceCopy(language);
    updateWarehouseCopy(language);
    updateCustomersCopy(language);
    updateNightAlarmCopy(language);
    updateBlocklistCopy(language);
  }, [language]);

  return (
    <>
      <PortedPage content={CONTENT} product={product} faq={faq} faqCopy={faqCopy} buyLabel="Pre-order" bundleSelector beforeFaq={<Plans variant="business" />} />
      <V2Bar product={product} showAtTopAfterScroll />
    </>
  );
}
