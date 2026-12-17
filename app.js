/* Giao diện: điều hướng, tiến độ (lưu trên máy), bài luyện chấm tự động, thẻ nhớ, đề thử bấm giờ. */
'use strict';

const app = document.getElementById('app');
const KEY = 'dgdn-v1';
const blank = () => ({ ls: {}, g: {}, q: {}, o: {}, c: {}, mk: {} });
let S = blank();
try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && typeof s === 'object') S = Object.assign(blank(), s); } catch (e) { /* bỏ qua */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* bỏ qua */ } };
let timers = [];
let uid = 0;

const GROUPS = [
  { t: 'Câu 4 · FCFE tổng hợp', p: '4đ', g: ['lctt', 'dcf', 'fcf', 'capm'] },
  { t: 'Câu 2 · Tài sản thuần', p: '≈2đ', g: ['anc', 'nd59'] },
  { t: 'Câu 3 · Bài ngắn còn lại', p: '≈2đ', g: ['gordon', 'ddm', 'pepb', 'pe', 'composite', 'wacc', 'tvm', 'risk'] }
];
/* Trọng số khi trộn đề: dạng nhiều điểm, đã ra trong đề thật thì gặp nhiều hơn */
const W = { lctt: 6, dcf: 5, anc: 6, fcf: 2, capm: 2, nd59: 2, gordon: 2, ddm: 2, pepb: 2, pe: 2, composite: 2, wacc: 1, tvm: 1.5, risk: .5 };
const SHORT = { nen: 'CAPM · WACC', lctt: 'FCFE từ LCTT', fcf: 'FCFE · FCFF', dcf: 'Chiết khấu FCF', anc: 'ANC', nd59: 'NĐ59', gordon: 'Gordon', ddm: 'Cổ tức nhiều GĐ', pepb: 'P/E · P/B', pegordon: 'P/E hợp lý', tonghop: 'Bài tổng hợp', wacc: 'WACC', tvm: 'Tiền tệ', c1goc: 'Từ số 0: DN, giá trị', c1coso: 'Cơ sở giá trị', c1nt: '5 nguyên tắc', c1yt: 'Yếu tố ảnh hưởng', c1pp: 'Chọn phương pháp', c1khung: 'Khung trả lời', c1luyen: 'Luyện tình huống', risk: 'Rủi ro' };
const DAYS = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];

const dayName = d => { const [y, m, dd] = d.split('-').map(Number); return `${DAYS[new Date(Date.UTC(y, m - 1, dd)).getUTCDay()]} ${dd}/${m}`; };
const at = (d, hm) => new Date(`${d}T${hm}:00+07:00`).getTime();
const endT = b => b.to === '23:59' ? at(b.d, '23:59') + 60000 : at(b.d, b.to);
const hmTo = b => b.to === '23:59' ? '24:00' : b.to;
const trackOf = id => TRACKS.find(t => t.lessons.includes(id));
const nextLesson = () => ORDER.find(id => !S.ls[id]);
const lis = a => a.map(x => `<li>${x}</li>`).join('');
const sec = (t, body, id) => `<section class="sec"${id ? ` id="${id}"` : ''}><h2>${t}</h2>${body}</section>`;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const cta = (href, small, big, sub) => `<a class="cta" href="${href}"><span><small>${small}</small><b>${big}</b>${sub ? `<em>${sub}</em>` : ''}</span><span class="arr" aria-hidden="true">→</span></a>`;
const back = (href, t) => `<a class="back" href="${href}">‹ ${t}</a>`;
const mastered = g => !!(S.g[g] && S.g[g].m);

function countdown() {
  const ms = new Date(EXAM.at).getTime() - Date.now();
  if (ms <= 0) return 'Đến giờ thi';
  const h = Math.floor(ms / 36e5), m = Math.floor(ms % 36e5 / 6e4);
  return (h ? `<b>${h}</b> giờ ` : '') + `<b>${m}</b> phút`;
}
const ptsNum = p => parseFloat(String(p).replace(/[^\d,.]/g, '').replace(',', '.')) || 0;

/* ================= Trang chính ================= */
const TIPS = `<h3>Chia 90 phút</h3>
  <div class="alloc">
    <div><span>Đọc cả đề, chọn câu chắc nhất làm trước</span><b>3′</b></div>
    <div><span>Câu ANC (cơ học, nhanh)</span><b>15′</b></div>
    <div><span>Câu 4 điểm (FCFE)</span><b>35′</b></div>
    <div><span>Bài ngắn còn lại</span><b>15′</b></div>
    <div><span>Câu lý thuyết tình huống</span><b>15′</b></div>
    <div><span>Soát đơn vị, kết luận, nhận xét</span><b>7′</b></div>
  </div>
  <h3>Cách giữ điểm</h3>
  <ol class="tips">
    <li>Viết công thức trước rồi mới thay số: tính nhầm vẫn còn điểm công thức.</li>
    <li>Bước trung gian giữ 4 chữ số thập phân; kết quả cuối ghi rõ đơn vị (trđ, tỷ, đ/CP).</li>
    <li>Không được dùng tài liệu: tự bấm máy hệ số niên kim, ví dụ PVIFA(10%, 5) = (1 − 1,1^−5) ÷ 0,1 = 3,7908.</li>
    <li>Mỗi kết quả kèm một câu nhận xét: so với giá thị trường, nên mua hay không, vì sao.</li>
    <li>Câu ANC: kẻ bảng từng khoản +/−, giám khảo chấm theo từng dòng.</li>
    <li>Câu lý thuyết: đi đủ 4 bước (mục đích → cơ sở giá trị → phương pháp → nguyên tắc) và có câu “không dùng … vì …”.</li>
  </ol>`;

