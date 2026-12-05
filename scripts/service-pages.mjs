import { readFile } from 'node:fs/promises';

const guides = JSON.parse(await readFile(new URL('../data/service-guides.json', import.meta.url), 'utf8'));
const esc = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const bi = (pair, tag = 'span') => `<${tag} lang="en">${esc(pair[0])}</${tag}><${tag} lang="te">${esc(pair[1])}</${tag}>`;
const icons = {
  licence: '<rect x="3" y="5" width="22" height="18" rx="3"/><circle cx="10" cy="12" r="2"/><path d="M7 19c0-4 6-4 6 0m4-8h5m-5 5h5"/>',
  vehicle: '<path d="m5 13 3-7h12l3 7M4 13h20v9H4zM7 22v3m14-3v3M8 17h2m8 0h2"/>',
  pan: '<rect x="3" y="5" width="22" height="18" rx="3"/><path d="M3 10h22M7 15h6m-6 4h4m6-3h4"/>',
  passport: '<rect x="5" y="3" width="18" height="23" rx="2"/><circle cx="14" cy="13" r="6"/><path d="M8 13h12M14 7c-4 4-4 8 0 12 4-4 4-8 0-12m-3 16h6"/>',
  travel: '<path d="m3 15 9-3 6-8 3 1-3 8 7 4-1 2-9-1-5 7-2-1 2-8-7 1z"/>',
};
const icon = name => `<svg viewBox="0 0 28 28" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
const aliases = { 'driving-licence': 'license learner sarathi rto dl ll', 'vehicle-registration': 'car bike rc rto dealer', 'pan-card': 'income tax permanent account number identity', passport: 'travel identity renewal reissue psk', visas: 'travel visa embassy consulate tourism work study' };
const language = `<div class="language" role="group" aria-label="Language / భాష"><button type="button" data-guide-language="en" lang="en" aria-pressed="true">English</button><button type="button" data-guide-language="te" lang="te" aria-pressed="false">తెలుగు</button></div>`;
const labels = {
  route: ['Choose the right route', 'సరైన సేవను ఎంచుకోండి'],
  eligibility: ['Before you start', 'ప్రారంభించే ముందు'],
  documents: ['Your document checklist', 'మీ పత్రాల జాబితా'],
  steps: ['Follow the steps', 'పాటించాల్సిన దశలు'],
  fees: ['Fees & payment', 'రుసుములు, చెల్లింపు'],
  tracking: ['Track it & get help', 'స్థితి, సహాయం'],
  sources: ['Official sources', 'అధికారిక మూలాలు'],
};

export function serviceCards() {
  return `<section id="everyday-services" class="guide-group everyday-group" data-guide-group aria-labelledby="everyday-title"><h3 id="everyday-title">${bi(['Everyday essentials', 'రోజువారీ అవసరాలు'])}</h3><div class="service-card-grid">${guides.map(g => `<a class="service-card" href="${g.slug}.html" data-service-entry data-service-category="${g.category}" data-search="${esc([...g.title, ...g.summary, g.slug, aliases[g.slug]].join(' '))}"><span class="service-icon">${icon(g.icon)}</span><strong>${bi(g.title)}</strong><span class="service-description">${bi(g.summary)}</span><span class="service-card-action">${bi(['Read the guide', 'గైడ్ చదవండి'])} <span aria-hidden="true">↗</span></span></a>`).join('')}</div></section>`;
}

function section(id, inner) {
  return `<section class="journey-section" id="${id}" aria-labelledby="heading-${id}"><h2 id="heading-${id}">${bi(labels[id])}</h2>${inner}</section>`;
}

export function servicePages() {
  return guides.map(g => {
    const toc = Object.entries(labels).map(([id, text]) => `<a href="#${id}">${bi(text)}</a>`).join('');
    const documents = g.documents.map((pair, i) => `<label class="check-item"><input type="checkbox" data-document-check><span>${bi(pair)}</span></label>`).join('');
    const body = section('route', `<div class="route-options">${g.routes.map(pair => `<p>${bi(pair)}</p>`).join('')}</div>`)
      + section('eligibility', `<p>${bi(g.eligibility)}</p>`)
      + section('documents', `<p class="check-hint">${bi(['Tick items as you prepare. Your selections stay only on this page until you leave.', 'సిద్ధం చేసుకుంటూ టిక్ పెట్టండి. మీరు ఈ పేజీ నుంచి వెళ్లే వరకు మాత్రమే ఈ ఎంపికలు ఉంటాయి.'])}</p><div class="checklist">${documents}</div><p class="check-count" role="status" data-check-count></p>`)
      + section('steps', `<ol class="journey-steps">${g.steps.map(pair => `<li>${bi(pair)}</li>`).join('')}</ol>`)
      + section('fees', `<p>${bi(g.fees)}</p>`)
      + section('tracking', `<p>${bi(g.tracking)}</p>`)
      + section('sources', `<p class="source-date">${bi(['Sources reviewed 5 December 2026. Requirements can change; confirm your case on the official portal.', 'మూలాలను 5 డిసెంబర్ 2026న పరిశీలించాం. నిబంధనలు మారవచ్చు; మీ కేసును అధికారిక పోర్టల్‌లో నిర్ధారించుకోండి.'])}</p><ul class="source-links">${g.sources.map(([label, url]) => `<li><a href="${esc(url)}" rel="noopener noreferrer">${esc(label)} ↗</a><small>${esc(new URL(url).hostname)}</small></li>`).join('')}</ul>`);
    return [g.slug + '.html', `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#173c37"><meta name="description" content="${esc(g.summary[0])} A practical English and Telugu guide from Hyderabad Everyday, with official sources and document checklists."><meta property="og:title" content="${esc(g.title[0])} | Hyderabad Everyday"><meta property="og:description" content="${esc(g.summary[0])}"><meta property="og:type" content="article"><meta property="og:site_name" content="Hyderabad Everyday"><title>${esc(g.title[0])} | Hyderabad Everyday</title><link rel="icon" href="images/everyday.svg" type="image/svg+xml"><link rel="stylesheet" href="raven.css"><link rel="stylesheet" href="citizen-guide.css"><link rel="stylesheet" href="site-header.css"><link rel="stylesheet" href="everyday.css"><script defer src="site-navigation.js"></script><script defer src="service-guide.js"></script></head>
