// Study corner (8–12): reading with questions, grammar, fractions, seerah.
// Every answer is explained ("why"), so a mistake teaches something. Results feed the weekly report, badges and the daily plan.
import { PASSAGES, GRAMMAR, SEERAH } from './school-data.js';

export function createSchool(ctx) {
  const { P, esc, label, topbar, say, sfx, buzz, confetti, addStar, go, track, wantAr, wantEn, uiAr, persist } = ctx;
  const st = { quiz: null, passage: null, chap: null, chapLang: null, gramLang: null };
  const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const rnd = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
  const pickOne = (a) => a[Math.floor(Math.random() * a.length)];
  const langs = () => [...(wantAr() ? ['ar'] : []), ...(wantEn() ? ['en'] : [])];
  const mainLang = () => { const l = langs(); return l.includes(uiAr() ? 'ar' : 'en') ? (uiAr() ? 'ar' : 'en') : l[0] || 'ar'; };
  const done = (kind) => ((P().school ||= {})[kind] ||= []);
  const dirOf = (l) => (l === 'ar' ? 'dir="rtl" lang="ar"' : 'dir="ltr" lang="en"');
  const digits = (n) => (P().digits === 'arabic' ? String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]) : String(n));

  // ================= hub =================
  function study() {
    const tiles = [
      ['sread', '📰', 'Reading', 'القراءة', 't-blue', `${done('read').length}/${PASSAGES.filter((x) => langs().includes(x.l)).length}`],
      ['gram', '🧩', 'Grammar', 'القواعد', 't-purple', ''],
      ['frac', '🍕', 'Fractions', 'الكسور', 't-orange', ''],
      ['sseerah', '🕋', 'Seerah', 'السيرة النبوية', 't-green', `${done('seerah').length}/${SEERAH.length}`],
    ];
    return `${topbar(label('Study', 'ادرس'))}
      <section class="tiles">
        ${tiles.map(([id, e, en, ar, cls, n]) => `<button class="tile ${cls}" ${id.startsWith('s') ? `data-go="${id}"` : `data-squiz="${id}"`}>
          <span class="tile-emoji">${e}</span>${label(en, ar)}${n ? `<small class="tile-n">${n}</small>` : ''}</button>`).join('')}
      </section>`;
  }

  // ================= reading =================
  function sread() {
    const list = PASSAGES.filter((x) => langs().includes(x.l));
    return `${topbar(label('Reading', 'القراءة'), 'study')}
      <section class="slist">${list.map((x) => `<button class="sitem ${done('read').includes(x.id) ? 'ok' : ''}" data-spass="${x.id}">
        <span class="se">${x.e}</span><b ${dirOf(x.l)}>${esc(x.t)}</b><span class="sok">${done('read').includes(x.id) ? '✅' : x.l.toUpperCase()}</span></button>`).join('')}</section>`;
  }
  function spass() {
    const x = PASSAGES.find((p) => p.id === st.passage) || PASSAGES[0];
    return `${topbar(label('Reading', 'القراءة'), 'sread')}
      <article class="sread" ${dirOf(x.l)}>
        <h2><span>${x.e}</span> ${esc(x.t)}</h2>
        <p>${esc(x.text)}</p>
      </article>
      <div class="sacts">
        <button class="pill" data-ssay="pass">🔊 ${label('Listen', 'استمع', 'tiny')}</button>
        <button class="bigbtn" data-sstart="read">${label('Answer the questions', 'أجب عن الأسئلة')} ✏️</button>
      </div>`;
  }

  // ================= seerah =================
  function sseerah() {
    return `${topbar(label('Seerah', 'السيرة النبوية'), 'study')}
      <p class="sintro">${label('The life of Prophet Muhammad ﷺ in six short chapters', 'حياة النبي محمد ﷺ في ستة فصول قصيرة', 'tiny')}</p>
      <section class="slist">${SEERAH.map((c, k) => `<button class="sitem ${done('seerah').includes(c.id) ? 'ok' : ''}" data-schap="${c.id}">
        <span class="se">${c.e}</span>${label(`${k + 1}. ${c.t.en}`, `${k + 1}. ${c.t.ar}`)}<span class="sok">${done('seerah').includes(c.id) ? '✅' : ''}</span></button>`).join('')}</section>`;
  }
  function schap() {
    const c = SEERAH.find((x) => x.id === st.chap) || SEERAH[0];
    const l = st.chapLang || mainLang();
    return `${topbar(label(c.t.en, c.t.ar), 'sseerah')}
      ${langs().length > 1 ? `<div class="dtabs stabs">${['ar', 'en'].map((x) => `<button class="${x === l ? 'on' : ''}" data-schlang="${x}">${x === 'ar' ? '<b lang="ar">العربية</b>' : '<b>English</b>'}</button>`).join('')}</div>` : ''}
      <article class="sread" ${dirOf(l)}>
        <h2><span>${c.e}</span> ${esc(c.t[l])}</h2>
        <p>${esc(c.text[l])}</p>
      </article>
      <div class="sacts">
        <button class="pill" data-ssay="chap">🔊 ${label('Listen', 'استمع', 'tiny')}</button>
        <button class="bigbtn" data-sstart="seerah">${label('Questions', 'الأسئلة')} ✏️</button>
      </div>`;
  }

  // ================= fractions (made fresh every time) =================
  const fr = (n, d) => `<span class="fr" dir="ltr"><b>${digits(n)}</b><i>${digits(d)}</i></span>`;
  function pie(n, d) {
    const r = 46, c = 50;
    const pt = (k) => [c + r * Math.sin((2 * Math.PI * k) / d), c - r * Math.cos((2 * Math.PI * k) / d)];
    const parts = Array.from({ length: d }, (_, k) => {
      const [x1, y1] = pt(k), [x2, y2] = pt(k + 1);
      return `<path d="M${c} ${c} L${x1.toFixed(2)} ${y1.toFixed(2)} A${r} ${r} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z" fill="${k < n ? '#ff9f43' : '#fff'}" stroke="#3b2a4a" stroke-width="2"/>`;
    }).join('');
    return `<svg class="pie" viewBox="0 0 100 100" width="130" height="130" aria-hidden="true">${parts}</svg>`;
  }
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  function fracQuestion(type) {
    if (type === 'shade') {
      const d = pickOne([2, 3, 4, 5, 6, 8]), n = rnd(1, d - 1);
      const opts = new Map([[`${n}/${d}`, fr(n, d)]]);
      for (const [a, b] of [[d - n, d], [n, d + 1], [n + 1, d], [d, n]]) if (a > 0 && b > 0 && opts.size < 3 && !opts.has(`${a}/${b}`)) opts.set(`${a}/${b}`, fr(a, b));
      return { stage: pie(n, d), q: { en: 'What part of the circle is coloured?', ar: 'ما الجزء الملوّن من الدائرة؟' }, o: [...opts.values()],
        why: { en: `${n} of ${d} equal parts are coloured: ${n}/${d}.`, ar: `${n} من ${d} أجزاء متساوية ملوّنة.` } };
    }
    if (type === 'compare') {
      let a, b, c, d;
      do { b = pickOne([2, 3, 4, 5, 6, 8, 10]); d = pickOne([2, 3, 4, 5, 6, 8, 10]); a = rnd(1, b - 1); c = rnd(1, d - 1); } while (a * d === c * b);
      const [big, small] = a / b > c / d ? [[a, b], [c, d]] : [[c, d], [a, b]];
      return { q: { en: 'Which fraction is bigger?', ar: 'أيّ الكسرين أكبر؟' }, o: [fr(...big), fr(...small), `<span>=</span>`],
        why: { en: `${big[0]}/${big[1]} ≈ ${(big[0] / big[1]).toFixed(2)} and ${small[0]}/${small[1]} ≈ ${(small[0] / small[1]).toFixed(2)}.`,
          ar: `حوّل الكسرين إلى مقام واحد ${big[1] * small[1]} وقارن البسطين.` } };
    }
    if (type === 'add') {
      const d = rnd(4, 10), a = rnd(1, d - 2), b = rnd(1, d - 1 - a);
      const opts = new Map([[`${a + b}/${d}`, fr(a + b, d)], [`${a + b}/${2 * d}`, fr(a + b, 2 * d)]]);
      const third = Math.abs(a - b) || a + b + 1; // never equal to a + b
      opts.set(`${third}/${d}`, fr(third, d));
      return { q: { en: 'Add the fractions:', ar: 'اجمع الكسرين:' }, html: `${fr(a, d)} + ${fr(b, d)} = ?`, o: [...opts.values()],
        why: { en: 'Same bottom number (denominator): add the top numbers and keep the bottom.', ar: 'إذا تساوت المقامات نجمع البسطين ونُبقي المقام كما هو.' } };
    }
    const k = pickOne([2, 3, 4, 5]), m = rnd(2, 10), N = k * m; // fraction of a number
    const o = [...new Set([m, m + k, N - m, m * 2].filter((x) => x > 0))].slice(0, 3);
    return { q: { en: `What is one ${['', '', 'half', 'third', 'quarter', 'fifth'][k]} of ${N}?`, ar: `احسب: ${['', '', 'نصف', 'ثلث', 'ربع', 'خمس'][k]} ${N}` }, html: `${fr(1, k)} × ${digits(N)} = ?`, o: o.map((x) => `<b class="qnum">${digits(x)}</b>`),
      why: { en: `Split ${N} into ${k} equal parts: ${N} ÷ ${k} = ${m}.`, ar: `نقسم ${N} إلى ${k} أجزاء متساوية: ${N} ÷ ${k} = ${m}.` } };
  }

  // ================= quiz engine =================
  function startQuiz(kind) {
    let items = [], lang = mainLang();
    if (kind === 'read') {
      const x = PASSAGES.find((p) => p.id === st.passage);
      lang = x.l;
      items = x.qs.map((q) => ({ q: q.q, o: q.o }));
    } else if (kind === 'seerah') {
      const c = SEERAH.find((x) => x.id === st.chap);
      lang = st.chapLang || mainLang();
      items = c.qs.map((q) => ({ q: q.q[lang], o: q.o.map((o) => o[lang]) }));
    } else if (kind === 'gram') {
      lang = st.gramLang || mainLang();
      items = shuffle(GRAMMAR[lang]).slice(0, 5).map((q) => ({ q: q.q, o: q.o, why: q.why }));
    } else if (kind === 'frac') {
      items = shuffle(['shade', 'shade', 'compare', 'add', 'of', 'compare', 'add', 'of']).slice(0, 5).map(fracQuestion);
    }
    // first option is right; shuffle and remember where it went
    items = items.map((it) => { const order = shuffle(it.o.map((_, k) => k)); return { ...it, o: order.map((k) => it.o[k]), a: order.indexOf(0) }; });
    st.quiz = { kind, lang, items, i: 0, right: 0, answered: false, chosen: -1, finished: false };
    go('squiz');
  }
  const skillOf = (q) => (q.kind === 'frac' ? 'frac' : q.kind === 'seerah' ? 'seerah' : `${q.kind}:${q.lang}`);
  const bi = (x) => (typeof x === 'object' ? label(x.en, x.ar) : null); // fractions speak both languages
  const titles = { read: ['Reading', 'القراءة'], seerah: ['Seerah', 'السيرة النبوية'], gram: ['Grammar', 'القواعد'], frac: ['Fractions', 'الكسور'] };
  function squiz() {
    const q = st.quiz;
    if (!q) return study();
    const back = { read: 'spass', seerah: 'schap', gram: 'study', frac: 'study' }[q.kind];
    const head = topbar(label(...titles[q.kind]), back);
    if (q.finished) {
      const pct = q.right / q.items.length;
      const stars = pct >= 0.9 ? 3 : pct >= 0.7 ? 2 : pct >= 0.5 ? 1 : 0;
      return `${head}<section class="dres">
        <div class="bigstars">${[1, 2, 3].map((n) => `<i class="${n <= stars ? 'on' : ''}">★</i>`).join('')}</div>
        <h2>${label(`${q.right} of ${q.items.length} right`, `${q.right} من ${q.items.length} صحيحة`)}</h2>
        <div class="sacts">
          <button class="pill" data-go="${back}">${label('Back', 'رجوع', 'tiny')}</button>
          <button class="bigbtn" data-sagain="1">${label(q.kind === 'gram' || q.kind === 'frac' ? 'More questions' : 'Try again', q.kind === 'gram' || q.kind === 'frac' ? 'أسئلة أخرى' : 'حاول مرة أخرى')} 🔁</button>
        </div></section>`;
    }
    const it = q.items[q.i];
    const tabs = q.kind === 'gram' && langs().length > 1 && q.i === 0 && !q.answered
      ? `<div class="dtabs stabs">${['ar', 'en'].map((x) => `<button class="${x === q.lang ? 'on' : ''}" data-sgram="${x}">${x === 'ar' ? '<b lang="ar">قواعد العربية</b>' : '<b>English grammar</b>'}</button>`).join('')}</div>` : '';
    const qText = bi(it.q) || `<b ${dirOf(q.lang)}>${esc(it.q)}</b>`;
    const optHtml = (o) => (q.kind === 'frac' ? o : `<span ${dirOf(q.lang)}>${esc(o)}</span>`);
    const why = it.why ? (bi(it.why) || `<span ${dirOf(q.lang)}>${esc(it.why)}</span>`) : '';
    return `${head}${tabs}
      <div class="sprog"><i style="width:${(q.i / q.items.length) * 100}%"></i><span>${q.i + 1}/${q.items.length}</span></div>
      <section class="squest">${it.stage || ''}${it.html ? `<div class="sfrac">${it.html}</div>` : ''}<div class="sq">${qText}</div></section>
      <section class="sopts">${it.o.map((o, k) => `<button class="sopt ${q.answered ? (k === it.a ? 'right' : k === q.chosen ? 'wrong' : 'dim') : ''}" data-sopt="${k}">${optHtml(o)}</button>`).join('')}</section>
      ${q.answered ? `<section class="sfeed ${q.chosen === it.a ? 'good' : 'bad'}">
        <b>${q.chosen === it.a ? '✅ ' + label('Correct!', 'إجابة صحيحة!', 'tiny') : '💡 ' + label('Not quite – the right answer is marked.', 'ليست صحيحة – الإجابة الصحيحة باللون الأخضر.', 'tiny')}</b>
        ${why ? `<p>${why}</p>` : ''}
        <button class="bigbtn" data-snext="1">${label(q.i + 1 < q.items.length ? 'Next' : 'Finish', q.i + 1 < q.items.length ? 'التالي' : 'إنهاء')} ➜</button>
      </section>` : ''}`;
  }
  function answer(k) {
    const q = st.quiz;
    if (!q || q.answered) return;
    const it = q.items[q.i];
    q.answered = true; q.chosen = k;
    const ok = k === it.a;
    if (ok) { q.right++; sfx.good(); buzz(15); } else { sfx.oops(); buzz(50); }
    track.answer(skillOf(q), ok);
    ctx.render();
  }
  function nextQ() {
    const q = st.quiz;
    q.i++; q.answered = false; q.chosen = -1;
    if (q.i >= q.items.length) {
      q.finished = true;
      const pct = q.right / q.items.length;
      const stars = pct >= 0.9 ? 3 : pct >= 0.7 ? 2 : pct >= 0.5 ? 1 : 0;
      for (let k = 0; k < stars; k++) addStar();
      if (stars) { confetti(); sfx.win(); }
      if (pct >= 0.6) {
        if (q.kind === 'read' && !done('read').includes(st.passage)) done('read').push(st.passage);
        if (q.kind === 'seerah' && !done('seerah').includes(st.chap)) done('seerah').push(st.chap);
      }
      persist();
      track.lesson(q.kind);
    }
    ctx.render();
  }

  function onClick(t, d) {
    if (d.squiz) { sfx.tap(); startQuiz(d.squiz); return true; }
    if (d.spass) { sfx.tap(); st.passage = d.spass; go('spass'); return true; }
    if (d.schap) { sfx.tap(); st.chap = d.schap; st.chapLang = null; go('schap'); return true; }
    if (d.schlang) { st.chapLang = d.schlang; ctx.render(); return true; }
    if (d.sgram) { st.gramLang = d.sgram; startQuiz('gram'); return true; }
    if (d.sstart) { sfx.tap(); startQuiz(d.sstart); return true; }
    if (d.sopt !== undefined) { answer(Number(d.sopt)); return true; }
    if (d.snext) { sfx.tap(); nextQ(); return true; }
    if (d.sagain) { sfx.tap(); startQuiz(st.quiz.kind); return true; }
    if (d.ssay) {
      if (d.ssay === 'pass') { const x = PASSAGES.find((p) => p.id === st.passage); say([[x.text, x.l]]); }
      else { const c = SEERAH.find((x) => x.id === st.chap); const l = st.chapLang || mainLang(); say([[c.text[l], l]]); }
      return true;
    }
    return false;
  }

  return { screens: { study, sread, spass, sseerah, schap, squiz }, onClick };
}
