/* ATHAR team application form */
(function () {
  'use strict';

  var SB_URL = 'https://jedjixrybyxhanaqokre.supabase.co';
  var SB_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImplZGppeHJ5Ynl4aGFuYXFva3JlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU3MDI4NTYsImV4cCI6MjExMTI3ODg1Nn0.cDuijI1dkCsTh5ycPHUPCugEI1_4xQxCko-uhGBEVJs';
  var STORE = 'athar_team_form_v1';
  var TS_KEY = '0x4AAAAAAHBRsqe3C5XaihML';
  var tsToken = null;
  var tsWidget = null;

  /* ---------------- content ---------------- */

  var DEPARTMENTS = [
    { id: 'hr', ar: 'الموارد البشرية', en: 'HR' },
    { id: 'marketing', ar: 'التسويق والعلاقات العامة', en: 'Marketing & PR' },
    { id: 'research', ar: 'البحث والتدقيق', en: 'Research & Verification' },
    { id: 'content', ar: 'كتابة المحتوى', en: 'Content Writing' },
    { id: 'design', ar: 'التصميم', en: 'Graphic Design' },
    { id: 'editing', ar: 'المونتاج', en: 'Video Editing' }
  ];

  var ABOUT = [
    { id: 'about1', q: 'عرّفنا بنفسك، وحدثنا عن اهتماماتك وأبرز ما يميزك.' },
    { id: 'about2', q: 'لماذا ترغب في الانضمام إلى فريق ATHAR؟ وما الذي جذبك للمشاركة في المشروع؟' },
    { id: 'about3', q: 'ما الذي يجعلك الشخص المناسب للانضمام إلينا؟ وما القيمة التي تستطيع إضافتها للفريق؟' },
    { id: 'about4', q: 'ما الذي تتمنى تحقيقه أو تعلمه من خلال تجربتك مع ATHAR؟' },
    { id: 'about5', q: 'كيف تتعامل مع المسؤوليات والمهام والمواعيد المحددة؟' }
  ];

  var FIELD = {
    hr: [
      { id: 'hr1', q: 'هل لديك خبرة سابقة في مجال الموارد البشرية أو التعامل مع الفرق؟', type: 'long', hint: 'لو عندك خبرة، اذكر مكانها ومدةها باختصار.' },
      { id: 'hr2', q: 'ما المهارات التي تمتلكها وتساعدك في هذا المجال؟', type: 'multi', options: ['التواصل مع الآخرين', 'تنظيم ومتابعة المهام', 'إجراء المقابلات', 'حل المشكلات', 'تقييم الأشخاص', 'أخرى'] },
      { id: 'hr3', q: 'إذا لاحظت أن أحد أعضاء الفريق لا ينفذ مهامه باستمرار، كيف ستتعامل مع الموقف؟', type: 'long' }
    ],
    marketing: [
      { id: 'mk1', q: 'هل لديك خبرة في التسويق أو إدارة صفحات التواصل الاجتماعي؟', type: 'long', hint: 'اذكر المنصات أو الصفحات التي أدرتها إن وجدت.' },
      { id: 'mk2', q: 'ما المهارات التي تمتلكها؟', type: 'multi', options: ['وضع الخطط التسويقية', 'إدارة صفحات التواصل', 'صناعة الأفكار والحملات', 'التواصل وبناء الشراكات', 'تحليل التفاعل والنتائج', 'أخرى'] },
      { id: 'mk3', q: 'إذا انضممت إلى فريق التسويق في ATHAR، ما خطتك لزيادة جمهور المنصة وانتشارها؟ وما الخطوات التي ستعمل عليها لتحقيق ذلك؟', type: 'long' }
    ],
    research: [
      { id: 'rs1', q: 'هل لديك خبرة في البحث وجمع المعلومات والتحقق من المصادر؟', type: 'long' },
      { id: 'rs2', q: 'ما المهارات التي تمتلكها؟', type: 'multi', options: ['البحث على الإنترنت', 'الوصول إلى مصادر موثوقة', 'التحقق من صحة المعلومات', 'تلخيص المعلومات', 'اكتشاف التفاصيل والأخطاء', 'أخرى'] },
      { id: 'rs3', q: 'إذا وجدت فرصة منشورة بمعلومات متضاربة بين مصدرين، كيف ستتحقق منها قبل اعتمادها؟', type: 'long' }
    ],
    content: [
      { id: 'ct1', q: 'هل لديك خبرة في كتابة المحتوى أو المقالات أو السكريبتات؟', type: 'long' },
      { id: 'ct2', q: 'ما أنواع المحتوى التي تستطيع كتابتها؟', type: 'multi', options: ['منشورات السوشيال ميديا', 'المحتوى التعليمي والتوعوي', 'المحتوى التسويقي', 'سكريبتات الفيديو', 'المقالات', 'أخرى'] },
      {
        id: 'ct3', q: 'مهمة تطبيقية: اكتب منشورًا لمنصة ATHAR بعنوان «لماذا يجب على الشباب استغلال الفرص التعليمية؟»', type: 'long',
        hint: 'الشروط: ألا يقل المنشور عن 5 جمل ولا يزيد عن 15 جملة، أسلوب جذاب ومناسب للشباب، أفكار منظمة ولغة واضحة، ويشجع القارئ على التفاعل.',
        sentences: [5, 15]
      }
    ],
    design: [
      { id: 'ds1', q: 'هل لديك خبرة سابقة في التصميم؟ وما البرامج التي تستخدمها؟', type: 'long' },
      { id: 'ds2', q: 'ما أنواع التصميمات التي تستطيع تنفيذها؟', type: 'multi', options: ['منشورات السوشيال ميديا', 'تصميمات Carousel', 'الإعلانات', 'الهوية البصرية', 'أغلفة الفيديوهات', 'أخرى'] },
      { id: 'ds3', q: 'أرفق رابطًا لبعض أعمالك السابقة إن وجد.', type: 'url', optional: true }
    ],
    editing: [
      { id: 'ed1', q: 'هل لديك خبرة سابقة في المونتاج؟ وما البرامج التي تستخدمها؟', type: 'long' },
      { id: 'ed2', q: 'ما أنواع الفيديوهات التي تستطيع تنفيذها؟', type: 'multi', options: ['Reels وShorts', 'فيديوهات تعليمية', 'إضافة المؤثرات والانتقالات', 'إضافة النصوص والترجمة', 'معالجة الصوت', 'أخرى'] },
      { id: 'ed3', q: 'أرفق رابطًا لبعض أعمالك السابقة إن وجد.', type: 'url', optional: true }
    ]
  };

  /* ---------------- state ---------------- */

  var state = {
    step: 1,
    name: '', phone: '', email: '', age: '', location: '', department: '',
    about: {}, field: {}, agree: false
  };

  function dept() {
    for (var i = 0; i < DEPARTMENTS.length; i++) if (DEPARTMENTS[i].id === state.department) return DEPARTMENTS[i];
    return null;
  }

  function save() {
    try {
      localStorage.setItem(STORE, JSON.stringify({
        name: state.name, phone: state.phone, email: state.email, age: state.age,
        location: state.location, department: state.department, about: state.about, field: state.field
      }));
    } catch (e) {}
  }

  function load() {
    try {
      var raw = localStorage.getItem(STORE);
      if (!raw) return false;
      var d = JSON.parse(raw);
      if (!d || typeof d !== 'object') return false;
      var has = (d.name || d.phone || d.email || d.age || d.location || d.department);
      if (!has) return false;
      state.name = d.name || ''; state.phone = d.phone || ''; state.email = d.email || '';
      state.age = d.age || ''; state.location = d.location || ''; state.department = d.department || '';
      var ab = d.about || {}, fl = d.field || {}, k;
      for (k in ab) if (Object.prototype.hasOwnProperty.call(ab, k)) state.about[k] = ab[k];
      for (k in fl) if (Object.prototype.hasOwnProperty.call(fl, k)) state.field[k] = fl[k];
      return true;
    } catch (e) { return false; }
  }

  /* ---------------- helpers ---------------- */

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function el(tag, cls, txt) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt != null) n.textContent = txt;
    return n;
  }
  function trim(v) { return String(v == null ? '' : v).replace(/^\s+|\s+$/g, ''); }
  function digits(v) { return String(v || '').replace(/[^0-9]/g, ''); }
  function sentences(v) {
    return String(v || '').split(/[.!?؟…]+|\n+/).map(function (s) { return trim(s); })
      .filter(function (s) { return s.length > 2; }).length;
  }
  function errFor(key, msg) {
    var n = $('[data-err="' + key + '"]');
    if (n) n.textContent = msg || '';
    var inp = document.getElementById(key);
    if (inp) { if (msg) inp.classList.add('bad'); else inp.classList.remove('bad'); }
  }
  function clearErrors(scope) {
    $$('.err', scope).forEach(function (n) { n.textContent = ''; });
    $$('.bad', scope).forEach(function (n) { n.classList.remove('bad'); });
  }

  /* ---------------- turnstile ---------------- */

  function loadTS() {
    return new Promise(function (res) {
      if (window.turnstile) return res();
      var s = document.createElement('script');
      s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&hl=ar';
      s.async = true; s.defer = true;
      s.onload = function () { res(); };
      s.onerror = function () { res(); };
      document.head.appendChild(s);
      setTimeout(res, 8000);
    });
  }

  function renderTS() {
    loadTS().then(function () {
      if (!window.turnstile) {
        errFor('ts', 'تعذر تحميل التحقق الأمني. حدّث الصفحة وجرب تاني.');
        return;
      }
      if (tsWidget !== null) return;
      try {
        tsWidget = window.turnstile.render('#tsWidget', {
          sitekey: TS_KEY,
          language: 'ar',
          theme: 'light',
          callback: function (t) { tsToken = t; errFor('ts', ''); },
          'expired-callback': function () { tsToken = null; },
          'error-callback': function () {
            errFor('ts', 'تعذر إتمام التحقق الأمني. حدّث الصفحة وجرب تاني.');
            return true;
          }
        });
      } catch (e) {
        errFor('ts', 'تعذر تحميل التحقق الأمني. حدّث الصفحة وجرب تاني.');
      }
    });
  }

  function resetTS() {
    tsToken = null;
    if (window.turnstile && tsWidget !== null) {
      try { window.turnstile.reset(tsWidget); } catch (e) {}
    }
  }

  /* ---------------- render: departments ---------------- */

  var deptsBox = $('#depts');
  DEPARTMENTS.forEach(function (d) {
    var b = el('button', 'dept');
    b.type = 'button';
    b.setAttribute('role', 'radio');
    b.setAttribute('aria-checked', 'false');
    b.dataset.dept = d.id;
    var rd = el('span', 'rd');
    var txt = el('span');
    txt.appendChild(document.createTextNode(d.ar));
    var sm = el('small', null, d.en);
    txt.appendChild(sm);
    b.appendChild(rd); b.appendChild(txt);
    b.addEventListener('click', function () {
      state.department = d.id;
      $$('.dept', deptsBox).forEach(function (x) {
        var on = x.dataset.dept === d.id;
        x.classList.toggle('on', on);
        x.setAttribute('aria-checked', on ? 'true' : 'false');
      });
      errFor('department', '');
      renderFieldQuestions();
      save();
    });
    deptsBox.appendChild(b);
  });

  /* ---------------- render: about questions ---------------- */

  function buildQuestion(q, scope, store, prefix) {
    var wrap = el('div', 'q');
    var lab = el('label', 'qt');
    lab.setAttribute('for', prefix + q.id);
    lab.appendChild(document.createTextNode(q.q + ' '));
    if (!q.optional) { var b = el('b', null, '*'); lab.appendChild(b); }
    else { var o = el('span', 'opt', '(اختياري)'); o.style.cssText = 'color:#6B6070;font-weight:600;font-size:13px'; lab.appendChild(o); }
    wrap.appendChild(lab);

    if (q.type === 'multi') {
      var chips = el('div', 'chips');
      var cur = store[q.id] || { sel: [], other: '' };
      if (!cur.sel) cur = { sel: [], other: '' };
      store[q.id] = cur;
      q.options.forEach(function (op) {
        var c = el('button', 'chip', op);
        c.type = 'button';
        if (cur.sel.indexOf(op) >= 0) c.classList.add('on');
        c.addEventListener('click', function () {
          var i = cur.sel.indexOf(op);
          if (i >= 0) cur.sel.splice(i, 1); else cur.sel.push(op);
          c.classList.toggle('on');
          if (op === 'أخرى') toggleOther();
          errFor(prefix + q.id, '');
          save();
        });
        chips.appendChild(c);
      });
      wrap.appendChild(chips);

      var otherWrap = el('div', 'other-wrap');
      var otherInp = document.createElement('input');
      otherInp.type = 'text';
      otherInp.placeholder = 'اكتب المهارة أو النوع الإضافي';
      otherInp.maxLength = 120;
      otherInp.value = cur.other || '';
      otherInp.addEventListener('input', function () { cur.other = otherInp.value; errFor(prefix + q.id, ''); save(); });
      otherWrap.appendChild(otherInp);
      wrap.appendChild(otherWrap);
      function toggleOther() {
        var on = cur.sel.indexOf('أخرى') >= 0;
        otherWrap.style.display = on ? 'block' : 'none';
        if (on) setTimeout(function () { otherInp.focus(); }, 60);
      }
      toggleOther();
      var e1 = el('small', 'err'); e1.setAttribute('data-err', prefix + q.id); wrap.appendChild(e1);
      return wrap;
    }

    var inp;
    if (q.type === 'url') {
      inp = document.createElement('input');
      inp.type = 'url'; inp.dir = 'ltr'; inp.inputMode = 'url';
      inp.placeholder = 'https://...';
      inp.maxLength = 300;
    } else {
      inp = document.createElement('textarea');
      inp.rows = q.sentences ? 8 : 4;
      inp.maxLength = 4000;
      inp.placeholder = q.sentences ? 'اكتب المنشور هنا...' : 'اكتب إجابتك هنا...';
    }
    inp.id = prefix + q.id;
    inp.value = store[q.id] || '';
    wrap.appendChild(inp);

    if (q.hint) {
      var h = el('div', 'qh');
      h.textContent = q.hint;
      wrap.appendChild(h);
    }
    var cnt = null;
    if (q.sentences) {
      cnt = el('div', 'counter');
      wrap.appendChild(cnt);
      var upd = function () {
        var n = sentences(inp.value);
        cnt.textContent = 'عدد الجمل: ' + n + ' (المطلوب من ' + q.sentences[0] + ' إلى ' + q.sentences[1] + ')';
        cnt.classList.toggle('warn', inp.value.trim() !== '' && (n < q.sentences[0] || n > q.sentences[1]));
      };
      inp.addEventListener('input', upd);
      upd();
    }
    inp.addEventListener('input', function () {
      store[q.id] = inp.value;
      errFor(prefix + q.id, '');
      if (q.sentences && cnt) { /* updated above */ }
      save();
    });
    var e2 = el('small', 'err'); e2.setAttribute('data-err', prefix + q.id); wrap.appendChild(e2);
    return wrap;
  }

  var aboutBox = $('#aboutQs');
  ABOUT.forEach(function (q) {
    aboutBox.appendChild(buildQuestion({ id: q.id, q: q.q, type: 'long' }, aboutBox, state.about, 'a_'));
  });

  /* ---------------- render: department questions ---------------- */

  var fieldBox = $('#fieldQs');
  var fieldHint = $('#deptHint');

  function renderFieldQuestions() {
    fieldBox.innerHTML = '';
    var d = dept();
    if (!d) {
      fieldBox.appendChild(el('div', 'rv-empty', 'اختر المجال أولًا من الخطوة الأولى، وهتظهر هنا الأسئلة الخاصة بيه.'));
      fieldHint.textContent = 'الأسئلة دي خاصة بالمجال اللي اخترته.';
      return;
    }
    fieldHint.textContent = 'الأسئلة دي خاصة بمجال ' + d.ar + ' (' + d.en + ').';
    (FIELD[d.id] || []).forEach(function (q) {
      var qq = { id: q.id, q: q.q, type: q.type, options: q.options, hint: q.hint, sentences: q.sentences, optional: q.optional };
      fieldBox.appendChild(buildQuestion(qq, fieldBox, state.field, 'f_'));
    });
  }

  /* ---------------- validation ---------------- */

  function validPhone(v) {
    var raw = trim(v);
    if (!raw) return false;
    var intl = raw.charAt(0) === '+';
    var d = digits(raw);
    if (!d) return false;
    if (!intl && d.slice(0, 2) === '00') { d = d.slice(2); intl = true; }
    if (d.length < 7 || d.length > 15) return false;
    if (/^([0-9])\1+$/.test(d)) return false;
    return true;
  }
  function validEmail(v) { return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(trim(v)); }
  function validUrl(v) {
    var t = trim(v);
    if (!t) return false;
    return /^(https?:\/\/)?[\w-]+(\.[\w-]+)+([\/?#][^\s]*)?$/i.test(t);
  }

  function validateStep(n) {
    var ok = true;
    var firstBad = null;
    function fail(key, msg, node) {
      ok = false;
      errFor(key, msg);
      if (!firstBad) firstBad = node || document.getElementById(key) || $('[data-err="' + key + '"]');
    }

    if (n === 1) {
      state.name = trim($('#name').value);
      state.phone = trim($('#phone').value);
      state.email = trim($('#email').value);
      state.age = trim($('#age').value);
      state.location = trim($('#location').value);

      if (state.name.length < 2) fail('name', 'اكتب الاسم بالكامل.');
      else if (state.name.length > 80) fail('name', 'الاسم طويل جدًا.');
      if (!state.phone) fail('phone', 'رقم الهاتف مطلوب.');
      else if (!validPhone(state.phone)) fail('phone', 'اكتب رقم هاتف صحيح، مثال: 01xxxxxxxxx أو +201xxxxxxxxx.');
      if (state.email && !validEmail(state.email)) fail('email', 'اكتب بريد إلكتروني صحيح أو اتركه فاضي.');
      var ageN = parseInt(state.age, 10);
      if (!state.age) fail('age', 'السن مطلوب.');
      else if (!(ageN >= 10 && ageN <= 100)) fail('age', 'اكتب سن صحيح بين 10 و 100.');
      if (state.location.length < 2) fail('location', 'اكتب الدولة والمدينة.');
      if (!state.department) fail('department', 'اختر المجال اللي تحب تنضم ليه.', deptsBox);
    }

    if (n === 2) {
      ABOUT.forEach(function (q) {
        var v = trim(state.about[q.id] || '');
        if (v.length < 10) fail('a_' + q.id, 'اكتب إجابة أوضح (10 حروف على الأقل).');
        else if (v.length > 4000) fail('a_' + q.id, 'الإجابة طويلة جدًا.');
      });
    }

    if (n === 3) {
      var d = dept();
      if (!d) { ok = false; firstBad = deptsBox; }
      else (FIELD[d.id] || []).forEach(function (q) {
        var key = 'f_' + q.id;
        if (q.type === 'multi') {
          var cur = state.field[q.id] || { sel: [], other: '' };
          if (!cur.sel || !cur.sel.length) fail(key, 'اختر اختيار واحد على الأقل.');
          else if (cur.sel.indexOf('أخرى') >= 0 && trim(cur.other || '').length < 2) fail(key, 'اكتب النوع الإضافي اللي اخترته في «أخرى».');
          return;
        }
        var v = trim(state.field[q.id] || '');
        if (q.type === 'url') {
          if (v && !validUrl(v)) fail(key, 'اكتب رابط صحيح يبدأ بـ https://');
          return;
        }
        if (!q.optional && v.length < 10) { fail(key, 'اكتب إجابة أوضح (10 حروف على الأقل).'); return; }
        if (q.sentences && v) {
          var c = sentences(v);
          if (c < q.sentences[0]) fail(key, 'المنشور لازم يكون ' + q.sentences[0] + ' جمل على الأقل (كتبت ' + c + ').');
          else if (c > q.sentences[1]) fail(key, 'المنشور لازم يكون ' + q.sentences[1] + ' جملة كحد أقصى (كتبت ' + c + ').');
        }
      });
    }

    if (!ok && firstBad) {
      try { firstBad.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {}
    }
    return ok;
  }

  /* ---------------- navigation ---------------- */

  function go(n, skipValidation) {
    if (!skipValidation && n > state.step) {
      for (var s = state.step; s < n; s++) if (!validateStep(s)) return;
    }
    state.step = n;
    $$('.pane').forEach(function (p) { p.classList.toggle('is-on', p.dataset.pane === String(n)); });
    $$('.step').forEach(function (li) {
      var i = Number(li.dataset.step);
      li.classList.toggle('is-on', i === n);
      li.classList.toggle('is-done', i < n);
    });
    $('#barFill').style.width = (n / 4 * 100) + '%';
    if (n === 4) { renderReview(); renderTS(); }
    try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { window.scrollTo(0, 0); }
  }

  $$('[data-next]').forEach(function (b) {
    b.addEventListener('click', function () { go(Number(b.dataset.next)); });
  });
  $$('[data-prev]').forEach(function (b) {
    b.addEventListener('click', function () { go(Number(b.dataset.prev), true); });
  });

  /* ---------------- review ---------------- */

  function row(k, v) {
    var r = el('div', 'rv-row');
    r.appendChild(el('span', 'k', k));
    r.appendChild(el('span', 'v', v && trim(v) ? v : '—'));
    return r;
  }
  function block(title, rows, editTo) {
    var b = el('div', 'rv-block');
    var h = el('div', 'rv-head');
    h.appendChild(el('h3', null, title));
    var e = el('button', 'rv-edit', 'تعديل');
    e.type = 'button';
    e.addEventListener('click', function () { go(editTo, true); });
    h.appendChild(e);
    b.appendChild(h);
    var body = el('div', 'rv-body');
    rows.forEach(function (r) { body.appendChild(r); });
    b.appendChild(body);
    return b;
  }
  function multiText(v) {
    if (!v) return '';
    var sel = v.sel || [];
    var out = sel.filter(function (s) { return s !== 'أخرى'; }).slice();
    if (sel.indexOf('أخرى') >= 0 && trim(v.other || '')) out.push('أخرى: ' + trim(v.other));
    return out.join('، ');
  }

  function renderReview() {
    var box = $('#review');
    box.innerHTML = '';
    var d = dept();

    box.appendChild(block('المعلومات الشخصية', [
      row('الاسم بالكامل', state.name),
      row('رقم الهاتف', state.phone),
      row('البريد الإلكتروني', state.email || 'لم يُذكر'),
      row('السن', state.age),
      row('الدولة والمدينة', state.location),
      row('المجال', d ? d.ar + ' (' + d.en + ')' : '')
    ], 1));

    box.appendChild(block('معلومات عنك', ABOUT.map(function (q) {
      return row(q.q, state.about[q.id]);
    }), 2));

    if (d) {
      box.appendChild(block('معلومات عن المجال — ' + d.ar, (FIELD[d.id] || []).map(function (q) {
        var v = state.field[q.id];
        return row(q.q, q.type === 'multi' ? multiText(v) : v);
      }), 3));
    }
  }

  /* ---------------- summaries for the dashboard ---------------- */

  function buildSummaries() {
    var d = dept();
    var skills = 'المجال المطلوب: ' + (d ? d.ar + ' (' + d.en + ')' : '—');
    var aboutLines = ABOUT.map(function (q) {
      return '— ' + q.q + '\n' + trim(state.about[q.id] || '');
    });
    var fieldLines = (d ? (FIELD[d.id] || []) : []).map(function (q) {
      var v = q.type === 'multi' ? multiText(state.field[q.id]) : trim(state.field[q.id] || '');
      return '— ' + q.q + '\n' + (v || 'لم يُذكر');
    });
    return {
      skills: skills,
      team: aboutLines.join('\n\n'),
      content: fieldLines.join('\n\n')
    };
  }

  /* ---------------- submit ---------------- */

  var sendNote = $('#sendNote');

  function note(msg) { sendNote.textContent = msg || ''; }

  $('#f').addEventListener('submit', function (ev) {
    ev.preventDefault();
    note('');
    if ($('#hp').value) return; /* honeypot */
    if (!validateStep(1) || !validateStep(2) || !validateStep(3)) {
      var bad = state.step; go(bad, true); return;
    }
    if (!$('#agree').checked) {
      errFor('agree', 'لازم توافق على استخدام البيانات قبل الإرسال.');
      try { $('#agree').scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {}
      return;
    }
    errFor('agree', '');
    if (!tsToken) {
      errFor('ts', 'لازم تأكد إنك مش روبوت قبل الإرسال.');
      try { $('#tsBox').scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {}
      return;
    }

    var s = buildSummaries();
    var d = dept();
    var payload = {
      p: {
        name: state.name,
        phone: state.phone,
        email: state.email || '',
        age: parseInt(state.age, 10),
        location: state.location,
        department: d ? d.ar + ' (' + d.en + ')' : '',
        department_id: d ? d.id : '',
        skills_summary: s.skills,
        about_summary: s.team,
        field_summary: s.content,
        answers: { about: state.about, field: state.field }
      }
    };

    var btn = $('#sendBtn');
    btn.disabled = true;
    var old = btn.textContent;
    btn.textContent = 'بيتم الإرسال...';

    fetch(SB_URL + '/rest/v1/rpc/submit_team_application', {
      method: 'POST',
      headers: { 'apikey': SB_KEY, 'Authorization': 'Bearer ' + SB_KEY, 'Content-Type': 'application/json', 'x-turnstile-token': tsToken },
      body: JSON.stringify(payload)
    }).then(function (r) {
      return r.text().then(function (t) {
        if (r.ok) return { ok: true };
        var m = '';
        try { m = (JSON.parse(t).message || ''); } catch (e) { m = t || ''; }
        return { ok: false, msg: m };
      });
    }).then(function (res) {
      if (res.ok) {
        try { localStorage.removeItem(STORE); } catch (e) {}
        $('#formCard').hidden = true;
        var done = $('#doneCard');
        done.hidden = false;
        $('#doneSub').textContent = state.name + ' — ' + (d ? d.ar : '');
        try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { window.scrollTo(0, 0); }
        return;
      }
      btn.disabled = false;
      btn.textContent = old;
      var m = res.msg || '';
      if (m.indexOf('invalid phone') >= 0) note('رقم الهاتف غير صحيح، راجعه وجرب تاني.');
      else if (m.indexOf('invalid email') >= 0) note('البريد الإلكتروني غير صحيح.');
      else if (m.indexOf('too many submissions') >= 0) note('قدّمت طلبات كتير في وقت قصير، جرب تاني بعد شوية.');
      else if (m.indexOf('invalid department') >= 0) note('اختر المجال من جديد وجرب.');
      else if (m.indexOf('duplicate submission') >= 0) note('نفس الطلب اتبعت قبل كدا، استنى شوية وجرب تاني.');
      else if (m.indexOf('captcha_failed') >= 0) { note('التحقق الأمني لم يكتمل، جرّبه تاني.'); resetTS(); }
      else if (m.indexOf('missing') >= 0) note('في بيانات ناقصة، راجع الخطوات السابقة.');
      else note('حصلت مشكلة وإحنا بنبعت الطلب، جرب تاني بعد شوية.');
    }).catch(function () {
      btn.disabled = false;
      btn.textContent = old;
      note('مش قادرين نوصل للسيرفر، اتأكد من الإنترنت وجرب تاني.');
    });
  });

  /* ---------------- boot ---------------- */

  function fillInputs() {
    $('#name').value = state.name;
    $('#phone').value = state.phone;
    $('#email').value = state.email;
    $('#age').value = state.age;
    $('#location').value = state.location;
    if (state.department) {
      $$('.dept', deptsBox).forEach(function (x) {
        var on = x.dataset.dept === state.department;
        x.classList.toggle('on', on);
        x.setAttribute('aria-checked', on ? 'true' : 'false');
      });
    }
    ABOUT.forEach(function (q) {
      var n = document.getElementById('a_' + q.id);
      if (n) n.value = state.about[q.id] || '';
    });
    renderFieldQuestions();
    $$('#fieldQs input, #fieldQs textarea').forEach(function (n) {
      var id = n.id.replace(/^f_/, '');
      var v = state.field[id];
      if (n.type === 'checkbox' || n.type === 'button') return;
      if (typeof v === 'string') n.value = v;
      else if (v && typeof v === 'object' && typeof v.other === 'string') n.value = v.other;
    });
  }

  ['name', 'phone', 'email', 'age', 'location'].forEach(function (id) {
    var n = document.getElementById(id);
    n.addEventListener('input', function () {
      state[id] = n.value;
      errFor(id, '');
      save();
    });
    n.addEventListener('blur', function () {
      if (id === 'phone' && trim(n.value) && !validPhone(n.value)) errFor('phone', 'رقم الهاتف شكله غير صحيح.');
      if (id === 'email' && trim(n.value) && !validEmail(n.value)) errFor('email', 'البريد الإلكتروني شكله غير صحيح.');
    });
  });

  $('#agree').addEventListener('change', function () { errFor('agree', ''); });

  $('#resetBtn').addEventListener('click', function () {
    try { localStorage.removeItem(STORE); } catch (e) {}
    location.reload();
  });

  var restored = load();
  fillInputs();
  if (restored) {
    $('#restore').hidden = false;
    /* restore step 1 quietly; user can continue from anywhere */
  }
  go(1, true);
})();
