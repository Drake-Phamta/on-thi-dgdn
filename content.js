/* Nội dung ôn thi Định giá doanh nghiệp: bám 5 slide chương + file "Bài tập ĐGDN". */
'use strict';

const F = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;
function fmt(x, dp) {
  if (dp === undefined) dp = 2;
  if (!isFinite(x)) return '—';
  const neg = x < 0;
  const s = Math.abs(x).toFixed(dp).split('.');
  const i = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const d = s[1] ? s[1].replace(/0+$/, '') : '';
  if (i === '0' && !d) return '0';
  return (neg ? '−' : '') + i + (d ? ',' + d : '');
}
function pc(x, dp) { return fmt(x * 100, dp === undefined ? 2 : dp) + '%'; }

/* ---------------- Đề thi ---------------- */
const EXAM = {
  at: '2026-12-18T10:00:00+07:00',
  qs: [
    { n: 'Câu 1', pts: '≈2đ', sure: true, pr: 3, pen: 'chắc chắn có', title: 'Lý thuyết tình huống', ch: 'Trọng tâm Chương 1',
      types: ['Chọn cơ sở giá trị: thị trường, đầu tư, hoạt động kinh doanh, thanh lý…', 'Chọn phương pháp và giải thích vì sao không dùng phương pháp khác', 'Vận dụng nguyên tắc định giá, các yếu tố ảnh hưởng giá trị DN', 'Phân biệt giá trị và giá cả'],
      ex: 'Câu mẫu thầy/cô đưa: “DN lỗ 3 năm liên tiếp, dự kiến giải thể. Nên định giá theo cơ sở giá trị nào? Vì sao không nên dùng P/E?” Đề 2025: Câu 1 = 3đ, lấy từ danh sách câu hỏi ôn tập (năm nay đổi sang tình huống).',
      lessons: ['c1khung', 'c1coso', 'c1pp', 'c1nt', 'c1luyen'] },
    { n: 'Câu 2', pts: '≈2đ', sure: false, hot: true, pr: 2, pen: 'ra cả 2 đề', title: 'Bài tập ngắn: tài sản thuần (ANC)', ch: 'Chương 3 · đã ra 2/2 đề 2025',
      types: ['Đánh giá lại phải thu (0%, bán cho công ty mua bán nợ), hàng tồn kho, TSCĐ', 'Lợi thế quyền thuê, tài sản cho thuê (niên kim)', 'Chứng khoán theo giá thị trường; TS vô hình lạc hậu về 0', 'Khoản nợ không phải trả'],
      ex: 'Cả Đề 02 và Đề 04 (2025) đều có câu ANC 3 điểm. Kèm theo có thể là lợi thế kinh doanh NĐ59.',
      lessons: ['anc', 'nd59'] },
    { n: 'Câu 3', pts: '≈2đ', sure: false, pr: 4, pen: 'học sau cùng', title: 'Bài tập ngắn: chưa rõ dạng', ch: 'Ch2 / Ch3 / Ch4–5',
      types: ['Cổ tức: Gordon, nhiều giai đoạn', 'P/E, P/B, EPS, giá trị sổ sách', 'Lợi thế kinh doanh NĐ59', 'Tiền tệ theo thời gian; chi phí vốn, WACC'],
      ex: 'Đề 2025 chỉ có 3 câu nên chưa có mẫu cho câu này. Học sau cùng, theo thứ tự trong lộ trình.',
      lessons: ['gordon', 'ddm', 'pepb', 'pegordon', 'tonghop', 'wacc', 'tvm', 'risk'] },
    { n: 'Câu 4', pts: '4đ', sure: true, hot: true, pr: 1, pen: 'học trước', title: 'Bài tập tổng hợp: FCFE', ch: 'Ch4 (nền Ch2) · đã ra 2/2 đề 2025',
      types: ['Tính FCFE từ báo cáo lưu chuyển tiền tệ', 'k<sub>e</sub> theo CAPM', 'Định giá VCSH bằng FCFE 2 giai đoạn', 'Ý phụ: tỷ lệ chi trả nếu dùng hết FCFE trả cổ tức; so sánh FCFE và FCFF'],
      ex: 'Câu 4 điểm của cả Đề 02 và Đề 04 (2025) đều là dạng này. Phương án dự phòng: cổ tức + P/E + P/B (kiểu Vĩnh Ninh), nằm ở Câu 3.',
      lessons: ['nen', 'lctt', 'fcf', 'dcf'] }
  ]
};

/* ---------------- Lịch (giờ Việt Nam) ---------------- */
const PLAN = [
  { d: '2026-12-17', from: '07:30', to: '09:45', t: 'Câu 4: CAPM · FCFE từ báo cáo lưu chuyển tiền tệ · FCFE/FCFF · chiết khấu nhiều giai đoạn', ls: ['nen', 'lctt', 'fcf', 'dcf'] },
  { d: '2026-12-17', from: '10:00', to: '12:00', t: 'Câu 2: ANC + NĐ59, rồi làm lại 2 đề thật 2025 (bấm giờ Câu 2 và Câu 3)', ls: ['anc', 'nd59'], mock: ['t04', 't02'] },
  { d: '2026-12-17', from: '13:30', to: '15:00', t: 'Câu 1: lý thuyết tình huống (khung 4 bước, cơ sở giá trị, chọn phương pháp)', ls: ['c1khung', 'c1coso', 'c1pp', 'c1nt', 'c1luyen'] },
  { d: '2026-12-17', from: '15:15', to: '17:45', t: 'Câu 3: Gordon · cổ tức nhiều giai đoạn · P/E–P/B · P/E hợp lý', ls: ['gordon', 'ddm', 'pepb', 'pegordon'] },
  { d: '2026-12-17', from: '19:30', to: '21:00', t: 'Bài tổng hợp kiểu Vĩnh Ninh (dự phòng cho Câu 4) · WACC · tiền tệ', ls: ['tonghop', 'wacc', 'tvm'] },
  { d: '2026-12-17', from: '21:00', to: '22:45', t: 'Đề dự đoán 1: bấm giờ 90′, tự chấm. Ngủ trước 23h.', mock: 'd1' },
  { d: '2026-12-18', from: '06:30', to: '08:30', t: 'Thẻ nhớ (công thức, bẫy, lý thuyết) · đọc lời giải Đề dự đoán 2', mock: 'd2', cards: true },
  { d: '2026-12-18', from: '08:30', to: '10:00', t: 'Ăn sáng, đi thi. Mang máy tính, bút, thẻ SV.' }
];

/* ---------------- Lộ trình ---------------- */
const TRACKS = [
  { id: 'c4', name: 'Câu 4 · FCFE tổng hợp', short: 'Câu 4 · 4đ', pts: '4 điểm · đã ra 2/2 đề 2025',
    why: 'Nhiều điểm nhất, và cả hai đề thật 2025 đều ra đúng dạng này. Học trước.',
    lessons: ['nen', 'lctt', 'fcf', 'dcf'] },
  { id: 'c2', name: 'Câu 2 · Tài sản thuần', short: 'Câu 2 · ANC', pts: '≈2 điểm · đã ra 2/2 đề 2025',
    why: 'Cơ học, gần như chắc chắn có. Ăn trọn điểm nếu không sót điều chỉnh nào.',
    lessons: ['anc', 'nd59'] },
  { id: 'c1', name: 'Câu 1 · Lý thuyết tình huống', short: 'Câu 1', pts: '≈2 điểm · chắc chắn có',
    why: 'Chắc chắn có và học nhanh: khoảng 1,5 giờ là có khung viết được mọi tình huống. Sáng thứ Sáu lướt lại thẻ “Lý thuyết Ch1”.',
    lessons: ['c1khung', 'c1coso', 'c1pp', 'c1nt', 'c1luyen'] },
  { id: 'c3', name: 'Câu 3 · Bài ngắn còn lại', short: 'Câu 3', pts: '≈2 điểm · chưa rõ dạng',
    why: 'Chưa rõ dạng nên học sau cùng. Cổ tức và P/E–P/B học trước, vì đó cũng là phương án dự phòng nếu Câu 4 không ra FCFE.',
    lessons: ['gordon', 'ddm', 'pepb', 'pegordon', 'tonghop', 'wacc', 'tvm', 'risk'] }
];

/* Thứ tự "Học tiếp" = thứ tự ưu tiên = thứ tự trong lịch */
const ORDER = ['nen', 'lctt', 'fcf', 'dcf', 'anc', 'nd59', 'c1khung', 'c1coso', 'c1pp', 'c1nt', 'c1luyen', 'gordon', 'ddm', 'pepb', 'pegordon', 'tonghop', 'wacc', 'tvm', 'risk'];

