/* Focus Desk regression checks. Load in the page with:
   eval(await (await fetch('/tools/regress.js?'+Date.now())).text())
   Each stage returns {stage, pass, fail:[...]} and never reloads the page itself. */
window.RT = (() => {
  const $ = id => document.getElementById(id);
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const K = 'focusdesk.v1';
  const st = () => JSON.parse(localStorage.getItem(K) || '{}');
  const put = f => { const s = st(); f(s); localStorage.setItem(K, JSON.stringify(s)); };
  const tkey = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const today = () => tkey(new Date());
  const vis = el => !!el && getComputedStyle(el).display !== 'none' && getComputedStyle(el).visibility !== 'hidden' && el.getClientRects().length > 0;
  const rows = () => [...document.querySelectorAll('#today .trow')].map(r => r.innerText.replace(/\s+/g, ' ').trim());
  const go = async h => { location.hash = h; await sleep(350); };
  function mk(stage) {
    const fail = [], ok = [];
    const t = (cond, msg) => (cond ? ok : fail).push(msg);
    return { t, done: extra => ({ stage, pass: ok.length, fail, ...(extra || {}) }) };
  }
  async function session(name) {
    await go('#today'); scrollTo(0, 0);
    const f = [...document.querySelectorAll('#today [data-f]')].find(e => e.closest('.trow').innerText.includes(name));
    if ($('on').textContent.indexOf(name) < 0) { f.click(); await sleep(150); }
    if (document.body.classList.contains('locked')) { $('go').click(); await sleep(150); }
    // make sure we are in focus mode
    const fb = $('modes').querySelector('button'); fb.click(); await sleep(150);
    if ($('on').textContent.indexOf(name) < 0) { [...document.querySelectorAll('#today [data-f]')].find(e => e.closest('.trow').innerText.includes(name)).click(); await sleep(150); }
    $('go').click(); await sleep(250);
    const real = Date.now, off = 25 * 60e3 + 2000; Date.now = () => real.call(Date) + off;
    await sleep(1600); Date.now = real;
    if (document.body.classList.contains('locked')) { $('go').click(); await sleep(150); }
    $('modes').querySelector('button').click(); await sleep(150);
  }
  function layout(t) {
    const w = innerWidth;
    t(document.documentElement.scrollWidth <= w + 1, `no horizontal scroll (${document.documentElement.scrollWidth} > ${w})`);
    const phone = w <= 760;
    t(phone ? vis($('btab')) : vis($('tabs')), phone ? 'bottom tab bar shown on phone' : 'top tabs shown on desktop');
    const n = document.querySelectorAll(phone ? '#btab a' : '#tabs a').length;
    t(n === 3, `3 tabs in the PWA (found ${n})`);
    const offs = [...document.querySelectorAll('main *')].filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.right > w + 1 && getComputedStyle(e).position !== 'fixed'; }).map(e => e.id || e.className || e.tagName).slice(0, 5);
    t(!offs.length, 'nothing wider than the screen: ' + offs.join(','));
  }

  return {
    async onboard() {
      const { t, done } = mk('onboarding');
      t($('obd').open, 'welcome sheet opens on first run');
      t(/2-week example/.test($('obtd').textContent), 'sample described as 2-week');
      $('obf').querySelector('input[value=tpl]').checked = true;
      $('ob_s').value = today();
      $('obf').requestSubmit();
      await sleep(400);
      t(!$('obd').open, 'welcome sheet closes');
      t(st().onb === 1 && st().tpl === true, 'setup saved');
      return done();
    },
    async todayPage() {
      const { t, done } = mk('today');
      await go('#today'); scrollTo(0, 0);
      const fd = $('fdate').textContent;
      t(fd.length > 5 && !/week/i.test(fd), `date only, no week ("${fd}")`);
      t(!$('cyc'), 'no cycle line');
      const r = rows();
      t(r.length === 2 && /^Course/.test(r[0]) && /^Book/.test(r[1]), 'Today lists Course and Book: ' + r.join(' / '));
      t(/1 × 25 min/.test(r[0] || ''), 'one 25-minute session each');
      t(/0 of 2 sessions today/.test($('dayline').textContent), 'day line: ' + $('dayline').textContent);
      layout(t);
      return done();
    },
    async timer() {
      const { t, done } = mk('timer');
      await go('#today'); scrollTo(0, 0);
      document.querySelector('#today [data-f]').click(); await sleep(200);
      t(/Course/.test($('on').textContent), 'tapping a task makes it the focus: ' + $('on').textContent);
      const sel = document.querySelector('#today .trow.on'), oth = document.querySelector('#today .trow:not(.on)');
      t(sel && oth && Math.abs(sel.getBoundingClientRect().width - oth.getBoundingClientRect().width) < 2, `selected task row is full width (${sel && Math.round(sel.getBoundingClientRect().width)} vs ${oth && Math.round(oth.getBoundingClientRect().width)})`);
      $('go').click(); await sleep(400);
      const b = document.body.classList;
      t(b.contains('locked') && b.contains('focusing'), 'running: body locked and focusing');
      t(!vis($('tasksec')) && !vis(document.querySelector('.tasks')), 'tasks hidden while running');
      t(getComputedStyle($('fdate')).visibility === 'hidden' && getComputedStyle($('modes')).visibility === 'hidden', 'date and mode switch hidden while running');
      if (innerWidth <= 760) {
        const bar = $('btab').getBoundingClientRect(), ring = $('ring').getBoundingClientRect(), go2 = $('go').getBoundingClientRect();
        t(go2.bottom <= bar.top + 1, `controls clear of the tab bar (${Math.round(go2.bottom)} vs ${Math.round(bar.top)})`);
        t(getComputedStyle($('btab')).backgroundColor.match(/rgba\(.*,\s*0\)|transparent/), 'tab bar transparent while running: ' + getComputedStyle($('btab')).backgroundColor);
      }
      document.querySelector('a[href="#progress"]').click(); await sleep(400);
      t(location.hash === '#today' && $('toast').classList.contains('show') && /Pause/.test($('tm').textContent), 'other tabs locked, toast explains');
      // finish the session by moving the clock forward
      const real = Date.now, off = 25 * 60e3 + 2000; Date.now = () => real.call(Date) + off;
      await sleep(1600);
      Date.now = real;
      const tp = st().tp || {};
      t(tp[today() + '|Lb0'] === 1, 'finished session credited to the Course task');
      t(!document.body.classList.contains('focusing'), 'switched to a break after the session');
      if (document.body.classList.contains('locked')) { $('go').click(); await sleep(200); }
      $('reset') && $('reset').click(); await sleep(200);
      t(!document.body.classList.contains('locked'), 'paused: tabs unlocked');
      document.querySelector('a[href="#learn"]').click(); await sleep(400);
      t(location.hash === '#learn', 'can switch tabs after pausing');
      return done();
    },
    async progress() {
      const { t, done } = mk('progress');
      await go('#progress');
      const row = n => [...document.querySelectorAll('#ctrk .crow')].find(r => r.querySelector('b').textContent === n);
      const c = row('Course'), b = row('Book');
      t(c && /7%/.test(c.innerText), 'Course auto progress 1 of 14 = 7%: ' + (c && c.innerText.replace(/\s+/g, ' ')));
      t(b && /0%/.test(b.innerText), 'Book still 0%');
      t(/Learn/.test(document.querySelector('#v-progress').innerText), 'tracker says items come from Learn');
      const sl = c.querySelector('.cpr'); sl.value = 50; sl.dispatchEvent(new Event('change', { bubbles: true })); await sleep(300);
      t(/50%/.test(row('Course').innerText), 'manual slider sets 50%');
      row('Course').querySelector('[data-edc]').click(); await sleep(300);
      t($('crsd').open && +$('cc_pr').value === 50, 'edit sheet shows 50%');
      t(/Weeks/.test($('cc_w').parentNode.textContent) && $('cc_sch').hidden, 'edit sheet: Weeks field, no day picker');
      $('crsd').querySelector('[data-close]').click(); await sleep(250);
      // one more session on top of the manual value
      await session('Course'); await go('#progress');
      t(/57%/.test(row('Course').innerText), 'later sessions add on top (50 + 7 = 57%): ' + row('Course').innerText.replace(/\s+/g, ' '));
      layout(t);
      return done();
    },
    async learn() {
      const { t, done } = mk('learn');
      await go('#learn');
      t(!/Your pick/.test($('courses').innerText), 'no "Your pick" label');
      $('addc').click(); await sleep(300);
      $('cc_t').value = 'video'; $('cc_n').value = 'Regression video'; $('cc_w').value = '';
      $('crsf').requestSubmit(); await sleep(400);
      t(/Regression video/.test($('courses').innerText), 'added item appears in Learn');
      await go('#today');
      t(rows().some(r => /Regression video/.test(r)), 'item with no weeks shows on Today');
      await go('#learn');
      const card = [...document.querySelectorAll('#courses .card')].find(c => /Regression video/.test(c.innerText));
      card.querySelector('[data-rmk]').click(); await sleep(300);
      t(!/Regression video/.test($('courses').innerText) && $('toast').classList.contains('show') && !$('undo').hidden, 'remove hides it and offers Undo');
      $('undo').click(); await sleep(300);
      t(/Regression video/.test($('courses').innerText), 'Undo brings it back');
      [...document.querySelectorAll('#courses .card')].find(c => /Regression video/.test(c.innerText)).querySelector('[data-rmk]').click(); await sleep(300);
      // sample item can be removed and restored too
      const bk = [...document.querySelectorAll('#courses .card')].find(c => /^Book/m.test(c.querySelector('h3').textContent));
      bk.querySelector('[data-rmk]').click(); await sleep(300);
      t(!/\bBook\b/.test([...document.querySelectorAll('#courses h3')].map(h => h.textContent).join('|')), 'sample Book can be removed');
      $('undo').click(); await sleep(300);
      t(/\bBook\b/.test([...document.querySelectorAll('#courses h3')].map(h => h.textContent).join('|')), 'and restored with Undo');
      layout(t);
      return done();
    },
    async carry() {
      const { t, done } = mk('carry-over');
      const d0 = new Date(); d0.setDate(d0.getDate() - 21);
      $('start').value = tkey(d0); $('start').dispatchEvent(new Event('change', { bubbles: true })); $('start').dispatchEvent(new Event('input', { bubbles: true })); await sleep(300);
      t(st().start === tkey(d0), 'start date moved 3 weeks back via Settings');
      await go('#today');
      const r = rows();
      t(r.some(x => /^Course/.test(x)) && r.some(x => /^Book/.test(x)), 'unfinished Course and Book still on Today in week 4: ' + r.join(' / '));
      await go('#learn');
      const chips = [...document.querySelectorAll('#courses .chip')].map(c => c.textContent);
      t(chips.filter(c => /Overdue/.test(c)).length === 2, 'both marked Overdue in Learn: ' + chips.join(' / '));
      await go('#progress');
      const b = [...document.querySelectorAll('#ctrk .crow')].find(r => r.querySelector('b').textContent === 'Book');
      t(/Overdue/.test(b.innerText), 'Overdue tag in tracker');
      const sl = b.querySelector('.cpr'); sl.value = 100; sl.dispatchEvent(new Event('change', { bubbles: true })); await sleep(300);
      const b2 = [...document.querySelectorAll('#ctrk .crow')].find(r => r.querySelector('b').textContent === 'Book');
      t(/Done/.test(b2.innerText) && !/Overdue/.test(b2.innerText), 'Book at 100% shows Done');
      await go('#today');
      t(rows().some(x => /^Book/.test(x)), 'Book stays on Today the day it is finished');
      await go('#learn');
      t([...document.querySelectorAll('#courses .chip')].some(c => /Book.*Done/.test(c.textContent)), 'Learn chip says Done');
      return done();
    },
    async tomorrow() {
      const { t, done } = mk('finished item leaves');
      const d = new Date(); d.setDate(d.getDate() + 1);
      const p = plan(d).map(o => o.t);
      t(!p.includes('Book') && p.includes('Course'), 'tomorrow: Book gone, Course carried: ' + p.join(', '));
      const y = new Date(); y.setDate(y.getDate() - 1);
      const py = plan(y).map(o => o.t);
      t(py.includes('Book'), 'yesterday unchanged (Book still there)');
      return done();
    },
    async theme() {
      const { t, done } = mk('appearance');
      $('openset').click(); await sleep(300);
      t($('setd').open, 'settings open');
      const btn = v => $('thm').querySelector(`[data-th=${v}]`);
      btn('dark').click(); await sleep(250);
      const bgD = getComputedStyle(document.body).backgroundColor;
      t(document.documentElement.dataset.theme === 'dark' && st().theme === 'dark', 'dark saved and applied');
      btn('light').click(); await sleep(250);
      const bgL = getComputedStyle(document.body).backgroundColor;
      t(document.documentElement.dataset.theme === 'light' && bgL !== bgD, `light differs from dark (${bgL} vs ${bgD})`);
      const ins = $('pwainst') || $('instb');
      t(!!ins, 'install control present');
      const ib = document.querySelector('.instb');
      if (ib && vis(ib)) t(getComputedStyle(ib).color !== getComputedStyle(ib).backgroundColor, 'install button readable');
      btn('system').click(); await sleep(250);
      t(!document.documentElement.dataset.theme, 'system clears the override');
      t(!!$('dlb') && !!$('cp'), 'backup buttons present');
      $('setd').querySelector('[data-close]') ? $('setd').querySelector('[data-close]').click() : $('setd').close();
      await sleep(250);
      return done();
    },
    async offline() {
      const { t, done } = mk('offline / PWA');
      const reg = await navigator.serviceWorker.getRegistration();
      t(!!reg && !!(reg.active || reg.waiting || reg.installing), 'service worker registered');
      const keys = await caches.keys();
      t(keys.some(k => /^fd-/.test(k)), 'app cache exists: ' + keys.join(','));
      const c = keys.length ? await caches.open(keys.find(k => /^fd-/.test(k))) : null;
      const urls = c ? (await c.keys()).map(r => r.url) : [];
      t(urls.some(u => /\/docs\/(index\.html)?$/.test(u)), 'page cached');
      t(urls.some(u => /lottie/.test(u)), 'animation library cached');
      t(urls.some(u => /fonts\.googleapis|Outfit/.test(u)), 'font cached');
      const m = document.querySelector('link[rel=manifest]');
      const man = m ? await (await fetch(m.href)).json() : {};
      t(man.display === 'standalone' && (man.icons || []).some(i => /maskable/.test(i.purpose || '')), 'manifest standalone with maskable icon');
      t(!!document.querySelector('meta[name=apple-mobile-web-app-capable],meta[name=mobile-web-app-capable]') && !!document.querySelector('link[rel=apple-touch-icon]'), 'Apple home-screen tags and icon');
      return done();
    },
    st, put, today, tkey
  };
})();
'RT loaded';