const SRC = `<div class="dl">
    <div><b>Chắc chắn</b><span>Thông báo của giảng viên cho lớp: 90 phút, 4 câu (1 lý thuyết tình huống trọng tâm Chương 1, 2 bài tập ngắn, 1 bài tổng hợp 4 điểm), có ý nhận xét/giải thích, phạm vi cả 5 chương. Không cần học sâu: siêu lợi nhuận, P/S, EV/EBITDA.</span></div>
    <div><b>Bằng chứng mạnh</b><span>2 đề thi kết thúc học phần HK1 2025–2026, lớp D23KT (Đề 02 và Đề 04): cả hai đều có câu tài sản thuần (3đ) và câu FCFE từ báo cáo lưu chuyển tiền tệ (4đ). Lời giải trong trang được tự giải và tính lại bằng máy.</span></div>
    <div><b>Ước đoán</b><span>Điểm của Câu 1–3 và dạng của Câu 3 chưa được xác nhận. Câu 3 được chuẩn bị theo các dạng trong slide và file bài tập.</span></div>
    <div><b>Tài liệu gốc</b><span>Slide 5 chương ĐGDN, file Bài tập ĐGDN, bài giảng ĐGDN của Học viện (2017), hệ thống câu hỏi ôn tập.</span></div>
  </div>
  <p class="note">Trang ôn tập cá nhân, không phải tài liệu chính thức của Học viện. Tiến độ chỉ lưu trên trình duyệt của máy này.</p>
  <button class="btn ghost small" data-x="wipe">Xóa toàn bộ tiến độ</button>`;