/* ---------------- Bài học ---------------- */
const LESSONS = {
  nen: {
    t: 'Nền tảng: chiết khấu · CAPM · WACC', time: '30′', gen: 'capm',
    why: 'Bài Câu 4 nào cũng dùng 3 thứ này. Sai ở đây là sai dây chuyền cả bài.',
    spot: ['Đề cho R<sub>f</sub> (lãi suất trái phiếu Chính phủ), β, và R<sub>m</sub> hoặc “phần bù rủi ro thị trường” → tính k<sub>e</sub> bằng CAPM.',
      'Đề cho lãi vay, thuế suất, giá trị nợ và vốn cổ phần → tính WACC (để chiết khấu FCFF).'],
    f: [`PV = ${F('FV<sub>n</sub>', '(1 + r)<sup>n</sup>')}`,
      `PV<sub>niên kim</sub> = A × ${F('1 − (1 + r)<sup>−n</sup>', 'r')}`,
      'k<sub>e</sub> = R<sub>f</sub> + β × (R<sub>m</sub> − R<sub>f</sub>)',
      `WACC = ${F('E', 'D + E')} × k<sub>e</sub> + ${F('D', 'D + E')} × k<sub>d</sub>(1 − t)`],
    fnote: 'Niên kim trả đầu kỳ thì nhân thêm (1 + r). (R<sub>m</sub> − R<sub>f</sub>) chính là phần bù rủi ro thị trường: đề cho phần bù thì nhân thẳng với β, không trừ R<sub>f</sub> lần nữa. Có cổ phiếu ưu đãi thì WACC cộng thêm tỷ trọng × k<sub>p</sub>.',
    steps: ['k<sub>e</sub> = R<sub>f</sub> + β × phần bù.', 'k<sub>d</sub> sau thuế = lãi vay × (1 − t).', 'Tỷ trọng theo giá trị thị trường nếu đề cho; không có thì theo cơ cấu vốn mục tiêu.', 'WACC = Σ tỷ trọng × chi phí.'],
    ex: [
      { h: 'Bài 10 Ch2 · WACC', q: 'CTCP M: vốn vay 4.000 trđ, VCSH 6.000 trđ (sổ sách). Có 400.000 trái phiếu lãi suất 10%, giá thị trường 12.500 đ/TP; 500.000 cổ phần thường giá 30.000 đ/CP. Chi phí vốn cổ phần thường 15%, thuế suất 25%. Tính WACC.',
        s: ['Giá trị thị trường: D = 400.000 × 12.500 = 5.000 trđ; E = 500.000 × 30.000 = 15.000 trđ → tỷ trọng 25% / 75%.',
          'k<sub>d</sub>(1 − t) = 10% × (1 − 25%) = 7,5%.',
          'WACC = 25% × 7,5% + 75% × 15% = 1,875% + 11,25% = <b>13,125%</b>.',
          'Nếu dùng tỷ trọng sổ sách (40/60) sẽ ra 12%. Đề đã cho giá thị trường thì dùng giá thị trường.'] },
      { h: 'CAPM (Bài 11 Ch4)', q: 'R<sub>f</sub> = 10%, R<sub>m</sub> = 17%, β = 1,3. Tính k<sub>e</sub>.',
        s: ['k<sub>e</sub> = 10% + 1,3 × (17% − 10%) = <b>19,1%</b>.'] }
    ],
    traps: ['Nhầm R<sub>m</sub> (lợi nhuận danh mục thị trường) với phần bù (R<sub>m</sub> − R<sub>f</sub>).', 'Quên (1 − t) ở chi phí nợ.', 'Dùng WACC để chiết khấu cổ tức/FCFE. Sai: cổ tức, FCFE dùng k<sub>e</sub>.']
  },

  gordon: {
    t: 'Cổ tức tăng đều: Gordon và g = b × ROE', time: '30′', gen: 'gordon',
    why: 'Dạng bài ngắn cơ bản nhất, đồng thời là công thức giá trị cuối kỳ của mọi bài nhiều giai đoạn, kể cả FCFE ở Câu 4.',
    spot: ['Cổ tức (hoặc dòng tiền) tăng đều g mãi mãi, với g < k.', 'Cổ tức không đổi mãi mãi → g = 0, P = D/k. Cổ phiếu ưu đãi cũng vậy: P = D<sub>p</sub>/k<sub>p</sub>.', 'Đề cho tỷ lệ chi trả cổ tức và ROE nhưng không cho g → tự tính g = b × ROE.'],
    f: [`P<sub>0</sub> = ${F('D<sub>1</sub>', 'k<sub>e</sub> − g')} = ${F('D<sub>0</sub> × (1 + g)', 'k<sub>e</sub> − g')}`,
      'g = b × ROE, &nbsp; b = 1 − tỷ lệ chi trả cổ tức',
      'D<sub>0</sub> = LNST × tỷ lệ chi trả &nbsp; (1 cổ phiếu: EPS × tỷ lệ chi trả)'],
    steps: ['Xác định đề cho D<sub>0</sub> (vừa trả, năm nay) hay D<sub>1</sub> (năm tới, từ năm kế tiếp).', 'Tính k<sub>e</sub> (CAPM nếu cần) và g (b × ROE nếu cần).', 'D<sub>1</sub> = D<sub>0</sub> × (1 + g) → P<sub>0</sub> = D<sub>1</sub>/(k<sub>e</sub> − g).', 'Đề hỏi “có nên mua”: so P<sub>0</sub> với giá bán. Giá trị > giá → nên mua.'],
    ex: [
      { h: 'Bài 1 Ch4 (nằm cuối slide Ch4)', q: 'CTCP X đang bán 8.000 trđ. Lợi nhuận dành trả cổ tức hiện tại 600 trđ, dự kiến tăng 5%/năm. Tỷ suất lợi nhuận trung bình của vốn trên thị trường 15%. (1) Giá trị thực của X, nhận xét mức giá. (2) Giá hạ còn 7.500 trđ; ông A đòi hỏi 12%, bà B 17%: mỗi người quyết định thế nào?',
        s: ['600 là cổ tức hiện tại = D<sub>0</sub> → D<sub>1</sub> = 600 × 1,05 = 630.',
          `V = ${F('630', '15% − 5%')} = <b>6.300 trđ</b> < 8.000 → thị trường đang trả cao hơn giá trị thực, không nên mua ở 8.000.`,
          `Ông A: V = ${F('630', '12% − 5%')} = 9.000 > 7.500 → <b>mua</b>.`,
          `Bà B: V = ${F('630', '17% − 5%')} = 5.250 < 7.500 → <b>không mua</b>.`,
          'Ý nhận xét: cùng một DN nhưng tỷ suất đòi hỏi khác nhau thì giá trị khác nhau. Giá trị gắn với chủ thể (khái niệm Ch1).'] },
      { h: 'Bài 3 Ch4 · g = b × ROE', q: 'LNST hiện tại 100.000 USD, tỷ lệ chi trả cổ tức 60% (giữ nguyên), ROE 12%. R<sub>f</sub> 7%, phần bù rủi ro thị trường 3%, β 1,2. Giá trị công ty?',
        s: ['g = (1 − 60%) × 12% = 4,8%.', 'k<sub>e</sub> = 7% + 1,2 × 3% = 10,6% (đề cho phần bù nên không trừ R<sub>f</sub>).', 'D<sub>0</sub> = 60% × 100.000 = 60.000 → D<sub>1</sub> = 62.880.', `V = ${F('62.880', '10,6% − 4,8%')} = <b>1.084.138 USD</b>.`] }
    ],
    traps: ['Dùng D<sub>0</sub> thay cho D<sub>1</sub> → kết quả sai đúng bằng (1 + g). “Vừa trả, hiện tại, năm nay” = D<sub>0</sub>; “năm tới, từ năm kế tiếp” = D<sub>1</sub>.', 'b là tỷ lệ giữ lại = 1 − tỷ lệ chi trả, không phải tỷ lệ chi trả.', 'Gordon chỉ dùng được khi g < k<sub>e</sub>.']
  },

  ddm: {
    t: 'Chiết khấu cổ tức nhiều giai đoạn', time: '40′', gen: 'ddm',
    why: 'Cùng khuôn “n năm đầu tăng g₁, sau đó ổn định g₂” với FCFE ở Câu 4, chỉ thay dòng tiền bằng cổ tức. Đi đúng 4 bước là ăn trọn.',
    spot: ['Tăng trưởng cao vài năm đầu, sau đó giảm về mức ổn định.', 'Có thể kèm: β, ROE hoặc tỷ lệ chi trả thay đổi ở giai đoạn ổn định.'],
    f: [`V<sub>0</sub> = Σ ${F('D<sub>t</sub>', '(1 + k<sub>e</sub>)<sup>t</sup>')} + ${F('P<sub>n</sub>', '(1 + k<sub>e</sub>)<sup>n</sup>')}`,
      `P<sub>n</sub> = ${F('D<sub>n+1</sub>', 'k<sub>e2</sub> − g<sub>2</sub>')}, &nbsp; D<sub>n+1</sub> = D<sub>n</sub> × (1 + g<sub>2</sub>)`,
      `Tỷ lệ chi trả giai đoạn ổn định = 1 − ${F('g<sub>2</sub>', 'ROE<sub>2</sub>')}`],
    steps: ['Lập bảng D<sub>1</sub> … D<sub>n</sub>, mỗi năm nhân (1 + g<sub>1</sub>).', 'D<sub>n+1</sub> = D<sub>n</sub> × (1 + g<sub>2</sub>). Nếu tỷ lệ chi trả đổi: D<sub>n+1</sub> = LNST<sub>n+1</sub> × tỷ lệ chi trả mới.', 'P<sub>n</sub> = D<sub>n+1</sub>/(k<sub>e2</sub> − g<sub>2</sub>), dùng k<sub>e</sub> của giai đoạn ổn định.', 'Chiết khấu D<sub>1</sub>…D<sub>n</sub> và P<sub>n</sub> về năm 0 bằng k<sub>e</sub> giai đoạn đầu; P<sub>n</sub> chia (1 + k<sub>e</sub>)<sup>n</sup>, cùng năm với D<sub>n</sub>.'],
    ex: [
      { h: 'Bài 5 Ch4 · ABC (nằm cuối slide Ch4)', q: 'LNST năm N 100.000 USD, tỷ lệ chi trả 60%, ROE 20% (ổn định trong 4 năm tăng trưởng cao). β 1,2; R<sub>f</sub> 5%; phần bù 4%. Sau 4 năm tăng ổn định 5%, khi đó β = 1, ROE = 16,67%. Định giá ABC.',
        s: ['Giai đoạn đầu: g<sub>1</sub> = (1 − 60%) × 20% = 8%; k<sub>e1</sub> = 5% + 1,2 × 4% = 9,8%.',
          'D<sub>0</sub> = 60.000 → D<sub>1</sub> = 64.800; D<sub>2</sub> = 69.984; D<sub>3</sub> = 75.582,72; D<sub>4</sub> = 81.629,34.',
          'PV cổ tức (chiết khấu 9,8%) = 59.016,39 + 58.048,91 + 57.097,29 + 56.161,27 = <b>230.323,86</b>.',
          'Giai đoạn ổn định: k<sub>e2</sub> = 5% + 1 × 4% = 9%; tỷ lệ chi trả mới = 1 − 5%/16,67% = 70%.',
          'LNST<sub>4</sub> = 100.000 × 1,08<sup>4</sup> = 136.048,90 → LNST<sub>5</sub> = 142.851,34 → D<sub>5</sub> = 70% × 142.851,34 = 99.995,94.',
          `P<sub>4</sub> = ${F('99.995,94', '9% − 5%')} = 2.499.898,46 → PV = ${F('2.499.898,46', '1,098<sup>4</sup>')} = <b>1.719.938,86</b>.`,
          'V<sub>0</sub> = 230.323,86 + 1.719.938,86 = <b>1.950.262,7 USD</b>.',
          'Chú ý: P<sub>4</sub> tính bằng k<sub>e2</sub> = 9% nhưng chiết khấu về 0 bằng k<sub>e1</sub> = 9,8%.'] },
      { h: 'Phần DDM bài Vĩnh Ninh (Bài 6 Ch4)', q: 'Cổ tức cổ phiếu thường năm N: 2.900 đ/CP. 3 năm đầu tăng 5%/năm, từ năm thứ 4 tăng ổn định 3%/năm. k<sub>e</sub> = 10%. Giá trị 1 cổ phiếu thường tại 1/1/N+1?',
        s: ['D<sub>1</sub> = 3.045; D<sub>2</sub> = 3.197,25; D<sub>3</sub> = 3.357,11.',
          'D<sub>4</sub> = 3.357,11 × 1,03 = 3.457,83 → P<sub>3</sub> = 3.457,83/(10% − 3%) = 49.397,51.',
          'PV = 3.045/1,1 + 3.197,25/1,1<sup>2</sup> + (3.357,11 + 49.397,51)/1,1<sup>3</sup> = 2.768,18 + 2.642,36 + 39.635,33.',
          'Giá trị 1 CP thường = <b>45.045,87 đ</b> → 1.000.000 CP: <b>45.045,87 trđ</b>.'] }
    ],
    traps: ['P<sub>n</sub> là giá tại cuối năm n → chia (1 + k<sub>e</sub>)<sup>n</sup>, không phải mũ n + 1.', 'P<sub>n</sub> tính bằng D<sub>n+1</sub>, không phải D<sub>n</sub>.', 'β đổi ở giai đoạn ổn định: P<sub>n</sub> dùng k<sub>e2</sub>, chiết khấu về 0 vẫn dùng k<sub>e1</sub>.', 'Tỷ lệ chi trả đổi thì D<sub>n+1</sub> ≠ D<sub>n</sub> × (1 + g<sub>2</sub>): phải đi từ lợi nhuận.']
  },

  pepb: {
    t: 'P/E, P/B, EPS, giá trị sổ sách', time: '35′', gen: 'pepb',
    why: 'Ý dễ nhất của bài tổng hợp (ở Câu 3, hoặc Câu 4 nếu không ra FCFE): chỉ cần tính đúng EPS và BV khi có cổ phiếu ưu đãi.',
    spot: ['Đề cho: số CP thường, CP ưu đãi (mệnh giá, tỷ lệ cổ tức), vốn chủ sở hữu, LNTT và thuế suất, giá đóng cửa, P/E công ty so sánh, P/B trung bình ngành.'],
    f: [`EPS = ${F('LNST − cổ tức ưu đãi', 'số CP thường đang lưu hành')}`,
      `BV<sub>1 CP thường</sub> = ${F('VCSH − vốn CP ưu đãi (theo mệnh giá)', 'số CP thường đang lưu hành')}`,
      `P/E = ${F('Giá thị trường', 'EPS')}, &nbsp; P/B = ${F('Giá thị trường', 'BV')}`,
      'Giá 1 CP = P/E<sub>so sánh</sub> × EPS &nbsp; hoặc &nbsp; P/B<sub>ngành</sub> × BV'],
    fnote: 'Giá trị VCSH thường = giá 1 CP × số CP thường. Cổ phiếu quỹ không tính vào CP đang lưu hành.',
    steps: ['LNST = LNTT × (1 − t).', 'Vốn ưu đãi = số CP ưu đãi × mệnh giá; cổ tức ưu đãi = vốn ưu đãi × tỷ lệ cổ tức.', 'Tính EPS và BV (trừ phần ưu đãi).', 'P/E, P/B của công ty = giá đóng cửa / EPS, / BV.', 'Định giá theo P/E so sánh, P/B ngành, rồi nhân số CP.'],
    ex: [
      { h: 'Vĩnh Ninh (Bài 6 Ch4) · ý 1, 4, 5', q: '1.000.000 CP thường (CP quỹ: 0); 100.000 CP ưu đãi mệnh giá 10.000 đ, cổ tức 10%/năm. VCSH 38.500 trđ. LNTT 10.000 trđ, thuế 25%. Giá đóng cửa 58.200 đ. P/E công ty so sánh 6; P/B trung bình ngành 1,2.',
        s: ['Vốn ưu đãi = 100.000 × 10.000 = 1.000 trđ; cổ tức ưu đãi = 10% × 1.000 = 100 trđ.',
          `BV = ${F('38.500 − 1.000', '1.000.000')} = 0,0375 trđ = <b>37.500 đ/CP</b>.`,
          `LNST = 10.000 × 75% = 7.500 trđ → EPS = ${F('7.500 − 100', '1.000.000')} = <b>7.400 đ</b>.`,
          'P/E = 58.200/7.400 = <b>7,86</b>. Theo P/E so sánh: 6 × 7.400 = 44.400 đ/CP → VCSH thường = <b>44.400 trđ</b>.',
          'P/B = 58.200/37.500 = <b>1,55</b>. Theo P/B ngành: 1,2 × 37.500 = 45.000 đ/CP → <b>45.000 trđ</b>.'] }
    ],
    traps: ['Quên trừ cổ tức ưu đãi khỏi LNST khi tính EPS.', 'Quên trừ vốn ưu đãi khỏi VCSH khi tính BV.', 'Đơn vị: trđ chia số CP ra triệu đồng/CP → nhân 10<sup>6</sup> để ra đồng.', 'Tính cổ phiếu quỹ vào số CP đang lưu hành.']
  },

  pegordon: {
    t: 'P/E từ Gordon, P/E làm giá trị cuối kỳ', time: '30′', gen: 'pe',
    why: 'Dạng nối Ch4 với Ch5 (Bài 1, 2, 3, 5 Ch5). Hay là một ý trong bài tổng hợp.',
    spot: ['Hỏi “P/E hợp lý / P/E dự kiến”, hoặc ngược lại hỏi tỷ lệ chi trả khi biết P/E.', 'Cuối năm n cho P/E ngành → giá cổ phiếu cuối năm n = P/E × EPS<sub>n</sub>.'],
    f: [`P/E = ${F('P<sub>0</sub>', 'EPS<sub>0</sub>')} = ${F('tỷ lệ chi trả × (1 + g)', 'k<sub>e</sub> − g')}`,
      `P/E theo EPS năm tới = ${F('P<sub>0</sub>', 'EPS<sub>1</sub>')} = ${F('tỷ lệ chi trả', 'k<sub>e</sub> − g')}`,
      `P/B = ${F('ROE × tỷ lệ chi trả × (1 + g)', 'k<sub>e</sub> − g')}`,
      `P<sub>n</sub> = (P/E)<sub>n</sub> × EPS<sub>n</sub> → V<sub>0</sub> = Σ ${F('D<sub>t</sub>', '(1 + k<sub>e</sub>)<sup>t</sup>')} + ${F('P<sub>n</sub>', '(1 + k<sub>e</sub>)<sup>n</sup>')}`],
    steps: ['Xác định tỷ lệ chi trả, g, k<sub>e</sub>.', 'P/E = tỷ lệ chi trả × (1 + g)/(k<sub>e</sub> − g).', 'Dùng P/E làm giá trị cuối kỳ: tính EPS<sub>n</sub>, P<sub>n</sub> = P/E × EPS<sub>n</sub>, chiết khấu cùng cổ tức.'],
    ex: [
      { h: 'Bài 1 Ch5 · GLK', q: 'g = 10% (duy trì mãi), tỷ suất chiết khấu 15%, P/E = 5,5. Tỷ lệ chi trả cổ tức?',
        s: ['5,5 = tỷ lệ chi trả × 1,1/(15% − 10%).', 'Tỷ lệ chi trả = 5,5 × 0,05/1,1 = <b>25%</b>.'] },
      { h: 'Bài 2 Ch5 · URL', q: 'Tỷ lệ chi trả 50%, k = 13%, sau đổi mới công nghệ g = 6%/năm. P/E sau đổi mới?',
        s: [`P/E = ${F('50% × 1,06', '13% − 6%')} = <b>7,57</b>.`] },
      { h: 'Bài 3 Ch5 · Công ty K', q: 'Tổng TS 1.000 tỷ, hệ số nợ 0,5, ROE 12%, tỷ lệ chi trả 60% (giữ nguyên). R<sub>f</sub> 12%, R<sub>m</sub> 17%, β 0,9. Cổ tức tăng 5% trong 2 năm tới, 4% ở năm 3 và 4. Cuối năm 4 P/E ngành = 20. Định giá K.',
        s: ['VCSH = 1.000 × (1 − 0,5) = 500 → LNST = 12% × 500 = 60 → D<sub>0</sub> = 60% × 60 = 36.',
          'k<sub>e</sub> = 12% + 0,9 × (17% − 12%) = 16,5%.',
          'D<sub>1</sub> = 37,8; D<sub>2</sub> = 39,69; D<sub>3</sub> = 41,28; D<sub>4</sub> = 42,93 → PV = 32,45 + 29,24 + 26,11 + 23,30 = 111,10.',
          'EPS<sub>4</sub> = D<sub>4</sub>/60% = 71,55 → P<sub>4</sub> = 20 × 71,55 = 1.430,96 → PV = 1.430,96/1,165<sup>4</sup> = 776,82.',
          'V = 111,10 + 776,82 = <b>887,92 tỷ</b>.',
          'Lý do chọn phương pháp: DN ổn định, chi trả cổ tức đều → chiết khấu cổ tức; có P/E ngành cuối kỳ → dùng P/E (so sánh) để tính giá trị cuối kỳ.'] }
    ],
    traps: ['P/E theo EPS<sub>0</sub> có (1 + g) trên tử; theo EPS<sub>1</sub> thì không.', 'P<sub>n</sub> = P/E × EPS<sub>n</sub> (lợi nhuận), không nhân với cổ tức D<sub>n</sub>.']
  },

  lctt: {
    t: 'FCFE từ báo cáo lưu chuyển tiền tệ (dạng đề 2025)', time: '35′', gen: 'lctt',
    why: 'Ý đầu tiên của Câu 4 điểm trong cả Đề 02 và Đề 04 (2025). Tính sai FCFE là sai cả câu định giá phía sau.',
    spot: ['Đề cho bảng lưu chuyển tiền tệ theo phương pháp gián tiếp: I. HĐ kinh doanh, II. HĐ đầu tư, III. HĐ tài chính.', 'Có thể có sẵn dòng “Lưu chuyển tiền thuần từ HĐKD (CFO)”, hoặc chỉ liệt kê LNTT, khấu hao, lãi vay, thay đổi VLĐ, thuế đã nộp.'],
    f: ['FCFE = CFO − Chi mua sắm TSCĐ + Thu thanh lý TSCĐ + Tiền vay mới − Trả nợ gốc',
      'Không có dòng CFO: FCFE = (LNTT − Thuế đã nộp) + Khấu hao − Tăng VLĐ − Capex + (Vay mới − Trả gốc)',
      'FCFF = FCFE + Lãi vay × (1 − t) − (Vay mới − Trả gốc)'],
    fnote: 'CFO đã trừ lãi vay và thuế đã trả, nên không trừ lại. “Cổ tức đã trả cho chủ sở hữu” là cách dùng FCFE, không phải chi phí: không trừ. Dòng “chi phí lãi vay” trong phần HĐKD là khoản cộng lại khi lập bảng: không cộng vào FCFE (lãi vay là tiền trả chủ nợ).',
    steps: ['Lấy CFO (hoặc tự tính LNST = LNTT − thuế đã nộp, cộng khấu hao, trừ tăng VLĐ).', 'Trừ chi mua sắm TSCĐ, cộng tiền thu thanh lý TSCĐ.', 'Cộng vay mới, trừ trả nợ gốc (hoặc cộng “vay thuần”).', 'Bỏ qua cổ tức đã trả.'],
    ex: [
      { h: 'Đề 04 (2025) · Câu 3 ý 1 · Sông Lam', q: 'Bảng LCTT năm N (trđ): LNTT 50; điều chỉnh (KH, lãi vay…) 15; LN trước thay đổi VLĐ 65; tăng phải thu (10); tăng HTK (5); tăng phải trả 8; tiền lãi vay đã trả (6); thuế TNDN đã nộp (10); CFO 42. Chi mua sắm TSCĐ (25); thu thanh lý TSCĐ 3. Tiền thu đi vay 30; trả nợ gốc (20); cổ tức đã trả (15). Tính FCFE năm N.',
        s: ['Kiểm tra CFO: 65 − 10 − 5 + 8 − 6 − 10 = 42 ✓ (đã trừ lãi vay và thuế).', 'FCFE = 42 − 25 + 3 + 30 − 20 = <b>30 trđ</b>.', 'Không trừ cổ tức 15: cổ tức được trả từ FCFE.'] },
      { h: 'Đề 02 (2025) · Câu 3 ý 1 · Ánh Dương', q: 'Bảng LCTT 2025 (tỷ đồng): LNTT 20; khấu hao 8; chi phí lãi vay 4; thay đổi VLĐ (6); thuế TNDN đã nộp (4). Capex (12). Tiền vay thuần (vay mới − trả gốc) 5. Tính FCFE.',
        s: ['LNST = 20 − 4 = 16 (thuế suất ngầm định 4/20 = 20%).', 'FCFE = 16 + 8 − 6 − 12 + 5 = <b>11 tỷ</b>.', 'Không cộng chi phí lãi vay 4: LNTT đã trừ lãi vay, và lãi vay là tiền trả chủ nợ. Cộng vào sẽ ra 15 (sai).', 'Nếu cần FCFF: 11 + 4 × 0,8 − 5 = 9,2 tỷ.'] }
    ],
    traps: ['Trừ “cổ tức đã trả” khỏi FCFE.', 'Quên cộng tiền thu thanh lý TSCĐ.', 'Cộng lại chi phí lãi vay vào FCFE.', 'Dùng LNTT thay cho LNST.']
  },

  fcf: {
    t: 'Tính FCFE, FCFF từ số liệu', time: '25′', gen: 'fcf',
    why: 'Bước đầu của mọi bài chiết khấu dòng tiền thuần. Sai một dấu là sai cả bài.',
    spot: ['Đề cho LNST hoặc EBIT, khấu hao, chi đầu tư TSCĐ, tăng vốn lưu động, vay mới, trả nợ gốc, lãi vay.'],
    f: ['FCFE = LNST + KH − Chi đầu tư TSDH − ΔVLĐ − Trả nợ gốc + Nợ mới vay',
      'FCFF = EBIT × (1 − t) + KH − Chi đầu tư TSDH − ΔVLĐ',
      'FCFF = FCFE + Lãi vay × (1 − t) + Trả nợ gốc − Nợ mới vay',
      'EBIT = LNTT + Lãi vay; &nbsp; LNST = (EBIT − Lãi vay) × (1 − t)'],
    steps: ['Tính EBIT và LNST (nếu đề cho doanh thu, chi phí).', 'FCFE: cộng KH, trừ đầu tư, trừ ΔVLĐ, trừ trả gốc, cộng vay mới.', 'FCFF bằng công thức EBIT, rồi kiểm tra lại bằng công thức nối FCFE.'],
    ex: [
      { h: 'Bài 17 Ch2 · Đức Hạnh', q: 'Doanh thu 10.000 trđ; chi phí biến đổi 60% doanh thu; chi phí cố định (chưa gồm KH, lãi vay) 500; KH 1.500; lãi vay 500; mua TSCĐ 1.000; bổ sung VLĐ 100; vay mới 600; trả nợ gốc 500. Đề gốc không cho thuế suất, ở đây giả sử 20%.',
        s: ['EBIT = 10.000 − 6.000 − 500 − 1.500 = 2.000; LNTT = 2.000 − 500 = 1.500; LNST = 1.200.',
          'FCFF = 2.000 × 0,8 + 1.500 − 1.000 − 100 = <b>2.000 trđ</b>.',
          'FCFE = 1.200 + 1.500 − 1.000 − 100 − 500 + 600 = <b>1.700 trđ</b>.',
          'Kiểm tra: 1.700 + 500 × 0,8 + 500 − 600 = 2.000 ✓.'] }
    ],
    traps: ['Khấu hao phải cộng lại (chi phí không bằng tiền).', 'Tăng VLĐ thì trừ; giảm VLĐ thì cộng.', 'FCFF không trừ lãi vay, không tính vay mới/trả gốc; FCFE thì có.', 'Lãi vay cộng vào FCFF phải nhân (1 − t).']
  },

  dcf: {
    t: 'Chiết khấu FCFE (k<sub>e</sub>) và FCFF (WACC)', time: '40′', gen: 'dcf',
    why: 'Ý chính (2–2,5đ) của Câu 4 trong cả hai đề 2025: FCFE tăng g₁ vài năm rồi ổn định, k<sub>e</sub> theo CAPM.',
    spot: ['FCFE → chiết khấu bằng k<sub>e</sub> → ra thẳng giá trị VCSH.', 'FCFF → chiết khấu bằng WACC → ra giá trị toàn DN; VCSH = giá trị DN − nợ.', 'Ý phụ hay gặp: “dùng toàn bộ FCFE trả cổ tức thì tỷ lệ chi trả là bao nhiêu?” → FCFE năm đó / LNST năm đó.'],
    f: [`V<sub>CSH</sub> = ${F('FCFE<sub>1</sub>', 'k<sub>e</sub> − g')}, &nbsp; V<sub>DN</sub> = ${F('FCFF<sub>1</sub>', 'WACC − g')}`,
      'Nhiều giai đoạn: làm như DDM, thay D<sub>t</sub> bằng FCFE<sub>t</sub> (k<sub>e</sub>) hoặc FCFF<sub>t</sub> (WACC).',
      'V<sub>CSH</sub> = V<sub>DN</sub> − Nợ'],
    steps: ['Dòng tiền năm 1: đề cho năm hiện tại thì FCF<sub>1</sub> = FCF<sub>0</sub> × (1 + g).', 'Chọn đúng tỷ suất: FCFE ↔ k<sub>e</sub>; FCFF ↔ WACC.', 'Giai đoạn ổn định: TV<sub>n</sub> = CF<sub>n+1</sub>/(r − g<sub>2</sub>).', 'Chiết khấu về 0; nếu là FCFF thì trừ nợ để ra VCSH.'],
    blocks: [
      { h: 'So sánh FCFE và FCFF (đã ra ý 4 Câu 3 Đề 02)', html: '<div class="dl"><div><b>Thuộc về ai</b><span>FCFE: chủ sở hữu. FCFF: mọi nhà đầu tư (chủ nợ và chủ sở hữu).</span></div><div><b>Nợ vay</b><span>FCFE đã trừ lãi vay, trả gốc và cộng vay mới. FCFF tính trước mọi khoản thanh toán cho chủ nợ.</span></div><div><b>Công thức</b><span>FCFE = LNST + KH − Capex − ΔVLĐ − trả gốc + vay mới. FCFF = EBIT(1 − t) + KH − Capex − ΔVLĐ = FCFE + lãi vay(1 − t) + trả gốc − vay mới.</span></div><div><b>Tỷ suất chiết khấu</b><span>FCFE: k<sub>e</sub>. FCFF: WACC.</span></div><div><b>Kết quả</b><span>FCFE: giá trị VCSH trực tiếp. FCFF: giá trị toàn DN, VCSH = V − nợ.</span></div><div><b>Khi nào dùng</b><span>FCFE: cơ cấu vốn ổn định, góc nhìn cổ đông. FCFF: đòn bẩy cao hoặc thay đổi, FCFE âm; góc nhìn nhà đầu tư đa số, toàn DN.</span></div></div>' },
      { h: 'Lý thuyết PP FCFE (đã ra Câu 1 Đề 02)', html: '<ul><li><b>Cơ sở lý luận:</b> giá trị DN đo bằng các dòng tiền thuần DN mang lại cho nhà đầu tư trong tương lai, hiện tại hóa về thời điểm định giá.</li><li><b>Nội dung:</b> dự báo FCFE từng năm, chọn tỷ suất k<sub>e</sub>, chiết khấu (ổn định: FCFE<sub>1</sub>/(k<sub>e</sub> − g); nhiều giai đoạn: cộng PV từng năm và giá trị cuối kỳ).</li><li><b>Ưu:</b> góc nhìn nhà đầu tư đa số; DN ở trạng thái động; tốt hơn DDM khi mức cổ tức không phản ánh khả năng chi trả.</li><li><b>Nhược:</b> khó dự báo tham số; DN nhỏ, chiến lược không rõ thì khó áp dụng; cần năng lực thẩm định dự án và nhiều thông tin tin cậy.</li><li><b>Điều kiện áp dụng:</b> DN có kế hoạch kinh doanh rõ, dự báo được dòng tiền; cơ cấu vốn tương đối ổn định.</li></ul>' }
    ],
    ex: [
      { h: 'Đề 04 (2025) · Câu 3 ý 2, 3 · Sông Lam', q: 'FCFE năm N = 30 trđ (ý 1). FCFE tăng 10%/năm trong 3 năm tới, từ năm thứ 4 tăng ổn định 5%/năm; k<sub>e</sub> = 14%. (2) Giá trị VCSH đầu năm N+1? (3) Nếu năm N+1 dùng toàn bộ FCFE trả cổ tức, LNST N+1 dự kiến 45, tỷ lệ chi trả là bao nhiêu?',
        s: ['FCFE<sub>1</sub> = 33; FCFE<sub>2</sub> = 36,3; FCFE<sub>3</sub> = 39,93; FCFE<sub>4</sub> = 39,93 × 1,05 = 41,9265.',
          `TV<sub>3</sub> = ${F('41,9265', '14% − 5%')} = 465,85.`,
          'PV = 33/1,14 + 36,3/1,14<sup>2</sup> + 39,93/1,14<sup>3</sup> + 465,85/1,14<sup>3</sup> = 28,9474 + 27,9317 + 26,9516 + 314,4355.',
          'Giá trị VCSH = <b>398,27 trđ</b>.',
          'Tỷ lệ chi trả = FCFE<sub>N+1</sub>/LNST<sub>N+1</sub> = 33/45 = <b>73,33%</b>. (Đề ghi “45 tỷ” trong khi bảng tính bằng triệu đồng; coi như cùng đơn vị.)'] },
      { h: 'Đề 02 (2025) · Câu 3 ý 2, 3 · Ánh Dương', q: 'FCFE năm 2025 = 11 tỷ (ý 1). FCFE tăng 6%/năm trong 5 năm tới, từ năm thứ 6 tăng 3%/năm. R<sub>f</sub> 5%, lợi suất danh mục thị trường 13%, β 1,2. Tính k<sub>e</sub> và định giá VCSH.',
        s: ['k<sub>e</sub> = 5% + 1,2 × (13% − 5%) = <b>14,6%</b>.',
          'FCFE<sub>1–5</sub> = 11,66; 12,3596; 13,1012; 13,8872; 14,7205.',
          'PV năm 1–5 = 10,1745 + 9,4110 + 8,7048 + 8,0515 + 7,4473 = 43,7891.',
          `FCFE<sub>6</sub> = 14,7205 × 1,03 = 15,1621 → TV<sub>5</sub> = ${F('15,1621', '14,6% − 3%')} = 130,7077 → PV = 130,7077/1,146<sup>5</sup> = 66,1269.`,
          'Giá trị VCSH = 43,7891 + 66,1269 = <b>109,92 tỷ</b>.'] },
      { h: 'Bài 11 Ch4 · FCFF ổn định', q: 'FCFF năm tới 2 tỷ; R<sub>f</sub> 10%; R<sub>m</sub> 17%; β 1,3; lãi vay 10%; thuế 25%; vốn cổ phần 30 tỷ; nợ 10 tỷ; FCFF tăng 6%/năm.',
        s: ['k<sub>e</sub> = 10% + 1,3 × 7% = 19,1%; k<sub>d</sub>(1 − t) = 7,5%.', 'WACC = 75% × 19,1% + 25% × 7,5% = 16,2%.', `V<sub>DN</sub> = ${F('2', '16,2% − 6%')} = <b>19,61 tỷ</b>.`, 'VCSH = 19,61 − 10 = 9,61 tỷ.'] },
      { h: 'Ví dụ 2 slide FCFE · nhiều giai đoạn', q: 'FCFE năm 1 = 1,5 tỷ; năm 2–3 tăng 5%; năm 4–5 tăng 3%; từ năm 6 tăng 2%; k<sub>e</sub> = 12%. Giá trị VCSH?',
        s: ['FCFE: 1,5 → 1,575 → 1,6538 → 1,7034 → 1,7545; FCFE<sub>6</sub> = 1,7896.',
          'TV<sub>5</sub> = 1,7896/(12% − 2%) = 17,8955.',
          'PV dòng tiền năm 1–5 = 1,3393 + 1,2556 + 1,1771 + 1,0825 + 0,9955 = 5,8500.',
          'PV(TV<sub>5</sub>) = 17,8955/1,12<sup>5</sup> = 10,1544 → V = <b>16,00 tỷ</b>.'] }
    ],
    traps: ['Chiết khấu FCFF bằng k<sub>e</sub>, hoặc FCFE bằng WACC.', 'Quên trừ nợ khi đề hỏi giá trị VCSH từ FCFF.', 'Đề cho FCFF “năm vừa qua/hiện tại” → nhân (1 + g) trước khi chia.']
  },

  tonghop: {
    t: 'Bài tổng hợp (cổ tức, P/E, P/B) và cách viết nhận xét', time: '45′', gen: 'composite',
    why: 'Khuôn bài tổng hợp kiểu cũ (Bài 6, 9 Ch4): phương án dự phòng nếu Câu 4 không ra FCFE. 5 ý, mỗi ý một công thức đã học. Làm trọn 1 bài mẫu + 1 bài tự giải + vài bài ngẫu nhiên là đủ.',
    spot: ['Đề dài: tình hình phát hành CP, bảng cân đối, LNTT, giá đóng cửa, cổ tức đã trả, tăng trưởng 2 giai đoạn, P/E so sánh, P/B ngành.'],
    steps: ['BV 1 CP thường = (VCSH − vốn ưu đãi)/số CP thường.',
      'Nếu trả cổ tức bằng cổ phiếu: không chi tiền → tiền (tổng TS) tăng và vốn góp tăng đúng bằng cổ tức thường; số CP tăng theo tỷ lệ → tính lại BV.',
      'DDM: D<sub>0</sub> thường = tổng cổ tức − cổ tức ưu đãi; 2 giai đoạn → giá trị CP thường. CP ưu đãi = D<sub>p</sub>/k<sub>p</sub>. Toàn bộ VCSH = cộng hai phần.',
      'P/E của công ty và giá trị theo P/E so sánh.', 'P/B của công ty và giá trị theo P/B ngành.', 'Nhận xét: so các kết quả với giá thị trường, kết luận, giải thích chênh lệch.'],
    blocks: [{ h: 'Mẫu câu nhận xét (ăn điểm ý cuối)', html: '<ul><li>“Giá trị nội tại theo [PP] là X đ/CP, thấp (cao) hơn giá thị trường Y đ/CP khoảng Z% → cổ phiếu đang được thị trường định giá cao (thấp).”</li><li>“Các phương pháp cho kết quả khác nhau vì DDM dựa trên cổ tức và tăng trưởng kỳ vọng của chính DN, còn P/E, P/B dựa vào DN so sánh/trung bình ngành nên chỉ mang tính tham khảo.”</li><li>“P/B kém tin cậy khi ROE của DN khác xa ngành; P/E không dùng được khi EPS âm.”</li><li>“Với nhà đầu tư thiểu số đòi hỏi k<sub>e</sub> = …, không nên (nên) mua ở giá hiện tại.”</li></ul>' }],
    ex: [
      { h: 'Vĩnh Ninh (Bài 6 Ch4) · đủ 5 ý', q: '1.000.000 CP thường, mệnh giá 10.000 đ, CP quỹ 0. 100.000 CP ưu đãi tích lũy, mệnh giá 10.000 đ, cổ tức 10%/năm (các năm trước đã trả đủ). VCSH 38.500 trđ (vốn góp 28.000; quỹ 1.000; LNCPP 9.500); tổng nguồn vốn 70.500. LNTT 10.000 trđ, thuế 25%. Giá đóng cửa 58.200 đ. Đã trả 3.000 trđ cổ tức tiền mặt cho cả CP ưu đãi và CP thường. (2) Nếu trả cổ tức CP thường bằng cổ phiếu tỷ lệ 10%? (3) Cổ tức CP thường tăng 5%/năm trong 3 năm, sau đó 3%/năm; k<sub>e</sub> 10%, k<sub>p</sub> 9%. (4) P/E so sánh 6. (5) P/B ngành 1,2.',
        s: ['Ý 1: BV = (38.500 − 1.000)/1.000.000 = <b>37.500 đ/CP</b>.',
          'Ý 2: cổ tức ưu đãi 100 trđ → cổ tức thường 2.900 trđ. Trả bằng cổ phiếu: tiền +2.900 → tổng TS 73.400; vốn góp 28.000 → 30.900; VCSH = 41.400; số CP thường 1.100.000.',
          'Ý 2 (tiếp): BV = (41.400 − 1.000)/1.100.000 = <b>36.727 đ</b>. BV giảm vì số CP tăng 10% còn VCSH chỉ tăng 7,5%.',
          'Ý 3: D<sub>0</sub> = 2.900 đ/CP → giá trị 1 CP thường = 45.045,87 đ → VCSH thường = <b>45.045,87 trđ</b>.',
          'Ý 3 (tiếp): CP ưu đãi = 100/9% = 1.111,11 trđ → toàn bộ VCSH = <b>46.156,98 trđ</b>.',
          'Ý 4: EPS = (7.500 − 100)/1.000.000 = 7.400 đ; P/E = 58.200/7.400 = 7,86; theo P/E 6: <b>44.400 trđ</b>.',
          'Ý 5: P/B = 58.200/37.500 = 1,55; theo P/B 1,2: <b>45.000 trđ</b>.',
          'Nhận xét: ba phương pháp cho kết quả sát nhau (44.400–45.046 đ/CP) và đều thấp hơn giá 58.200 khoảng 23% → thị trường đang định giá cao (hoặc kỳ vọng tăng trưởng cao hơn 5% và 3%). Nhà đầu tư đòi hỏi 10% không nên mua ở 58.200. DDM phù hợp nhất với nhà đầu tư thiểu số vì DN trả cổ tức đều; P/E, P/B chỉ để tham khảo.'] }
    ],
    practice: {
      h: 'Tự giải: Vĩnh Hằng (Bài 9 Ch4)',
      q: '500.000 CP thường, mệnh giá 10.000 đ, CP quỹ 0. 50.000 CP ưu đãi tích lũy, mệnh giá 10.000 đ, cổ tức 10%/năm. VCSH 5.550 trđ; tổng nguồn vốn 8.050. LNTT 5.000 trđ, thuế 25%. Giá đóng cửa 30.000 đ. Đã trả 2.000 trđ cổ tức tiền mặt cho cả hai loại CP. Các yêu cầu giống Vĩnh Ninh: k<sub>e</sub> 10%, k<sub>p</sub> 9%, cổ tức thường tăng 5% trong 3 năm rồi 3%; P/E so sánh 6; P/B ngành 1,2. Làm ra giấy rồi mở từng ý để đối chiếu.',
      parts: [
        ['Ý 1 · BV 1 CP thường', '(5.550 − 500)/500.000 = <b>10.100 đ</b>'],
        ['Ý 2 · Trả cổ tức bằng CP 10%', 'Cổ tức thường = 2.000 − 50 = 1.950 trđ → tổng TS 10.000; VCSH 7.500; 550.000 CP → BV = 7.000/550.000 = <b>12.727 đ</b>'],
        ['Ý 3 · DDM', 'D<sub>0</sub> = 3.900 đ → D<sub>1–3</sub> = 4.095; 4.299,75; 4.514,74; P<sub>3</sub> = 4.650,18/7% = 66.431,14 → 1 CP = <b>60.578,93 đ</b> → VCSH thường <b>30.289,46 trđ</b>; ưu đãi 50/9% = 555,56 → tổng <b>30.845,02 trđ</b>'],
        ['Ý 4 · P/E', 'EPS = (3.750 − 50)/500.000 = 7.400 đ; P/E = 30.000/7.400 = <b>4,05</b>; theo P/E 6: 44.400 đ/CP → <b>22.200 trđ</b>'],
        ['Ý 5 · P/B', 'P/B = 30.000/10.100 = <b>2,97</b>; theo P/B 1,2: 12.120 đ/CP → <b>6.060 trđ</b>'],
        ['Nhận xét', 'Kết quả lệch nhau rất xa: DDM 60.579 và P/E 44.400 đều cao hơn giá 30.000 (cổ phiếu có vẻ bị định giá thấp), còn P/B chỉ ra 12.120 vì ROE của DN rất cao (EPS/BV ≈ 73%), không tương đồng với ngành → P/B ngành không phù hợp. Kết luận dựa chủ yếu vào DDM (hoặc P/E); P/B chỉ tham khảo.']
      ]
    },
    traps: ['Ý 3 phải tách CP thường và CP ưu đãi; “toàn bộ chủ sở hữu” = cộng cả hai.', 'D<sub>0</sub> thường phải trừ cổ tức ưu đãi khỏi tổng cổ tức đã trả.', 'Thiếu ý nhận xét là mất trọn điểm ý cuối.']
  },

  anc: {
    t: 'Tài sản thuần (ANC)', time: '35′', gen: 'anc',
    why: 'Đã ra 3 điểm trong cả Đề 02 và Đề 04 (2025). Chỉ cần cộng trừ đúng từng điều chỉnh.',
    spot: ['Có bảng cân đối (hoặc tổng TS + tỷ lệ nợ) và danh sách “đánh giá lại có những thay đổi sau”.', 'Đề cho “tỷ lệ Nợ/Tổng nguồn vốn 40%” → Nợ = 40% × tổng TS sổ sách.'],
    f: ['ANC = Tổng TS đánh giá lại − Nợ phải trả đánh giá lại',
      `Lợi thế quyền thuê = (giá thuê thị trường − giá đang trả) × ${F('1 − (1 + i)<sup>−n</sup>', 'i')}`],
    rules: [
      ['Phải thu không đòi được, quá hạn thu hồi 0%, con nợ phá sản', 'Trừ toàn bộ'],
      ['TS vô hình lạc hậu (phần mềm hết giá trị sử dụng, thanh lý 0)', 'Trừ toàn bộ giá trị còn lại'],
      ['Thuê tài chính / đi thuê rẻ hơn giá thị trường', 'Cộng (giá thuê mới − giá đang trả) × PVIFA(i, n)'],
      ['Phải thu khó đòi, bán được p%', 'Trừ (1 − p%) × khoản nợ'],
      ['Phải thu chỉ thu được x%', 'Trừ (1 − x%) × khoản nợ'],
      ['Hàng tồn kho kém phẩm chất / hủy bỏ', 'Trừ phần giảm / trừ toàn bộ'],
      ['Hàng tồn kho tăng giá', 'Cộng phần tăng'],
      ['TSCĐ đánh giá lại theo giá thị trường', 'Thay giá sổ sách bằng giá mới (ghi chênh lệch)'],
      ['Hệ số đánh giá lại × nguyên giá', 'Giá trị mới thay cho giá trị còn lại sổ sách'],
      ['Chứng khoán', 'Số CP × giá thị trường, so với sổ sách'],
      ['Ngoại tệ', 'Số ngoại tệ × tỷ giá hiện hành, so với sổ sách'],
      ['Vốn góp liên doanh, đầu tư dài hạn', 'Cộng/trừ phần đánh giá lại'],
      ['Còn thuê TS rẻ hơn giá thị trường', 'Cộng lợi thế quyền thuê (niên kim)'],
      ['Tài sản DN cho thuê (bên thuê còn trả dần)', 'Giá trị = tiền thuê/năm × PVIFA(i, n), thay cho giá trị còn lại sổ sách'],
      ['Quyền sử dụng đất được giao (chưa ghi sổ)', 'Cộng vào TS'],
      ['Khoản phải trả không phải trả nữa', 'Giảm NỢ (không cộng vào TS)'],
      ['Nợ được chuyển thành vốn góp', 'Giảm nợ'],
      ['Lợi thế thương mại (goodwill)', 'Không cộng vào ANC']
    ],
    steps: ['Ghi tổng TS và nợ theo sổ sách.', 'Đi từng điều chỉnh, ghi +/− vào cột TS hoặc cột nợ.', 'ANC = TS mới − Nợ mới. Trình bày thành bảng để giám khảo chấm từng ý.'],
    ex: [
      { h: 'Đề 04 (2025) · Câu 2 · Toàn Cầu', q: 'Tổng TS sổ sách 8.500 trđ; Nợ/Tổng nguồn vốn 40%. Đánh giá lại: (1) phải thu khách A 200, quá hạn 3 năm, khả năng thu hồi 0%; phải thu khách B 500 là nợ khó đòi, công ty mua bán nợ (DATC) mua 30%. (2) DN đang thuê tài chính một dây chuyền, trả 150/năm trong 5 năm tới; giá trị hiện tại của nợ thuê trên sổ sách 600; thuê mới thiết bị tương tự hiện nay 180/năm; lãi suất 10%. (3) 10.000 CP công ty K, giá ghi sổ 15.000 đ/CP, giá đóng cửa 42.000 đ/CP. (4) Phần mềm ERP còn lại 300 trên sổ sách, đã lạc hậu, giá trị sử dụng và thanh lý bằng 0. (5) TSCĐ hữu hình đánh giá lại tăng 1.200. Xác định giá trị tài sản thuần.',
        s: ['Nợ = 40% × 8.500 = 3.400.',
          '(1) A: −200; B: −500 × 70% = −350 → tổng −550.',
          `(2) Lợi thế quyền thuê = (180 − 150) × ${F('1 − 1,1<sup>−5</sup>', '0,1')} = 30 × 3,7908 = +113,72.`,
          '(3) 10.000 × (42.000 − 15.000) = +270 trđ. (4) −300. (5) +1.200.',
          'TS = 8.500 − 550 + 113,72 + 270 − 300 + 1.200 = <b>9.233,72</b>.',
          'ANC = 9.233,72 − 3.400 = <b>5.833,72 trđ</b>.',
          'Số 600 là nợ thuê đã nằm trong nợ phải trả; cách làm chuẩn theo slide là chỉ cộng lợi thế quyền thuê. Nếu muốn ghi thêm: đánh giá lại nợ thuê theo PV 150 × 3,7908 = 568,62 thì nợ giảm 31,38 và ANC = 5.865,11. Nên trình bày cách chuẩn, ghi chú cách thứ hai.'] },
      { h: 'Đề 02 (2025) · Câu 2 · DN X', q: 'TS 2.200 (ngắn hạn 700, dài hạn 1.500); nợ 600; VCSH 1.600. Đánh giá lại: (1) phải thu không đòi được 50; phần còn lại là nợ khó đòi 80, công ty mua bán nợ mua 30%; (2) NVL kém phẩm chất giảm 50; (3) TSCĐ hữu hình sổ sách 1.100, giá thị trường 1.350; (4) DN thuê một TSCĐ 10 năm, 20/năm; thuê tương tự hiện nay 25/năm; lãi suất 10%; (5) 3.000 CP công ty B, sổ sách 300, giá 125.000 đ/CP; (6) vốn góp liên doanh tăng 30; (7) hợp đồng cho thuê TS: bên thuê còn trả dần 20 năm, 10/năm; giá trị còn lại của TS cho thuê trên sổ sách 180; lãi suất 10%.',
        s: ['(1) −50 − 80 × 70% = −106. (2) −50. (3) +250.',
          '(4) Lợi thế quyền thuê = (25 − 20) × PVIFA(10%, 10) = 5 × 6,1446 = +30,72.',
          '(5) 3.000 × 125.000 = 375 so với 300 → +75. (6) +30.',
          '(7) TS cho thuê = 10 × PVIFA(10%, 20) = 10 × 8,5136 = 85,14, thay cho 180 → −94,86.',
          'TS = 2.200 − 106 − 50 + 250 + 30,72 + 75 + 30 − 94,86 = <b>2.334,86</b>.',
          'ANC = 2.334,86 − 600 = <b>1.734,86 trđ</b>.'] },
      { h: 'Bài 1 Ch3 (nằm cuối slide Ch3)', q: 'Tổng TS 2.500 trđ; nợ 900; VCSH 1.600. Đánh giá lại: (1) phải thu khó đòi 80, công ty mua bán nợ mua 30%; (2) NVL kém phẩm chất giảm 60; (3) TSCĐ hữu hình sổ sách 1.300, giá thị trường 1.500; (4) còn thuê TSCĐ 10 năm, trả 50/năm, giá thuê hiện hành 60/năm, tỷ suất 20%; (5) 2.000 CP công ty B, sổ sách 200, giá 95.000 đ/CP; (6) vốn góp liên doanh đánh giá lại tăng 50; (7) khoản phải trả 100 không phải trả nữa.',
        s: ['(1) −80 × 70% = −56. (2) −60. (3) +200.',
          `(4) Lợi thế quyền thuê = (60 − 50) × ${F('1 − 1,2<sup>−10</sup>', '0,2')} = 10 × 4,1925 = +41,92.`,
          '(5) 2.000 × 95.000 = 190 trđ so với 200 → −10. (6) +50.',
          'TS đánh giá lại = 2.500 − 56 − 60 + 200 + 41,92 − 10 + 50 = <b>2.665,92</b>.',
          '(7) Nợ = 900 − 100 = 800.',
          'ANC = 2.665,92 − 800 = <b>1.865,92 trđ</b>.'] }
    ],
    traps: ['Khoản không phải trả: giảm NỢ, không cộng vào TS.', 'Phải thu bán được 30% → giảm 70%, không phải giảm 30%.', 'Chứng khoán, ngoại tệ: chỉ ghi phần chênh lệch so với sổ sách.', 'Lợi thế quyền thuê dùng niên kim (PVIFA), không nhân thẳng số năm.']
  },

  nd59: {
    t: 'Lợi thế kinh doanh theo NĐ59', time: '20′', gen: 'nd59',
    why: 'Ngắn, một công thức. Có thể đi kèm ANC thành bài dài hơn (Bài 6, 7 Ch3).',
    f: ['GW = ANC × (ROE<sub>bình quân 3 năm</sub> − ROE<sub>bình thường ngành</sub>)',
      `ROE<sub>i</sub> = ${F('LNST<sub>i</sub>', 'VCSH bình quân<sub>i</sub>')}, &nbsp; ROE<sub>bq</sub> = ${F('ROE<sub>1</sub> + ROE<sub>2</sub> + ROE<sub>3</sub>', '3')}`,
      'Giá trị DN = ANC + GW'],
    steps: ['ROE từng năm = LNST/VCSH bình quân năm đó.', 'ROE bình quân = trung bình cộng 3 tỷ lệ (không lấy tổng LNST/tổng VCSH).', 'GW = ANC × chênh lệch; V = ANC + GW.', 'ROE bình quân ≤ ROE ngành → không có lợi thế, không cộng.'],
    ex: [
      { h: 'Bài 6 Ch3', q: 'Sau kiểm kê và đánh giá lại: tổng TS 27.000, nợ 7.200, VCSH 19.800 trđ. LNST N−3…N−1: 2.700; 2.900; 3.300. VCSH bình quân: 18.000; 19.000; 19.500. ROE bình thường 12%.',
        s: ['ROE: 2.700/18.000 = 15%; 2.900/19.000 = 15,263%; 3.300/19.500 = 16,923%.', 'ROE bình quân = (15 + 15,263 + 16,923)/3 = 15,729%.', 'GW = 19.800 × (15,729% − 12%) = <b>738,29 trđ</b>.', 'Giá trị DN = 19.800 + 738,29 = <b>20.538,29 trđ</b>.'] },
      { h: 'Bài 7 Ch3 (nằm cuối slide) · ANC + NĐ59', q: 'DNNN cổ phần hóa: tổng TS 31/12 = 2.500, nợ 1.320. TSCĐ: nguyên giá 1.450, khấu hao lũy kế 450 (giá trị còn lại 1.000). Hệ số đánh giá lại theo nguyên giá: nhà cửa 300 × 0,9; máy móc 700 × 0,7; vận tải 200 × 0,7; dụng cụ 150 × 0,7; khác 100 × 0,9. Hàng tồn kho 600, hệ số còn lại 0,9. LNST 150; 180; 200; VCSH bình quân 750; 800; 850. ROE ngành 17%.',
        s: ['TSCĐ đánh giá lại = 270 + 490 + 140 + 105 + 90 = 1.095 → +95 so với 1.000.', 'Hàng tồn kho = 600 × 0,9 = 540 → −60.', 'TS = 2.500 + 95 − 60 = 2.535 → ANC = 2.535 − 1.320 = <b>1.215</b>.', 'ROE: 20%; 22,5%; 23,529% → bình quân 22,01%.', 'GW = 1.215 × (22,01% − 17%) = <b>60,87</b> → V = <b>1.275,87 trđ</b>.', 'Ở đây hiểu “hệ số × nguyên giá”. Nếu trên lớp chữa theo hệ số × giá trị còn lại thì TSCĐ = 748, ANC = 868, GW = 43,49, V = 911,49: xem lại vở.'] }
    ],
    traps: ['ROE bình quân là trung bình cộng 3 tỷ lệ.', 'Nhân với ANC (tài sản thuần), không nhân với vốn điều lệ hay tổng TS.']
  },

  tvm: {
    t: 'Giá trị tiền tệ theo thời gian', time: '35′', gen: 'tvm',
    why: 'Bài ngắn Ch2 hay gặp: so phương án thanh toán, trả góp, gửi tiết kiệm, lãi suất thực.',
    f: [`PV = ${F('FV<sub>n</sub>', '(1 + r)<sup>n</sup>')}, &nbsp; FV<sub>n</sub> = PV × (1 + r)<sup>n</sup>`,
      `Niên kim cuối kỳ: PV = A × ${F('1 − (1 + r)<sup>−n</sup>', 'r')}, &nbsp; FV = A × ${F('(1 + r)<sup>n</sup> − 1', 'r')}`,
      'Niên kim đầu kỳ: nhân thêm (1 + r)',
      `Lãi suất thực năm = (1 + ${F('r', 'm')})<sup>m</sup> − 1 &nbsp; (m: số lần ghép lãi/năm)`,
      `Vĩnh viễn: PV = ${F('A', 'r')}`],
    steps: ['Đưa mọi dòng tiền (kể cả vận chuyển, lắp đặt) về thời điểm 0.', 'Mua: chọn PV chi phí nhỏ nhất. Bán/đầu tư: chọn PV thu về lớn nhất.', 'Kết luận rõ phương án và số tiền chênh lệch.'],
    ex: [
      { h: 'Bài 1 Ch2 · chọn lời mời mua hàng', q: 'Lãi suất 9%. (1) Giá 150 + vận chuyển 10, trả ngay. (2) Giá 170 (bên bán chở), trả ngay 50%, còn lại sau 1 năm. (3) Giá 160, tự chở (chi phí 15), trả ngay 20%, sau năm 1 trả 30%, sau năm 2 trả nốt.',
        s: ['PA1 = 150 + 10 = 160.', 'PA2 = 85 + 85/1,09 = 162,98.', 'PA3 = 15 + 32 + 48/1,09 + 80/1,09<sup>2</sup> = 158,37.', 'Chọn <b>PA3</b> (PV chi phí nhỏ nhất).'] },
      { h: 'Bài 5 Ch2 · trả góp đều', q: 'Vay 500 trđ, lãi 12%/năm, trả đều cuối mỗi năm trong 5 năm. Số tiền mỗi năm? Năm đầu trả bao nhiêu gốc?',
        s: ['PVIFA(12%, 5) = 3,6048.', 'A = 500/3,6048 = <b>138,70 trđ</b>.', 'Năm 1: lãi = 500 × 12% = 60 → gốc = 138,70 − 60 = <b>78,70 trđ</b>.'] },
      { h: 'Bài 6 Ch2 · lãi suất thực', q: 'Ngân hàng A: 8,5%/năm, ghép lãi theo năm. Ngân hàng B: 8%/năm, ghép lãi theo quý. Gửi đâu lợi hơn?',
        s: ['Lãi thực B = (1 + 8%/4)<sup>4</sup> − 1 = 8,24% < 8,5% → gửi <b>A</b>.'] },
      { h: 'Bài 8 Ch2 · trả góp hay trả ngay', q: 'Căn hộ 1.200 trđ: (a) trả ngay 200, còn lại 40 trđ/tháng trong 25 tháng; (b) trả ngay, được chiết khấu 100. Lãi vay 12,68%/năm.',
        s: ['12,68%/năm là lãi thực của 1%/tháng (1,01<sup>12</sup> = 1,1268).', 'PV(a) = 200 + 40 × PVIFA(1%, 25) = 200 + 40 × 22,0232 = 1.080,93.', 'PV(b) = 1.100 → chọn <b>trả góp</b> (rẻ hơn 19,07). Nếu chia 12,68%/12 thì PV(a) = 1.074,79, kết luận vẫn vậy.'] }
    ],
    traps: ['Quên cộng chi phí vận chuyển/lắp đặt trả ngay.', 'Niên kim trả ngay khi nhận (đầu kỳ) → nhân (1 + r).', 'Lãi tháng: đề cho lãi danh nghĩa thì chia 12; cho lãi thực thì lấy căn bậc 12.']
  },

  wacc: {
    t: 'Chi phí từng nguồn vốn và WACC', time: '25′', gen: 'wacc',
    why: 'Bài ngắn Ch2 (Bài 10, 13). Cũng là đầu vào của FCFF trong Câu 4.',
    f: ['Nợ vay: k<sub>d</sub> sau thuế = k<sub>d</sub> × (1 − t); nhiều khoản vay → bình quân theo số tiền',
      `CP ưu đãi: k<sub>p</sub> = ${F('D<sub>p</sub>', 'P<sub>p</sub> − chi phí phát hành')}`,
      `CP thường hiện hành / LN giữ lại: k<sub>e</sub> = ${F('D<sub>1</sub>', 'P<sub>0</sub>')} + g`,
      `CP thường mới: k<sub>e</sub> = ${F('D<sub>1</sub>', 'P<sub>0</sub> × (1 − f)')} + g`,
      'WACC = Σ w<sub>i</sub> × k<sub>i</sub>'],
    steps: ['Tính chi phí từng nguồn (chỉ nợ vay nhân (1 − t)).', 'Lấy tỷ trọng theo cơ cấu vốn đề cho.', 'WACC = tổng tỷ trọng × chi phí.'],
    ex: [
      { h: 'Bài 13 Ch2', q: 'Tổng vốn 10.000 trđ: vay 25%, CP ưu đãi 20%, CP thường 55%. Năm trước trả cổ tức 3.500 đ/CP, giá 70.000 đ, g = 8%. CP ưu đãi phát hành 95.000 đ, cổ tức 10.350 đ, phí phát hành 5.000 đ. Vay ngân hàng A 1.000 trđ lãi 10%, ngân hàng B phần còn lại lãi 12%. Thuế 25%.',
        s: ['Tổng nợ = 2.500 → B = 1.500. k<sub>d</sub> = (1.000 × 10% + 1.500 × 12%)/2.500 = 11,2% → sau thuế <b>8,4%</b>.', `k<sub>p</sub> = ${F('10.350', '95.000 − 5.000')} = <b>11,5%</b>.`, `k<sub>e</sub> = ${F('3.500 × 1,08', '70.000')} + 8% = 5,4% + 8% = <b>13,4%</b>.`, 'WACC = 25% × 8,4% + 20% × 11,5% + 55% × 13,4% = <b>11,77%</b>.', 'Phát hành CP thường mới, phí 20%: k<sub>e</sub> = 3.780/(70.000 × 0,8) + 8% = 14,75%.'] }
    ],
    traps: ['“Năm trước trả 3.500” là D<sub>0</sub> → D<sub>1</sub> = 3.500 × (1 + g).', 'k<sub>p</sub>, k<sub>e</sub> không nhân (1 − t) vì cổ tức trả từ LNST.']
  },

  risk: {
    t: 'Lợi nhuận kỳ vọng và rủi ro (ưu tiên thấp)', time: '15′', gen: 'risk',
    why: 'Ít khả năng ra, nhưng làm nhanh. Học sau cùng nếu còn thời gian.',
    f: ['E(R) = Σ p<sub>i</sub> × R<sub>i</sub>', 'σ = √[Σ p<sub>i</sub> × (R<sub>i</sub> − E(R))<sup>2</sup>]', `CV = ${F('σ', 'E(R)')}`],
    steps: ['Tính E(R), σ từng cổ phiếu.', 'So CV: CV nhỏ hơn thì rủi ro trên một đơn vị lợi nhuận thấp hơn.', 'Kết luận theo thái độ rủi ro của nhà đầu tư.'],
    ex: [
      { h: 'Bài 16 Ch2', q: 'X: (0,2; −2%), (0,5; 18%), (0,3; 27%). Y: (0,1; 4%), (0,3; 6%), (0,4; 10%), (0,2; 15%). Chọn cổ phiếu nào?',
        s: ['E(X) = 16,7%; σ(X) = 10,13%; CV = 0,61.', 'E(Y) = 9,2%; σ(Y) = 3,57%; CV = 0,39.', 'Y có CV thấp hơn → nhà đầu tư ngại rủi ro chọn <b>Y</b>; X lợi nhuận cao hơn nhưng rủi ro cao hơn.'] }
    ]
  },

  c1khung: {
    t: 'Khung 4 bước cho câu tình huống', time: '20′', mcq: 'khung',
    why: 'Câu 1 không hỏi học thuộc. Có khung trả lời thì tình huống nào cũng viết được đủ ý.',
    blocks: [
      { h: 'Giám khảo chấm gì', html: '<ul><li>Gọi đúng tên khái niệm: cơ sở giá trị, phương pháp, nguyên tắc.</li><li>Gắn với đặc điểm cụ thể của tình huống: lỗ hay lãi, có cổ tức không, quy mô, TS hữu hình hay vô hình, có niêm yết không, mục đích định giá.</li><li>Giải thích “vì sao” và loại trừ phương án không phù hợp.</li></ul>' },
      { h: 'Khung 4 bước', html: '<ol class="steps"><li><b>Mục đích và chủ thể.</b> Ai định giá, để làm gì: mua bán, sáp nhập, cổ phần hóa, thế chấp, giải thể, đầu tư thiểu số hay kiểm soát? DN còn hoạt động liên tục không?</li><li><b>Cơ sở giá trị.</b> Thị trường (giao dịch tự nguyện, DN hoạt động bình thường) hay phi thị trường (thanh lý, đầu tư, đang sử dụng, bảo hiểm, tính thuế)?</li><li><b>Phương pháp.</b> Chọn PP chính và giải thích bằng điều kiện áp dụng; nói rõ vì sao không dùng các PP khác.</li><li><b>Nguyên tắc / yếu tố.</b> Gắn 1–2 nguyên tắc hoặc yếu tố ảnh hưởng, rồi kết luận một câu (có thể: “dùng PP X là chính, PP Y để kiểm tra”).</li></ol>' },
      { h: 'Mẫu câu', html: '<ul><li>“Mục đích định giá là … nên cơ sở giá trị phù hợp là …, vì …”</li><li>“Nên dùng phương pháp … vì DN có đặc điểm … (đúng điều kiện áp dụng: …).”</li><li>“Không nên dùng … vì …”</li><li>“Theo nguyên tắc …, …”</li></ul>' },
      { h: 'Câu lý thuyết đã ra năm 2025 (3đ)', html: '<p>Năm 2025 hỏi thẳng câu ôn tập; năm nay chuyển sang tình huống nhưng vẫn dùng đúng các ý này để lập luận.</p><ul><li><b>Đề 04:</b> (a) Khái niệm, đặc trưng DN. (b) Các cách tiếp cận xây dựng phương pháp; thẩm định viên dựa trên cơ sở nào để chọn phương pháp?</li><li><b>Đề 02:</b> (a) Cơ sở lý luận, nội dung, ưu nhược, điều kiện áp dụng của PP FCFE (xem bài “Chiết khấu FCFE”). (b) Cách xác định P/E, P/B (xem bài “P/E, P/B”).</li></ul><p><b>Dàn ý Đề 04:</b> (a) DN là tổ chức kinh tế có tên riêng, tài sản, trụ sở, đăng ký kinh doanh (Luật DN 2014), nhằm sinh lời. Đặc trưng: giống hàng hóa (giá theo cung cầu, có giá thực và giá ảo); mỗi DN là một tài sản duy nhất; là thực thể hoạt động (giá trị gồm tài sản và các mối quan hệ); hoạt động vì lợi nhuận. (b) 3 cách tiếp cận: chi phí → PP tài sản; thu nhập → PP chiết khấu; thị trường → PP so sánh. Cơ sở chọn: đặc điểm DN, độ tin cậy và khả năng sử dụng tài liệu, mục đích định giá; không PP nào chính xác tuyệt đối, PP khác để kiểm tra, thực tế kết hợp và lấy bình quân trọng số.</p>' }
    ],
    ex: [
      { h: 'Câu mẫu thầy/cô đưa', q: 'DN lỗ 3 năm liên tiếp và dự kiến giải thể. Nên định giá theo cơ sở giá trị nào? Vì sao không nên dùng P/E?',
        s: ['<b>Mục đích:</b> DN dự kiến giải thể → định giá để bán tài sản, thanh toán nợ. DN không còn hoạt động liên tục.',
          '<b>Cơ sở giá trị:</b> phi thị trường, cụ thể là <b>giá trị thanh lý</b>: tài sản bán riêng lẻ, trong thời gian ngắn, giá thường thấp hơn giá trị thị trường. Không dùng giá trị thị trường vì giả định hoạt động liên tục và giao dịch bình thường không còn đúng.',
          '<b>Phương pháp:</b> tài sản thuần, đánh giá tài sản theo giá có thể bán được (giá thanh lý) rồi trừ nợ phải trả. Slide Ch3: PP này áp dụng được cho DN thua lỗ, thiếu căn cứ xác định thu nhập tương lai.',
          '<b>Không dùng P/E vì:</b> (1) lỗ → EPS âm → P/E âm, vô nghĩa; (2) P/E định giá dựa trên lợi nhuận và giả định DN tiếp tục hoạt động, trong khi DN giải thể không còn lợi nhuận tương lai (nguyên tắc dự kiến lợi ích tương lai: lợi ích chỉ còn là tiền bán tài sản); (3) khó tìm DN so sánh tương đồng.',
          '<b>Mở rộng (thêm điểm):</b> cũng không dùng DDM, FCFE/FCFF vì không còn cổ tức, dòng tiền từ hoạt động kinh doanh trong tương lai.'] }
    ]
  },

  c1coso: {
    t: 'Cơ sở giá trị · giá trị và giá cả', time: '20′', mcq: 'coso',
    why: 'Câu mẫu của thầy/cô hỏi đúng “cơ sở giá trị”. Phải phân biệt được thị trường và phi thị trường.',
    blocks: [
      { h: 'Giá trị và giá cả (slide Ch1)', html: '<ul><li><b>Giá trị DN</b>: biểu hiện bằng tiền về các khoản thu nhập DN mang lại cho nhà đầu tư, tại một thời điểm nhất định. Đó là một sự ước tính, và tồn tại kể cả khi không có mua bán.</li><li><b>Giá cả</b>: số tiền được yêu cầu, đưa ra hoặc thực trả cho DN trong một thương vụ cụ thể. Đó là một dữ kiện thực tế.</li><li>Giá trị có 4 đặc điểm: đo bằng tiền; gắn với một thời điểm; gắn với chủ thể (cùng tài sản, chủ thể khác nhau thì giá trị khác nhau); chịu tác động của công dụng tài sản và khả năng khai thác của chủ thể.</li></ul>' },
      { h: 'Ví dụ căn nhà (slide Ch1)', html: '<p>Xây hết 6 tỷ; bảo hiểm 5,5 tỷ; tòa chia tài sản xác định 5 tỷ; nhà đầu tư sẵn sàng trả 6,5 tỷ. Không con số nào “sai”: mỗi con số là giá trị theo một <b>mục đích và cơ sở</b> khác nhau (chi phí, bảo hiểm, pháp lý, đầu tư). Vì vậy phải xác định mục đích trước khi định giá.</p>' },
      { h: '5 cơ sở giá trị (bài giảng PTIT, mục 1.3.1)', html: '<div class="dl"><div><b>Giá trị thị trường</b> (giá trị công bằng trên thị trường)<span>Người mua sẵn sàng mua, người bán sẵn sàng bán, giao dịch công khai, hai bên đủ thông tin, hành động khôn ngoan, không chịu sức ép. Là cơ sở quan trọng nhất; mặc định dùng nếu khách hàng không có yêu cầu đặc biệt.</span></div><div><b>Giá trị đầu tư</b><span>Giá trị đối với một nhà đầu tư (nhóm nhà đầu tư) cụ thể theo mục tiêu riêng, dựa trên kỳ vọng của họ. Mang tính chủ quan; có thể cao hơn hoặc thấp hơn giá trị thị trường (ví dụ bên mua có cộng hưởng).</span></div><div><b>Giá trị hoạt động kinh doanh</b> (hoạt động liên tục)<span>Giá trị DN kỳ vọng tiếp tục kinh doanh mãi mãi; ngược với giả thiết thanh lý; thường cao hơn giá trị thanh lý.</span></div><div><b>Giá trị thanh lý</b><span>Giá trị ước tính khi bán DN không còn tiếp tục hoạt động. TS vô hình (lợi thế thương mại) gần như bằng 0; trừ chi phí thanh lý: phí bán, hoa hồng, thuế, chi phí kết thúc hoạt động, lỗ giá trị hàng tồn kho.</span></div><div><b>Giá trị công bằng</b><span>Giá chuẩn do pháp luật quy định, áp dụng trong những trường hợp giao dịch nhất định (phải nói rõ hoàn cảnh áp dụng).</span></div></div><p class="note">Giá trị thị trường và phi thị trường: ngoài giá trị thị trường, các cơ sở còn lại (đầu tư, thanh lý…) là giá trị phi thị trường.</p>' }
    ]
  },

  c1pp: {
    t: 'Chọn phương pháp: ưu, nhược, điều kiện áp dụng', time: '25′', mcq: 'pp',
    why: 'Lõi của Câu 1: “nên dùng PP nào, vì sao không dùng PP kia”. Lý do lấy từ điều kiện áp dụng trong slide.',
    blocks: [
      { h: 'Chọn nhanh theo tình huống', html: '<div class="dt"><div class="dt-s">DN lỗ, sắp giải thể</div><div class="dt-r">Thanh lý → <b>tài sản thuần</b> theo giá bán được</div><div class="dt-x">Không dùng: P/E (EPS âm), DDM/DCF (không còn thu nhập tương lai)</div></div>' +
          '<div class="dt"><div class="dt-s">DN nhỏ, ít TS, chiến lược không rõ, thiếu số liệu dự báo</div><div class="dt-r"><b>Tài sản thuần</b></div><div class="dt-x">DCF khó: không có căn cứ dự báo dòng tiền</div></div>' +
          '<div class="dt"><div class="dt-s">Nhà đầu tư thiểu số mua ít CP niêm yết, DN trả cổ tức ổn định</div><div class="dt-r"><b>DDM</b>, tham khảo P/E</div><div class="dt-x">Thiểu số không kiểm soát dòng tiền, chỉ nhận cổ tức</div></div>' +
          '<div class="dt"><div class="dt-s">Nhà đầu tư mua quyền kiểm soát (≥ 51%), M&A</div><div class="dt-r"><b>FCFF/FCFE</b>; có cộng hưởng → giá trị đầu tư</div><div class="dt-x">DDM không phù hợp: chính sách cổ tức do bên mua quyết định</div></div>' +
          '<div class="dt"><div class="dt-s">DN tăng trưởng, lỗ, không trả cổ tức (công nghệ)</div><div class="dt-r"><b>FCFE/FCFF nhiều giai đoạn</b></div><div class="dt-x">Không P/E (EPS âm), không DDM (không cổ tức), không P/B, ANC (TS vô hình lớn)</div></div>' +
          '<div class="dt"><div class="dt-s">Ngân hàng, công ty tài chính, bảo hiểm</div><div class="dt-r"><b>P/B</b> (TS thanh khoản cao), DDM</div><div class="dt-x">ANC, FCFF khó tách dòng tiền nợ</div></div>' +
          '<div class="dt"><div class="dt-s">DN có thương hiệu mạnh, yếu tố vô hình cao</div><div class="dt-r">ANC <b>+ goodwill</b>, hoặc DCF</div><div class="dt-x">ANC đơn thuần bỏ qua yếu tố phi vật chất → định giá thấp</div></div>' +
          '<div class="dt"><div class="dt-s">Cổ phần hóa DN 100% vốn nhà nước</div><div class="dt-r"><b>ANC + lợi thế kinh doanh (NĐ59)</b></div><div class="dt-x">Theo quy định; lợi thế = ANC × (ROE bq − ROE ngành)</div></div>' +
          '<div class="dt"><div class="dt-s">EPS âm hoặc biến động mạnh</div><div class="dt-r"><b>P/B</b> (P/S chỉ tham khảo)</div><div class="dt-x">P/E không dùng được</div></div>' +
          '<div class="dt"><div class="dt-s">DCF ra giá trị thấp hơn giá trị tài sản hữu hình</div><div class="dt-r">Dùng <b>tài sản thuần</b></div><div class="dt-x">Bán tài sản thu được nhiều hơn tiếp tục kinh doanh (sử dụng tốt nhất)</div></div>' },
      { h: 'Ưu, nhược, điều kiện (theo slide)', html: '<details class="acc"><summary>Tài sản thuần (Ch3)</summary><p><b>Ưu:</b> chỉ ra giá trị các tài sản cụ thể; chỉ ra thu nhập tối thiểu chủ sở hữu nhận được.</p><p><b>Nhược:</b> đánh giá DN ở trạng thái tĩnh; không cho biết triển vọng sinh lời; bỏ qua phần lớn yếu tố phi vật chất; có khi quá phức tạp.</p><p><b>Áp dụng:</b> DN nhỏ, ít TS, chiến lược không rõ, thiếu căn cứ xác định thu nhập; DN nhiều TS hữu hình; DN đang thua lỗ; khi DCF ra thấp hơn giá trị TS hữu hình.</p></details>' +
          '<details class="acc"><summary>Định lượng goodwill (Ch3)</summary><p><b>Ưu:</b> bù trừ sai sót khi đánh giá lại tài sản thuần.</p><p><b>Nhược:</b> mang cả nhược điểm của PP tài sản lẫn PP chiết khấu; GW dao động rất mạnh khi r thay đổi nhỏ.</p><p><b>Áp dụng:</b> PP duy nhất xác định giá trị TS vô hình; DN có yếu tố vô hình cao.</p></details>' +
          '<details class="acc"><summary>Chiết khấu cổ tức – DDM (Ch4)</summary><p><b>Ưu:</b> tiếp cận trực tiếp thu nhập dưới dạng cổ tức; phù hợp quan điểm nhà đầu tư thiểu số; hợp DN có chứng khoán giao dịch trên thị trường.</p><p><b>Nhược:</b> dự báo cổ tức khó; giả định DN tồn tại mãi mãi; không dùng được khi DN không phát hành cổ phiếu; kết quả biến động mạnh theo tham số.</p></details>' +
          '<details class="acc"><summary>Chiết khấu dòng tiền thuần – FCFE/FCFF (Ch4)</summary><p><b>Ưu:</b> góc nhìn nhà đầu tư đa số; đánh giá DN ở trạng thái động; tốt hơn DDM khi không xác định được mức cổ tức hợp lý.</p><p><b>Nhược:</b> khó dự báo i, n, khấu hao, lợi nhuận, vốn đầu tư; DN nhỏ, không có chiến lược rõ thì khó áp dụng; đòi hỏi năng lực thẩm định dự án; cần nhiều thông tin tin cậy.</p></details>' +
          '<details class="acc"><summary>P/E (Ch5)</summary><p><b>Ưu:</b> nhanh hơn chiết khấu dòng tiền; theo tín hiệu thị trường.</p><p><b>Nhược:</b> bỏ qua rủi ro, tăng trưởng, dòng tiền; kết quả có thể không chính xác.</p><p><b>Áp dụng:</b> các DN trong ngành so sánh được và thị trường tương đối chính xác; thường lấy P/E bình quân 3–5 DN cùng ngành, quy mô tương tự. EPS phải dương.</p></details>' +
          '<details class="acc"><summary>P/B (Ch5)</summary><p><b>Ưu:</b> đơn giản; dùng khi EPS âm; BV ổn định hơn EPS; hợp ngân hàng, tài chính, bảo hiểm, công ty đầu tư; dùng cho DN không còn tiếp tục hoạt động.</p><p><b>Nhược:</b> không hợp DN dịch vụ; so sánh dễ nhầm do khác biệt chính sách kế toán.</p><p><b>Áp dụng:</b> DN tập trung vốn cao, công ty tài chính; ít ý nghĩa với DN dịch vụ, công nghệ, nhiều yếu tố vô hình.</p></details>' },
      { h: 'Kết luận slide Ch1 (nên viết vào bài)', html: '<p>Không có phương pháp nào chính xác tuyệt đối, chỉ có phương pháp thích hợp nhất, tùy đặc điểm DN, độ tin cậy của thông tin và mục đích định giá. Các phương pháp khác dùng để kiểm tra kết quả. Thực tế thường kết hợp nhiều phương pháp, lấy bình quân theo trọng số.</p><p>Kết quả PP so sánh chỉ để tham khảo vì mỗi DN là một tài sản duy nhất.</p>' }
    ]
  },

  c1nt: {
    t: '5 nguyên tắc và các yếu tố ảnh hưởng', time: '20′', mcq: 'nt',
    why: 'Dùng để “giải thích” trong Câu 1: mỗi lập luận nên dựa vào một nguyên tắc hoặc một yếu tố.',
    blocks: [
      { h: '5 nguyên tắc (slide Ch1)', html: '<div class="dl"><div><b>Sử dụng tốt nhất và hiệu quả nhất</b><span>Giá trị DN được thừa nhận trên cơ sở sử dụng hợp lý nguồn lực để tạo hiệu quả cao nhất, khả thi về kỹ thuật, pháp lý, tài chính. Ví dụ slide: tiếp tục hoạt động 100, bán ngay 90, hợp nhất 110 (đều khả thi) → giá trị là 110.</span></div><div><b>Dự kiến lợi ích tương lai</b><span>Giá trị quyết định bởi lợi ích DN sẽ mang lại → phải dự kiến được lợi ích tương lai. Cơ sở của PP chiết khấu; lý do không dùng P/E/DCF cho DN sắp giải thể.</span></div><div><b>Thay thế</b><span>Người mua thận trọng không trả nhiều hơn chi phí để có tài sản/DN tương tự. Cơ sở của PP tài sản và so sánh.</span></div><div><b>Đóng góp</b><span>Tổng thể lớn hơn tổng các phần: giá trị DN gồm giá trị từng tài sản và giá trị các mối quan hệ → phải tính cả TS vô hình (goodwill).</span></div><div><b>Cung cầu</b><span>Giá trị tỷ lệ thuận với cầu, nghịch với cung → đặt DN trong tác động của cung cầu (ví dụ ngành đang được săn đón).</span></div></div>' },
      { h: 'Yếu tố ảnh hưởng giá trị DN', html: '<div class="dl"><div><b>Môi trường kinh doanh tổng quát</b><span>Kinh tế (tăng trưởng, lạm phát, lãi suất), chính trị – pháp luật, văn hóa – xã hội, khoa học – công nghệ.</span></div><div><b>Môi trường kinh doanh đặc thù</b><span>Khách hàng, nhà cung cấp, đối thủ cạnh tranh, quan hệ với cơ quan nhà nước.</span></div><div><b>Môi trường bên trong</b><span>Hiện trạng tài sản, vị trí kinh doanh, uy tín, trình độ quản lý, tay nghề người lao động.</span></div></div>' },
      { h: 'Yếu tố ảnh hưởng kết quả định giá', html: '<div class="dl"><div><b>Chủ quan</b><span>Mục đích định giá (chuyển giao, M&A, quyết định tài chính, tín dụng, pháp lý); người định giá (năng lực, kinh nghiệm, đạo đức nghề nghiệp).</span></div><div><b>Khách quan</b><span>Nội tại DN (vật chất, pháp lý, kinh tế – tài chính) và bên ngoài DN (kinh tế, chính trị, văn hóa – xã hội).</span></div></div>' },
      { h: 'Đặc trưng DN (dùng khi giải thích)', html: '<ul><li>DN giống hàng hóa: giá thay đổi theo cung cầu, có giá thực và giá ảo.</li><li>Mỗi DN là một tài sản duy nhất → so sánh chỉ mang tính tham chiếu.</li><li>DN là thực thể hoạt động → giá trị gồm tài sản và các mối quan hệ.</li><li>DN hoạt động vì lợi nhuận → giá trị phụ thuộc lợi nhuận tương lai.</li></ul>' }
    ]
  },

  c1luyen: {
    t: 'Luyện tình huống tự luận', time: '40′', open: true,
    why: 'Viết dàn ý ra giấy trong 5–6 phút, sau đó mở đáp án mẫu và tự chấm theo thang điểm. Làm ít nhất 3 tình huống.'
  }
};

