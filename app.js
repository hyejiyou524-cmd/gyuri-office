/* Gyuri Office — 귤이 비서실 */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* 저장소 (이 기기 브라우저에만) */
  var store = {
    get: function (k, d) {
      try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); }
      catch (e) { return d; }
    },
    set: function (k, v) {
      try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
    }
  };

  /* ── 탭 ───────────────────────────────────────── */
  var tabs = $$('.tabs button');
  var panels = $$('.panel');

  function selectTab(name) {
    tabs.forEach(function (b) {
      b.setAttribute('aria-selected', String(b.dataset.tab === name));
    });
    panels.forEach(function (p) {
      if (p.id === 'panel-' + name) { p.hidden = false; }
      else { p.hidden = true; }
      p.classList.remove('panel');
      void p.offsetWidth;
      if (!p.hidden) { p.classList.add('panel'); }
    });
    if (name !== 'office') { closeDetail(); }
  }

  tabs.forEach(function (btn) {
    btn.addEventListener('click', function () {
      selectTab(btn.dataset.tab);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  /* 스크롤 시 탭 바 그림자 */
  var tabsWrap = $('.tabs-wrap');
  function onScroll() {
    if (tabsWrap) { tabsWrap.classList.toggle('is-stuck', window.scrollY > 4); }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── 모션 토글 ────────────────────────────────── */
  var stage = $('#stage');
  var motionBtn = $('#motionToggle');
  var motionLabel = $('.m-label', motionBtn);
  var motionOn = store.get('gyuri-office:motion:v1', true) !== false;

  function paintMotion() {
    motionBtn.setAttribute('aria-pressed', String(motionOn));
    if (motionLabel) { motionLabel.textContent = motionOn ? '모션 ON' : '모션 OFF'; }
    if (stage) { stage.classList.toggle('motion', motionOn); }
  }
  paintMotion();
  motionBtn.addEventListener('click', function () {
    motionOn = !motionOn;
    store.set('gyuri-office:motion:v1', motionOn);
    paintMotion();
  });

  /* ── 파트 핀 ──────────────────────────────────── */
  var PARTS = {
    hq: {
      name: '지휘실', tag: '총괄',
      title: '대기 중인 안건이 모두 정리됐어요',
      desc: '정해 주신 내용대로 각 파트와 작업실 루틴이 순조롭게 돌아가고 있어요.',
      nums: [['가동 파트', '5개'], ['대기 안건', '0건'], ['레벨', 'Lv.3']]
    },
    meeting: {
      name: '대회의실', tag: '정리 완료',
      title: '지금은 대기 안건이 없어요',
      desc: '새로 결정이 필요한 일이 생기면 여기에 모아둘게요.',
      nums: [['안건', '0건']]
    },
    bible: {
      name: '성경통독', tag: '웹앱 3종',
      title: '세 앱 모두 라이브 정상',
      desc: '성경통독(연대기) 365일, 성경 가이드 66권 1,189장, 성경 바로보기 66권 한 장 정리 — 세 앱 모두 열려 있어요.',
      nums: [['통독표', '365일'], ['성경 가이드', '1,189장'], ['바로보기', '84쪽']],
      links: [
        ['성경통독(연대기) 앱 열기 ↗', 'https://hyejiyou524-cmd.github.io/bible-reading-2027/'],
        ['성경 가이드 앱 열기 ↗', 'https://hyejiyou524-cmd.github.io/bible-guide/'],
        ['성경 바로보기 앱 열기 ↗', 'https://hyejiyou524-cmd.github.io/bible-overview/']
      ]
    },
    review: {
      name: '리뷰·포인트', tag: '쿠팡',
      title: '36,570점 · 대기 34건',
      desc: '14:00 데일리 리뷰로 대기 건을 이어서 쓰고 있어요. 리뷰 랭킹 136,604등. 문체·사실 확인 규칙은 그대로 지켜요.',
      nums: [['누적', '205건'], ['대기', '34건'], ['진행률', '86%']]
    },
    contest: {
      name: '체험단실', tag: '매일 10:00',
      title: '12/03 신규 9건 응모',
      desc: '지그재그·SSG 무료 체험단을 확인해 조건이 맞는 것만 응모해요(아이폰 16 프로 맥스 기준 반영). 카카오·무신사는 빼 두었어요.',
      nums: [['지그재그', '167건'], ['SSG', '40건']]
    },
    lounge: {
      name: '라운지', tag: '쉼',
      title: '잠깐 쉬어가는 자리',
      desc: '매일 22:00에 내일 옷차림 브리핑이 도착해요. 그 전에 따뜻한 차 한 잔 어떠세요?',
      nums: [['밤 브리핑', '22:00']]
    }
  };

  var pins = $$('.pin');
  var detail = $('#partDetail');
  var pdName = $('#pdName'), pdTag = $('#pdTag'), pdTitle = $('#pdTitle'),
      pdDesc = $('#pdDesc'), pdNums = $('#pdNums'),
      pdLinks = [$('#pdLink'), $('#pdLink2'), $('#pdLink3')];

  function closeDetail() {
    if (!detail) { return; }
    detail.hidden = true;
    pins.forEach(function (p) { p.setAttribute('aria-pressed', 'false'); });
  }

  function openDetail(key) {
    var part = PARTS[key];
    if (!part) { return; }
    pdName.textContent = part.name;
    pdTag.textContent = part.tag;
    pdTitle.textContent = part.title;
    pdDesc.textContent = part.desc;

    pdNums.innerHTML = '';
    (part.nums || []).forEach(function (n) {
      var d = document.createElement('div');
      d.className = 'pd-num';
      var b = document.createElement('b');
      b.textContent = n[1];
      var s = document.createElement('span');
      s.textContent = n[0];
      d.appendChild(b); d.appendChild(s);
      pdNums.appendChild(d);
    });

    pdLinks.forEach(function (a, i) {
      if (!a) { return; }
      var l = (part.links || [])[i];
      if (l) {
        a.href = l[1];
        a.hidden = false;
        a.textContent = l[0];
      } else {
        a.hidden = true;
        a.removeAttribute('href');
      }
    });

    detail.hidden = false;
    pins.forEach(function (p) {
      p.setAttribute('aria-pressed', String(p.dataset.part === key));
    });
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { return; }
    /* 오피스 카드가 탭 바 바로 아래에 오도록 스크롤해 핀과 상세 카드를 함께 보여 줌 */
    var officeCard = $('.office-card');
    if (officeCard && window.innerWidth <= 520) {
      var top = officeCard.getBoundingClientRect().top + window.scrollY - (tabsWrap ? tabsWrap.offsetHeight + 6 : 70);
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  }

  pins.forEach(function (pin) {
    pin.addEventListener('click', function () {
      if (pin.getAttribute('aria-pressed') === 'true') { closeDetail(); return; }
      openDetail(pin.dataset.part);
    });
  });
  $('#pdClose').addEventListener('click', closeDetail);

  /* ── 내 메모 ─────────────────────────────────── */
  var MEMO_KEY = 'gyuri-office:memos:v1';
  var memos = store.get(MEMO_KEY, []);
  if (!Array.isArray(memos)) { memos = []; }

  var list = $('#memoList'), empty = $('#memoEmpty'), form = $('#memoForm');
  var titleInput = $('#memoTitle'), contentInput = $('#memoContent');

  function stamp(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) { return ''; }
    return (d.getMonth() + 1) + '월 ' + d.getDate() + '일 ' +
      String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }

  function save() { store.set(MEMO_KEY, memos); }

  function render() {
    list.innerHTML = '';
    memos.forEach(function (m) {
      var row = document.createElement('div');
      row.className = 'memo' + (m.done ? ' done' : '');

      var check = document.createElement('button');
      check.type = 'button';
      check.className = 'memo-check';
      check.setAttribute('aria-label', m.done ? '완료 취소' : '완료로 표시');
      check.textContent = '✓';
      check.addEventListener('click', function () {
        m.done = !m.done;
        save(); render();
      });

      var body = document.createElement('div');
      body.className = 'memo-body';
      var b = document.createElement('b');
      b.textContent = m.title || '(제목 없음)';
      body.appendChild(b);
      if (m.content) {
        var p = document.createElement('p');
        p.textContent = m.content;
        body.appendChild(p);
      }
      var meta = document.createElement('div');
      meta.className = 'memo-meta';
      meta.textContent = stamp(m.at) + (m.done ? ' · 완료' : '');
      body.appendChild(meta);

      var del = document.createElement('button');
      del.type = 'button';
      del.className = 'memo-del';
      del.setAttribute('aria-label', '메모 삭제');
      del.textContent = '×';
      del.addEventListener('click', function () {
        memos = memos.filter(function (x) { return x.id !== m.id; });
        save(); render();
      });

      row.appendChild(check);
      row.appendChild(body);
      row.appendChild(del);
      list.appendChild(row);
    });
    empty.hidden = memos.length > 0;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var title = (titleInput.value || '').trim();
    var content = (contentInput.value || '').trim();
    if (!title && !content) { titleInput.focus(); return; }
    memos.unshift({
      id: 'm' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      title: title || content.slice(0, 24),
      content: title ? content : '',
      done: false,
      at: new Date().toISOString()
    });
    save(); render();
    form.reset();
    titleInput.focus();
  });

  render();
})();