<body class="everyday-site guide-page"><a class="skip-link" href="#main">${bi(['Skip to content', 'ప్రధాన విషయానికి వెళ్లండి'])}</a><!-- site-header -->
<main id="main"><div class="wide guide-top"><nav class="breadcrumbs" aria-label="Breadcrumb"><a href="index.html">${bi(['Home', 'హోమ్'])}</a><span aria-hidden="true">/</span><a href="index.html#guides">${bi(['Services', 'సేవలు'])}</a><span aria-hidden="true">/</span><span aria-current="page">${bi(g.title)}</span></nav><div class="guide-heading-row"><div><p class="eyebrow">${bi(g.scope)}</p><h1>${bi(g.title)}</h1><p class="guide-lead">${bi(g.summary)}</p></div>${language}</div><p class="guide-independent">${bi(['An independent guide. Apply, pay and book only through the official services linked below.', 'ఇది స్వతంత్ర మార్గదర్శిని. కింద ఇచ్చిన అధికారిక సేవలలోనే దరఖాస్తు, చెల్లింపు, బుకింగ్ చేయండి.'])}</p></div>
<div class="wide journey-layout"><aside class="journey-aside"><p class="eyebrow">${bi(['IN THIS GUIDE', 'ఈ గైడ్‌లో'])}</p><nav aria-label="Guide contents">${toc}</nav><a class="official-button" href="${esc(g.apply)}">${bi(g.applyLabel)} <span aria-hidden="true">↗</span></a><small>${esc(new URL(g.apply).hostname)}</small><button type="button" class="print-guide">${bi(['Print this guide', 'గైడ్ ముద్రించండి'])}</button></aside><article class="journey-content">${body}<div class="journey-bottom"><a href="index.html#guides">← ${bi(['Explore all services', 'అన్ని సేవలు చూడండి'])}</a><a href="contact.html">${bi(['Suggest a correction', 'సవరణ సూచించండి'])} ↗</a></div></article></div></main>
<footer class="everyday-footer wide"><strong>Hyderabad Everyday</strong><p>${bi(['City services, made clearer. Independent, free and linked to official sources.', 'పౌర సేవలపై స్పష్టమైన సమాచారం. స్వతంత్రంగా, ఉచితంగా, అధికారిక మూలాలతో.'])}</p><a href="data-sources.html">${bi(['Sources & coverage', 'మూలాలు, పరిధి'])}</a></footer></body></html>`];
  });
}