/* ---------------- Trắc nghiệm tình huống Ch1 ---------------- */
const MCQ = [
  { id: 'k1', tag: 'khung', q: 'Đề hỏi: “DN lỗ 3 năm, sắp giải thể. Vì sao không nên dùng P/E?” Lý do nào <b>không</b> đúng?',
    o: ['EPS âm nên P/E vô nghĩa', 'P/E giả định DN tiếp tục tạo ra lợi nhuận', 'DN giải thể không còn lợi ích tương lai từ hoạt động kinh doanh', 'Vì P/E luôn cho kết quả cao hơn tài sản thuần'], a: 3,
    e: 'P/E không “luôn cao hơn” ANC. Ba lý do còn lại đều đúng và nên viết vào bài.' },
  { id: 'k2', tag: 'khung', q: 'Bước đầu tiên khi trả lời một câu tình huống định giá là gì?',
    o: ['Chọn ngay phương pháp chiết khấu dòng tiền', 'Xác định mục đích định giá và chủ thể (ai, để làm gì)', 'Tính P/E trung bình ngành', 'Liệt kê 5 nguyên tắc'], a: 1,
    e: 'Mục đích và chủ thể quyết định cơ sở giá trị, từ đó mới chọn phương pháp.' },
  { id: 's1', tag: 'coso', q: 'DN phá sản phải bán gấp dây chuyền trong 30 ngày để trả nợ. Cơ sở giá trị phù hợp?',
    o: ['Giá trị thị trường', 'Giá trị thanh lý', 'Giá trị đầu tư', 'Giá trị bảo hiểm'], a: 1,
    e: 'Thời gian bán ngắn hơn bình thường, người bán bị áp lực → không thỏa điều kiện giao dịch tự nguyện của giá trị thị trường.' },
  { id: 's2', tag: 'coso', q: 'Tập đoàn T sẵn sàng trả 130 tỷ cho DN A vì sáp nhập giúp T giảm chi phí phân phối; các nhà đầu tư khác chỉ trả khoảng 100 tỷ. 130 tỷ phản ánh:',
    o: ['Giá trị thị trường', 'Giá trị đầu tư (phi thị trường)', 'Giá trị thanh lý', 'Giá trị sổ sách'], a: 1,
    e: 'Gắn với lợi ích riêng (cộng hưởng) của một chủ thể cụ thể → giá trị đầu tư. Khoảng 100 tỷ gần với giá trị thị trường.' },
  { id: 's3', tag: 'coso', q: 'Cổ phiếu X đang giao dịch 45.000 đ, nhà phân tích định giá 38.000 đ. Nhận định đúng?',
    o: ['Định giá sai vì giá trị phải bằng giá giao dịch', '45.000 là giá cả (dữ kiện), 38.000 là giá trị ước tính; thị trường đang trả cao hơn giá trị', 'Giá trị chỉ tồn tại khi có giao dịch', 'Nên lấy trung bình hai con số'], a: 1,
    e: 'Giá cả là dữ kiện của một thương vụ; giá trị là ước tính và tồn tại kể cả khi không có mua bán.' },
  { id: 's4', tag: 'coso', q: 'Cổ đông chuyển nhượng tự nguyện toàn bộ DN đang hoạt động bình thường cho bên mua độc lập, hai bên đủ thông tin. Cơ sở giá trị?',
    o: ['Giá trị thị trường', 'Giá trị thanh lý', 'Giá trị tính thuế', 'Giá trị bảo hiểm'], a: 0,
    e: 'Đủ điều kiện: tự nguyện, độc lập, đủ thông tin, DN hoạt động liên tục.' },
  { id: 's5', tag: 'coso', q: 'Định giá một DN đang kinh doanh có lãi để bán cho nhà đầu tư sẽ tiếp tục vận hành. Giả thiết nào phù hợp, và so với giá trị thanh lý thì kết quả thường thế nào?',
    o: ['Giả thiết thanh lý; cao hơn', 'Giả thiết hoạt động kinh doanh liên tục; cao hơn giá trị thanh lý', 'Giả thiết hoạt động liên tục; thấp hơn giá trị thanh lý', 'Giá trị công bằng; bằng nhau'], a: 1,
    e: 'Bài giảng PTIT: giá trị hoạt động kinh doanh coi DN tiếp tục hoạt động mãi mãi, ngược với giả thiết thanh lý, thường cho giá trị cao hơn giá trị thanh lý.' },
  { id: 'p1', tag: 'pp', q: 'CTCP công nghệ 3 năm tuổi, lỗ, doanh thu tăng 60%/năm, chưa trả cổ tức. PP phù hợp nhất?',
    o: ['P/E', 'Chiết khấu cổ tức', 'FCFE/FCFF nhiều giai đoạn', 'P/B'], a: 2,
    e: 'EPS âm → không P/E; không trả cổ tức → không DDM; TS vô hình lớn → P/B, ANC định giá thấp.' },
  { id: 'p2', tag: 'pp', q: 'Ngân hàng TMCP niêm yết, tài sản chủ yếu là tài sản tài chính thanh khoản cao. Chỉ số so sánh phù hợp nhất?',
    o: ['P/B', 'P/S', 'EV/EBITDA', 'Không chỉ số nào dùng được'], a: 0,
    e: 'Slide Ch5: BV rất phù hợp với ngân hàng, công ty tài chính, bảo hiểm, đầu tư.' },
  { id: 'p3', tag: 'pp', q: 'Quỹ đầu tư mua 2% cổ phần một DN niêm yết đã trả cổ tức ổn định 10 năm. PP hợp với quan điểm của quỹ?',
    o: ['Tài sản thuần', 'Chiết khấu cổ tức (DDM)', 'Lợi thế kinh doanh NĐ59', 'FCFF'], a: 1,
    e: 'DDM phù hợp nhà đầu tư thiểu số: họ chỉ nhận cổ tức, không kiểm soát dòng tiền.' },
  { id: 'p4', tag: 'pp', q: 'Nhà đầu tư chiến lược mua 51% để kiểm soát và thay đổi chính sách cổ tức. PP phù hợp?',
    o: ['DDM', 'FCFF/FCFE', 'P/B', 'Giá trị bảo hiểm'], a: 1,
    e: 'Chiết khấu dòng tiền thuần tiếp cận từ góc nhìn nhà đầu tư đa số, người quyết định dòng tiền.' },
  { id: 'p5', tag: 'pp', q: 'DN nhỏ, ít tài sản, chiến lược không rõ, không có số liệu dự báo thu nhập tin cậy. PP?',
    o: ['FCFF', 'Tài sản thuần', 'DDM', 'P/E'], a: 1,
    e: 'Đúng điều kiện áp dụng của tài sản thuần trong slide Ch3.' },
  { id: 'p6', tag: 'pp', q: 'DCF cho giá trị 80 tỷ, tài sản thuần đánh giá lại 95 tỷ. Nên lấy kết quả nào?',
    o: ['80 tỷ, vì DCF luôn chính xác hơn', '95 tỷ: DCF thấp hơn giá trị TS hữu hình thì dùng tài sản thuần', 'Trung bình 87,5 tỷ', 'Không kết luận được'], a: 1,
    e: 'Slide Ch3. Bán tài sản thu được nhiều hơn tiếp tục kinh doanh → nguyên tắc sử dụng tốt nhất và hiệu quả nhất.' },
  { id: 'p7', tag: 'pp', q: 'Vì sao kết quả theo P/E chỉ mang tính tham khảo?',
    o: ['Vì P/E không có công thức', 'Mỗi DN là một tài sản duy nhất; P/E bỏ qua rủi ro, tăng trưởng, dòng tiền', 'Vì EPS luôn âm', 'Vì P/E chỉ dùng cho ngân hàng'], a: 1,
    e: 'Câu hỏi ôn tập Ch5 số 3. Viết đủ hai ý: tính duy nhất của DN và các biến bị bỏ qua.' },
  { id: 'p8', tag: 'pp', q: 'DN thương hiệu mạnh, lợi nhuận cao ổn định, ít TS hữu hình. Nếu chỉ dùng tài sản thuần thì:',
    o: ['Giá trị bị đánh giá thấp vì bỏ qua yếu tố phi vật chất', 'Giá trị bị đánh giá quá cao', 'Kết quả chính xác nhất', 'Không ảnh hưởng'], a: 0,
    e: 'Nhược điểm ANC: bỏ qua phần lớn yếu tố phi vật chất → cần cộng goodwill hoặc dùng DCF.' },
  { id: 'n1', tag: 'nt', q: 'Người mua không trả 50 tỷ cho một nhà máy nếu xây nhà máy tương đương chỉ hết 40 tỷ. Nguyên tắc?',
    o: ['Thay thế', 'Đóng góp', 'Cung cầu', 'Dự kiến lợi ích tương lai'], a: 0, e: 'Người mua thận trọng không trả nhiều hơn chi phí để có tài sản tương tự.' },
  { id: 'n2', tag: 'nt', q: 'DN có 3 phương án khả thi: tiếp tục hoạt động (100 triệu USD), bán ngay (90), hợp nhất (110). Giá trị DN là bao nhiêu, theo nguyên tắc nào?',
    o: ['100, nguyên tắc thay thế', '110, nguyên tắc sử dụng tốt nhất và hiệu quả nhất', '90, nguyên tắc cung cầu', '100, nguyên tắc đóng góp'], a: 1, e: 'Ví dụ trong slide Ch1.' },
  { id: 'n3', tag: 'nt', q: 'Lãi suất trái phiếu Chính phủ tăng từ 4% lên 6%. Theo PP chiết khấu, giá trị DN thay đổi thế nào?',
    o: ['Tăng, vì R<sub>f</sub> tăng', 'Giảm, vì k<sub>e</sub> và WACC tăng', 'Không đổi', 'Chỉ đổi theo P/B'], a: 1, e: 'Yếu tố môi trường kinh tế (tổng quát): tỷ suất chiết khấu tăng → giá trị hiện tại giảm.' },
  { id: 'n4', tag: 'nt', q: 'Thẩm định viên đẩy giá trị lên cao bất thường vì có quan hệ với bên bán. Đây là yếu tố nào?',
    o: ['Khách quan: tình hình kinh tế', 'Chủ quan: đạo đức nghề nghiệp của người định giá', 'Khách quan: pháp lý của DN', 'Môi trường đặc thù'], a: 1, e: 'Yếu tố chủ quan ảnh hưởng kết quả định giá.' },
  { id: 'n5', tag: 'nt', q: 'DN mất khách hàng lớn chiếm 40% doanh thu. Đây là yếu tố thuộc nhóm nào?',
    o: ['Môi trường tổng quát', 'Môi trường đặc thù (khách hàng)', 'Môi trường bên trong', 'Yếu tố chủ quan'], a: 1, e: 'Khách hàng, nhà cung cấp, đối thủ, cơ quan nhà nước là môi trường đặc thù.' },
  { id: 'n6', tag: 'nt', q: 'Định giá phải tính cả đội ngũ, quan hệ khách hàng vì tổng thể DN lớn hơn tổng các tài sản riêng lẻ. Nguyên tắc?',
    o: ['Đóng góp', 'Thay thế', 'Cung cầu', 'Sử dụng tốt nhất'], a: 0, e: 'Nguyên tắc đóng góp → phải ước tính cả TS hữu hình và vô hình.' }
];