function vHome() {
  const nx = nextLesson(), now = Date.now();
  const nDone = ORDER.filter(id => S.ls[id]).length, gids = Object.keys(GEN), nM = gids.filter(mastered).length;
  const cur = PLAN.find(b => now < endT(b));
  const before = new Date(EXAM.at).getTime() > now;
  app.className = 'home';
  app.innerHTML = `
  <section class="band"><div class="band-in">
    <div>
      <p class="band-brand"><span>Ôn thi · Định giá doanh nghiệp</span>${themeBtn()}</p>
      <div class="cd" id="cd">${countdown()}</div>
      <p class="cd-sub">${before ? 'nữa là vào phòng thi · 10:00, Thứ Sáu 18/12' : 'Chúc bạn làm bài tốt.'}</p>
      <p class="band-prog"><b>${nDone}/${ORDER.length}</b> bài đã học · <b>${nM}/${gids.length}</b> dạng đã thành thạo</p>
    </div>
    ${nx ? cta(`#bai-${nx}`, `Học tiếp · ${trackOf(nx).short}`, LESSONS[nx].t, nextSub(nx)) : cta('#de', 'Đã học hết lộ trình', 'Làm đề thử bấm giờ 90′')}
  </div></section>
  <div class="hgrid">
    <div class="h-sheet">${sheet()}</div>
    <div class="h-plan">${cur ? nowCard(cur, now) : ''}<section class="card"><h2>Lịch ôn đến giờ thi</h2>${timeline(now)}</section></div>
    <section class="card h-tips"><h2>Trong phòng thi</h2>${TIPS}</section>
    <section class="card h-src"><h2>Trang này dựa trên gì</h2>${SRC}</section>
  </div>`;
  timers.push(setInterval(() => { const el = document.getElementById('cd'); if (el) el.innerHTML = countdown(); }, 20000));
  app.onclick = e => {
    const t = e.target.closest('[data-x="wipe"]'); if (!t) return;
    twice(t, 'Bấm lần nữa để xóa toàn bộ tiến độ', () => { S = blank(); save(); route(); });
  };
}

/* Tờ đề: câu xếp theo thứ tự trong đề; số khoanh đỏ là thứ tự nên học */
function sheet() {
  const got = sum(EXAM.qs.map(q => ptsNum(q.pts) * q.lessons.filter(id => S.ls[id]).length / q.lessons.length));
  return `<section class="sheet" aria-label="Đề thi trông thế nào">
    <header class="sh-head">
      <div><h2 class="sh-t">Đề thi kết thúc học phần</h2><p class="sh-s">Định giá doanh nghiệp</p><p class="sh-m">90 phút · 4 câu · 10 điểm</p></div>
      <div class="sbox" title="Phần điểm của đề mà bạn đã học xong bài, tính theo từng câu"><span class="k">Đã ôn</span><span class="v">${fmt(got, 1)}<small>/10</small></span></div>
    </header>
    ${EXAM.qs.map(sheetRow).join('')}
    <p class="sh-note">Học theo số khoanh đỏ: chắc câu này rồi mới sang câu sau.</p>
    <footer class="sh-foot"><i>Được dùng máy tính. Không được dùng tài liệu.</i><br>Mô phỏng theo thông báo của giảng viên và 2 đề thi năm 2025. Điểm Câu 1–3 là ước tính.</footer>
  </section>`;
}

function sheetRow(q) {
  const ls = q.lessons, done = ls.filter(id => S.ls[id]).length, all = done === ls.length;
  const first = ls.find(id => !S.ls[id]) || ls[0];
  return `<a class="sq${all ? ' done' : ''}" href="#bai-${first}">
    <div class="sq-b">
      <p class="sq-h"><b>${q.n}</b> (${q.pts.replace('đ', ' điểm')}). ${q.title}</p>
      <p class="sq-c">${q.ch}</p>
      <ul class="sq-d">${lis(q.types)}</ul>
      <span class="sq-go">${all ? 'Ôn lại câu này' : done ? 'Học tiếp câu này' : 'Bắt đầu câu này'} →</span>
    </div>
    <div class="sq-m"><span class="ring" title="Thứ tự nên học">${q.pr}</span><span class="pen">${q.pen}</span><span class="pen pg">${all ? '<i class="tick"></i> xong' : `${done}/${ls.length} bài`}</span></div>
  </a>`;
}

const nextSub = id => { const tr = trackOf(id), i = tr.lessons.indexOf(id); return `Bài ${i + 1}/${tr.lessons.length} của ${tr.short.split(' · ')[0]} · ${LESSONS[id].time}`; };

function nowCard(b, now) {
  const live = now >= at(b.d, b.from);
  return `<section class="card nowc"><p class="now-k"><span class="pen">${live ? 'Theo lịch, bây giờ' : 'Lịch tiếp theo'}</span><span>${dayName(b.d)} · ${b.from}–${hmTo(b)}</span></p><p class="now-t">${b.t}</p>${chips(b)}</section>`;
}

function timeline(now) {
  let last = '';
  const live = PLAN.findIndex(b => now >= at(b.d, b.from) && now < endT(b));
  const next = live < 0 ? PLAN.findIndex(b => now < at(b.d, b.from)) : -1;
  return '<ol class="tl">' + PLAN.map((b, i) => {
    const st = i === live ? 'now' : i === next ? 'next' : now >= endT(b) ? 'past' : '';
    const tag = st === 'now' ? 'bây giờ' : st === 'next' ? 'tiếp theo' : '';
    const day = b.d !== last ? `<li class="day">${dayName(b.d)}</li>` : ''; last = b.d;
    return `${day}<li class="${st}"><span class="time">${b.from}<br>${hmTo(b)}${tag ? `<span class="now-tag">${tag}</span>` : ''}</span><div><div>${b.t}</div>${chips(b)}</div></li>`;
  }).join('') + '</ol>';
}

function chips(b) {
  const a = (b.ls || []).map(id => `<a class="chip${S.ls[id] ? ' done' : ''}" href="#bai-${id}">${S.ls[id] ? '✓ ' : ''}${SHORT[id] || id}</a>`);
  [].concat(b.mock || []).forEach(id => { const m = MOCKS.find(x => x.id === id); if (m) a.push(`<a class="chip mk" href="#de-${m.id}">${m.t}</a>`); });
  if (b.cards) a.push('<a class="chip" href="#the">Thẻ nhớ</a>');
  return a.length ? `<div class="chips">${a.join('')}</div>` : '';
}

/* ================= Lộ trình ================= */
function vPath() {
  app.innerHTML = `<header class="top"><p class="eyebrow">${ORDER.length} bài · học từ trên xuống</p><h1>Lộ trình</h1>
    <p class="sub">Mỗi bài có bài mẫu và bài luyện ngẫu nhiên: làm đúng 3 bài liên tiếp là thành thạo, bài học tự đánh dấu xong.</p></header>
    ${TRACKS.map((t, ti) => {
      const done = t.lessons.filter(id => S.ls[id]).length, q = EXAM.qs.find(z => z.lessons.join() === t.lessons.join());
      return `<section class="track">
        <div class="tr-h"><span class="ring" title="Thứ tự nên học">${ti + 1}</span><div><h2>${t.name}</h2><div class="tr-m">${t.pts} · ${done}/${t.lessons.length} bài</div></div></div>
        <p class="tr-why">${t.why}</p>
        ${q ? `<details class="acc"><summary>Dạng có thể gặp</summary><ul>${lis(q.types)}</ul><p class="note">${q.ex}</p></details>` : ''}
        <div class="list">${t.lessons.map((id, i) => lessonRow(id, i)).join('')}</div>
      </section>`;
    }).join('')}`;
}

function lessonRow(id, i) {
  const L = LESSONS[id], done = !!S.ls[id];
  const kind = L.gen ? (mastered(L.gen) ? 'đã thành thạo' : 'có bài luyện') : L.learn ? 'lý thuyết dễ hiểu, có tự kiểm tra' : L.mcq ? 'trắc nghiệm tình huống' : L.open ? 'tự luận, tự chấm' : '';
  return `<a class="li" href="#bai-${id}"><span class="ic${done ? ' done' : ''}">${done ? '<i class="tick" title="Đã học xong"></i>' : i + 1}</span><span class="tx"><b>${L.t}</b><small>${L.time}${kind ? ' · ' + kind : ''}</small></span><span class="chev" aria-hidden="true">›</span></a>`;
}

/* ================= Bài học ================= */
const doneBtn = id => `<button class="btn block${S.ls[id] ? ' okb' : ' pri'}" data-x="done">${S.ls[id] ? '✓ Đã học xong (bấm để bỏ đánh dấu)' : 'Đánh dấu đã học xong'}</button>`;

function vLesson(id) {
  const L = LESSONS[id]; if (!L) return vPath();
  const tr = trackOf(id), nx = ORDER[ORDER.indexOf(id) + 1];
  const jumps = [];
  if (L.learn) L.learn.forEach((y, i) => jumps.push(['y' + (i + 1), `${i + 1}. ${y.k}`]));
  if (L.f) jumps.push(['s-f', 'Công thức']);
  if (L.rules) jumps.push(['s-r', 'Bảng điều chỉnh']);
  if (L.ex) jumps.push(['s-ex', 'Bài mẫu']);
  if (L.gen) jumps.push(['s-pw', 'Luyện ngay']);
  if (L.mcq) jumps.push(['s-mcq', L.learn ? 'Tự kiểm tra' : 'Trắc nghiệm']);
  if (L.traps) jumps.push(['s-tr', 'Bẫy']);
  let h = `${back('#lo-trinh', 'Lộ trình')}
    <header class="top"><p class="eyebrow">${tr.short} · bài ${tr.lessons.indexOf(id) + 1}/${tr.lessons.length} · ${L.time}</p><h1>${L.t}</h1></header>
    <p class="why">${L.why}</p>
    ${jumps.length > 1 ? `<div class="jump">${jumps.map(([k, t]) => `<button class="chip" data-x="jump" data-to="${k}">${t}</button>`).join('')}</div>` : ''}`;
  if (L.spot && !L.learn) h += sec('Nhận ra dạng này khi', `<ul class="plain">${lis(L.spot)}</ul>`);
  if (L.map) h += sec('Cả Chương 1 trên một trang', `<p>Chương 1 chỉ trả lời một câu hỏi: <b>doanh nghiệp này đáng bao nhiêu tiền?</b> Muốn trả lời cho chắc, đi lần lượt qua các bước dưới đây, mỗi bước là một bài.</p><div class="list">${tr.lessons.map((lid, i) => mapRow(lid, i, lid === id)).join('')}</div>`);
  if (L.intro) h += L.intro;
  if (L.learn) h += L.learn.map(ideaSec).join('');
  if (L.spot && L.learn) h += sec('Nhận ra dạng này khi', `<ul class="plain">${lis(L.spot)}</ul>`);
  if (L.f) h += sec('Công thức', L.f.map(x => `<div class="f">${x}</div>`).join('') + (L.fnote ? `<p class="note">${L.fnote}</p>` : ''), 's-f');
  if (L.rules) h += sec('Bảng điều chỉnh', `<div class="rules">${L.rules.map(r => `<div><span>${r[0]}</span><b>${r[1]}</b></div>`).join('')}</div>`, 's-r');
  if (L.steps) h += sec('Các bước làm', `<ol class="steps">${lis(L.steps)}</ol>`);
  if (L.blocks) h += L.blocks.map(b => sec(b.h, `<div class="blk">${b.html}</div>`)).join('');
  if (L.ex) h += sec('Bài mẫu', `<p class="mut small">Đọc đề, tự làm bước tiếp theo ra giấy rồi mới bấm hiện.</p>` + L.ex.map(exCard).join(''), 's-ex');
  if (L.after) h += L.after.map(b => sec(b.h, `<div class="blk">${b.html}</div>`)).join('');
  if (L.practice) h += sec('Tự giải', practiceCard(L.practice));
  if (L.traps) h += sec('Bẫy hay mất điểm', `<ul class="traps">${lis(L.traps)}</ul>`, 's-tr');
  if (L.gen) h += sec('Luyện ngay', `<p class="mut small">Mỗi lần là một đề mới. Đúng hết các ý 3 bài liên tiếp, không mở lời giải trước, là thành thạo.</p><div class="card pw" id="pw"></div>`, 's-pw');
  if (L.mcq) h += sec(L.learn ? 'Tự kiểm tra cả bài' : 'Trắc nghiệm tình huống', MCQ.filter(q => q.tag === L.mcq).map(mcqCard).join(''), 's-mcq');
  if (L.open) h += sec('Tình huống tự luận', OPEN.map(openCard).join(''));
  h += `<div class="lesson-end">${doneBtn(id)}${nx ? `<a class="btn block" href="#bai-${nx}">Bài tiếp: ${LESSONS[nx].t} →</a>` : '<a class="btn block" href="#de">Làm đề thử →</a>'}</div>`;
  app.innerHTML = h;

  if (L.gen) problemWidget(document.getElementById('pw'), () => L.gen, {
    onMaster: () => { if (!S.ls[id]) { S.ls[id] = Date.now(); save(); } const b = app.querySelector('[data-x="done"]'); if (b) b.outerHTML = doneBtn(id); }
  });

  app.onclick = e => {
    const t = e.target.closest('[data-x]'); if (!t || !app.contains(t)) return;
    const x = t.dataset.x;
    if (x === 'jump') { const el = document.getElementById(t.dataset.to); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    else if (x === 'step' || x === 'all') {
      const card = t.closest('.ex'), hid = [...card.querySelectorAll('.ex-s li[hidden]')];
      const show = x === 'all' ? hid : hid.slice(0, 1);
      show.forEach(li => { li.hidden = false; });
      const left = hid.length - show.length, n = +card.dataset.n;
      if (left <= 0) card.querySelector('.ex-b').remove();
      else card.querySelector('[data-x="step"]').textContent = `Hiện bước ${n - left + 1}/${n}`;
    } else if (x === 'opt') {
      const card = t.closest('.mcq'); if (card.dataset.done) return;
      const q = MCQ.find(z => z.id === card.dataset.q), i = +t.dataset.i, ok = i === q.a;
      card.dataset.done = '1';
      card.querySelectorAll('.opt').forEach((b, j) => { b.disabled = true; if (j === q.a) b.classList.add('right'); else if (j === i) b.classList.add('wrong'); });
      const ex = card.querySelector('.exp'); ex.hidden = false;
      ex.innerHTML = `<b>${ok ? 'Đúng.' : `Chưa đúng. Đáp án ${'ABCD'[q.a]}.`}</b> ${q.e}`;
      S.q[q.id] = ok ? 1 : 0; save();
    } else if (x === 'rub') {
      const card = t.closest('.open'); card.querySelector('.rub').hidden = false; t.remove();
    } else if (x === 'done') {
      if (S.ls[id]) delete S.ls[id]; else S.ls[id] = Date.now();
      save(); t.outerHTML = doneBtn(id);
    }
  };
  app.onchange = e => {
    const c = e.target; if (!c.matches('.open input[type=checkbox]')) return;
    const card = c.closest('.open'), o = OPEN.find(z => z.id === card.dataset.o);
    let s = 0; card.querySelectorAll('input[type=checkbox]').forEach((b, j) => { if (b.checked) s += o.rub[j][1]; });
    S.o[o.id] = s; save();
    card.querySelector('.sum b').textContent = fmt(s);
  };
}

function exCard(e) {
  return `<div class="card ex" data-n="${e.s.length}">
    <div class="ex-h">${e.h}</div>
    <div class="ex-q">${e.q}</div>
    <ol class="ex-s">${e.s.map(s => `<li hidden>${s}</li>`).join('')}</ol>
    <div class="row ex-b"><button class="btn pri" data-x="step">Hiện bước 1/${e.s.length}</button><button class="btn ghost" data-x="all">Hiện hết</button></div>
  </div>`;
}

/* Bài lý thuyết: mỗi ý = hiểu nôm na → ví dụ → viết vào bài thi → tự hỏi */
const para = s => /^\s*</.test(s) ? s : `<p>${s}</p>`;
function ideaSec(y, i) {
  const eg = y.eg ? `<div class="eg"><span class="lab">Ví dụ</span>${para(y.eg)}</div>` : '';
  const more = y.more ? `<div class="blk">${y.more}</div>` : '';
  return `<section class="sec idea" id="y${i + 1}"><h2><span class="y-n" aria-hidden="true">${i + 1}</span><span>${y.h}</span></h2>` +
    (y.say ? `<div class="say"><span class="lab">Hiểu nôm na</span>${para(y.say)}</div>` : '') +
    (y.egFirst ? eg + more : more + eg) +
    (y.book ? `<div class="book"><span class="lab">Viết vào bài thi</span>${para(y.book)}</div>` : '') +
    (y.use ? `<p class="use"><span class="lab">Dùng để giải thích</span>${y.use}</p>` : '') +
    (y.check ? `<details class="chk"><summary><span class="lab">Tự hỏi</span>${y.check[0]}</summary><div class="ans"><span class="lab">Trả lời</span>${para(y.check[1])}</div></details>` : '') +
    '</section>';
}
function mapRow(id, i, here) {
  const L = LESSONS[id], done = !!S.ls[id];
  return `<a class="li${here ? ' here' : ''}" href="#bai-${id}"><span class="ic${done ? ' done' : ''}">${done ? '<i class="tick" title="Đã học xong"></i>' : i + 1}</span><span class="tx"><b>${L.mq || L.t}</b><small>${here ? 'Bạn đang ở bài này · ' : ''}${L.ma || ''} · ${L.time}</small></span><span class="chev" aria-hidden="true">›</span></a>`;
}

function practiceCard(p) {
  return `<div class="card ex"><div class="ex-h">${p.h}</div><div class="ex-q">${p.q}</div>
    ${p.parts.map(([l, a]) => `<details class="acc"><summary>${l}</summary><p>${a}</p></details>`).join('')}</div>`;
}

function mcqCard(q) {
  return `<div class="card mcq" data-q="${q.id}"><div class="mcq-q">${q.q}</div>
    ${q.o.map((o, i) => `<button class="opt" data-x="opt" data-i="${i}"><span class="k">${'ABCD'[i]}</span><span>${o}</span></button>`).join('')}
    <div class="exp" hidden></div></div>`;
}

function openCard(o, i) {
  const sc = S.o[o.id];
  return `<div class="card open" data-o="${o.id}">
    <div class="lbl">Tình huống ${i + 1} · 2 điểm${sc !== undefined ? ` · lần trước tự chấm ${fmt(sc)}đ` : ''}</div>
    <div class="ex-q">${o.q}</div>
    <p class="mut small">Viết dàn ý ra giấy trong 5–6 phút rồi mở thang điểm để tự chấm.</p>
    <button class="btn pri" data-x="rub">Mở thang điểm</button>
    <div class="rub" hidden>${o.rub.map(r => `<label><input type="checkbox"><span>${r[0]}</span><span class="p">${fmt(r[1])}đ</span></label>`).join('')}
      <div class="sum">Tự chấm: <b>0</b>/2đ</div></div>
  </div>`;
}

/* ================= Bài luyện (chấm tự động) ================= */
function problemWidget(el, pick, opt) {
  opt = opt || {};
  const pre = 'p' + (++uid);
  let gid, cur, checked, peeked;
  const stat = () => S.g[gid] || (S.g[gid] = { n: 0, ok: 0, st: 0, m: 0 });
  const head = () => {
    const s = S.g[gid] || { st: 0, m: 0 }, k = Math.min(s.st, 3);
    return `<div class="pw-h"><span class="tag">${opt.mix ? GEN[gid].name : 'Đề ngẫu nhiên'}</span><span class="streak">${s.m ? '<b class="mst">Thành thạo</b>' : `Chuỗi đúng ${k}/3`}<span class="dots">${[0, 1, 2].map(i => `<i class="${i < k || s.m ? 'on' : ''}"></i>`).join('')}</span></span></div>`;
  };
  const refreshHead = () => { const h = el.querySelector('.pw-h'); if (h) h.outerHTML = head(); };
  function fresh() {
    gid = pick(); cur = makeProb(gid); checked = false; peeked = false;
    el.__cur = cur; el.__gid = gid; // để kiểm thử tự động
    const n = cur.parts.length;
    el.innerHTML = head() + `<div class="pw-q">${cur.text}</div>
      <div class="pw-p">${cur.parts.map((p, i) => `<div class="pt" data-i="${i}">
        <label for="${pre}-${i}">${p.q}</label>
        <div class="pt-in"><input id="${pre}-${i}" type="text" inputmode="decimal" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="${i < n - 1 ? 'next' : 'done'}" placeholder="${p.pct ? 'vd 14,6' : 'vd 398,27'}"><span class="u">${p.pct ? '%' : p.u || ''}</span></div>
        <div class="pt-r"></div></div>`).join('')}</div>
      <div class="pw-fb" hidden></div>
      <div class="row"><button class="btn pri" data-a="check">Kiểm tra</button><button class="btn" data-a="sol">Lời giải</button><button class="btn ghost" data-a="new">Đổi đề</button></div>
      <div class="pw-s" hidden><div class="lbl">Lời giải</div><ol class="sol">${lis(cur.sol)}</ol>${cur.tip ? `<p class="tip"><b>Ghi nhớ:</b> ${cur.tip}</p>` : ''}</div>`;
  }
  function check() {
    let all = true;
    cur.parts.forEach((p, i) => {
      const box = el.querySelector(`.pt[data-i="${i}"]`), r = checkPart(box.querySelector('input').value, p), out = box.querySelector('.pt-r');
      box.classList.remove('ok', 'no');
      if (r) { box.classList.add('ok'); out.innerHTML = '<span class="y">✓ Đúng</span>'; }
      else { all = false; box.classList.add('no'); out.innerHTML = `<span class="n">${r === null ? 'Chưa nhập' : '✗ Chưa đúng'}</span> · đáp án <b>${showAns(p)}</b>`; }
    });
    let msg;
    if (!checked) {
      checked = true;
      if (peeked) msg = 'Đã mở lời giải trước khi làm nên bài này không tính vào chuỗi đúng.';
      else {
        const s = stat(); s.n++;
        if (all) {
          s.ok++; s.st++;
          if (s.st >= 3 && !s.m) { s.m = 1; msg = '<b>Thành thạo dạng này.</b> Bài học đã được đánh dấu xong. Làm thêm vài đề nữa hoặc sang bài tiếp.'; save(); if (opt.onMaster) opt.onMaster(gid); }
          else msg = s.m ? 'Đúng hết.' : `Đúng hết. Chuỗi đúng ${Math.min(s.st, 3)}/3.`;
        } else { s.st = 0; msg = 'Chưa đúng hết: đọc lời giải để thấy sai ở bước nào, rồi làm đề mới. Chuỗi đúng về 0.'; }
        save();
      }
    } else msg = all ? 'Đúng hết (lần kiểm tra lại không tính vào chuỗi).' : 'Vẫn còn ý chưa đúng.';
    const fb = el.querySelector('.pw-fb'); fb.hidden = false; fb.className = 'pw-fb ' + (all ? 'good' : 'bad'); fb.innerHTML = msg;
    if (!all) { el.querySelector('.pw-s').hidden = false; el.querySelector('[data-a="sol"]').textContent = 'Ẩn lời giải'; }
    const cb = el.querySelector('[data-a="check"]'); cb.textContent = 'Đề mới →'; cb.dataset.a = 'new';
    const nb = el.querySelector('.row [data-a="new"].ghost'); if (nb) nb.remove();
    refreshHead();
  }
  el.addEventListener('click', e => {
    const b = e.target.closest('[data-a]'); if (!b || !el.contains(b)) return;
    const a = b.dataset.a;
    if (a === 'new') { fresh(); const t = el.getBoundingClientRect().top; if (t < 0) el.scrollIntoView({ block: 'start' }); }
    else if (a === 'check') check();
    else if (a === 'sol') {
      const s = el.querySelector('.pw-s'), open = s.hidden; s.hidden = !open; b.textContent = open ? 'Ẩn lời giải' : 'Lời giải';
      if (open && !checked && !peeked) { peeked = true; const st = stat(); st.n++; st.st = 0; save(); refreshHead(); }
    }
  });
  el.addEventListener('keydown', e => {
    if (e.key !== 'Enter' || e.target.tagName !== 'INPUT') return;
    e.preventDefault();
    const ins = [...el.querySelectorAll('.pt input')], i = ins.indexOf(e.target);
    if (i < ins.length - 1) ins[i + 1].focus(); else { e.target.blur(); const cb = el.querySelector('[data-a="check"]'); if (cb) check(); }
  });
  fresh();
}

function pickMix(last) {
  const ids = Object.keys(W).filter(id => id !== last), ws = ids.map(id => W[id] * (mastered(id) ? 1 : 2));
  let r = Math.random() * sum(ws);
  for (let i = 0; i < ids.length; i++) { r -= ws[i]; if (r <= 0) return ids[i]; }
  return ids[0];
}

function vPracList() {
  app.innerHTML = `<header class="top"><p class="eyebrow">${Object.keys(GEN).filter(mastered).length}/${Object.keys(GEN).length} dạng thành thạo</p><h1>Luyện tập</h1>
    <p class="sub">Đề sinh ngẫu nhiên, đáp số do máy tính lại, có lời giải từng bước. Gõ số kiểu 398,27 hoặc 398.27; phần trăm gõ 14,6.</p></header>
    ${cta('#luyen-tron', 'Ôn tổng hợp', 'Trộn ngẫu nhiên theo ưu tiên')}
    ${GROUPS.map(gr => `<h2>${gr.t} <span class="pts">${gr.p}</span></h2><div class="list">${gr.g.map(genRow).join('')}</div>`).join('')}`;
}

function genRow(id) {
  const s = S.g[id], m = s && s.m;
  const st = !s || !s.n ? 'Chưa làm' : m ? `Thành thạo · đúng ${s.ok}/${s.n}` : `Đúng ${s.ok}/${s.n} · chuỗi ${Math.min(s.st, 3)}/3`;
  return `<a class="li" href="#luyen-${id}"><span class="ic${m ? ' done' : ''}">${m ? '<i class="tick" title="Thành thạo"></i>' : '–'}</span><span class="tx"><b>${GEN[id].name}</b><small>${st}</small></span><span class="chev" aria-hidden="true">›</span></a>`;
}

function vPrac(id) {
  const mix = id === 'tron'; if (!mix && !GEN[id]) return vPracList();
  app.innerHTML = `${back('#luyen', 'Luyện tập')}
    <header class="top"><h1>${mix ? 'Trộn ngẫu nhiên' : GEN[id].name}</h1>
    <p class="sub">${mix ? 'FCFE và ANC (đã ra trong cả 2 đề 2025) xuất hiện nhiều nhất; dạng chưa thành thạo ra gấp đôi.' : `Quên công thức? <a href="#bai-${GEN[id].lesson}">Xem lại bài học</a>.`}</p></header>
    <div class="card pw" id="pw"></div>`;
  let last = null;
  problemWidget(document.getElementById('pw'), mix ? () => (last = pickMix(last)) : () => id, {
    mix, onMaster: g => { const ls = GEN[g].lesson; if (ls && !S.ls[ls]) { S.ls[ls] = Date.now(); save(); } }
  });
}

/* ================= Thẻ nhớ ================= */
function vDecks() {
  app.innerHTML = `<header class="top"><h1>Thẻ nhớ</h1><p class="sub">Đọc mặt trước, tự trả lời trong đầu, chạm để lật. Thẻ “Chưa nhớ” quay lại cuối lượt.</p></header>
    <div class="grid3">${Object.entries(CARDS).map(([k, d]) => {
      const kn = d.items.filter((_, i) => (S.c[k] || {})[i] === 1).length;
      return `<a class="card deck" href="#the-${k}"><div class="deck-t"><h3>${d.name}</h3><span class="mut small">${d.items.length} thẻ · đã nhớ ${kn}</span></div><div class="bar"><i style="width:${Math.round(kn / d.items.length * 100)}%"></i></div></a>`;
    }).join('')}</div>
    <p class="note">Sáng thứ Sáu: lướt bộ “Công thức” và “Bẫy mất điểm” một lượt trước khi vào phòng thi.</p>`;
}

function vDeck(k, onlyUnknown) {
  const d = CARDS[k]; if (!d) return vDecks();
  const known = S.c[k] || (S.c[k] = {});
  let q = d.items.map((_, i) => i).filter(i => !onlyUnknown || known[i] !== 1);
  if (!q.length) q = d.items.map((_, i) => i);
  q = rnd.shuffle(q);
  let flipped = false;
  const draw = () => {
    if (!q.length) {
      const kn = d.items.filter((_, i) => known[i] === 1).length;
      app.innerHTML = `${back('#the', 'Thẻ nhớ')}<header class="top"><h1>${d.name}</h1></header>
        <div class="card center"><h3>Xong lượt này</h3><p>Đã nhớ ${kn}/${d.items.length} thẻ của bộ.</p>
        <div class="row c">${kn < d.items.length ? '<button class="btn pri" data-x="again-u">Ôn thẻ chưa nhớ</button>' : ''}<button class="btn" data-x="again-a">Làm lại cả bộ</button></div></div>`;
      return;
    }
    const [fr, bk] = d.items[q[0]];
    app.innerHTML = `${back('#the', 'Thẻ nhớ')}<header class="top"><h1>${d.name}</h1><p class="sub">Còn ${q.length} thẻ trong lượt này</p></header>
      <div class="card fc${flipped ? ' flipped' : ''}" data-x="flip" role="button" tabindex="0" aria-label="Lật thẻ"><div class="fc-f">${fr}</div>${flipped ? `<div class="fc-b">${bk}</div>` : '<div class="hint">Chạm để lật</div>'}</div>
      ${flipped ? '<div class="row two"><button class="btn" data-x="no">Chưa nhớ</button><button class="btn pri" data-x="yes">Nhớ rồi</button></div>' : ''}`;
  };
  app.onclick = e => {
    const t = e.target.closest('[data-x]'); if (!t) return;
    const x = t.dataset.x;
    if (x === 'flip' && !flipped) { flipped = true; draw(); }
    else if (x === 'yes' || x === 'no') {
      const i = q.shift(); known[i] = x === 'yes' ? 1 : 0; if (x === 'no') q.push(i);
      save(); flipped = false; draw();
    } else if (x === 'again-u') vDeck(k, true);
    else if (x === 'again-a') vDeck(k, false);
  };
  app.onkeydown = e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.dataset && e.target.dataset.x === 'flip') { e.preventDefault(); e.target.click(); } };
  draw();
}

/* ================= Đề thử ================= */
function mockScore(m) {
  const st = S.mk[m.id]; let v = 0, any = false;
  if (st && st.r) m.qs.forEach((q, i) => q.rub.forEach((r, j) => { if (st.r[`${i}-${j}`]) { v += r[1]; any = true; } }));
  return { v, any };
}

function vMocks() {
  app.innerHTML = `<header class="top"><h1>Đề thử</h1><p class="sub">Làm ra giấy, bấm giờ 90 phút. Xong mở lời giải từng câu và tự chấm theo thang điểm.</p></header>
    <div class="grid2">${MOCKS.map(m => {
      const sc = mockScore(m);
      return `<a class="card deck" href="#de-${m.id}"><div class="badges">${m.real ? '<span class="bd hot">Đề thật 2025</span>' : '<span class="bd">Dự đoán theo cấu trúc năm nay</span>'}</div><h3>${m.t}</h3><p class="mut small">${m.sub}</p>${sc.any ? `<div class="small">Tự chấm gần nhất: <b class="pen">${fmt(sc.v)}/10</b></div>` : ''}</a>`;
    }).join('')}</div>
    <p class="note">Gợi ý: làm Đề thật 04 và 02 sau khi học xong Câu 4 và Câu 2; Đề dự đoán 1 tối thứ Năm; Đề dự đoán 2 sáng thứ Sáu (đọc lời giải là đủ nếu thiếu giờ).</p>`;
}

function vMock(id) {
  const m = MOCKS.find(x => x.id === id); if (!m) return vMocks();
  const st = S.mk[id] || (S.mk[id] = { r: {} }); if (!st.r) st.r = {};
  const total = sum(m.qs.map(q => q.pts));
  app.innerHTML = `${back('#de', 'Đề thử')}
    <header class="top"><div class="badges">${m.real ? '<span class="bd hot">Đề thật 2025</span>' : '<span class="bd">Dự đoán</span>'}</div><h1>${m.t}</h1><p class="sub">${m.sub}</p></header>
    <div class="mk-bar"><div><div class="lbl">Thời gian</div><div class="timer" id="tm">90:00</div></div><div><div class="lbl">Tự chấm</div><div class="score" id="sc">0/${fmt(total)}</div></div><button class="btn pri" data-x="timer" id="tb">Bắt đầu</button></div>
    ${m.qs.map((q, i) => `<article class="card mq">
      <div class="q-top"><span class="q-n">${q.n} · ${q.ch}</span><span class="q-pts">${fmt(q.pts)}đ</span></div>
      <div class="mq-q">${q.q}</div>
      <button class="btn" data-x="sol">Xem lời giải và tự chấm</button>
      <div class="mq-s" hidden><div class="lbl">Lời giải</div><div class="blk">${q.sol}</div>
        <div class="lbl">Thang điểm: đánh dấu ý mình làm đúng</div>
        <div class="rub">${q.rub.map((r, j) => `<label><input type="checkbox" data-k="${i}-${j}"${st.r[`${i}-${j}`] ? ' checked' : ''}><span>${r[0]}</span><span class="p">${fmt(r[1])}đ</span></label>`).join('')}</div>
        <div class="sum">Câu này: <b data-sum="${i}">0</b>/${fmt(q.pts)}đ</div></div>
    </article>`).join('')}
    <button class="btn block ghost" data-x="reset">Làm lại từ đầu (xóa giờ và điểm tự chấm)</button>`;
  const tm = document.getElementById('tm'), tb = document.getElementById('tb');
  const tick = () => {
    const label = st.t0 ? 'Dừng' : 'Bắt đầu';
    if (!tb.dataset.armed) tb.textContent = label; else tb.dataset.label = label;
    if (!st.t0) { tm.textContent = '90:00'; tm.classList.remove('late'); return; }
    const left = Math.round(5400 - (Date.now() - st.t0) / 1000), a = Math.abs(left);
    tm.textContent = (left < 0 ? '+' : '') + `${Math.floor(a / 60)}:${String(a % 60).padStart(2, '0')}`;
    tm.classList.toggle('late', left < 0);
  };
  const score = () => {
    let tot = 0;
    m.qs.forEach((q, i) => {
      let s = 0; q.rub.forEach((r, j) => { if (st.r[`${i}-${j}`]) s += r[1]; });
      tot += s; const el = app.querySelector(`[data-sum="${i}"]`); if (el) el.textContent = fmt(s);
    });
    document.getElementById('sc').textContent = `${fmt(tot)}/${fmt(total)}`;
  };
  tick(); score(); timers.push(setInterval(tick, 1000));
  app.onclick = e => {
    const t = e.target.closest('[data-x]'); if (!t) return;
    const x = t.dataset.x;
    if (x === 'timer') {
      if (!st.t0) { st.t0 = Date.now(); save(); tick(); }
      else twice(t, 'Bấm lần nữa để dừng', () => { st.t0 = null; save(); tick(); });
    } else if (x === 'sol') { const s = t.nextElementSibling; s.hidden = !s.hidden; t.textContent = s.hidden ? 'Xem lời giải và tự chấm' : 'Ẩn lời giải'; }
    else if (x === 'reset') twice(t, 'Bấm lần nữa để xóa giờ và điểm của đề này', () => { S.mk[id] = { r: {} }; save(); route(); });
  };
  app.onchange = e => {
    const c = e.target; if (!c.dataset || !c.dataset.k) return;
    if (c.checked) st.r[c.dataset.k] = 1; else delete st.r[c.dataset.k];
    save(); score();
  };
}

/* Bấm 2 lần để xác nhận (trang có thể chạy trong khung không cho dùng confirm) */
function twice(btn, msg, fn) {
  if (btn.dataset.armed) { clearTimeout(btn._t); delete btn.dataset.armed; btn.classList.remove('warn'); btn.textContent = btn.dataset.label; fn(); return; }
  btn.dataset.armed = '1'; btn.dataset.label = btn.textContent; btn.textContent = msg; btn.classList.add('warn');
  btn._t = setTimeout(() => { delete btn.dataset.armed; btn.classList.remove('warn'); btn.textContent = btn.dataset.label; }, 4000);
}

/* ================= Điều hướng =================
   Địa chỉ dạng #ten (không có dấu /): #lo-trinh, #bai-lctt, #luyen, #luyen-anc, #the, #the-bay, #de, #de-t04 */
function route() {
  timers.forEach(clearInterval); timers = [];
  app.onclick = app.onchange = app.onkeydown = null;
  app.className = '';
  const h = decodeURIComponent(location.hash.replace(/^#\/?/, '')).replace(/\//g, '-');
  let m;
  try {
    if ((m = h.match(/^bai-(\w+)$/))) vLesson(m[1]);
    else if (h === 'lo-trinh') vPath();
    else if ((m = h.match(/^luyen-(\w+)$/))) vPrac(m[1]);
    else if (h === 'luyen') vPracList();
    else if ((m = h.match(/^the-(\w+)$/))) vDeck(m[1]);
    else if (h === 'the') vDecks();
    else if ((m = h.match(/^de-(\w+)$/))) vMock(m[1]);
    else if (h === 'de') vMocks();
    else vHome();
  } catch (err) {
    console.error(err);
    app.innerHTML = `<div class="card"><h3>Có lỗi khi hiển thị trang này</h3><p class="mut small">${esc(err && err.message)}</p><a class="btn" href="#hom-nay">Về trang chính</a></div>`;
  }
  const tab = /^(lo-trinh|bai-)/.test(h) ? 'path' : /^luyen/.test(h) ? 'prac' : /^the/.test(h) ? 'card' : /^de/.test(h) ? 'mock' : 'home';
  document.querySelectorAll('#tabs a').forEach(a => { const on = a.dataset.t === tab; a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  window.scrollTo(0, 0);
}
/* ================= Nền trắng / nền tối =================
   Mặc định nền trắng (đặt trong <head> trước khi vẽ trang); bấm nút để đổi, lựa chọn lưu trên máy. */
const MOON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
const SUN = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></svg>';
const isDark = () => document.documentElement.dataset.theme === 'dark';
const themeInner = () => isDark() ? `${SUN}<span>Nền trắng</span>` : `${MOON}<span>Nền tối</span>`;
const themeBtn = () => `<button class="tbtn" type="button" data-theme-btn aria-label="${isDark() ? 'Chuyển sang nền trắng' : 'Chuyển sang nền tối'}">${themeInner()}</button>`;
function paintTheme() {
  document.querySelectorAll('[data-theme-btn]').forEach(b => { b.innerHTML = themeInner(); b.setAttribute('aria-label', isDark() ? 'Chuyển sang nền trắng' : 'Chuyển sang nền tối'); });
}
function setTheme(t) {
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem('dgdn-theme', t); } catch (e) { /* bỏ qua */ }
  const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = t === 'dark' ? '#0f1116' : '#f1efe9';
  paintTheme();
}
document.addEventListener('click', e => { if (e.target.closest('[data-theme-btn]')) setTheme(isDark() ? 'light' : 'dark'); });

window.addEventListener('hashchange', route);
route();
paintTheme();

/* Lưu sẵn trang để mở được khi mất mạng (khi thêm vào màn hình chính trên điện thoại) */
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => { /* không có cũng không sao */ }); });
}
