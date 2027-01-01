{
  const $ = (q, root = document) => root.querySelector(q);
  const $$ = (q, root = document) => [...root.querySelectorAll(q)];
  const icon = name => `<svg class="i"><use href="#i-${name}"/></svg>`;
  // Every photo is there in two sizes. From the width it gets on the page, the browser knows which one is sharp enough for the screen.
  const wide = '(min-width: 1200px) 600px, 100vw', inRow = '(min-width: 1200px) 600px, (min-width: 736px) 384px, 264px';
  const photo = (name, alt, sizes = wide, more = 'loading="lazy"') => `<img src="photos/${name}.webp" srcset="photos/${name}.webp 800w, photos/${name}-large.webp 1200w" sizes="${sizes}" ${more} alt="${alt}">`;
  const still = matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Content that shows in more than one place ---------- */

  // list: what is in it. lead: the word above the list, if not "Includes". note: a line under it.
  const items = [
    { photo: 'christmas-baking-gift-box', name: 'Gift Boxes', count: '12 items', home: true, price: '$22 per box', alt: 'Open gift box of assorted Christmas baking', list: ['2 shortbread', '2 thumbprints', '2 crescents', '2 butter tarts', '2 sugar cookies', '1 Nanaimo bar', '1 Turtle square'] },
    { photo: 'christmas-party-platter', name: 'Christmas Party Platter', count: '33 items', home: true, price: '$70 per box', alt: 'Wrapped platter of Christmas treats with a red ribbon', list: ['6 whipped shortbread', '6 thumbprints', '6 crescents', '6 butter tarts', '6 sugar cookies', '3 Turtle squares'] },
    { photo: 'christmas-classics', name: 'Christmas Classics', price: '$12 per dozen', alt: 'Rows of shortbread, thumbprints and almond crescents', lead: 'Customize your box', list: ['12 Whipped shortbread', '12 Thumbprints', '12 Almond crescents'], mix: ['Whipped shortbread', 'Thumbprints', 'Almond crescents'], dozen: 12 },
    { photo: 'butter-tarts', name: 'Butter Tarts', count: '12 items', price: '$14 per box', alt: 'Trays of butter tarts', list: ['12 butter tarts'], note: 'Choose to add raisins or pecans, or&nbsp;both.', add: [['Add Raisin', 'Add Pecan'], ['Add Raisin and Pecan'], ['Plain']] },
    { photo: 'cinnamon-buns', name: 'Cinnamon Buns', count: '12 items', price: '$24 per box', alt: 'Trays of cinnamon buns beside a rolling pin', list: ['12 cinnamon buns', 'Cream cheese frosting'] },
    { photo: 'nanaimo-bar-wide', name: 'Nanaimo Bars', count: '12 items', price: '$12 per box', alt: 'Nanaimo bar held up close, showing its three layers', list: ['12 Nanaimo bars'] },
    { photo: 'turtle-squares', name: 'Turtle Squares', count: '12 items', price: '$12 per box', alt: 'Turtle square held up in front of a full tray', list: ['12 Turtle squares'], note: 'Gluten friendly available.' },
    { photo: 'decorated-christmas-sugar-cookies', name: 'Decorated Sugar Cookies', count: '12 items', price: '$36 per box', alt: 'Christmas sugar cookies decorated by hand', list: ['12 hand decorated cookies'], note: 'Gluten friendly available.' },
    { photo: 'cookie-decorating-kit-icing', name: 'Cookie Decorating Kit', count: '12 cookies', home: true, price: '$30 per box', alt: 'Bags of coloured icing on a counter', list: ['12 plain cookies to decorate', '3 bags of icing', 'Sprinkles'], note: 'Gluten friendly available.' }
  ];

  /* [question, then one entry per paragraph of the answer] */
  const questions = [
    ['Can you use different ingredients if I have an allergy or preference?', 'Yes! Just let me know about any allergies or things you do not like when you order, and I will swap them out for you. I also offer gluten friendly sugar cookies.'],
    ['Is every order made fresh to order?', 'Yes, everything is baked fresh in my kitchen.', 'At Christmas I bake ahead and freeze for up to two weeks, and freezing is part of the process. Cakes, cupcakes, and cookies decorate better, and the icing sets better, when they have been chilled first.'],
    ['Do you sell cake stands?', 'No, I do not sell cake stands. Every cake comes on a cake board, ready to serve.'],
    ['Can I send inspiration photos for my cake?', 'Yes, please do! Inspiration photos are welcome, and they help me create exactly what you are picturing. Send them with your order.'],
    ['Do you offer delivery, or is it pickup only?', 'Pickup in Edmonton is preferred, especially for Christmas baking.', 'Delivery is available at a cost for custom orders. I’ll share the price when I confirm your order. I also make one delivery trip to Calgary at Christmas.'],
    ['What forms of payment do you accept?', 'Cash and e-transfer. Orders should be paid two days before pickup or delivery.'],
    ['Do you require a deposit?', 'Deposits may only be required for custom orders. I’ll confirm this when I confirm your order.']
  ];

  /* [photo, description, label shown on the photo]. The second photo starts in the middle, as in the design. */
  const spider = ['spider-man-cake', 'Spider-Man cake in red and blue'];
  const galleries = {
    hero: [['wedding-cake-purple-roses', 'Two-tier wedding cake with roses', 'Wedding cakes'], ['hockey-jersey-cookie', 'Sugar cookie iced as a hockey jersey', 'Cookies'], [...spider, 'Birthday cakes'],
      ['christmas-baking-gift-box-close-up', 'Open gift box of assorted Christmas baking', 'Gift boxes'], ['buttercream-flower-cupcakes-close-up', 'Cupcakes with white and blue buttercream flowers', 'Cupcakes'],
      ['butter-tarts-close-up', 'Trays of butter tarts', 'Butter tarts'], ['nanaimo-bar', 'Nanaimo bar held up close, showing its three layers', 'Nanaimo bars'], ['christmas-party-platter-close-up', 'Wrapped platter of baking with a gingerbread house and a red ribbon', 'Party platters'],
      ['cinnamon-bun-close-up', 'Cinnamon bun on a plate with coloured dots', 'Cinnamon buns'], ['turtle-square', 'Turtle square held up in front of a full tray', 'Turtle squares'],
      ['christmas-classics-close-up', 'Rows of shortbread, thumbprints and almond crescents', 'Christmas classics']],
    cakes: [['robot-cake-whole', 'Round robot cake in white and orange'], spider, ['wedding-cake-purple-roses', 'Two-tier wedding cake with roses'], ['ski-hill-cake', 'Ski hill cake with skiers, trees and trail signs'], ['sunset-wedding-cake-on-stand', 'Three-tier wedding cake in sunset colours with sunflowers'],
      ['star-wars-cake', 'Star Wars cake with a stormtrooper'], ['powerpuff-girls-cake', 'Powerpuff Girls cake in piped icing'], ['beach-cake', 'Beach cake with palm trees and blue buttercream waves'], ['minecraft-cake', 'Minecraft cake with a figure and candles on top'], ['pink-rose-cake', 'White cake with pink buttercream roses']],
    cookies: [['christmas-sweater-cookies', 'Christmas sweater cookies'], ['snow-globe-cookies', 'Snow globe cookies'], ['christmas-tree-cookies', 'Christmas tree cookies'], ['edmonton-oilers-cookies', 'Edmonton Oilers logo and jersey cookies'], ['toy-story-cookies', 'Toy Story cookies for a baby shower'],
      ['easter-cookies', 'Easter cookies: bunnies, eggs and spring flowers'], ['logo-cookies-gift-boxes', 'Cookies with a coffee shop’s logo, packed in gift boxes'], ['eiffel-tower-cookies', 'Pink Eiffel Tower and heart cookies'], ['hockey-jersey-cookie', 'Sugar cookie iced as a hockey jersey'], ['gnome-cookies', 'Gnome cookies with red and green hats']],
    cupcakes: [['snowboarder-cupcakes', 'Chocolate cupcakes with snowboarders on top'], ['buttercream-flower-cupcakes-close-up', 'Cupcakes with white and blue buttercream flowers'], ['star-wars-cupcakes', 'Star Wars cupcakes around a Death Star cake'],
      ['blue-and-white-cupcakes', 'Tray of nine cupcakes with blue and white buttercream flowers'], ['snowboard-cupcakes', 'Cupcakes with colourful snowboards and boots'], ['ski-goggle-cupcakes', 'Cupcakes with red ski goggles']],
    about: [['jenn-in-the-kitchen', 'Jenn in the kitchen, holding two big bags of dough', 'Baker/Owner'], ['jenn-and-her-mom', 'Jenn and her mom with boxes of baking', 'Christmas Market 2026, with my mom']]
  };

  // Four things or more stand in two columns, read from top to bottom.
  const lists = all => { const half = all.length > 3 ? Math.ceil(all.length / 2) : all.length; return [all.slice(0, half), all.slice(half)].filter(l => l.length).map(l => `<ul>${l.map(t => `<li>${t}</li>`).join('')}</ul>`).join(''); };
  for (const ul of $$('[data-items]')) {
    const all = ul.dataset.items === 'menu', h = all ? 'h2' : 'h3'; // one level under the title Menu
    ul.innerHTML = items.filter(i => all || i.home).map(i => `
    <li class="item">
      <figure>${photo(i.photo, i.alt)}<figcaption><${h}>${i.name}${i.count ? ` <span>(${i.count})</span>` : ''}</${h}></figcaption></figure>
      <div class="words">
        <div class="what"><p><strong>${i.lead || 'Includes'}:</strong></p><div>${lists(i.list)}</div>${i.note ? `<p>${i.note}</p>` : ''}</div>
        <div class="buy"><strong>${i.price}</strong><a class="btn line" href="#order-form" data-item="${i.name}" aria-label="Order ${i.name}">Order</a></div>
      </div>
    </li>`).join('');
  }

  /* [photo, its description, review, name, what was ordered] */
  const reviews = [
    ['sunset-wedding-cake-on-stand', 'Three-tier wedding cake in sunset colours', '“I had a vision of a sunset cake for my wedding, and Jenn went above and beyond my expectations. She made a masterpiece that was beautiful and absolutely delicious!”', 'Michelle', 'Wedding cake'],
    ['biscoff-cinnamon-buns', 'Tray of cinnamon buns with white icing and Biscoff drizzle', '“I ordered Biscoff Cinnamon buns from Jenn for a Christmas dinner and everyone loved them!!”', 'Clem', 'Biscoff cinnamon buns'],
    ['cinnamon-bun-wide', 'Cinnamon bun on a plate with coloured dots', '“Christmas morning wouldn’t be the same without her cinnamon buns. They’ve become a tradition in our family that we look forward to every year.”', 'Patti', 'Cinnamon buns']
  ];
  for (const box of $$('[data-part=reviews]')) box.innerHTML = `
    <h2>Customer Reviews</h2>
    <ul class="quotes">${reviews.map(([picture, alt, quote, name, what]) => `
      <li class="card post">${photo(picture, alt)}<div class="words"><blockquote>${quote}</blockquote><div class="who"><b>${name}</b><small>${what}</small><img src="img/stars.svg" width="126" height="22" alt="Five stars"></div></div></li>`).join('')}
    </ul>
    <a class="btn line" href="https://share.google/gN1J8Z1OR7b7aXRw3" target="_blank" rel="noopener">See my reviews on Google</a>`;

  for (const box of $$('[data-part=faq]')) box.innerHTML = `<h2>Questions?</h2><ul>${questions.map(([q, ...answer]) => `
    <li class="card"><button type="button" aria-expanded="false">${q}<span class="round">${icon('down')}</span></button><div class="answer"><div>${answer.map(p => `<p>${p}</p>`).join('')}</div></div></li>`).join('')}</ul>`;

  document.addEventListener('click', e => {
    const b = e.target.closest('.faq button');
    if (b) b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') !== 'true');
  });

  /* ---------- Carousels ---------- */

  const carousels = $$('[data-car]').map(car => {
    const name = car.dataset.car, list = galleries[name], n = list.length, start = name === 'about' ? 0 : 1, what = { hero: 'baking', about: 'Jenn' }[name] || name;
    // The photos are repeated on both sides, enough for a dozen quick swipes. At rest the row jumps back to the middle copy.
    const copies = Math.max(2, Math.ceil(12 / n)), first = copies * n;
    const one = (_, copy) => list.map(([src, alt, label]) => `<figure${copy === copies ? '' : ' aria-hidden="true"'}>${photo(src, copy === copies ? alt : '', name === 'about' ? wide : inRow, `${name === 'hero' ? '' : 'loading="lazy" '}decoding="sync"`)}${label ? `<figcaption>${label}</figcaption>` : ''}</figure>`).join('');
    car.innerHTML = `<div class="track" tabindex="0" role="group" aria-label="Photos of ${what}">${Array.from({ length: 2 * copies + 1 }, one).join('')}</div>
      <div class="arrows"><button class="round" type="button" aria-label="Previous photo of ${what}">${icon('prev')}</button><button class="round" type="button" aria-label="Next photo of ${what}">${icon('next')}</button></div>`;

    const track = $('.track', car), slides = [...track.children];
    // current: the photo in the middle. target: the one an arrow is moving to. turned: the phone was just turned. looked: rest looked once already.
    // pad: a trackpad moved the row. again: the row may start for the target once more.
    let pitch = 0, current = first + start, target = null, held = false, turned = false, looked = false, pad = false, again = false, timer;
    // The hero moves by itself. The ring round its right arrow is the clock (see demo.css), and it starts again when someone moves the row.
    // A finger has no hover to stop it, so there the first swipe or tap on an arrow ends it.
    const [prev, next] = $$('.arrows button', car);
    const restart = () => { for (const a of next.getAnimations({ subtree: true })) if (a.animationName === 'turn') a.currentTime -= a.currentTime % a.effect.getComputedTiming().duration; };
    const press = by => { restart(); go(by); };
    const end = () => car.classList.remove('auto');
    const paint = () => { const x = track.scrollLeft / pitch; slides.forEach((s, i) => s.style.setProperty('--x', Math.max(-1, Math.min(1, i - x)).toFixed(3))); }; // -1 left, 0 middle, 1 right
    const place = i => { current = i; track.scrollLeft = i * pitch; paint(); };
    // The page is not told when fingers leave a trackpad. So a row that a trackpad left beside a photo gets a second longer, or it would jump under resting fingers.
    const wait = () => { clearTimeout(timer); timer = setTimeout(rest, turned ? 500 : pad && looked ? 1000 : 160); };
    const go = by => { again = !!by; turned = false; target = Math.max(0, Math.min(slides.length - 1, (target ?? current) + by)); track.scrollTo({ left: target * pitch, behavior: still.matches ? 'auto' : 'smooth' }); wait(); };

    // The space between the photos changes when the phone is turned or the page is shown. After a turn the browser also moves the row
    // by itself, sometimes for a while. So the photo from before the turn counts, until the row is at rest or someone touches it.
    const centre = s => { const r = s.getBoundingClientRect(); return r.left + r.width / 2; };
    const measure = () => {
      const was = pitch, now = centre(slides[1]) - centre(slides[0]);
      if (Math.abs(now - was) < .05) return false;
      pitch = now;
      if (pitch) place(target ?? current); else { current = first + start; target = null; } // hidden: it starts with this photo when it opens again
      turned = was > 0 && pitch > 0;
      if (turned) wait();
      return turned;
    };
    // Runs when nothing has moved for a moment. A row that stands beside a photo, or has yet to start moving to one, gets a second look first.
    // Just after a swipe or another tap, some browsers pull the row back while an arrow moves it. Then it starts for that photo once more.
    const rest = () => {
      if (measure() || held || !pitch) return;
      const home = first + current % n, beside = Math.abs(track.scrollLeft / pitch - current) > .02, short = (target ?? current) !== current;
      if (!turned && !looked && (beside || short)) { looked = true; again && short ? go(0) : wait(); return; }
      if (beside && pad) { pad = false; go(0); return; } // the fingers may still be on the trackpad, so the row glides to the photo
      if (beside || current !== home) place(home);
      target = null;
      turned = looked = pad = false;
    };

    track.addEventListener('scroll', () => { if (held) end(); measure(); if (!pitch) return; if (!turned) current = Math.round(track.scrollLeft / pitch); looked = false; paint(); wait(); }, { passive: true });
    track.addEventListener('touchstart', () => { held = true; target = null; turned = false; }, { passive: true });
    for (const up of ['touchend', 'touchcancel']) track.addEventListener(up, e => { held = [...e.touches].some(t => track.contains(t.target)); wait(); }, { passive: true });
    track.addEventListener('wheel', e => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { pad = true; target = null; restart(); } }, { passive: true });
    track.addEventListener('keydown', e => { const by = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (by) { e.preventDefault(); press(by); } });
    prev.addEventListener('click', () => press(-1));
    next.addEventListener('click', () => press(1));
    next.addEventListener('animationiteration', () => { if (!held) go(1); });
    $('.arrows', car).addEventListener('touchstart', end, { passive: true });
    if (car.matches('.auto')) new IntersectionObserver(([seen]) => car.classList.toggle('away', !seen.isIntersecting), { threshold: .5 }).observe(track);

    const sizes = new ResizeObserver(measure);
    sizes.observe(track);
    return measure;
  });

  /* ---------- Pages ---------- */

  const pages = $$('[data-page]'), nav = $('#nav');
  const spots = Object.fromEntries($$('[data-spot]').map(s => [s.dataset.spot, s.closest('[data-page]').dataset.page]));
  const here = () => { const h = location.hash.slice(1); return spots[h] || pages.some(p => p.dataset.page === h) ? h : 'home'; };
  for (const title of $$('h1, [data-spot] h2')) title.tabIndex = -1; // a link moves the focus to the title it leads to, and the next Tab goes on from there
  const scrolls = new Map();
  let now = null, ordered = null;
  // Every step in the history gets a number, so Back finds the right place on a screen that was visited twice. A step without a number is new.
  const step = () => { if (!history.state) history.replaceState(Date.now() + Math.random(), ''); return history.state; };

  const show = (name, back) => {
    const page = spots[name] || name, changed = !pages.some(p => p.dataset.page === page && !p.hidden);
    if (changed) for (const p of pages) { p.hidden = p.dataset.page !== page; p.classList.toggle('enter', !p.hidden); }
    if (changed) carousels.forEach(measure => measure());
    if (changed && !back) $$(`[data-page=${page}] [data-form]`).forEach(reopen); // Back shows a thank you again as it was
    for (const a of $$('nav a')) a.hash === '#' + page ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
    const behavior = changed || back || still.matches ? 'instant' : 'smooth';
    if (back) scrollTo({ top: scrolls.get(step()) || 0, behavior });
    else if (spots[name]) {
      // With more items in the form, the one just ordered can lie below the screen. Then the page goes to that item, not to the title.
      const spot = $(`[data-spot="${name}"]`), px = (e, rule) => parseFloat(getComputedStyle(e)[rule]);
      const room = px(document.documentElement, 'scrollPaddingTop') + px(spot, 'scrollMarginTop'); // for the header and above the title
      const below = ordered && $('.box', ordered).getBoundingClientRect().bottom - spot.getBoundingClientRect().top + room > innerHeight;
      (below ? ordered : spot).scrollIntoView({ behavior });
      (ordered || $('h2', spot)).focus({ preventScroll: true });
    } else {
      scrollTo({ top: 0, behavior });
      const focus = () => $(`[data-page=${page}] h1`).focus({ preventScroll: true });
      if (changed && now) nav.open ? nav.addEventListener('close', focus, { once: true }) : focus(); // nothing behind the open menu can take it
    }
    now = step();
    ordered = null;
    history.scrollRestoration = 'manual'; // set every time, because Safari starts each new place in the history without it
  };
  // For the same reason Safari no longer puts someone back who left for another site, so the page does.
  addEventListener('pagehide', () => { const top = scrollY; addEventListener('pageshow', () => scrollTo({ top, behavior: 'instant' }), { once: true }); });

  const bar = $('header');
  const stick = () => bar.classList.toggle('stuck', bar.offsetTop > 0);
  addEventListener('scroll', stick, { passive: true });
  addEventListener('resize', stick);

  // Windows and Linux have nothing that opens a text link, so text links only show where they work. An iPad calls itself a Mac.
  if (!/Android|iPhone|iPad|Mac/.test(navigator.userAgent)) for (const a of $$('[href^="sms:"]')) a.hidden = true;

  const lock = on => { document.documentElement.style.overflow = on ? 'hidden' : ''; };
  // Puts the menu's copy of the header exactly where the page header is.
  const align = () => {
    $('.top', nav).classList.toggle('stuck', bar.offsetTop > 0);
    nav.style.setProperty('--up', `${Math.min(0, bar.getBoundingClientRect().top)}px`);
  };
  const openNav = () => {
    align();
    lock(true);
    if (!nav.open) nav.showModal();
    nav.focus({ preventScroll: true }); // the menu itself, so no outline shows around the × on phones
    nav.scrollTop = 0;
    bar.style.visibility = 'hidden'; // its copy is on top now
    nav.getBoundingClientRect(); // the browser has to know the closed look first, or nothing fades
    nav.classList.add('shown');
  };
  const closed = () => { nav.classList.remove('shown'); bar.style.visibility = ''; lock(false); if (nav.open) nav.close(); };
  // The menu goes away when its fades are over, not after a fixed time: on a busy phone they start late.
  const closeNav = () => {
    if (!nav.open) return;
    nav.classList.remove('shown');
    const fades = Promise.allSettled(nav.getAnimations({ subtree: true }).map(f => f.finished)), limit = new Promise(done => setTimeout(done, 1000));
    Promise.race([fades, limit]).then(() => { if (!nav.classList.contains('shown')) closed(); });
  };
  matchMedia('(min-width: 46rem)').addEventListener('change', closed); // tablet and desktop have the links in the header
  nav.addEventListener('close', () => { if (!nav.open) closed(); }); // closed by the browser itself, for example with the back button on Android
  nav.addEventListener('cancel', e => { e.preventDefault(); closeNav(); });
  $('#open-nav').addEventListener('click', openNav);
  $('#close-nav').addEventListener('click', () => nav.classList.contains('shown') ? closeNav() : openNav()); // tapped again while it closes: it comes back

  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    if (a.dataset.item) choose(a.dataset.item);
    if (a.hash === '#custom-form') reopen($('[data-form=custom]'));
    lock(false);
    closeNav();
    const name = a.hash.slice(1);
    if (name === here() && (location.hash || name === 'home')) { e.preventDefault(); show(name); }
  });
  addEventListener('hashchange', () => { lock(false); closeNav(); scrolls.set(now, scrollY); show(here(), !!history.state); if (nav.open) align(); });

  /* ---------- Forms: they look and feel real, but nothing is sent ---------- */

  const set = (el, value) => { if (el.value === value) return; el.value = value; for (const type of ['input', 'change']) el.dispatchEvent(new Event(type, { bubbles: true })); };

  const rows = $('#rows'), add = $('#add-item');
  // One line of buttons where only one can be chosen.
  const pills = (name, id, line) => `<div>${line.map(t => `<label><input type="radio" name="${name}" id="${id}-${t.toLowerCase().replaceAll(' ', '-')}" value="${t}">${icon('check')}<span>${t}</span></label>`).join('')}</div>`;

  // Christmas Classics is ordered by the dozen of each kind, so it gets three counters instead of Quantity. Butter Tarts also asks what to add.
  const mixed = items.find(i => i.mix), topped = items.find(i => i.add);
  rows.innerHTML = items.map((_, n) => `
    <div class="row" tabindex="-1"${n ? ' hidden' : ''}>
      <div class="field"><label for="item-${n + 1}">Item</label><div class="box pick"><select id="item-${n + 1}" required><option value="">Choose an item</option>${items.map(i => `<option>${i.name}</option>`).join('')}</select>${icon('chevron')}</div></div>
      <div class="qty"><div class="field"><label for="quantity-${n + 1}">Quantity <small>(boxes)</small></label><input class="box" id="quantity-${n + 1}" inputmode="numeric" pattern="[0-9]*" placeholder="For example, 2"></div><p class="label" id="mix-${n + 1}">How many dozen of each?</p><button class="round" type="button" aria-label="Remove this item">${icon('x')}</button></div>
      <div class="field top-up" role="radiogroup" aria-labelledby="add-${n + 1}"><span class="label" id="add-${n + 1}">Raisin, pecan, or plain <small>(choose one)</small></span><div class="pills">${topped.add.map(line => pills(`add-${n + 1}`, `tarts-${n + 1}`, line)).join('')}</div></div>
      <div class="mix" role="group" aria-labelledby="mix-${n + 1}" aria-describedby="sum-${n + 1}">${mixed.mix.map((kind, k) => `
        <div class="kind"><label for="mix-${n + 1}-${k + 1}">${kind}</label><div class="step"><button class="round" type="button" data-by="-1" aria-label="One dozen less, ${kind}">${icon('minus')}</button><input class="box" id="mix-${n + 1}-${k + 1}" inputmode="numeric" pattern="[0-9]*" autocomplete="off" value="0"><button class="round" type="button" data-by="1" aria-label="One dozen more, ${kind}">${icon('plus')}</button></div></div>`).join('')}
        <p class="sum" id="sum-${n + 1}" role="status"></p>
      </div>
    </div>`).join('');
  const list = [...rows.children], open = () => list.filter(r => !r.hidden);
  const values = r => [$('select', r), ...$$('input', r)].map(el => el.type === 'radio' ? el.checked : el.value);
  const fill = (r, [item, ...rest]) => {
    set($('select', r), item);
    $$('input', r).forEach((el, k) => { if (el.type === 'radio') el.checked = !!rest[k]; else set(el, rest[k] ?? el.defaultValue); });
  };
  const mixing = r => $('select', r).value === mixed.name, topping = r => $('select', r).value === topped.name;
  const dozens = r => $$('.step input', r).reduce((sum, el) => sum + +el.value, 0);
  const unfinished = r => mixing(r) ? !dozens(r) : topping(r) && !$('.top-up :checked', r);
  const tidy = () => {
    rows.classList.toggle('many', open().length > 1);
    add.hidden = open().length === list.length;
    for (const r of list) {
      const on = mixing(r), total = dozens(r), sum = $('.sum', r);
      r.classList.toggle('mixing', on);
      $('.qty .field', r).hidden = on;
      $('.qty .label', r).hidden = $('.mix', r).hidden = !on;
      $('.top-up', r).hidden = !topping(r);
      if (!unfinished(r)) r.classList.remove('missing');
      const text = total ? `${total} dozen, $${total * mixed.dozen}` : 'Choose at least one dozen.';
      if (sum.textContent !== text) sum.textContent = text;
      sum.classList.toggle('some', total > 0);
      for (const el of $$('.step input', r)) el.previousElementSibling.setAttribute('aria-disabled', !+el.value);
    }
  };

  add.addEventListener('click', () => { const row = list.find(r => r.hidden); row.hidden = false; tidy(); row.focus({ preventScroll: true }); });
  rows.addEventListener('click', e => {
    const b = e.target.closest('.qty button');
    if (!b) return;
    const all = open(), kept = all.filter(r => r !== b.closest('.row')).map(values);
    all.forEach((r, i) => { fill(r, kept[i] || ['', '']); r.hidden = i >= Math.max(1, kept.length); });
    tidy();
  });
  rows.addEventListener('click', e => {
    const b = e.target.closest('.step button');
    if (!b) return;
    const el = $('input', b.parentNode);
    set(el, String(Math.max(0, Math.min(99, +el.value + +b.dataset.by))));
  });
  // Typing in a counter replaces the number that is there, also after a click, which would put the cursor beside it. The mouse can be let go
  // outside the small box, so this listens on the whole page. Left empty, a counter goes back to 0.
  for (const type of ['focusin', 'mouseup']) addEventListener(type, e => { const el = document.activeElement; if (el.matches('.step input')) { e.preventDefault(); el.select(); } });
  rows.addEventListener('focusout', e => { if (e.target.matches('.step input') && !e.target.value) set(e.target, '0'); });
  const count = el => { const d = el.value.replace(/\D/g, ''), n = d && String(+d.slice(0, 2)); if (el.value !== n) el.value = n; };
  // Quantity takes a whole number of boxes, 1 to 999. Anything else typed or pasted is left out ("2 boxes" becomes 2).
  const whole = el => { const n = (el.value.match(/[1-9]\d*/) || [''])[0].slice(0, 3); if (el.value !== n) el.value = n; };
  // The copy on claude.ai puts the values back, by id, after it was updated. Their row then shows again.
  rows.addEventListener('input', e => { if (e.target.matches('.step input')) count(e.target); else if (e.target.matches('.qty input')) whole(e.target); const i = list.indexOf(e.target.closest('.row')); if (!['', '0'].includes(e.target.value)) list.slice(0, i + 1).forEach(r => { r.hidden = false; }); tidy(); });

  // "Order" on a menu item puts that item in the form.
  function choose(name) {
    reopen($('[data-form=order]'));
    ordered = open().find(r => $('select', r).value === name);
    if (ordered) return;
    ordered = open().find(r => !$('select', r).value) || list.find(r => r.hidden);
    if (ordered) { ordered.hidden = false; set($('select', ordered), name); tidy(); }
  }

  tidy();

  $('#types').innerHTML = [['Birthday', 'Baby Shower'], ['Wedding', 'Holiday', 'Other']].map(line => pills('event-type', 'type', line)).join('');

  const drawDate = input => {
    const [y, m, d] = input.value.split('-').map(Number), box = input.parentNode;
    box.classList.toggle('filled', !!input.value);
    $('span', box).textContent = input.value ? new Date(y, m - 1, d).toLocaleDateString('en-CA', { month: 'long', day: 'numeric', year: 'numeric' }) : 'Choose a date';
  };
  for (const input of $$('input[type=date]')) for (const type of ['input', 'change']) input.addEventListener(type, () => drawDate(input));

  // Chosen photos only show on this device. They are not uploaded.
  const photos = $('#photos'), picker = $('#custom-photos');
  let shots = [];
  const drawPhotos = () => {
    $$('.thumb', photos).forEach(t => t.remove());
    photos.classList.toggle('has', shots.length > 0);
    $('.drop', photos).insertAdjacentHTML('beforebegin', shots.map((src, i) => `<div class="thumb"><img src="${src}" alt="Your photo ${i + 1}"><button class="round" type="button" data-shot="${i}" aria-label="Remove photo ${i + 1}">${icon('x')}</button></div>`).join(''));
  };
  const dropShots = gone => { gone.forEach(URL.revokeObjectURL); shots = shots.filter(s => !gone.includes(s)); drawPhotos(); };
  picker.addEventListener('change', () => { shots.push(...[...picker.files].map(f => URL.createObjectURL(f))); picker.value = ''; drawPhotos(); });
  photos.addEventListener('click', e => { const b = e.target.closest('[data-shot]'); if (b) dropShots([shots[b.dataset.shot]]); });

  // A function declaration, because the page code above calls it too.
  function reopen(box) { $('.ask', box).hidden = false; $('.done', box).hidden = true; }

  // Only the button sends a form, so the return key never does it by accident. On a phone, return puts the keyboard away.
  for (const form of $$('form')) {
    form.addEventListener('submit', e => e.preventDefault());
    form.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input.box') && matchMedia('(pointer: coarse)').matches) e.target.blur(); });
  }

  for (const box of $$('[data-form]')) $('.send', box).addEventListener('click', () => {
    // The page moves now. A quick second tap would land on something else in the form, so taps wait a moment.
    box.style.pointerEvents = 'none';
    setTimeout(() => { box.style.pointerEvents = ''; }, 600);
    const missing = box.dataset.form === 'order' && open().find(unfinished);
    if (missing) {
      missing.classList.add('missing');
      $(mixing(missing) ? '[data-by="1"]' : '.top-up input', missing).focus({ preventScroll: true });
      (mixing(missing) ? $('.mix', missing) : missing).scrollIntoView({ block: 'center', behavior: still.matches ? 'instant' : 'smooth' });
      return;
    }
    $('form', box).reset();
    if (box.dataset.form === 'order') { list.forEach((r, i) => { r.hidden = i > 0; }); tidy(); } else dropShots([...shots]);
    $$('input[type=date]', box).forEach(drawDate);
    $('.ask', box).hidden = true;
    $('.done', box).hidden = false;
    $('.sent', box).focus({ preventScroll: true });
    box.scrollIntoView({ behavior: 'instant' });
  });

  /* ---------- Start ---------- */

  show(here());
  for (const p of pages) p.classList.remove('enter');
  /* ---------- The light round the edge of Clem's credit, from the Avenue Boxing Club footer ---------- */

  {
    const pill = $('.credit .pill'), canvas = $('canvas', pill), born = performance.now();
    const plain = () => pill.classList.add('plain'); // a CSS ring, for phones without WebGL
    const gl = canvas.getContext('webgl', { alpha: true, antialias: false, depth: false, stencil: false, premultipliedAlpha: true, powerPreference: 'low-power' });
    const program = gl?.createProgram();
    const add = (type, code) => { const s = gl.createShader(type); gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(program, s); };
    if (program) {
      add(gl.VERTEX_SHADER, 'attribute vec2 a_pos; varying vec2 v_uv; void main() { v_uv = a_pos * .5 + .5; gl_Position = vec4(a_pos, 0., 1.); }');
      add(gl.FRAGMENT_SHADER, `precision mediump float;
        varying vec2 v_uv; uniform vec2 u_res; uniform float u_time, u_radius, u_stroke, u_pad;
        float box(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return min(max(q.x, q.y), 0.) + length(max(q, 0.)) - r; }
        void main() {
          vec2 p = v_uv * u_res - .5 * u_res;
          float d = box(p, .5 * u_res - vec2(u_pad), u_radius);
          float stroke = 1. - smoothstep(0., 1.25, abs(d) - u_stroke * .5);
          float glow = exp(-max(abs(d) - u_stroke * .2, 0.) * .35);
          float sweep = pow(.5 + .5 * cos(atan(p.y, p.x) - u_time * 1.35), 8.);
          vec3 col = mix(vec3(.96, .96, .97) * .75, vec3(1., .85, .38), sweep);
          float alpha = min(1., max(stroke * (.55 + .45 * sweep), glow * (.22 + .55 * sweep)));
          gl_FragColor = vec4(col * alpha, alpha);
        }`);
      gl.bindAttribLocation(program, 0, 'a_pos');
      gl.linkProgram(program);
    }
    if (!program || !gl.getProgramParameter(program, gl.LINK_STATUS)) plain();
    else {
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      gl.useProgram(program);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      const at = name => gl.getUniformLocation(program, name);
      const res = at('u_res'), time = at('u_time'), radius = at('u_radius'), stroke = at('u_stroke'), pad = at('u_pad');
      let frame = 0, last = 0, seen = false, lost = false;
      const draw = now => {
        if (lost) return;
        const dpr = Math.min(devicePixelRatio || 1, 1.25), h0 = canvas.clientHeight;
        const w = Math.max(1, Math.round(canvas.clientWidth * dpr)), h = Math.max(1, Math.round(h0 * dpr));
        if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform2f(res, w, h);
        gl.uniform1f(time, still.matches ? .7 : (now - born) / 1000);
        gl.uniform1f(radius, Math.max(0, h0 / 2 - 8) * dpr);
        gl.uniform1f(stroke, 1.5 * dpr);
        gl.uniform1f(pad, 8 * dpr);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      };
      const stop = () => { cancelAnimationFrame(frame); frame = 0; };
      // 30 frames a second is plenty for a slow light, and it only runs while the credit is on screen.
      const tick = now => { frame = 0; if (!seen || lost || still.matches) return; if (now - last >= 1000 / 30) { last = now; draw(now); } frame = requestAnimationFrame(tick); };
      const start = () => { if (still.matches) draw(performance.now()); else if (seen && !frame) frame = requestAnimationFrame(tick); };
      new IntersectionObserver(all => { seen = all.at(-1).isIntersecting; seen ? start() : stop(); }, { rootMargin: '48px' }).observe(pill);
      new ResizeObserver(() => draw(performance.now())).observe(pill);
      still.addEventListener('change', () => { stop(); start(); });
      // iPhones can drop the drawing of a page in the background: show the CSS ring instead.
      canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); lost = true; stop(); plain(); });
    }
  }

  // Fetch the other screens' photos once this one is ready, so they are there when a page opens.
  addEventListener('load', () => setTimeout(() => $$('img[loading=lazy]').forEach(img => { img.loading = 'eager'; }), 300));
}