/* ---------------- Tình huống tự luận Ch1 ---------------- */
const OPEN = [
  { id: 'o1', q: 'Công ty phần mềm Z (CTCP chưa niêm yết) lỗ 2 năm đầu, doanh thu tăng 70%/năm, chưa trả cổ tức; tài sản chủ yếu là phần mềm và đội ngũ kỹ sư. Một quỹ đầu tư muốn mua 30% cổ phần. Nên định giá bằng phương pháp nào? Vì sao không dùng tài sản thuần, P/E, DDM?',
    rub: [['Mục đích: đầu tư; cơ sở giá trị thị trường (giá trị đầu tư nếu quỹ có lợi ích riêng)', .5], ['PP chính: FCFE/FCFF nhiều giai đoạn (tăng cao → ổn định); nguyên tắc dự kiến lợi ích tương lai', .5], ['Loại trừ: ANC bỏ qua TS vô hình; P/E không dùng vì EPS âm; DDM không dùng vì không trả cổ tức', .5], ['Nêu hạn chế: dự báo khó, nhạy với tham số → dùng thêm kịch bản/so sánh để kiểm tra', .5]] },
  { id: 'o2', q: 'DNNN 100% vốn chuẩn bị cổ phần hóa: nhiều tài sản hữu hình, lợi nhuận 3 năm ổn định, ROE cao hơn trung bình ngành. Xác định giá trị DN thế nào? Vì sao phải cộng lợi thế kinh doanh?',
    rub: [['Tài sản thuần: đánh giá lại TS theo giá thị trường, trừ nợ phải trả', .5], ['Cộng lợi thế kinh doanh theo NĐ59: ANC × (ROE bq 3 năm − ROE bình thường ngành)', .5], ['Vì ANC bỏ qua yếu tố vô hình; ROE vượt ngành cho thấy khả năng sinh lời vượt trội (nguyên tắc đóng góp, dự kiến lợi ích)', .5], ['ROE bq ≤ ROE ngành thì không có lợi thế; nêu hạn chế (dựa số liệu quá khứ, ROE ngành chọn chủ quan)', .5]] },
  { id: 'o3', q: 'Hai thẩm định viên định giá cùng một DN, cùng thời điểm, ra 120 tỷ và 150 tỷ. Giải thích các nguyên nhân có thể.',
    rub: [['Mục đích, cơ sở giá trị khác nhau (thị trường hay đầu tư)', .5], ['Phương pháp khác nhau; mỗi PP có ưu nhược và điều kiện áp dụng riêng', .5], ['Giả định, thông tin khác nhau (g, k<sub>e</sub>, dòng tiền); DCF rất nhạy với tham số', .5], ['Yếu tố chủ quan của người định giá (năng lực, kinh nghiệm, đạo đức) → không có PP chính xác tuyệt đối, nên kết hợp nhiều PP', .5]] },
  { id: 'o4', q: 'Lãi suất thị trường tăng mạnh, lạm phát cao, nhu cầu tiêu dùng giảm. Phân tích tác động tới giá trị một DN bán lẻ định giá bằng DDM.',
    rub: [['Đây là yếu tố môi trường kinh tế (tổng quát) tác động tới giá trị DN', .5], ['Lãi suất tăng → R<sub>f</sub> tăng → k<sub>e</sub> tăng → giá trị chiết khấu giảm', .5], ['Cầu giảm → doanh thu, lợi nhuận, cổ tức kỳ vọng và g giảm → giá trị giảm', .5], ['Gắn nguyên tắc cung cầu / dự kiến lợi ích tương lai và kết luận', .5]] },
  { id: 'o5', q: 'DN gia đình (công ty TNHH) bán cho người ngoài; sổ sách kế toán không đầy đủ; lợi nhuận biến động mạnh. Chọn cơ sở giá trị và phương pháp.',
    rub: [['Giá trị thị trường (mua bán tự nguyện, DN tiếp tục hoạt động)', .5], ['Tài sản thuần, đánh giá lại TS theo giá thị trường: hợp DN nhỏ, thiếu căn cứ dự báo thu nhập', .5], ['Không DDM (không có cổ phiếu, cổ tức); không P/E (lợi nhuận biến động, không có DN niêm yết tương đồng)', .5], ['Sổ sách không tin cậy → phải kiểm kê, đánh giá lại; có thể cộng lợi thế (vị trí, uy tín) nếu có căn cứ', .5]] },
  { id: 'o6', q: 'Công ty bất động sản có lợi nhuận biến động theo chu kỳ, EPS năm nay âm, tài sản chủ yếu là dự án và quỹ đất. Nhà đầu tư nên dùng chỉ số so sánh nào? Vì sao?',
    rub: [['Không dùng P/E: EPS âm, biến động', .5], ['P/B phù hợp hơn: BV ổn định hơn EPS, DN nhiều tài sản', .5], ['Kết hợp tài sản thuần, đánh giá lại quỹ đất theo giá thị trường (sổ sách có thể khác xa)', .5], ['Hạn chế của P/B (khác biệt kế toán); kết quả so sánh chỉ để tham khảo', .5]] }
];

