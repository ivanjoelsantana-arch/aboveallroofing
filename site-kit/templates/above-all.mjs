// Above All Roofing & Exteriors: page template. Copy lives in site.config.mjs, styles in above-all.css,
// behaviour in above-all.client.js. The kit engine (engine/) is used as is.

const esc = s => String(s).replace(/&(?!\w+;|#)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const curl = s => s.replace(/(\w)'(\w)/g, '$1’$2').replace(/'/g, '’');

const PEAK = '<svg class="pk" viewBox="0 0 34 16" aria-hidden="true"><path d="M1.5 14.5 17 2l15.5 12.5"/></svg>';
const STARS = '<span class="stars" role="img" aria-label="5 out of 5 stars">' + '<svg viewBox="0 0 20 19" aria-hidden="true"><path d="M10 .8l2.8 5.900 6.400.8-4.700 4.400 1.200 6.400L10 15.100l-5.700 3.200 1.200-6.400L.8 7.500l6.400-.8z"/></svg>'.repeat(5) + '</span>';
const GOOGLE = '<svg class="goog" viewBox="0 0 48 48" role="img" aria-label="Google"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';
export const MARK = 'M162 0H259L421 333 372 432 235 397 231 305 321 327 210.5 99 100 327 190 305 187 397 50 432 0 333Z';
export const DOOR = 'M210.5 99 321 327 231 305 235 397 187 397 190 305 100 327Z';

// verbatim quote -> html: [...] is a cut, {phrase} gets the chalk line
const q = t => curl(esc(t)).replace(/\[\.\.\.\]/g, '<span class="cut">[…]</span>').replace(/\{/g, '<span class="mk">').replace(/\}/g, '</span>');

const voice = (r, cls = '') => `<figure class="voice ${cls}" data-reveal>
  <blockquote><p>“${q(r.t)}”</p></blockquote>
  <figcaption><b>${esc(r.n)}</b><span class="gr">${STARS}${GOOGLE}Google review</span></figcaption>
</figure>`;
const voices = (w, cls = '') => `<div class="voices ${cls}">${voice(w.reviews[0], 'v-a')}${voice(w.reviews[1], 'v-b')}</div>`;

const head = (w, i, cls = '') => `<header class="w-head ${cls}" data-reveal>
  <p class="w-no">${PEAK}Worry ${i + 1}</p>
  <h3 class="w-q">“${curl(w.q)}”</h3>
  <p class="w-a">${w.a}</p>
</header>`;
const paras = (w, cls = '') => `<div class="w-copy ${cls}" data-reveal>${w.p.map(p => `<p>${p}</p>`).join('')}</div>`;

const video = (name, w, h, label, extra = '') => `<video ${extra} src="assets/video/${name}.mp4" poster="assets/video/${name}.webp" width="${w}" height="${h}" muted playsinline preload="none" aria-label="${label}"></video>`;

export default function render(c) {
  const W = c.worries;
  const [w1, w2, w3, w4, w5, w6, w7, w8] = W;
  const year = new Date().getFullYear();
  const ld = {
    '@context': 'https://schema.org', '@type': 'RoofingContractor', name: 'Above All Roofing & Exteriors Inc.',
    telephone: c.tel, url: 'https://aboveall.net/', areaServed: 'Winnipeg, Manitoba', hasMap: c.maps,
    address: { '@type': 'PostalAddress', streetAddress: c.address.line, addressLocality: 'Winnipeg', addressRegion: 'MB', postalCode: c.address.post, addressCountry: 'CA' },
    geo: { '@type': 'GeoCoordinates', latitude: 49.89862, longitude: -97.1014299 },
    openingHours: 'Mo-Fr 08:00-16:00', sameAs: c.social.map(s => s[1]),
  };

  return `<!doctype html>
<html lang="en-CA" class="loading">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(c.title)}</title>
<meta name="description" content="${esc(c.description)}">
<meta name="theme-color" content="#0d1f33">
<meta property="og:title" content="${esc(c.title)}">
<meta property="og:description" content="${esc(c.description)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${esc(c.siteUrl)}/">
<meta property="og:image" content="${esc(c.siteUrl)}/assets/brand/share.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" href="assets/brand/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Mona+Sans:wdth,wght@75..125,200..900&family=Newsreader:ital,opsz,wght@0,6..72,300..500;1,6..72,300..500&display=swap">
<link rel="preload" as="image" href="assets/photos/hero.webp" fetchpriority="high">
<link rel="preload" as="image" href="assets/photos/hero-fg.webp">
<script>if(matchMedia("(any-pointer:coarse)").matches)document.documentElement.classList.add("touch")</script>
<link rel="stylesheet" href="_shared/premium2.css">
<link rel="stylesheet" href="above-all.css">
<noscript><style>.ld,.mbar{display:none!important}[data-reveal]{opacity:1!important;transform:none!important}html.loading{overflow:auto!important}.hero-h1,.hero-in>*{opacity:1!important;transform:none!important}</style></noscript>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body>

<div class="ld" id="ld" role="status" aria-label="Loading Above All Roofing and Exteriors">
  <svg class="ld-svg" aria-hidden="true">
    <defs>
      <clipPath id="ldClip"><path d="${MARK}"/></clipPath>
    </defs>
    <g id="ldCam">
      <path id="ldWall" fill-rule="evenodd" d="M-9000 -9000H9000V9000H-9000Z ${DOOR}"/>
      <path id="ldDoor" d="${DOOR}"/>
      <g id="ldTiles" clip-path="url(#ldClip)"></g>
      <path id="ldSolid" d="${MARK}"/>
      <path id="ldLine" d="${MARK}" pathLength="1"/>
      <path id="ldL" class="ld-chalk"/><path id="ldR" class="ld-chalk"/>
    </g>
  </svg>
  <canvas class="ld-dust" aria-hidden="true"></canvas>
  <div class="ld-word" aria-hidden="true">
    <span class="ld-w"><img src="assets/brand/word-reversed.png" alt=""></span>
    <span class="ld-t"><img src="assets/brand/tagline-reversed.png" alt=""></span>
  </div>
  <button class="ld-skip" type="button">Skip</button>
</div>

<a class="skip" href="#worries">Skip to the 8 worries</a>

<header class="bar" id="bar">
  <a class="bar-logo" href="#top" aria-label="Above All Roofing and Exteriors, back to top"><img src="assets/brand/logo.png" alt="Above All Roofing &amp; Exteriors" width="900" height="172"></a>
  <nav aria-label="Main">
    <a href="#worries">Your 8 worries</a>
    <a href="#services">Services</a>
    <a href="#reviews">Reviews</a>
    <a href="#visit">Find us</a>
  </nav>
  <a class="bar-tel" href="tel:${c.tel}">${c.phone}</a>
  <a class="btn btn-s" href="#quote" data-magnetic>${c.hero.cta}</a>
</header>

<main id="top">

<section class="hero" id="hero" data-p="pin0">
  <div class="hero-box hero-sky"><img src="assets/photos/hero.webp" alt="An Above All roofer bent over a steep Winnipeg roof with the sun behind them" width="2280" height="1520" fetchpriority="high"></div>
  <h1 class="hero-h1">${c.hero.h1}</h1>
  <div class="hero-box hero-roof" aria-hidden="true"><img src="assets/photos/hero-fg.webp" alt="" width="2280" height="1520"></div>
  <div class="hero-in">
    <p class="hero-sub">${c.hero.sub}</p>
    <div class="hero-cta">
      <a class="btn" href="#quote" data-magnetic>${c.hero.cta}</a>
      <a class="lnk" href="#worries">${c.hero.cta2}</a>
    </div>
  </div>
  <p class="hero-proof"><b>${c.rating}</b>${STARS.replace('class="stars"', 'class="stars part"').replace('5 out of 5', `${c.rating} out of 5`)}${GOOGLE}<span>${c.reviewCount} Google reviews</span></p>
</section>

<section class="letter night" id="letter">
  <svg class="letter-chalk" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true" data-p="in"><path pathLength="1" d="M-20 860 720 60 1460 860"/></svg>
  <div class="wrap letter-g">
    <h2 class="letter-h" data-reveal>${c.letter.h}</h2>
    <div class="letter-p">${c.letter.p.map(p => `<p class="lit">${p}</p>`).join('')}</div>
  </div>
</section>

<section class="index night" id="worries">
  <div class="wrap">
    <h2 class="index-h" data-reveal>${c.worriesHead.h} <em>${c.worriesHead.s}</em></h2>
    <ol class="index-l">
      ${W.map((w, i) => `<li data-reveal style="--d:${(i % 4) * 60}ms"><a href="#${w.id}"><i>${i + 1}</i><span>${curl(w.q)}</span></a></li>`).join('\n      ')}
    </ol>
  </div>
  <div class="gable" aria-hidden="true"></div>
</section>

<section class="w w1" id="${w1.id}">
  <div class="wrap w1-top">${head(w1, 0)}${paras(w1)}</div>
  <div class="w1-film" data-p="in">${video('truck', 1280, 720, 'An Above All truck pulls up in front of a house while a family waves from the porch', 'data-once')}</div>
  <div class="wrap">
    <ol class="relay" data-p="in">
      ${w1.relay.map((r, i) => `<li style="--i:${i}"><b>${r[0]}</b><span>${r[1]}</span></li>`).join('\n      ')}
    </ol>
    ${voices(w1)}
  </div>
</section>

<section class="w w2">
  <div class="w2-photo" data-p="through">
    <img src="assets/photos/deck-open.webp" alt="An Above All crew with the old boards opened up on a roof, checking the wood underneath" width="1900" height="1268" loading="lazy" decoding="async">
    <svg viewBox="0 0 1900 1268" aria-hidden="true"><path class="ring" pathLength="1" d="M905 610C1010 520 1260 470 1500 470c260 0 350 70 330 150-24 96-250 150-480 172-250 24-480 10-500-70-10-50 40-120 160-160"/></svg>
    <p class="w2-tag">Nobody can quote this part from the driveway.</p>
  </div>
  <div class="wrap w2-g" id="${w2.id}">
    ${head(w2, 1)}
    ${paras(w2)}
    <figure class="w2-new" data-p="in"><img src="assets/photos/deck-new.webp" alt="Three crew members fitting new sheathing over the old deck" width="1426" height="950" loading="lazy" decoding="async"><figcaption>New sheathing going on. You approve the price before we get to this part.</figcaption></figure>
    ${voices(w2, 'stack')}
  </div>
</section>

<section class="w w3" id="${w3.id}">
  <div class="wrap w3-top">${head(w3, 2)}${paras(w3)}</div>
  <div class="yard" id="yard" data-p="pin">
    <div class="yard-pin">
      <img class="yard-lawn" src="assets/photos/lawn.webp" alt="A Winnipeg home with a clean front lawn, re-roofed by Above All" width="1920" height="1280" loading="lazy" decoding="async">
      <div class="yard-end"><h4>${w3.yard.h}</h4><p>${w3.yard.p}</p></div>
      ${w3.yard.clips.map((k, i) => `<figure class="cover" style="--i:${i}">${video(k[0], 1080, 1180, k[2], 'loop')}<figcaption>${k[1]}</figcaption></figure>`).join('\n      ')}
    </div>
  </div>
  <div class="wrap">${voices(w3)}</div>
</section>

<section class="w w4 night" id="${w4.id}">
  <div class="climb" id="climb" data-p="pin">
    <div class="climb-pin">
      <div class="shot s1"><div class="box" style="--r:1.5"><img src="assets/photos/rise-1.webp" alt="A stone house seen from the driveway. Only the edge of the roof is visible." width="1920" height="1280" loading="lazy" decoding="async"></div></div>
      <div class="shot s2"><div class="box" style="--r:1.3333"><img src="assets/photos/rise-2.webp" alt="The same house from ridge height, showing the hips, ridge cap and vents" width="1920" height="1440" loading="lazy" decoding="async">
        <span class="pin" style="left:51.5%;top:39%">Hip and ridge caps</span><span class="pin" style="left:27%;top:62%">Courses that run straight</span></div></div>
      <div class="shot s3"><div class="box" style="--r:1.3333"><img src="assets/photos/rise-3.webp" alt="The whole finished roof seen from directly above" width="1920" height="1440" loading="lazy" decoding="async">
        <span class="pin" style="left:34%;top:43%">Valleys, where most leaks begin</span><span class="pin" style="left:76%;top:46%">Every vent accounted for</span></div></div>
      <div class="climb-shade"></div>
      <div class="climb-head">${head(w4, 3)}</div>
      <ol class="climb-cap">${w4.stages.map((s, i) => `<li data-s="${i + 1}"><b>${s[0]}</b><span>${s[1]}</span></li>`).join('')}</ol>
      <div class="ladder" aria-hidden="true"><i></i></div>
    </div>
  </div>
  <div class="wrap w4-g">${paras(w4)}${voices(w4, 'stack')}</div>
</section>

<section class="w w5" id="${w5.id}">
  <div class="wrap">
    <div class="w5-top">${head(w5, 4)}${paras(w5)}</div>
    <div class="tl" data-p="in" style="--max:${w5.timeline.max}">
      <div class="tl-row tl-paper"><h4>What the paper covers</h4>
        ${w5.timeline.paper.map(p => `<div class="tl-bar" style="--y:${p[0]}"><b>${p[1]}</b><span>${p[2]}</span></div>`).join('')}
      </div>
      <div class="tl-row tl-real"><h4>What really happened</h4>
        <div class="tl-axis"><i></i>
          ${w5.timeline.people.map(p => `<div class="tl-pt" style="--y:${p[0]}"><b>${p[1]}</b><span>${p[2]}</span></div>`).join('')}
          <div class="tl-pt tl-now" style="--y:${w5.timeline.max}"><b>${w5.timeline.now[0]}</b><span>${w5.timeline.now[1]}</span></div>
        </div>
      </div>
    </div>
    <p class="fine" data-reveal>${w5.fine}</p>
    ${voices(w5)}
  </div>
</section>

<section class="w w6" id="${w6.id}">
  <div class="wrap w6-g">
    <figure class="w6-film" data-reveal>${video('underlay', 900, 984, 'A roofer rolls synthetic underlayment across a bare roof deck', 'loop')}</figure>
    <div class="w6-c">${head(w6, 5)}${paras(w6)}</div>
  </div>
  <div class="day" data-p="in">
    ${[0, 2].map(k => `<div class="day-g">
      ${w6.strip.slice(k, k + 2).map((d, i) => `<figure style="--i:${k + i}"><div><img src="assets/photos/${d[1]}.webp" alt="${d[2]}" width="840" height="1016" loading="lazy" decoding="async"></div><figcaption>${d[0]}</figcaption></figure>`).join('')}
      <p class="day-key">${k ? 'Covered' : 'Open: a few hours to a day'}</p>
    </div>`).join('\n    ')}
  </div>
  <div class="wrap">${voices(w6)}</div>
</section>

<section class="w w7" id="${w7.id}">
  <div class="wrap">
    <header class="w7-head" data-p="in">
      <p class="w-no">${PEAK}Worry 7</p>
      <h3 class="w-q">“${curl(w7.q)}”</h3>
      <p class="w7-a">${w7.a}</p>
    </header>
    <div class="w7-g">
      ${paras(w7)}
      <figure class="crew"><div class="crew-r">${[1, 2, 3, 4].map(n => `<img src="assets/photos/crew-${n}.webp" alt="Above All crew member on the job" width="800" height="1000" loading="lazy" decoding="async" data-reveal style="--d:${n * 80}ms">`).join('')}</div><figcaption>${w7.crewCap}</figcaption></figure>
    </div>
    ${voices(w7)}
    <div class="ask">
      <div class="ask-h" data-reveal><h4>${w7.askHead}</h4><button type="button" class="lnk" id="askCopy">Copy the questions</button></div>
      <ol>${w7.ask.map(a => `<li data-reveal><b>${a[0]}</b><span>${a[1]}</span></li>`).join('')}</ol>
    </div>
  </div>
</section>

<section class="w w8 night" id="${w8.id}">
  <canvas class="snow" aria-hidden="true"></canvas>
  <div class="wrap w8-top">${head(w8, 7)}${paras(w8)}</div>
  <div class="stack3" id="stack3" data-p="pin">
    <div class="stack-pin">
      <ol class="stack-l">${w8.layers.map((l, i) => `<li style="--i:${i}"><b>${l[0]}</b><span>${l[1]}</span></li>`).join('')}</ol>
      <div class="stack-v">${w8.layers.map((l, i) => `<div class="ly" style="z-index:${i}"><div>${video('layer-' + (i + 1), 1080, 1180, l[2], 'loop data-manual')}</div></div>`).join('')}</div>
    </div>
  </div>
  <div class="wrap">${voices(w8)}</div>
</section>

<section class="creds">
  <div class="wrap creds-g">
    <h2 data-reveal>${c.creds.h}</h2>
    <ul>${c.creds.list.map(b => `<li data-reveal><img src="assets/brand/${b[0]}" alt="${esc(b[1])}" loading="lazy" decoding="async"><span>${esc(b[1])}</span></li>`).join('')}</ul>
  </div>
</section>

<section class="svc" id="services">
  <div class="wrap">
    <h2 class="sec-h" data-reveal>${c.services.h}</h2>
    <div class="svc-g">
      <ul class="svc-l">${c.services.rows.map((s, i) => `<li><a href="#quote" data-svc="${i}" data-pick="${esc(s[0])}"><h3>${s[0]}</h3><p>${s[1]}</p><img src="assets/photos/${s[2]}.webp" alt="" loading="lazy" decoding="async"></a></li>`).join('')}</ul>
      <div class="svc-v" aria-hidden="true">${c.services.rows.map((s, i) => `<img src="assets/photos/${s[2]}.webp" alt="" loading="lazy" decoding="async" class="${i ? '' : 'on'}">`).join('')}</div>
    </div>
  </div>
</section>

<section class="wall" id="reviews">
  <div class="wrap wall-h" data-reveal>
    <h2 class="sec-h">${c.wall.h}</h2>
    <div><p>${c.wall.s}</p><a class="lnk" href="${c.reviewsUrl}" target="_blank" rel="noopener">Read all ${c.reviewCount} on Google</a></div>
  </div>
  <div class="reel" id="reel" tabindex="0" role="region" aria-label="Google reviews. Use the left and right arrow keys to move through them.">
    <div class="reel-t">${c.carousel.map(r => `<figure class="rv" style="--w:${r.t.length > 230 ? 27 : r.t.length > 150 ? 23 : 19}rem"><blockquote><p>“${q(r.t)}”</p></blockquote><figcaption><b>${esc(r.n)}</b><div><span class="gr">${STARS}${GOOGLE}Google review</span></div></figcaption></figure>`).join('\n')}</div>
  </div>
  <button class="reel-p" id="reelP" type="button" aria-pressed="false">Pause</button>
</section>

<section class="quote night" id="quote">
  <div class="quote-ph" data-p="through"><img src="assets/photos/table.webp" alt="An Above All advisor going over a quote with a couple at their kitchen counter" width="1280" height="720" loading="lazy" decoding="async"></div>
  <div class="wrap quote-g">
    <div class="quote-c">
      <h2 class="sec-h" data-reveal>${c.offer.h}</h2>
      <p class="quote-lead" data-reveal>${c.offer.lead}</p>
      <ol>${c.offer.steps.map(s => `<li data-reveal><b>${s[0]}</b> ${s[1]}</li>`).join('')}</ol>
      <p class="ps" data-reveal>${c.offer.ps}</p>
    </div>
    <form class="house" id="form" novalidate data-endpoint="${esc(c.formEndpoint)}">
      <h3>Get my free quote</h3>
      <div class="f"><label for="f-name">Your name</label><input id="f-name" name="name" autocomplete="name" required></div>
      <div class="f2">
        <div class="f"><label for="f-tel">Phone</label><input id="f-tel" name="phone" type="tel" autocomplete="tel" inputmode="tel" required></div>
        <div class="f"><label for="f-mail">Email</label><input id="f-mail" name="email" type="email" autocomplete="email"></div>
      </div>
      <div class="f"><label for="f-addr">Address of the house</label><input id="f-addr" name="address" autocomplete="street-address" required></div>
      <div class="f2">
        <div class="f"><label for="f-need">What do you need?</label><select id="f-need" name="service">${c.services.rows.map(s => `<option>${s[0]}</option>`).join('')}<option>Not sure yet</option></select></div>
        <div class="f"><label for="f-worry">What worries you most?</label><select id="f-worry" name="worry"><option value="">Pick one, if you like</option>${W.map(w => `<option>${esc(curl(w.q))}</option>`).join('')}</select></div>
      </div>
      <div class="f"><label for="f-msg">Anything we should know?</label><textarea id="f-msg" name="message" rows="3"></textarea></div>
      <button class="btn btn-w" type="submit">Get my free quote</button>
      <p class="f-out" id="fOut" role="status" aria-live="polite"></p>
      <p class="fine">${c.offer.fine}</p>
      <p class="f-call">Rather talk? <a href="tel:${c.tel}">${c.phone}</a></p>
    </form>
  </div>
</section>

<section class="visit night" id="visit">
  <div class="map" id="map">
    <iframe title="Map showing Above All Roofing and Exteriors at 1-615 Mission St, Winnipeg" src="${esc(c.mapEmbed)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
    <div class="map-t" aria-hidden="true"></div>
  </div>
  <div class="wrap visit-g">
    <div class="visit-c">
      <h2>${c.visit.h}</h2>
      <address>${c.address.line}<br>${c.address.city}<br>${c.address.post}</address>
      <p>${c.hours}</p>
      <p><a class="visit-tel" href="tel:${c.tel}">${c.phone}</a></p>
      <a class="btn" href="${c.maps}" target="_blank" rel="noopener" data-magnetic>Get directions</a>
    </div>
  </div>
</section>

</main>

<footer class="foot">
  <canvas class="aur" id="aur" aria-hidden="true"></canvas>
  <div class="wrap foot-in">
    <div class="foot-top">
      <img class="foot-logo" src="assets/brand/logo-reversed.png" alt="Above All Roofing &amp; Exteriors" width="900" height="172" loading="lazy" decoding="async">
      <img class="foot-tag" src="assets/brand/tagline-reversed.png" alt="Everything’s easier with us!" loading="lazy" decoding="async">
    </div>
    <div class="foot-g">
      <div><a class="foot-tel" href="tel:${c.tel}">${c.phone}</a><p>${c.address.line}, ${c.address.city} ${c.address.post}<br>${c.hours}</p></div>
      <nav aria-label="Footer"><a href="#worries">Your 8 worries</a><a href="#services">Services</a><a href="#reviews">Reviews</a><a href="#quote">Free quote</a></nav>
      <nav aria-label="Social">${c.social.map(s => `<a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a>`).join('')}</nav>
    </div>
    <p class="foot-c">© ${year} Above All Roofing &amp; Exteriors Inc. Roofing, siding and insulation in Winnipeg for over 20 years.</p>
  </div>
</footer>

<div class="mbar" id="mbar"><a href="tel:${c.tel}">Call</a><a href="#quote">Get my free quote</a></div>

<script>
/* phones and tablets use their own native scrolling: the smooth-scroll library is only for a mouse wheel */
(document.documentElement.classList.contains("touch")?[]:["https://unpkg.com/lenis@1.1.14/dist/lenis.min.js"]).concat("_shared/premium2.js","above-all.js").forEach(function(u){var s=document.createElement("script");s.src=u;s.async=false;document.body.appendChild(s)});
</script>
</body>
</html>`;
}