/* ---------------- Thẻ nhớ ---------------- */
const CARDS = {
  ct: { name: 'Công thức', items: [
    ['CAPM: k<sub>e</sub> = ?', 'R<sub>f</sub> + β × (R<sub>m</sub> − R<sub>f</sub>)'],
    ['WACC = ?', 'E/V × k<sub>e</sub> + D/V × k<sub>d</sub>(1 − t) (+ P/V × k<sub>p</sub>)'],
    ['Gordon: P<sub>0</sub> = ?', 'D<sub>1</sub>/(k<sub>e</sub> − g) = D<sub>0</sub>(1 + g)/(k<sub>e</sub> − g)'],
    ['Tăng trưởng bền vững g = ?', 'b × ROE, với b = 1 − tỷ lệ chi trả'],
    ['DDM nhiều giai đoạn', 'Σ D<sub>t</sub>/(1 + k<sub>e</sub>)<sup>t</sup> + P<sub>n</sub>/(1 + k<sub>e</sub>)<sup>n</sup>; P<sub>n</sub> = D<sub>n+1</sub>/(k<sub>e2</sub> − g<sub>2</sub>)'],
    ['FCFE = ?', 'LNST + KH − đầu tư TSDH − ΔVLĐ − trả nợ gốc + nợ mới'],
    ['FCFF = ? (theo EBIT)', 'EBIT(1 − t) + KH − đầu tư TSDH − ΔVLĐ'],
    ['FCFF từ FCFE', 'FCFE + lãi vay(1 − t) + trả nợ gốc − nợ mới'],
    ['Giá trị VCSH từ FCFF', 'Giá trị DN (chiết khấu bằng WACC) − Nợ'],
    ['EPS = ?', '(LNST − cổ tức ưu đãi)/số CP thường đang lưu hành'],
    ['BV 1 CP thường = ?', '(VCSH − vốn CP ưu đãi)/số CP thường đang lưu hành'],
    ['P/E hợp lý (theo EPS<sub>0</sub>)', 'tỷ lệ chi trả × (1 + g)/(k<sub>e</sub> − g)'],
    ['P/B hợp lý', 'ROE × tỷ lệ chi trả × (1 + g)/(k<sub>e</sub> − g)'],
    ['Giá trị CP ưu đãi', 'D<sub>p</sub>/k<sub>p</sub>'],
    ['k<sub>p</sub> có phí phát hành', 'D<sub>p</sub>/(P<sub>p</sub> − phí phát hành)'],
    ['k<sub>e</sub> của CP thường mới', 'D<sub>1</sub>/[P<sub>0</sub>(1 − f)] + g'],
    ['ANC = ?', 'TS đánh giá lại − nợ đánh giá lại'],
    ['Lợi thế quyền thuê', '(giá thuê thị trường − giá đang trả) × PVIFA(i, n)'],
    ['Lợi thế kinh doanh NĐ59', 'ANC × (ROE bq 3 năm − ROE bình thường ngành)'],
    ['PVIFA(r, n) = ?', '[1 − (1 + r)<sup>−n</sup>]/r'],
    ['Lãi suất thực năm', '(1 + r/m)<sup>m</sup> − 1'],
    ['Niên kim đầu kỳ', 'Niên kim cuối kỳ × (1 + r)'],
    ['Hệ số biến thiên CV', 'σ/E(R)']
  ] },
  lt: { name: 'Lý thuyết Ch1', items: [
    ['Giá trị DN là gì?', 'Biểu hiện bằng tiền về các khoản thu nhập DN mang lại cho nhà đầu tư, tại một thời điểm nhất định.'],
    ['4 đặc điểm của giá trị', 'Đo bằng tiền; tại một thời điểm; gắn với chủ thể; phụ thuộc công dụng tài sản và khả năng khai thác của chủ thể.'],
    ['Giá trị khác giá cả thế nào?', 'Giá trị là ước tính, tồn tại cả khi không mua bán. Giá cả là số tiền thực tế yêu cầu/trả trong một thương vụ.'],
    ['5 nguyên tắc định giá', 'Sử dụng tốt nhất và hiệu quả nhất; dự kiến lợi ích tương lai; thay thế; đóng góp; cung cầu.'],
    ['3 cách tiếp cận', 'Chi phí → PP tài sản; thu nhập → PP chiết khấu; thị trường → PP so sánh.'],
    ['Yếu tố ảnh hưởng giá trị DN', 'Tổng quát (KT, CT, VH–XH, KH–CN); đặc thù (khách hàng, nhà cung cấp, đối thủ, cơ quan NN); bên trong (TS, vị trí, uy tín, quản lý, tay nghề).'],
    ['Yếu tố ảnh hưởng kết quả định giá', 'Chủ quan: mục đích, người định giá (năng lực, đạo đức). Khách quan: nội tại DN, môi trường bên ngoài.'],
    ['Khi nào dùng tài sản thuần?', 'DN nhỏ, ít TS, chiến lược không rõ, thiếu căn cứ thu nhập; nhiều TS hữu hình; thua lỗ; DCF thấp hơn giá trị TS hữu hình.'],
    ['Nhược điểm tài sản thuần', 'Tĩnh; không phản ánh triển vọng sinh lời; bỏ qua yếu tố phi vật chất; có khi quá phức tạp.'],
    ['DDM hợp với ai?', 'Nhà đầu tư thiểu số; DN có chứng khoán giao dịch, trả cổ tức ổn định. Không dùng khi DN không phát hành CP.'],
    ['FCFF/FCFE hợp với ai?', 'Nhà đầu tư đa số (kiểm soát); xem DN ở trạng thái động; tốt hơn DDM khi cổ tức không hợp lý.'],
    ['Điều kiện dùng P/E', 'DN cùng ngành so sánh được, thị trường tương đối chính xác; P/E bình quân 3–5 DN cùng quy mô; EPS dương.'],
    ['P/B hợp với DN nào?', 'Ngân hàng, tài chính, bảo hiểm, công ty đầu tư; EPS âm/biến động; DN không còn hoạt động. Không hợp: dịch vụ, công nghệ.'],
    ['Goodwill: ưu và nhược', 'PP duy nhất định giá TS vô hình. Nhược: mang nhược điểm của cả PP tài sản lẫn chiết khấu; rất nhạy với r.'],
    ['Vì sao PP so sánh chỉ tham khảo?', 'Mỗi DN là tài sản duy nhất; bỏ qua rủi ro, tăng trưởng, dòng tiền; phụ thuộc thị trường.'],
    ['Kết luận chọn phương pháp', 'Không PP nào chính xác tuyệt đối; chọn PP thích hợp nhất theo đặc điểm DN, độ tin cậy thông tin, mục đích; PP khác để kiểm tra.']
  ] },
  bay: { name: 'Bẫy mất điểm', items: [
    ['“Vừa trả cổ tức 2.000 đ”', 'Đó là D<sub>0</sub> → D<sub>1</sub> = 2.000 × (1 + g)'],
    ['“Phần bù rủi ro thị trường 6%”', 'k<sub>e</sub> = R<sub>f</sub> + β × 6%, không trừ R<sub>f</sub> nữa'],
    ['P<sub>n</sub> chiết khấu mấy năm?', 'n năm (cùng năm với D<sub>n</sub>), nhưng tính bằng D<sub>n+1</sub>'],
    ['β đổi ở giai đoạn ổn định', 'P<sub>n</sub> dùng k<sub>e2</sub>; chiết khấu về 0 bằng k<sub>e1</sub>'],
    ['FCFF chiết khấu bằng gì?', 'WACC, rồi trừ nợ nếu hỏi VCSH'],
    ['FCFE chiết khấu bằng gì?', 'k<sub>e</sub>'],
    ['EPS khi có CP ưu đãi', 'Trừ cổ tức ưu đãi khỏi LNST'],
    ['BV khi có CP ưu đãi', 'Trừ vốn ưu đãi khỏi VCSH; không tính CP quỹ'],
    ['Phải thu bán được 30%', 'Giảm 70% giá trị khoản nợ'],
    ['Khoản nợ không phải trả', 'Giảm nợ phải trả, không cộng vào TS'],
    ['ROE bình quân NĐ59', 'Trung bình cộng 3 tỷ lệ ROE'],
    ['Tăng VLĐ / khấu hao', 'Tăng VLĐ thì trừ; khấu hao thì cộng'],
    ['Lãi vay cộng vào FCFF', 'Phải nhân (1 − t)'],
    ['Trả cổ tức bằng cổ phiếu', 'TS và VCSH tăng đúng bằng cổ tức thường; số CP tăng → tính lại BV'],
    ['Chọn phương án mua hàng', 'PV chi phí nhỏ nhất; nhớ cộng chi phí vận chuyển']
  ] }
};

/* ---------------- Đề thử ---------------- */
const LCTT_MP = '<div class="tw"><table><thead><tr><th>Chỉ tiêu (tỷ đồng)</th><th>Năm N</th></tr></thead><tbody>' +
  '<tr><td colspan="2"><b>I. Lưu chuyển tiền từ HĐKD</b></td></tr><tr><td>1. Lợi nhuận trước thuế</td><td>80</td></tr><tr><td>2. Khấu hao TSCĐ</td><td>20</td></tr><tr><td>3. Chi phí lãi vay</td><td>10</td></tr><tr><td>4. LN từ HĐKD trước thay đổi VLĐ</td><td>110</td></tr><tr><td>5. Tăng các khoản phải thu</td><td>(12)</td></tr><tr><td>6. Tăng hàng tồn kho</td><td>(8)</td></tr><tr><td>7. Tăng các khoản phải trả</td><td>6</td></tr><tr><td>8. Tiền lãi vay đã trả</td><td>(10)</td></tr><tr><td>9. Thuế TNDN đã nộp</td><td>(16)</td></tr><tr><td><b>Lưu chuyển tiền thuần từ HĐKD (CFO)</b></td><td><b>70</b></td></tr>' +
  '<tr><td colspan="2"><b>II. Lưu chuyển tiền từ HĐ đầu tư</b></td></tr><tr><td>1. Tiền chi mua sắm TSCĐ</td><td>(45)</td></tr><tr><td>2. Tiền thu thanh lý TSCĐ</td><td>5</td></tr>' +
  '<tr><td colspan="2"><b>III. Lưu chuyển tiền từ HĐ tài chính</b></td></tr><tr><td>1. Tiền thu từ đi vay</td><td>25</td></tr><tr><td>2. Tiền trả nợ gốc vay</td><td>(15)</td></tr><tr><td>3. Cổ tức đã trả cho chủ sở hữu</td><td>(20)</td></tr></tbody></table></div>';

const MOCKS = [
  { id: 't04', real: true, t: 'Đề thật 04 · HK1 2025–2026', sub: 'Đề thi kết thúc học phần lớp D23KT, ra ngày 10/12/2025. Được tham khảo bảng hệ số giá trị tiền tệ. 3 câu: 3đ + 3đ + 4đ.', qs: [
    { n: 'Câu 1', pts: 3, ch: 'Ch1',
      q: 'a. Nêu khái niệm, đặc trưng của doanh nghiệp.<br>b. Nêu các cách tiếp cận để xây dựng các phương pháp định giá doanh nghiệp. Các thẩm định viên dựa trên cơ sở nào để lựa chọn phương pháp phù hợp khi định giá doanh nghiệp?',
      sol: '<p>a) Theo Luật DN 2014: DN là tổ chức kinh tế có tên riêng, có tài sản, có trụ sở giao dịch ổn định, được đăng ký kinh doanh theo quy định của pháp luật nhằm thực hiện hoạt động kinh doanh (IVSC: tổ chức thương mại, công nghiệp, dịch vụ hay đầu tư đang theo đuổi một hoạt động kinh tế) → DN là tổ chức kinh tế sản xuất, cung ứng hàng hóa qua thị trường nhằm sinh lời.</p><p>Đặc trưng: (1) giống hàng hóa thông thường: giá thay đổi theo cung cầu, cạnh tranh; có giá thực và giá ảo; vận dụng được kỹ thuật định giá thông thường. (2) Mỗi DN là một tài sản duy nhất → so sánh chỉ mang tính tham chiếu. (3) DN là tổ chức kinh tế, thực thể hoạt động → giá trị gồm giá trị tài sản và giá trị các mối quan hệ. (4) DN hoạt động vì lợi nhuận → giá trị phụ thuộc lợi nhuận tương lai.</p><p>b) 3 cách tiếp cận: chi phí (chi phí tạo ra DN có tài sản tương đương → PP tài sản); thu nhập (thu nhập tương lai: lợi nhuận, cổ tức, dòng tiền → PP chiết khấu); thị trường (giá trị DN tương tự → PP so sánh). Cơ sở lựa chọn: đặc điểm của DN, độ tin cậy và khả năng sử dụng tài liệu, mục đích định giá. Không PP nào chính xác tuyệt đối, chỉ có PP thích hợp nhất; các PP khác dùng để kiểm tra; thực tế kết hợp nhiều PP, lấy bình quân theo trọng số.</p>',
      rub: [['a) Khái niệm DN', .5], ['a) Đủ 4 đặc trưng, có giải thích', 1], ['b) 3 cách tiếp cận và phương pháp tương ứng', .75], ['b) Cơ sở lựa chọn (đặc điểm DN, độ tin cậy tài liệu, mục đích) + kết luận', .75]] },
    { n: 'Câu 2', pts: 3, ch: 'Ch3',
      q: 'CTCP Toàn Cầu có tổng tài sản trên sổ sách ngày 31/12/2025 là 8.500 trđ. Tỷ lệ Nợ/Tổng nguồn vốn là 40%. Kết quả thẩm định giá lại:<br>1. Nợ phải thu: khoản nợ 200 trđ của khách hàng A đã quá hạn 3 năm, khả năng thu hồi 0%; khoản nợ 500 trđ của khách hàng B là nợ khó đòi, công ty mua bán nợ (DATC) định giá mua lại 30%.<br>2. Tài sản thuê tài chính: DN đang thuê một dây chuyền sản xuất, phải trả 150 trđ/năm trong 5 năm tới. Giá trị hiện tại của khoản nợ thuê trên sổ sách là 600 trđ. Nếu thuê mới thiết bị tương tự hiện nay, giá thuê 180 trđ/năm. Lãi suất chiết khấu 10%.<br>3. Đầu tư cổ phiếu: 10.000 cổ phiếu công ty K, giá ghi sổ 15.000 đ/CP, giá đóng cửa trên HOSE ngày 31/12/2025 là 42.000 đ/CP.<br>4. TSCĐ vô hình: phần mềm ERP giá trị còn lại 300 trđ, đã lạc hậu, không còn giá trị sử dụng, giá trị thanh lý 0.<br>5. TSCĐ hữu hình: đánh giá lại tăng 1.200 trđ so với sổ sách.<br><b>Yêu cầu:</b> Xác định giá trị tài sản thuần (Net Asset Value) của công ty Toàn Cầu.',
      sol: '<p>Nợ phải trả = 40% × 8.500 = 3.400.</p><p>(1) −200 − 500 × 70% = −550. (2) Lợi thế quyền thuê = (180 − 150) × PVIFA(10%, 5) = 30 × 3,7908 = +113,72. (3) 10.000 × (42.000 − 15.000) = +270. (4) −300. (5) +1.200.</p><p>TS đánh giá lại = 8.500 − 550 + 113,72 + 270 − 300 + 1.200 = <b>9.233,72</b>. ANC = 9.233,72 − 3.400 = <b>5.833,72 trđ</b>.</p><p class="note">Nếu đánh giá lại cả nợ thuê (PV 150 × 3,7908 = 568,62 thay cho 600) thì nợ giảm 31,38 và ANC = 5.865,11. Nên trình bày cách chuẩn và ghi chú cách này.</p>',
      rub: [['Nợ = 3.400', .25], ['(1) −550 (A trừ hết, B trừ 70%)', .5], ['(2) Lợi thế quyền thuê +113,72', .75], ['(3) +270', .5], ['(4) −300', .25], ['(5) +1.200', .25], ['ANC = 5.833,72', .5]] },
    { n: 'Câu 3', pts: 4, ch: 'Ch4',
      q: 'CTCP Sông Lam công bố báo cáo lưu chuyển tiền tệ (gián tiếp) năm N (trđ): <b>I. HĐKD:</b> LNTT 50; điều chỉnh cho các khoản (khấu hao, lãi vay…) 15; LN từ HĐKD trước thay đổi VLĐ 65; tăng/giảm phải thu (10); tăng/giảm hàng tồn kho (5); tăng/giảm phải trả (không kể lãi, thuế) 8; tiền lãi vay đã trả (6); thuế TNDN đã nộp (10); CFO 42. <b>II. HĐĐT:</b> tiền chi mua sắm, xây dựng TSCĐ (25); tiền thu thanh lý, nhượng bán TSCĐ 3. <b>III. HĐTC:</b> tiền thu từ đi vay 30; tiền trả nợ gốc vay (20); cổ tức đã trả cho chủ sở hữu (15).<br>Thông tin định giá: FCFE dự kiến tăng 10%/năm trong 3 năm tới; từ năm thứ 4 tăng ổn định vĩnh viễn 5%/năm; tỷ suất sinh lời đòi hỏi của chủ sở hữu 14%.<br><b>Yêu cầu:</b> 1. Xác định FCFE thực tế năm N. 2. Ước tính giá trị vốn chủ sở hữu của Sông Lam tại đầu năm N+1. 3. Nếu năm N+1 công ty dùng toàn bộ FCFE để trả cổ tức thì tỷ lệ chi trả cổ tức dự kiến là bao nhiêu (giả định LNST năm N+1 dự kiến là 45 tỷ)?',
      sol: '<p>1) FCFE = CFO − chi mua TSCĐ + thu thanh lý + vay mới − trả gốc = 42 − 25 + 3 + 30 − 20 = <b>30 trđ</b> (không trừ cổ tức 15).</p><p>2) FCFE<sub>1–3</sub> = 33; 36,3; 39,93. FCFE<sub>4</sub> = 41,9265 → TV<sub>3</sub> = 41,9265/(14% − 5%) = 465,85. V = 33/1,14 + 36,3/1,14<sup>2</sup> + (39,93 + 465,85)/1,14<sup>3</sup> = 28,95 + 27,93 + 341,39 = <b>398,27 trđ</b>.</p><p>3) Tỷ lệ chi trả = FCFE<sub>N+1</sub>/LNST<sub>N+1</sub> = 33/45 = <b>73,33%</b> (coi 45 cùng đơn vị với bảng).</p>',
      rub: [['1) FCFE = 30, không trừ cổ tức', 1], ['2) Dòng FCFE 3 năm', .5], ['2) TV<sub>3</sub> = 465,85', .75], ['2) Chiết khấu đúng số năm → 398,27', .75], ['3) Tỷ lệ chi trả 73,33%', 1]] }
  ] },
  { id: 't02', real: true, t: 'Đề thật 02 · HK1 2025–2026', sub: 'Đề thi kết thúc học phần lớp D23KT, ra ngày 10/12/2025. Được tham khảo bảng hệ số giá trị tiền tệ. 3 câu: 3đ + 3đ + 4đ.', qs: [
    { n: 'Câu 1', pts: 3, ch: 'Ch4 + Ch5',
      q: 'a. Trình bày cơ sở lý luận, nội dung, ưu và nhược điểm, điều kiện áp dụng của phương pháp chiết khấu dòng tiền thuần đối với chủ sở hữu.<br>b. Nêu cách xác định các chỉ tiêu P/E, P/B.',
      sol: '<p>a) Cơ sở lý luận: giá trị DN đo bằng độ lớn các dòng tiền thuần DN mang lại cho nhà đầu tư trong tương lai, hiện tại hóa về thời điểm định giá. Nội dung: FCFE = LNST + KH − chi đầu tư − tăng VLĐ − trả nợ gốc + nợ mới; chiết khấu bằng k<sub>e</sub>; ổn định V = FCFE<sub>1</sub>/(k<sub>e</sub> − g), nhiều giai đoạn cộng PV từng năm và giá trị cuối kỳ. Ưu: góc nhìn nhà đầu tư đa số; trạng thái động; tốt hơn DDM khi không xác định được mức cổ tức hợp lý. Nhược: khó dự báo tham số (i, n, khấu hao, lợi nhuận, vốn đầu tư); DN nhỏ, chiến lược không rõ khó áp dụng; cần năng lực thẩm định dự án; cần nhiều thông tin tin cậy. Điều kiện áp dụng: DN có kế hoạch kinh doanh rõ, dự báo được dòng tiền, cơ cấu vốn tương đối ổn định.</p><p>b) P/E = giá thị trường/EPS; EPS = (thu nhập ròng − cổ tức ưu đãi)/lượng CP bình quân đang lưu hành; giá trị = P/E (DN so sánh, trung bình ngành) × EPS. P/B = giá thị trường/giá trị sổ sách mỗi CP; BV = vốn cổ đông phổ thông/lượng CP bình quân đang lưu hành; giá trị = P/B (so sánh) × BV.</p>',
      rub: [['a) Cơ sở lý luận + nội dung (công thức FCFE, chiết khấu k<sub>e</sub>)', .75], ['a) Ưu điểm', .5], ['a) Nhược điểm', .5], ['a) Điều kiện áp dụng', .25], ['b) P/E: công thức EPS và cách định giá', .5], ['b) P/B: công thức BV và cách định giá', .5]] },
    { n: 'Câu 2', pts: 3, ch: 'Ch3',
      q: 'Bảng cân đối DN X ngày 31/12/N (trđ): TS ngắn hạn 700; TS dài hạn 1.500; tổng TS 2.200; nợ phải trả 600; VCSH 1.600. Đánh giá lại:<br>1. Phải thu không có khả năng đòi 50 trđ; số còn lại là nợ khó đòi 80 trđ, công ty mua bán nợ mua bằng 30% giá trị.<br>2. NVL tồn kho kém phẩm chất giảm 50 trđ.<br>3. TSCĐ hữu hình sổ sách 1.100 trđ, giá thị trường 1.350 trđ.<br>4. DN thuê một TSCĐ trong 10 năm, mỗi năm 20 trđ; thuê TSCĐ tương tự hiện nay phải trả 25 trđ/năm; lãi suất chiết khấu 10%.<br>5. Chứng khoán công ty B: 3.000 cổ phần, giá trị sổ sách 300 trđ, giá thị trường 125.000 đ/CP.<br>6. Vốn góp liên doanh đánh giá lại tăng 30 trđ.<br>7. Theo hợp đồng cho thuê tài sản, bên thuê còn trả dần trong 20 năm, mỗi năm 10 trđ; giá trị còn lại của TS cho thuê trên sổ sách 180 trđ; lãi suất 10%.<br><b>Yêu cầu:</b> Xác định giá trị DN X.',
      sol: '<p>(1) −50 − 80 × 70% = −106. (2) −50. (3) +250. (4) (25 − 20) × PVIFA(10%, 10) = 5 × 6,1446 = +30,72. (5) 375 − 300 = +75. (6) +30. (7) 10 × PVIFA(10%, 20) = 85,14 thay cho 180 → −94,86.</p><p>TS = 2.200 − 106 − 50 + 250 + 30,72 + 75 + 30 − 94,86 = <b>2.334,86</b>. ANC = 2.334,86 − 600 = <b>1.734,86 trđ</b>.</p>',
      rub: [['(1) −106', .5], ['(2) −50', .25], ['(3) +250', .25], ['(4) +30,72', .5], ['(5) +75', .25], ['(6) +30', .25], ['(7) −94,86', .5], ['ANC = 1.734,86', .5]] },
    { n: 'Câu 3', pts: 4, ch: 'Ch2 + Ch4',
      q: 'CTCP Ánh Dương, báo cáo lưu chuyển tiền tệ rút gọn năm 2025 (tỷ đồng): <b>I. HĐKD:</b> LNTT 20; khấu hao TSCĐ 8; chi phí lãi vay 4; thay đổi VLĐ (tăng phải thu, tồn kho…) (6); thuế TNDN đã nộp (4). <b>II. HĐĐT:</b> tiền chi mua sắm TSCĐ (capex) (12). <b>III. HĐTC:</b> tiền vay thuần (vay mới − trả nợ gốc) 5.<br>Thông tin bổ sung: FCFE dự kiến tăng 6%/năm trong 5 năm tới; từ năm thứ 6 tăng 3%/năm. Lãi suất phi rủi ro 5%; lợi suất danh mục thị trường 13%; β = 1,2.<br><b>Yêu cầu:</b> 1. Tính FCFE. 2. Xác định tỷ suất sinh lời đòi hỏi của VCSH. 3. Định giá công ty. 4. So sánh sự khác biệt cơ bản giữa dòng tiền FCFE và FCFF, và giữa phương pháp định giá FCFE và FCFF.',
      sol: '<p>1) LNST = 20 − 4 = 16. FCFE = 16 + 8 − 6 − 12 + 5 = <b>11 tỷ</b> (không cộng lãi vay 4).</p><p>2) k<sub>e</sub> = 5% + 1,2 × (13% − 5%) = <b>14,6%</b>.</p><p>3) FCFE<sub>1–5</sub> = 11,66; 12,36; 13,10; 13,89; 14,72 → PV = 43,79. FCFE<sub>6</sub> = 15,16 → TV<sub>5</sub> = 15,1621/11,6% = 130,71 → PV = 66,13. Giá trị VCSH = <b>109,92 tỷ</b>.</p><p>4) FCFE thuộc chủ sở hữu, đã trừ lãi vay và trả gốc, cộng vay mới; FCFF thuộc mọi nhà đầu tư, trước các khoản trả cho chủ nợ. FCFE chiết khấu bằng k<sub>e</sub> → giá trị VCSH; FCFF chiết khấu bằng WACC → giá trị DN, VCSH = V − nợ. FCFE hợp khi cơ cấu vốn ổn định; FCFF hợp khi đòn bẩy cao/thay đổi hoặc FCFE âm. Liên hệ: FCFF = FCFE + lãi vay(1 − t) + trả gốc − vay mới (ở đây FCFF = 11 + 3,2 − 5 = 9,2).</p>',
      rub: [['1) FCFE = 11', 1], ['2) k<sub>e</sub> = 14,6%', .5], ['3) Dòng FCFE 5 năm và PV', .5], ['3) TV và chiết khấu năm 5 → 109,92', 1], ['4) So sánh dòng tiền (chủ thể, nợ vay)', .5], ['4) So sánh phương pháp (k<sub>e</sub> và WACC, kết quả)', .5]] }
  ] },
  { id: 'd1', t: 'Đề dự đoán 1', sub: 'Theo cấu trúc năm nay: 4 câu. Câu 4 theo dạng FCFE của đề 2025.', qs: [
    { n: 'Câu 1', pts: 2, ch: 'Ch1',
      q: 'Quỹ đầu tư A muốn mua 3% cổ phần CTCP Sữa M (niêm yết, trả cổ tức ổn định nhiều năm) để hưởng cổ tức và chênh lệch giá. Tập đoàn B muốn mua 65% cổ phần M để sáp nhập vào chuỗi phân phối của mình, dự kiến giảm 15% chi phí. a) Vì sao giá trị của M đối với A và B có thể khác nhau? b) Nên dùng cơ sở giá trị và phương pháp nào cho từng bên? Giải thích.',
      sol: '<p>a) Giá trị gắn với chủ thể: mỗi chủ thể nhận lợi ích khác nhau. A chỉ nhận cổ tức và chênh lệch giá; B kiểm soát DN và có lợi ích cộng hưởng (giảm chi phí) → giá trị với B cao hơn. Nguyên tắc dự kiến lợi ích tương lai và nguyên tắc đóng góp.</p><p>b) A: cơ sở giá trị thị trường; PP chiết khấu cổ tức (nhà đầu tư thiểu số, CP niêm yết, cổ tức ổn định), tham khảo P/E. B: giá trị đầu tư (giá trị đối với một nhà đầu tư cụ thể theo mục tiêu riêng); PP FCFF/FCFE vì B là nhà đầu tư đa số, kiểm soát dòng tiền và chính sách cổ tức. B có thể trả giá cao hơn A nhờ phần cộng hưởng.</p>',
      rub: [['Giá trị gắn với chủ thể; lợi ích A, B khác nhau (B có cộng hưởng)', .5], ['A: giá trị thị trường; B: giá trị đầu tư, có giải thích', .5], ['A: DDM (thiểu số, niêm yết, cổ tức ổn định)', .5], ['B: FCFF/FCFE (đa số, kiểm soát dòng tiền)', .5]] },
    { n: 'Câu 2', pts: 2, ch: 'Ch3',
      q: 'Bảng cân đối DN Q (trđ): tổng TS 3.000; nợ phải trả 1.200; VCSH 1.800. Đánh giá lại: (1) phải thu khó đòi 100, công ty mua bán nợ mua với giá 40%; (2) hàng tồn kho kém phẩm chất giảm 45; (3) TSCĐ hữu hình sổ sách 1.400, giá thị trường 1.580; (4) DN còn thuê một TSCĐ 8 năm, trả 30/năm; giá thuê tương tự hiện nay 40/năm; tỷ suất hiện tại hóa 12%; (5) 5.000 cổ phiếu công ty C, sổ sách 150, giá thị trường 27.000 đ/CP; (6) 20.000 USD, sổ sách 480, tỷ giá hiện hành 25.400 đ/USD; (7) khoản phải trả 80 không phải trả nữa. Xác định giá trị DN Q theo phương pháp tài sản thuần.',
      sol: '<p>(1) −100 × 60% = −60. (2) −45. (3) +180. (4) Lợi thế quyền thuê = 10 × PVIFA(12%, 8) = 10 × 4,9676 = +49,68. (5) 5.000 × 27.000 = 135 so với 150 → −15. (6) 20.000 × 25.400 = 508 so với 480 → +28.</p><p>TS = 3.000 − 60 − 45 + 180 + 49,68 − 15 + 28 = <b>3.137,68</b>. (7) Nợ = 1.200 − 80 = 1.120.</p><p>ANC = 3.137,68 − 1.120 = <b>2.017,68 trđ</b>.</p>',
      rub: [['(1) −60', .25], ['(2) −45', .25], ['(3) +180', .25], ['(4) +49,68 (dùng PVIFA)', .25], ['(5) −15', .25], ['(6) +28', .25], ['(7) giảm nợ 80 (không cộng TS)', .25], ['ANC = 2.017,68', .25]] },
    { n: 'Câu 3', pts: 2, ch: 'Ch3',
      q: 'Một DNNN cổ phần hóa sau đánh giá lại có giá trị tài sản thuần 27.000 trđ. LNST 3 năm gần nhất: 3.600; 4.100; 4.500 trđ; VCSH bình quân tương ứng: 24.000; 25.500; 26.500 trđ. ROE bình thường của ngành 13%. a) Xác định giá trị lợi thế kinh doanh theo NĐ59. b) Giá trị DN. c) Nếu ROE ngành là 17% thì kết quả thay đổi thế nào?',
      sol: '<p>a) ROE: 15%; 16,078%; 16,981% → bình quân 16,020%. GW = 27.000 × (16,020% − 13%) = <b>815,36 trđ</b>.</p><p>b) Giá trị DN = 27.000 + 815,36 = <b>27.815,36 trđ</b>.</p><p>c) ROE bình quân 16,02% < 17% → DN không có lợi thế kinh doanh, không cộng GW; giá trị DN = ANC = 27.000 trđ.</p>',
      rub: [['ROE từng năm và bình quân (trung bình cộng)', .75], ['GW = 815,36', .5], ['Giá trị DN = 27.815,36', .25], ['c) Không có lợi thế, V = ANC', .5]] },
    { n: 'Câu 4', pts: 4, ch: 'Ch2 + Ch4',
      q: 'CTCP Minh Phát có báo cáo lưu chuyển tiền tệ (gián tiếp) năm N như sau:' + LCTT_MP + 'FCFE dự kiến tăng 12%/năm trong 3 năm tới, từ năm thứ 4 tăng ổn định 4%/năm. Lãi suất phi rủi ro 6%, lợi suất danh mục thị trường 13%, β = 1,1. Thuế suất 20%.<br><b>Yêu cầu:</b> 1. Tính FCFE năm N. 2. Tỷ suất sinh lời đòi hỏi của VCSH. 3. Giá trị VCSH tại đầu năm N+1. 4. Nếu năm N+1 dùng toàn bộ FCFE trả cổ tức và LNST N+1 dự kiến 72 tỷ, tỷ lệ chi trả cổ tức là bao nhiêu? 5. Tính FCFF năm N; khi nào nên định giá bằng FCFF thay cho FCFE?',
      sol: '<p>1) FCFE = 70 − 45 + 5 + 25 − 15 = <b>40 tỷ</b> (không trừ cổ tức 20; CFO đã trừ lãi vay và thuế).</p><p>2) k<sub>e</sub> = 6% + 1,1 × (13% − 6%) = <b>13,7%</b>.</p><p>3) FCFE<sub>1–3</sub> = 44,8; 50,176; 56,1971. FCFE<sub>4</sub> = 58,445 → TV<sub>3</sub> = 58,445/(13,7% − 4%) = 602,5258. V = 39,4019 + 38,8128 + 38,2325 + 409,9154 = <b>526,36 tỷ</b>.</p><p>4) Tỷ lệ chi trả = 44,8/72 = <b>62,22%</b>.</p><p>5) FCFF = FCFE + lãi vay × (1 − t) + trả gốc − vay mới = 40 + 10 × 0,8 + 15 − 25 = <b>38 tỷ</b>. Dùng FCFF khi cơ cấu vốn thay đổi nhiều, đòn bẩy cao hoặc FCFE âm; khi cần giá trị toàn DN (góc nhìn nhà đầu tư kiểm soát).</p>',
      rub: [['1) FCFE = 40 (có thu thanh lý, không trừ cổ tức)', 1], ['2) k<sub>e</sub> = 13,7%', .5], ['3) Dòng FCFE 3 năm', .25], ['3) TV<sub>3</sub> = 602,53', .5], ['3) Chiết khấu đúng → 526,36', .75], ['4) 62,22%', .5], ['5) FCFF = 38 và nêu khi nào dùng FCFF', .5]] }
  ] },
  { id: 'd2', t: 'Đề dự đoán 2', sub: 'Phương án dự phòng: Câu 4 dạng cổ tức + P/E + P/B (kiểu Vĩnh Ninh).', qs: [
    { n: 'Câu 1', pts: 2, ch: 'Ch1',
      q: 'Công ty TNHH Gỗ Việt quy mô nhỏ (25 lao động), tài sản chủ yếu là nhà xưởng và máy móc, lỗ 2 năm gần đây do mất đơn hàng xuất khẩu. Chủ DN muốn bán toàn bộ DN cho một DN cùng ngành, bên mua sẽ tiếp tục sản xuất. a) Nên định giá theo cơ sở giá trị nào? b) Phương pháp nào phù hợp? Vì sao không dùng DDM và P/E? c) Nêu hai yếu tố ảnh hưởng tới giá trị DN trong tình huống này.',
      sol: '<p>a) Giá trị thị trường: mua bán tự nguyện, công khai, không bị ép bán; giả thiết hoạt động kinh doanh liên tục vì bên mua tiếp tục sản xuất. Không phải giá trị thanh lý vì DN không giải thể. (Nếu bên mua có lợi ích cộng hưởng riêng thì là giá trị đầu tư.)</p><p>b) Tài sản thuần: DN nhỏ, TS hữu hình là chủ yếu, đang lỗ, thiếu căn cứ dự báo thu nhập (đúng điều kiện áp dụng trong slide). Không dùng DDM vì công ty TNHH không phát hành cổ phiếu, không có cổ tức. Không dùng P/E vì EPS âm và khó có DN niêm yết tương đồng. DCF chỉ để tham khảo nếu bên mua có kế hoạch kinh doanh rõ.</p><p>c) Môi trường đặc thù: khách hàng (mất đơn hàng xuất khẩu), đối thủ cạnh tranh. Môi trường bên trong: hiện trạng máy móc, tay nghề lao động. Có thể nêu nguyên tắc thay thế: bên mua không trả cao hơn chi phí xây một xưởng tương đương.</p>',
      rub: [['Cơ sở giá trị thị trường, giải thích vì sao không phải thanh lý', .5], ['Tài sản thuần, lý do theo điều kiện áp dụng', .5], ['Loại DDM (không có cổ phiếu) và P/E (EPS âm) đúng lý do', .5], ['Hai yếu tố hợp lý, gắn với tình huống', .5]] },
    { n: 'Câu 2', pts: 2, ch: 'Ch2',
      q: 'Công ty mua một dây chuyền, có 3 phương án (lãi suất 10%/năm): (1) giá 820 trđ trả ngay, tự lắp đặt hết 20 trđ trả ngay; (2) giá 900 trđ, trả ngay 40%, phần còn lại trả đều cuối mỗi năm trong 3 năm, bên bán lắp đặt miễn phí; (3) giá 860 trđ, trả ngay 20%, cuối năm 1 trả 40%, cuối năm 2 trả 40%, tự lắp đặt hết 25 trđ trả ngay. Chọn phương án nào?',
      sol: '<p>PA1 = 820 + 20 = <b>840</b>.</p><p>PA2 = 360 + 180 × PVIFA(10%, 3) = 360 + 180 × 2,4869 = <b>807,63</b>.</p><p>PA3 = 25 + 172 + 344/1,1 + 344/1,1<sup>2</sup> = 197 + 312,73 + 284,30 = <b>794,02</b>.</p><p>Chọn <b>PA3</b> (PV chi phí nhỏ nhất, rẻ hơn PA2 13,61 trđ).</p>',
      rub: [['PA1 = 840', .25], ['PA2 = 807,63 (dùng niên kim)', .75], ['PA3 = 794,02 (có chi phí lắp đặt)', .75], ['Kết luận chọn PA3', .25]] },
    { n: 'Câu 3', pts: 2, ch: 'Ch2 + Ch4',
      q: 'FCFF năm vừa qua của công ty H là 3,2 tỷ đồng, tăng ổn định 5%/năm. R<sub>f</sub> 8%, R<sub>m</sub> 14%, β 1,25. Lãi vay 11%, thuế suất 20%. Giá trị thị trường vốn cổ phần 36 tỷ, nợ 12 tỷ. a) Tính WACC. b) Giá trị DN và giá trị VCSH. c) Nhận xét so với giá trị thị trường vốn cổ phần.',
      sol: '<p>a) k<sub>e</sub> = 8% + 1,25 × 6% = 15,5%; k<sub>d</sub>(1 − t) = 8,8%; WACC = 75% × 15,5% + 25% × 8,8% = <b>13,825%</b>.</p><p>b) FCFF<sub>1</sub> = 3,2 × 1,05 = 3,36. V = 3,36/(13,825% − 5%) = <b>38,07 tỷ</b>; VCSH = 38,07 − 12 = <b>26,07 tỷ</b>.</p><p>c) 26,07 < 36 → thị trường đang định giá vốn cổ phần cao hơn giá trị nội tại khoảng 38%, hoặc kỳ vọng tăng trưởng cao hơn 5% → không nên mua ở giá hiện tại nếu tin vào các giả định.</p>',
      rub: [['k<sub>e</sub> = 15,5%', .5], ['WACC = 13,825% (tỷ trọng thị trường, có (1 − t))', .5], ['V = 38,07 (dùng FCFF<sub>1</sub> = FCFF<sub>0</sub> × 1,05)', .5], ['VCSH = 26,07', .25], ['Nhận xét có so sánh và kết luận', .25]] },
    { n: 'Câu 4', pts: 4, ch: 'Ch4 + Ch5',
      q: 'CTCP Hòa Bình: 2.000.000 CP thường, mệnh giá 10.000 đ, không có CP quỹ; 200.000 CP ưu đãi tích lũy, mệnh giá 10.000 đ, cổ tức 12%/năm (các năm trước đã trả đủ). Ngày 31/12/N: tổng TS 95.000 trđ, nợ phải trả 37.000, VCSH 58.000. LNTT năm N 16.000 trđ, thuế suất 20%. Năm N đã trả cổ tức tiền mặt 6.640 trđ cho cả hai loại CP. Giá đóng cửa CP thường 52.000 đ. Cổ tức CP thường tăng 8%/năm trong 3 năm tới, sau đó 4%/năm; tỷ suất đòi hỏi của cổ đông thường 12%, cổ đông ưu đãi 10%. P/E công ty so sánh 8; P/B trung bình ngành 1,3.<br>a) Giá trị sổ sách 1 CP thường. b) Giá trị VCSH thường và toàn bộ VCSH tại 1/1/N+1 theo chiết khấu cổ tức. c) P/E của công ty, giá trị VCSH thường theo P/E so sánh. d) P/B của công ty, giá trị theo P/B ngành. e) Nhận xét.',
      sol: '<p>a) Vốn ưu đãi 2.000 trđ → BV = (58.000 − 2.000)/2.000.000 = <b>28.000 đ</b>.</p><p>b) Cổ tức ưu đãi = 12% × 2.000 = 240 → cổ tức thường D<sub>0</sub> = 6.400 trđ. D<sub>1</sub> = 6.912; D<sub>2</sub> = 7.464,96; D<sub>3</sub> = 8.062,16; D<sub>4</sub> = 8.384,64; P<sub>3</sub> = 8.384,64/(12% − 4%) = 104.808,04. PV = 6.171,43 + 5.951,02 + (8.062,16 + 104.808,04)/1,12<sup>3</sup> = 6.171,43 + 5.951,02 + 80.338,78 = <b>92.461,23 trđ</b> (46.231 đ/CP). CP ưu đãi = 240/10% = 2.400 → toàn bộ VCSH = <b>94.861,23 trđ</b>.</p><p>c) LNST = 12.800; EPS = (12.800 − 240)/2.000.000 = 6.280 đ; P/E = 52.000/6.280 = <b>8,28</b>; theo P/E 8: 50.240 đ/CP → <b>100.480 trđ</b>.</p><p>d) P/B = 52.000/28.000 = <b>1,86</b>; theo P/B 1,3: 36.400 đ/CP → <b>72.800 trđ</b>.</p><p>e) Giá 52.000 cao hơn cả ba ước tính (DDM 46.231; P/E 50.240; P/B 36.400) → cổ phiếu đang được định giá cao. P/B ra thấp vì ROE của DN (12.560/56.000 ≈ 22,4%) cao hơn hẳn mức ngành ngầm định → P/B ngành không phù hợp. DDM phù hợp nhất với cổ đông thiểu số (cổ tức đều); P/E, P/B chỉ tham khảo. Với k<sub>e</sub> 12% không nên mua ở 52.000.</p>',
      rub: [['a) BV = 28.000 đ', .5], ['b) D<sub>0</sub> thường đúng (trừ cổ tức ưu đãi)', .25], ['b) Bảng D<sub>1</sub>–D<sub>3</sub> và P<sub>3</sub> đúng', .5], ['b) VCSH thường 92.461 trđ (chiết khấu đúng số năm)', .5], ['b) CP ưu đãi 2.400; toàn bộ VCSH 94.861', .25], ['c) EPS 6.280 và P/E 8,28', .5], ['c) Giá trị theo P/E 100.480 trđ', .25], ['d) P/B 1,86', .25], ['d) Giá trị theo P/B 72.800 trđ', .5], ['e) Nhận xét: so giá, giải thích chênh lệch, kết luận', .5]] }
  ] }
];
