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
      lessons: ['c1goc', 'c1coso', 'c1nt', 'c1yt', 'c1pp', 'c1khung', 'c1luyen'] },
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
  { d: '2026-12-17', from: '13:30', to: '15:15', t: 'Câu 1: lý thuyết Chương 1 từ đầu (DN, giá trị, cơ sở giá trị, nguyên tắc, yếu tố, phương pháp), rồi khung trả lời và luyện tình huống', ls: ['c1goc', 'c1coso', 'c1nt', 'c1yt', 'c1pp', 'c1khung', 'c1luyen'] },
  { d: '2026-12-17', from: '15:30', to: '17:45', t: 'Câu 3: Gordon · cổ tức nhiều giai đoạn · P/E–P/B · P/E hợp lý', ls: ['gordon', 'ddm', 'pepb', 'pegordon'] },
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
    why: 'Chắc chắn có. Học từ đầu theo thứ tự: 5 bài lý thuyết ngắn (mỗi ý có giải thích đời thường, ví dụ, câu viết vào bài), rồi bài ghép khung trả lời và luyện tình huống. Sáng thứ Sáu lướt lại thẻ “Lý thuyết Ch1”.',
    lessons: ['c1goc', 'c1coso', 'c1nt', 'c1yt', 'c1pp', 'c1khung', 'c1luyen'] },
  { id: 'c3', name: 'Câu 3 · Bài ngắn còn lại', short: 'Câu 3', pts: '≈2 điểm · chưa rõ dạng',
    why: 'Chưa rõ dạng nên học sau cùng. Cổ tức và P/E–P/B học trước, vì đó cũng là phương án dự phòng nếu Câu 4 không ra FCFE.',
    lessons: ['gordon', 'ddm', 'pepb', 'pegordon', 'tonghop', 'wacc', 'tvm', 'risk'] }
];

/* Thứ tự "Học tiếp" = thứ tự ưu tiên = thứ tự trong lịch */
const ORDER = ['nen', 'lctt', 'fcf', 'dcf', 'anc', 'nd59', 'c1goc', 'c1coso', 'c1nt', 'c1yt', 'c1pp', 'c1khung', 'c1luyen', 'gordon', 'ddm', 'pepb', 'pegordon', 'tonghop', 'wacc', 'tvm', 'risk'];

/* ---------------- Bài học ---------------- */
const LESSONS = {
  nen: {
    t: 'Nền tảng: chiết khấu · CAPM · WACC', time: '35′', gen: 'capm',
    why: 'Bài Câu 4 nào cũng dùng 3 thứ này; sai ở đây là sai dây chuyền cả bài. Đọc 4 ý đầu cho hiểu trước, rồi mới tới công thức và bài luyện.',
    learn: [
      { k: 'Chiết khấu', h: 'Chiết khấu: quy tiền tương lai về hôm nay',
        say: '1 triệu nhận sau 1 năm đáng ít hơn 1 triệu cầm trong tay hôm nay, vì tiền hôm nay đem gửi là có lãi. Chiết khấu là phép tính ngược lại: khoản tiền nhận ở năm thứ n đáng bao nhiêu nếu quy về hôm nay. Cả Câu 4 là cộng các khoản tiền tương lai sau khi đã chiết khấu về hôm nay.',
        eg: 'Lãi suất 10%/năm. Gửi 100 triệu hôm nay, sau 1 năm có 110 triệu. Ngược lại, 110 triệu nhận sau 1 năm chỉ đáng 110 ÷ 1,1 = 100 triệu hôm nay; 121 triệu nhận sau 2 năm đáng 121 ÷ 1,1² = 100 triệu.',
        book: `PV = ${F('FV<sub>n</sub>', '(1 + r)<sup>n</sup>')} = ${F('121', '(1 + 10%)<sup>2</sup>')} = 100`,
        check: ['Tỷ suất chiết khấu r càng cao thì giá trị hiện tại càng lớn hay càng nhỏ?', 'Càng nhỏ, vì chia cho (1 + r)<sup>n</sup> lớn hơn. Đây cũng là lý do lãi suất tăng làm giá trị DN giảm.'] },
      { k: 'CAPM', h: 'k<sub>e</sub> (CAPM): cổ đông đòi lãi bao nhiêu?',
        say: 'k<sub>e</sub> là chi phí vốn cổ phần: mức lãi tối thiểu cổ đông đòi mỗi năm khi bỏ tiền vào DN. Không có rủi ro thì họ chỉ cần bằng lãi trái phiếu Chính phủ (R<sub>f</sub>). Cổ phiếu có rủi ro nên họ đòi thêm một phần bù; cổ phiếu càng biến động mạnh (β càng lớn) thì đòi thêm càng nhiều.',
        more: '<div class="dl"><div><b>R<sub>f</sub></b><span>Lãi suất phi rủi ro, thường là lãi trái phiếu Chính phủ.</span></div><div><b>R<sub>m</sub></b><span>Lợi suất của danh mục thị trường (cả thị trường cổ phiếu).</span></div><div><b>R<sub>m</sub> − R<sub>f</sub></b><span>Phần bù rủi ro thị trường: thị trường đòi thêm bao nhiêu so với R<sub>f</sub>. Đề có thể cho sẵn con số này.</span></div><div><b>β</b><span>Độ biến động của cổ phiếu so với thị trường: β = 1 biến động như thị trường, β > 1 mạnh hơn, β < 1 ít hơn.</span></div></div>',
        eg: 'R<sub>f</sub> = 6%, phần bù rủi ro thị trường 5,5%, β = 1,05: cổ đông đòi 6% + 1,05 × 5,5% = 11,775%. Nếu đề cho R<sub>m</sub> = 11,5% thay cho phần bù, thì phần bù = 11,5% − 6% = 5,5%, ra cùng kết quả.',
        book: 'k<sub>e</sub> = R<sub>f</sub> + β × (R<sub>m</sub> − R<sub>f</sub>) = 6% + 1,05 × 5,5% = 11,775%',
        check: ['Đề cho “lợi suất danh mục thị trường 12%”, R<sub>f</sub> = 5%, β = 1,2. Tính k<sub>e</sub>.', 'k<sub>e</sub> = 5% + 1,2 × (12% − 5%) = 13,4%. Đề cho R<sub>m</sub> nên phải trừ R<sub>f</sub> trước rồi mới nhân β.'] },
      { k: 'Nợ sau thuế', h: 'k<sub>d</sub>(1 − t): vì sao nhân (1 − thuế suất)?',
        say: 'k<sub>d</sub> là lãi suất DN trả cho chủ nợ. Tiền lãi vay được tính vào chi phí trước khi tính thuế, nên vay nợ làm DN nộp thuế ít đi. Phần thuế tiết kiệm được làm giảm chi phí thật của khoản vay, nên chi phí nợ sau thuế = k<sub>d</sub> × (1 − t). Cổ tức thì không được trừ khi tính thuế, nên k<sub>e</sub> không nhân (1 − t).',
        eg: 'Vay 100 tỷ, lãi 11%: trả lãi 11 tỷ. Lợi nhuận chịu thuế giảm 11 tỷ, thuế suất 20% nên thuế giảm 2,2 tỷ. Thực tế DN chỉ tốn 11 − 2,2 = 8,8 tỷ, tức 8,8% = 11% × (1 − 20%).',
        book: 'k<sub>d</sub>(1 − t) = 11% × (1 − 20%) = 8,8%',
        check: ['Lãi vay 10%, thuế suất 25%. Chi phí nợ sau thuế bằng bao nhiêu?', '10% × (1 − 25%) = 7,5%.'] },
      { k: 'WACC', h: 'WACC: chi phí vốn bình quân của cả DN', egFirst: true,
        say: 'DN lấy vốn từ 2 nguồn: cổ đông (đòi k<sub>e</sub>) và chủ nợ (tốn k<sub>d</sub>(1 − t)). WACC là mức lãi trung bình DN phải trả cho toàn bộ số vốn, tính theo tỷ trọng từng nguồn: nguồn nào nhiều tiền hơn thì kéo trung bình về phía nó. Giống cách tính điểm trung bình tích lũy theo số tín chỉ.',
        eg: 'Vốn cổ phần 66 tỷ, nợ 25 tỷ, tổng 91 tỷ. Tỷ trọng: 66/91 = 72,53% và 25/91 = 27,47%. WACC = 72,53% × 11,775% + 27,47% × 8,8% = 8,540% + 2,418% = 10,958%.',
        more: '<p><b>Dùng vào đâu</b> (hay bị nhầm):</p><ul><li>FCFF là tiền cho cả cổ đông lẫn chủ nợ → chiết khấu bằng <b>WACC</b>.</li><li>FCFE, cổ tức là tiền chỉ cho cổ đông → chiết khấu bằng <b>k<sub>e</sub></b>.</li></ul><p>Tỷ trọng tính theo giá trị thị trường nếu đề cho (ví dụ giá cổ phiếu × số cổ phiếu); không có thì theo sổ sách hoặc cơ cấu vốn mục tiêu.</p>',
        book: `WACC = ${F('E', 'V')} × k<sub>e</sub> + ${F('D', 'V')} × k<sub>d</sub>(1 − t) = ${F('66', '91')} × 11,775% + ${F('25', '91')} × 8,8% = 10,958%`,
        check: ['Vì sao chiết khấu FCFE bằng k<sub>e</sub> chứ không bằng WACC?', 'FCFE là tiền còn lại cho riêng cổ đông, nên chiết khấu bằng mức lãi cổ đông đòi (k<sub>e</sub>). WACC là chi phí của cả cổ đông lẫn chủ nợ, dùng cho FCFF.'] }
    ],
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

  c1goc: {
    t: 'Bắt đầu từ số 0: doanh nghiệp, giá trị, định giá', time: '15′', mcq: 'goc', map: true,
    mq: 'Doanh nghiệp, giá trị, giá cả là gì? Định giá để làm gì?', ma: 'Nền tảng · mục đích định giá',
    why: 'Bài mở đầu, không cần biết gì trước. Mỗi ý đi theo 4 bước: hiểu nôm na → ví dụ đời thường → câu chữ để viết vào bài thi → tự hỏi một câu.',
    learn: [
      { k: 'Doanh nghiệp', h: 'Doanh nghiệp là gì?',
        say: 'Doanh nghiệp (viết tắt DN) là một tổ chức làm ăn để kiếm lời: có tên, có tài sản, có trụ sở, đăng ký kinh doanh với Nhà nước, rồi sản xuất hoặc bán hàng hóa, dịch vụ cho khách để có lợi nhuận.',
        eg: 'Bạn mở quán cà phê và đăng ký thành công ty: có tên công ty, có máy pha và bàn ghế (tài sản), có địa chỉ (trụ sở), bán cà phê để có lãi. Quán đó là một DN.',
        book: 'Theo Luật DN 2014, DN là tổ chức kinh tế có tên riêng, có tài sản, có trụ sở giao dịch ổn định, được đăng ký kinh doanh theo quy định của pháp luật nhằm mục đích thực hiện các hoạt động kinh doanh. Theo IVSC, DN là một tổ chức thương mại, công nghiệp, dịch vụ hay đầu tư đang theo đuổi một hoạt động kinh tế. Từ đó rút ra: <b>DN là một tổ chức kinh tế thực hiện các hoạt động sản xuất, cung ứng hàng hóa cho người tiêu dùng thông qua thị trường nhằm mục đích sinh lời.</b>',
        check: ['DN hoạt động nhằm mục đích gì? Vì sao ý này quan trọng khi định giá?', 'Nhằm sinh lời. Người ta sở hữu DN để có lợi nhuận, nên giá trị DN phụ thuộc lợi nhuận DN làm ra trong tương lai.'] },
      { k: '4 đặc trưng', h: '4 đặc trưng của doanh nghiệp',
        say: 'DN cũng được mua bán như một món hàng, nhưng là món hàng đặc biệt. 4 đặc trưng cho biết DN giống và khác món hàng thường ở đâu. Mỗi đặc trưng kéo theo một hệ quả khi định giá (dòng có mũi tên): viết cả hệ quả mới đủ điểm.',
        more: `<div class="dl">
          <div><b>1. Giống hàng hóa thông thường</b><span>DN cũng được mua, bán, sáp nhập, chia nhỏ. Giá lên xuống theo cung cầu và cạnh tranh. Có giá thực và giá ảo: giá giao dịch có lúc sát giá trị thật, có lúc bị đẩy lệch khỏi nó.</span><span class="so">→ Dùng được các kỹ thuật định giá thông thường cho DN.</span></div>
          <div><b>2. Mỗi DN là một tài sản duy nhất</b><span>Không có hai DN giống hệt nhau: quy mô, tài sản, vị trí, bộ máy quản lý, môi trường đều khác.</span><span class="so">→ So sánh với DN khác (như P/E, P/B) chỉ có tính tham chiếu.</span></div>
          <div><b>3. Là một thực thể đang hoạt động</b><span>DN không phải một kho đồ. Ngoài tài sản còn có các mối quan hệ: khách hàng, nhà cung cấp, đội ngũ, uy tín.</span><span class="so">→ Định giá cả giá trị tài sản lẫn giá trị các mối quan hệ.</span></div>
          <div><b>4. Hoạt động vì lợi nhuận</b><span>Người ta mua DN vì lợi nhuận nó sẽ đem lại.</span><span class="so">→ Giá trị DN tùy thuộc độ lớn của lợi nhuận tương lai.</span></div></div>`,
        eg: 'Đặc trưng 3: hai quán cà phê có máy móc, bàn ghế như nhau, cùng khoảng 500 triệu. Quán ở góc phố đẹp, đông khách quen được trả 1,2 tỷ; quán trong hẻm vắng chỉ được trả gần 500 triệu. Phần chênh là giá trị của vị trí, khách quen, uy tín.',
        book: 'DN có 4 đặc trưng: (1) giống hàng hóa thông thường: giá thay đổi theo cung cầu, cạnh tranh, có giá thực và giá ảo, nên vận dụng được kỹ thuật định giá thông thường cho DN; (2) mỗi DN là một tài sản duy nhất, nên kỹ thuật so sánh các DN chỉ có tính tham chiếu; (3) DN là tổ chức kinh tế và là một thực thể hoạt động: giá trị DN thể hiện ở giá trị tài sản và các mối quan hệ, nên phải định giá trên cả hai; (4) DN hoạt động vì lợi nhuận, nên giá trị DN tùy thuộc độ lớn của lợi nhuận tương lai.',
        check: ['Vì sao định giá bằng cách so sánh với DN khác (P/E, P/B) chỉ cho kết quả tham khảo?', 'Vì mỗi DN là một tài sản duy nhất: không có DN nào giống hệt DN cần định giá.'] },
      { k: 'Giá trị', h: 'Giá trị doanh nghiệp là gì?', egFirst: true,
        say: 'Giá trị của một thứ là số tiền tương ứng với lợi ích nó mang lại cho người sở hữu. Với DN, lợi ích đó là thu nhập DN đem về cho chủ sở hữu (lợi nhuận, cổ tức, dòng tiền). DN càng kiếm được nhiều tiền trong tương lai thì càng đáng giá.',
        eg: 'Ví dụ trong slide: hai vợ chồng xây căn nhà hết 6 tỷ và mua bảo hiểm cháy 5,5 tỷ. Khi ly hôn, tòa định giá căn nhà 5 tỷ. Một nhà đầu tư sẵn sàng trả 6,5 tỷ. Vậy căn nhà đáng bao nhiêu? Con số nào cũng có lý: cùng một căn nhà, mỗi người, mỗi mục đích cho một con số. Vì thế định giá luôn phải hỏi trước: cho ai, để làm gì, vào lúc nào.',
        more: '<p><b>4 đặc điểm của giá trị</b> (nhìn lại căn nhà là nhớ):</p><ul><li><b>Đo bằng tiền.</b></li><li><b>Gắn với một thời điểm:</b> lúc khác có thể ra giá trị khác.</li><li><b>Gắn với chủ thể:</b> cùng một tài sản, người khác nhau thấy giá trị khác nhau (nhà đầu tư thấy 6,5 tỷ, tòa định 5 tỷ).</li><li><b>Chịu tác động của 2 nhóm nhân tố:</b> công dụng của tài sản và khả năng khai thác của chủ thể.</li></ul>',
        book: 'Giá trị của một tài sản là biểu hiện bằng tiền về những lợi ích mà tài sản đó mang lại cho chủ thể nào đó tại một thời điểm nhất định. Với DN, chủ thể là các nhà đầu tư, những người sở hữu DN; lợi ích là thu nhập DN mang lại trong quá trình hoạt động kinh doanh. Vậy: <b>giá trị DN là biểu hiện bằng tiền về các khoản thu nhập mà DN mang lại cho nhà đầu tư trong quá trình hoạt động kinh doanh tại một thời điểm nhất định.</b>',
        check: ['Một giám đốc giỏi thấy cùng một DN đáng giá hơn so với người khác thấy. Đặc điểm nào của giá trị giải thích điều này?', 'Giá trị gắn với chủ thể và phụ thuộc khả năng khai thác của chủ thể: người khai thác giỏi hơn thu được nhiều lợi ích hơn.'] },
      { k: 'Giá trị ≠ giá cả', h: 'Giá trị khác giá cả', egFirst: true,
        say: 'Giá cả là con số đã xảy ra trong một vụ mua bán cụ thể: người bán hỏi bao nhiêu, người mua trả bao nhiêu. Giá trị là con số ta ước tính xem DN đáng bao nhiêu, và nó vẫn tồn tại kể cả khi không có ai mua bán.',
        eg: 'Bạn bán chiếc xe máy cũ. Thợ xem xe nói “xe này đáng khoảng 15 triệu”: đó là giá trị (ước tính). Bạn cần tiền gấp nên bán cho hàng xóm 12 triệu: đó là giá cả (dữ kiện của vụ bán). Hai con số lệch nhau là bình thường. Cổ phiếu cũng vậy: giá trên sàn là giá cả, con số nhà phân tích tính ra là giá trị.',
        more: `<div class="cmp">
          <div class="cmp-r cmp-h"><b>Giá trị</b><b>Giá cả</b></div>
          <div class="cmp-r"><span>Bản chất</span><p>Một sự ước tính</p><p>Một dữ kiện thực tế</p></div>
          <div class="cmp-r"><span>Cần có mua bán không?</span><p>Không: vẫn tồn tại khi không có giao dịch</p><p>Có: gắn với một thương vụ cụ thể</p></div>
          <div class="cmp-r"><span>Căn cứ</span><p>Thu nhập DN mang lại cho nhà đầu tư</p><p>Số tiền được yêu cầu, đưa ra hoặc thực trả</p></div>
          <div class="cmp-r"><span>Ví dụ xe máy</span><p>15 triệu thợ ước tính</p><p>12 triệu bán thật</p></div></div>`,
        book: 'Giá trị DN là một khái niệm cơ bản, được đo bằng độ lớn các khoản thu nhập mà DN có thể mang lại cho nhà đầu tư; vẫn tồn tại ngay cả khi không có việc mua bán, chuyển nhượng; chỉ là sự ước tính mức giá có khả năng cao nhất sẽ được chấp nhận trong một thương vụ mua bán, sáp nhập, hợp nhất, chia nhỏ DN tại một thời điểm nhất định. Giá cả DN là số tiền được yêu cầu, được đưa ra hoặc được trả cho một DN trong một thương vụ nhất định: đó là một dữ kiện thực tế.',
        check: ['Một DN gia đình chưa từng được rao bán. DN đó có giá trị không? Có giá cả không?', 'Có giá trị: DN vẫn tạo ra thu nhập cho chủ, và giá trị tồn tại cả khi không có mua bán. Chưa có giá cả: giá cả chỉ xuất hiện khi có một thương vụ cụ thể.'] },
      { k: 'Định giá', h: 'Định giá doanh nghiệp là gì, để làm gì?',
        say: 'Định giá DN là ước tính DN đáng bao nhiêu tiền, vào một thời điểm, cho một mục đích cụ thể, bằng phương pháp phù hợp. Kết quả là một con số kèm lập luận, không phải giá bán chắc chắn.',
        more: '<p><b>Ai cần biết giá trị DN:</b> chính DN, Nhà nước, nhà đầu tư, ngân hàng và người cho vay, các nhà phân tích, môi giới, chuyên gia.</p><p><b>Định giá để làm gì</b> (ý nghĩa của định giá, cũng chính là các mục đích định giá):</p><ol><li>Làm cơ sở mua bán, sáp nhập, hợp nhất, chia nhỏ DN.</li><li>Giúp nhà quản trị ra quyết định kinh doanh và tài chính.</li><li>Đánh giá uy tín kinh doanh, khả năng tài chính và tín dụng (ví dụ ngân hàng xét cho vay).</li><li>Phục vụ nhu cầu pháp lý và quản lý kinh tế vĩ mô.</li></ol><p class="note">Nhớ chuỗi này, nó là xương sống của Câu 1: <b>mục đích → cơ sở giá trị → phương pháp</b>. Mục đích khác thì cơ sở giá trị khác, phương pháp cũng khác.</p>',
        book: 'Định giá DN là việc ước tính giá trị của DN hay lợi ích của DN, bao gồm giá trị hiện hữu và giá trị tiềm năng, tại một thời điểm nhất định, trên cơ sở giá cả thị trường, theo một mục đích nhất định, bằng cách sử dụng các phương pháp phù hợp.',
        check: ['Trong khái niệm định giá DN, cụm từ nào giải thích vì sao căn nhà có 4 con số khác nhau?', '“Theo một mục đích nhất định”: bảo hiểm, chia tài sản khi ly hôn, đầu tư là những mục đích khác nhau (của những chủ thể khác nhau), nên ra những con số khác nhau.'] }
    ]
  },

  c1coso: {
    t: 'Cơ sở giá trị: định giá trong hoàn cảnh nào?', time: '12′', mcq: 'coso',
    mq: 'Định giá trong hoàn cảnh nào, cho ai?', ma: 'Cơ sở giá trị',
    why: 'Câu mẫu của thầy/cô hỏi đúng ý này: “nên định giá theo cơ sở giá trị nào?”. Trả lời được 2 câu hỏi ở ý 3 là chọn đúng.',
    learn: [
      { k: 'Là gì', h: 'Cơ sở giá trị là gì?',
        say: 'Trước khi tính, phải nói rõ ta đang tìm giá trị trong hoàn cảnh nào: DN còn chạy tiếp hay sắp đóng cửa? Bán cho bất kỳ ai, hay cho một người mua cụ thể? Lời đáp đó gọi là <b>cơ sở giá trị</b>. Cùng một DN, đổi cơ sở giá trị là đổi con số (như căn nhà ở bài 1).',
        more: '<p>Bài giảng PTIT (mục 1.3.1) nêu 5 cơ sở giá trị:</p><ol><li>Giá trị thị trường (còn gọi giá trị công bằng trên thị trường)</li><li>Giá trị đầu tư</li><li>Giá trị hoạt động kinh doanh</li><li>Giá trị thanh lý</li><li>Giá trị công bằng</li></ol><p>Người định giá chọn cơ sở giá trị căn cứ vào mục đích định giá và đặc điểm của DN, rồi nói rõ đó là giá trị thị trường hay phi thị trường.</p>' },
      { k: 'Thị trường', h: 'Giá trị thị trường: dùng mặc định',
        say: 'Giá trị thị trường là mức giá DN sẽ được mua bán trong điều kiện bình thường, sòng phẳng. Khách hàng không yêu cầu gì đặc biệt thì định giá theo cơ sở này. Đây là cơ sở quan trọng nhất.',
        more: '<p>“Bình thường, sòng phẳng” nghĩa là có đủ <b>5 điều kiện</b>; thiếu một điều kiện là không còn giá trị thị trường:</p><ol><li>Người mua sẵn sàng mua, người bán sẵn sàng bán.</li><li>Giao dịch công khai trên thị trường.</li><li>Hai bên đều có đủ thông tin về tài sản.</li><li>Hai bên hành động khôn ngoan.</li><li>Không bên nào chịu sức ép (không phải bán gấp, không bị ép mua).</li></ol>',
        eg: 'Chủ DN muốn nghỉ hưu, rao bán công ty đang làm ăn bình thường, nhiều người hỏi mua, không ai bị ép thời gian: giá trị thị trường. Nhưng nếu ngân hàng siết nợ và DN phải bán hết trong 30 ngày thì có sức ép, bán gấp, nên không còn là giá trị thị trường.',
        book: 'Giá trị thị trường là giá trị tài sản giả thiết sẽ được trao đổi, mua bán giữa một bên là người mua sẵn sàng mua với một bên là người bán sẵn sàng bán, trong một giao dịch công khai trên thị trường, trong đó cả hai bên đều có đủ thông tin về tài sản, hành động khôn ngoan và không chịu bất kỳ sức ép nào. Đây là cơ sở giá trị quan trọng nhất; thông thường định giá DN dựa trên giá trị thị trường nếu khách hàng không có yêu cầu đặc biệt.',
        check: ['DN phá sản phải bán gấp dây chuyền trong 30 ngày để trả nợ. Có phải giá trị thị trường không?', 'Không. Người bán chịu sức ép, thời gian bán ngắn: thiếu điều kiện “không chịu sức ép”. Đây là giá trị thanh lý, thuộc giá trị phi thị trường.'] },
      { k: 'Chọn cơ sở', h: 'Chọn cơ sở giá trị bằng 2 câu hỏi',
        say: 'Đọc tình huống, tự hỏi 2 câu dưới đây. Mỗi câu chọn ra một trong hai cơ sở giá trị.',
        more: `<div class="q2"><div class="q2-h">Hỏi 1: DN còn hoạt động tiếp không?</div><div class="dl">
          <div><b>Còn, sẽ kinh doanh lâu dài → giá trị hoạt động kinh doanh</b><span>Giả thiết hoạt động liên tục: coi DN là đơn vị sẽ hoạt động mãi mãi. Cho giá trị cao hơn giá trị thanh lý.</span></div>
          <div><b>Không, sắp giải thể, phá sản → giá trị thanh lý</b><span>Giá trị ước tính khi bán DN không còn hoạt động. Tài sản vô hình (lợi thế thương mại, thương hiệu) gần như bằng 0. Phải trừ chi phí thanh lý: phí bán, hoa hồng, thuế, chi phí kết thúc hoạt động, khoản lỗ giá trị hàng tồn kho.</span></div></div></div>
          <div class="q2"><div class="q2-h">Hỏi 2: Giá trị đối với ai?</div><div class="dl">
          <div><b>Với thị trường nói chung (đủ 5 điều kiện) → giá trị thị trường</b><span>Như ý 2.</span></div>
          <div><b>Với một nhà đầu tư cụ thể, theo mục tiêu riêng của họ → giá trị đầu tư</b><span>Mang tính chủ quan, dựa trên đánh giá và kỳ vọng của người đó. Có thể cao hơn hoặc thấp hơn giá trị thị trường.</span></div></div></div>
          <p><b>Còn lại là giá trị công bằng:</b> giá chuẩn do pháp luật quy định, áp dụng cho một số giao dịch nhất định; nhắc đến thì phải nói rõ hoàn cảnh áp dụng.</p>`,
        eg: 'Thị trường trả cho DN A khoảng 100 tỷ. Tập đoàn T sẵn sàng trả 130 tỷ vì mua A về thì T giảm được chi phí phân phối (cộng hưởng). 130 tỷ là giá trị đầu tư của A đối với T; khoảng 100 tỷ là giá trị thị trường.',
        book: 'Giá trị đầu tư là giá trị của một tài sản đối với một hoặc một nhóm nhà đầu tư cụ thể theo những mục tiêu đầu tư đã xác định, căn cứ vào đánh giá và kỳ vọng của họ; mang tính chủ quan, có thể cao hơn hoặc thấp hơn giá trị thị trường. Giá trị hoạt động kinh doanh là giá trị DN kỳ vọng tiếp tục kinh doanh trong tương lai; giả thiết hoạt động liên tục ngược với giả thiết thanh lý và cho giá trị cao hơn giá trị thanh lý. Giá trị thanh lý là giá trị ước tính khi bán DN không còn tiếp tục hoạt động; tài sản vô hình có xu hướng bằng 0 và phải trừ các chi phí thanh lý.',
        check: ['Một quỹ mua DN để giữ lại kinh doanh tiếp 10 năm. Giả thiết nào phù hợp: hoạt động liên tục hay thanh lý?', 'Hoạt động liên tục (giá trị hoạt động kinh doanh); thường cao hơn giá trị thanh lý.'] },
      { k: 'So sánh', h: 'Giá trị thị trường khác phi thị trường thế nào?',
        say: 'Đây là câu ôn tập số 3 của Chương 1. Giá trị thị trường là đánh giá chung của thị trường trong điều kiện bình thường. Giá trị phi thị trường (như giá trị đầu tư, giá trị thanh lý) dùng khi thiếu một trong 5 điều kiện, hoặc khi giá trị gắn với một chủ thể, một mục đích riêng.',
        more: `<div class="cmp">
          <div class="cmp-r cmp-h"><b>Thị trường</b><b>Phi thị trường</b></div>
          <div class="cmp-r"><span>Hoàn cảnh</span><p>Giao dịch bình thường, đủ 5 điều kiện</p><p>Thiếu ít nhất 1 điều kiện, hoặc gắn với chủ thể, mục đích riêng</p></div>
          <div class="cmp-r"><span>Phản ánh</span><p>Đánh giá chung của thị trường</p><p>Lợi ích với một người cụ thể (đầu tư) hoặc hoàn cảnh đặc biệt (thanh lý)</p></div>
          <div class="cmp-r"><span>Khi nào dùng</span><p>Mặc định, khi khách hàng không yêu cầu gì khác</p><p>Khi mục đích hoặc hoàn cảnh đặc biệt</p></div>
          <div class="cmp-r"><span>Ví dụ</span><p>Bán DN đang hoạt động cho người mua độc lập</p><p>Bán gấp khi phá sản; tập đoàn mua vì cộng hưởng</p></div></div>`,
        check: ['Câu mẫu: DN dự kiến giải thể. Nên định giá theo cơ sở giá trị nào? Thuộc thị trường hay phi thị trường?', 'Giá trị thanh lý, thuộc giá trị phi thị trường: DN không còn hoạt động liên tục, bán tài sản trong thời gian ngắn và chịu sức ép.'] }
    ]
  },

  c1nt: {
    t: '5 nguyên tắc định giá', time: '15′', mcq: 'nt',
    mq: 'Định giá phải theo những quy luật nào?', ma: '5 nguyên tắc',
    why: 'Nguyên tắc là các quy luật người định giá phải theo. Trong Câu 1, câu “vì sao” nào dựa được vào một nguyên tắc thì lập luận mới chắc. Câu ôn tập số 6 hỏi cơ sở và nội dung từng nguyên tắc, kèm ví dụ.',
    intro: '<p class="note">Mẹo nhớ tên: <b>3 chữ T</b> (Tốt nhất · Tương lai · Thay thế) <b>+ Đóng góp + Cung cầu</b>. Mỗi nguyên tắc có 2 phần để viết: <b>cơ sở</b> (vì sao có nguyên tắc này) và <b>nội dung</b> (khi định giá phải làm gì).</p>',
    learn: [
      { k: 'Tốt nhất', h: 'Nguyên tắc sử dụng tốt nhất và hiệu quả nhất',
        say: 'Một DN có thể được dùng theo nhiều cách. Giá trị của nó tính theo cách đem lại nhiều giá trị nhất, miễn là cách đó làm được thật: kỹ thuật cho phép, pháp luật cho phép, đủ tiền để làm.',
        eg: 'Slide: DN có 3 phương án, đều khả thi: tiếp tục hoạt động thì đáng 100 triệu USD, bán ngay cho công ty khác được 90, hợp nhất với một công ty khác tạo ra 110. Giá trị DN là 110. Ví dụ thứ hai của slide: sản xuất 100 triệu sản phẩm/năm là hiệu quả nhất, nhưng nhà máy chỉ làm được tối đa 90 triệu, nên không thể định giá theo mức 100 (không khả thi về kỹ thuật).',
        book: '<b>Cơ sở:</b> con người luôn có xu hướng tìm cách khai thác tối đa lợi ích của tài sản. <b>Nội dung:</b> giá trị DN được thừa nhận trên cơ sở sử dụng hợp lý các nguồn lực của DN để tạo ra hiệu quả sử dụng cao nhất và tốt nhất, tức là đạt mức hữu dụng tối đa trong hoàn cảnh kinh tế – xã hội thực tế, được phép về kỹ thuật, pháp lý, khả thi về tài chính và đem lại giá trị lớn nhất cho DN.',
        use: 'chọn phương án có giá trị cao nhất mà khả thi; khi chiết khấu dòng tiền ra thấp hơn giá trị tài sản thì lấy theo tài sản (bán tài sản lợi hơn tiếp tục kinh doanh).',
        check: ['Phương án hợp nhất cho 110 nhưng pháp luật cấm sáp nhập trong ngành này. Giá trị DN lấy theo phương án nào?', 'Bỏ phương án 110 vì không được phép về pháp lý. Lấy phương án khả thi có giá trị cao nhất: tiếp tục hoạt động, 100.'] },
      { k: 'Tương lai', h: 'Nguyên tắc dự kiến lợi ích tương lai',
        say: 'Người ta trả tiền mua DN vì tiền DN sẽ kiếm được sau này, không phải vì tiền nó đã kiếm năm ngoái. Muốn định giá thì phải dự kiến được DN sẽ đem lại lợi ích gì trong tương lai.',
        eg: 'Hai tiệm bánh năm nay cùng lãi 500 triệu. Tiệm A sắp có khu chung cư 10.000 dân mở ngay bên cạnh; tiệm B sắp bị lấy lại mặt bằng. Lợi nhuận quá khứ bằng nhau nhưng lợi ích tương lai khác hẳn, nên giá trị khác nhau.',
        book: '<b>Cơ sở:</b> giá trị của một tài sản được quyết định bởi những lợi ích mà nó sẽ mang lại cho người sử dụng. <b>Nội dung:</b> phải dự kiến được các khoản lợi ích trong tương lai mà DN có thể đem lại cho các chủ thể, làm cơ sở ước tính giá trị DN.',
        use: 'là nền của phương pháp chiết khấu (cổ tức, FCFE, FCFF); là lý do không dùng P/E, chiết khấu cổ tức hay dòng tiền cho DN sắp giải thể (không còn lợi ích tương lai từ kinh doanh).',
        check: ['DN sắp giải thể. Theo nguyên tắc này, lợi ích tương lai của chủ sở hữu còn là gì?', 'Chỉ còn số tiền thu được khi bán tài sản, sau khi trả hết nợ. Không còn lợi nhuận từ kinh doanh.'] },
      { k: 'Thay thế', h: 'Nguyên tắc thay thế',
        say: 'Không ai trả 50 cho một thứ nếu bỏ ra 40 là có được thứ tương tự. Vì vậy giá trị DN không vượt quá chi phí để có một DN, hay các tài sản, tương đương.',
        eg: 'Bạn định mua lại một nhà máy với giá 50 tỷ. Nếu tự xây một nhà máy y hệt chỉ hết 40 tỷ, bạn sẽ không trả 50. Với người mua thận trọng, nhà máy đó đáng không quá 40 tỷ.',
        book: '<b>Cơ sở:</b> những người mua thận trọng sẽ không trả nhiều tiền hơn để mua một tài sản nào đó nếu tốn ít tiền hơn nhưng vẫn có được một tài sản tương tự. <b>Nội dung:</b> giá trị của một DN có thể được đo bằng chi phí để có những tài sản tương tự DN có, hoặc để có được một DN tương đương.',
        use: 'là nền của phương pháp tài sản (chi phí có tài sản tương đương) và phương pháp so sánh (giá của DN tương tự).',
        check: ['Nguyên tắc thay thế là nền của những phương pháp nào?', 'Phương pháp tài sản và phương pháp so sánh.'] },
      { k: 'Đóng góp', h: 'Nguyên tắc đóng góp',
        say: 'Các tài sản đặt chung trong một DN đang chạy thì đáng giá hơn khi đem bán lẻ từng món. Phần “hơn” đó do con người, các mối quan hệ, uy tín, môi trường hoạt động đóng góp. Vì vậy định giá phải tính cả tài sản vô hình, không chỉ cộng máy móc, nhà xưởng.',
        eg: 'Một nhà hàng: bàn ghế, bếp núc bán lẻ được 300 triệu. Nhưng cả nhà hàng đang đông khách, có đầu bếp giỏi, công thức riêng thì có người trả 1 tỷ. 700 triệu chênh lệch là phần đóng góp của các yếu tố vô hình.',
        book: '<b>Cơ sở:</b> khi kết hợp với tài sản khác thì tổng giá trị sẽ cao hơn tổng giá trị của các tài sản đơn lẻ. <b>Nội dung:</b> giá trị của DN bao gồm giá trị của từng tài sản cấu thành và giá trị các mối quan hệ, gồm cơ sở vật chất, nguồn lực tài chính, nguồn lực con người và môi trường hoạt động; vì vậy định giá DN phải ước tính đầy đủ giá trị tài sản hữu hình và giá trị tài sản vô hình.',
        use: 'vì sao phải cộng lợi thế thương mại, lợi thế kinh doanh; vì sao chỉ dùng tài sản thuần thì định giá thấp DN có thương hiệu mạnh.',
        check: ['Vì sao định giá DN nhà nước khi cổ phần hóa phải cộng lợi thế kinh doanh vào tài sản thuần?', 'Theo nguyên tắc đóng góp, giá trị DN gồm cả phần vô hình (uy tín, khả năng sinh lời vượt trội); tài sản thuần đơn thuần chưa tính phần này.'] },
      { k: 'Cung cầu', h: 'Nguyên tắc cung cầu',
        say: 'Nhiều người muốn mua mà ít người bán thì giá trị lên; nhiều người bán mà ít người mua thì giá trị xuống. Định giá phải xem lúc đó thị trường đang “nóng” hay “nguội”.',
        eg: 'Khi nhiều quỹ cùng săn DN công nghệ, DN trong ngành này được trả cao hơn bình thường. Khi thị trường bất động sản đóng băng, ít người mua, giá trị DN bất động sản giảm.',
        book: '<b>Cơ sở:</b> giá trị thị trường của tài sản tỷ lệ thuận với yếu tố cầu và tỷ lệ nghịch với yếu tố cung. <b>Nội dung:</b> định giá một DN phải đặt nó trong sự tác động của các yếu tố cung cầu.',
        use: 'tình huống nói về ngành đang được săn đón, hoặc thị trường đóng băng, nhiều DN cùng rao bán.',
        check: ['Nhiều DN cùng ngành rao bán cùng lúc mà ít người mua. Giá trị thị trường của DN thay đổi thế nào?', 'Giảm: cung tăng, cầu yếu; giá trị tỷ lệ nghịch với cung, tỷ lệ thuận với cầu.'] }
    ],
    blocks: [
      { h: 'Bảng ôn nhanh: nguyên tắc nào giải thích điều gì', html: '<div class="dl"><div><b>Sử dụng tốt nhất và hiệu quả nhất</b><span>Chọn phương án có giá trị cao nhất mà khả thi; chiết khấu dòng tiền ra thấp hơn giá trị tài sản thì lấy theo tài sản.</span></div><div><b>Dự kiến lợi ích tương lai</b><span>Nền của phương pháp chiết khấu; lý do không dùng P/E, chiết khấu cổ tức hay dòng tiền cho DN sắp giải thể.</span></div><div><b>Thay thế</b><span>Nền của phương pháp tài sản và phương pháp so sánh.</span></div><div><b>Đóng góp</b><span>Phải tính cả tài sản vô hình: cộng lợi thế thương mại, lợi thế kinh doanh.</span></div><div><b>Cung cầu</b><span>Giá trị theo tình hình thị trường: ngành được săn đón thì cao, thị trường đóng băng thì thấp.</span></div></div>' }
    ]
  },

  c1yt: {
    t: 'Các yếu tố ảnh hưởng', time: '10′', mcq: 'yt',
    mq: 'Cái gì làm giá trị, kết quả định giá thay đổi?', ma: 'Các yếu tố ảnh hưởng',
    why: 'Đề hay hỏi “phân tích tác động của … tới giá trị DN” hoặc “vì sao hai người định giá ra hai con số khác nhau”. Có 2 danh sách khác nhau, đừng lẫn.',
    learn: [
      { k: '2 danh sách', h: 'Hai câu hỏi, hai danh sách',
        say: 'Câu hỏi 1: cái gì làm giá trị của DN tăng hay giảm? Đó là <b>các yếu tố ảnh hưởng tới giá trị DN</b>. Câu hỏi 2: cái gì làm con số người định giá tính ra khác đi? Đó là <b>các yếu tố ảnh hưởng tới kết quả định giá</b>. Danh sách 2 có phần trùng với danh sách 1 (tình trạng DN, môi trường bên ngoài) nhưng thêm yếu tố con người: mục đích định giá và người định giá.',
        eg: 'Lãi suất tăng làm giá trị DN giảm thật: thuộc danh sách 1. Cùng một DN, hai thẩm định viên ra hai con số khác nhau vì một người thiếu kinh nghiệm: thuộc danh sách 2.' },
      { k: 'Giá trị DN', h: 'Các yếu tố ảnh hưởng tới giá trị DN',
        say: 'Chia theo khoảng cách từ ngoài vào trong: cả nền kinh tế xung quanh (môi trường tổng quát), những bên DN làm ăn trực tiếp (môi trường đặc thù), và bản thân DN (môi trường bên trong).',
        more: `<div class="dl">
          <div><b>Môi trường kinh doanh tổng quát</b><span>Kinh tế (tăng trưởng, lạm phát, tỷ suất đầu tư…); chính trị (pháp luật đầy đủ, đồng bộ; năng lực hành pháp…); văn hóa – xã hội (quan niệm, dân số, cơ cấu độ tuổi…); khoa học – công nghệ.</span></div>
          <div><b>Môi trường kinh doanh đặc thù</b><span>Khách hàng; nhà cung cấp; đối thủ cạnh tranh; quan hệ với cơ quan nhà nước.</span></div>
          <div><b>Môi trường bên trong</b><span>Hiện trạng tài sản; vị trí kinh doanh (được tính trong lợi thế thương mại); uy tín kinh doanh; trình độ quản lý; tay nghề người lao động.</span></div></div>
          <p><b>Phân tích một yếu tố cho đủ ý</b> theo chuỗi: yếu tố → lợi nhuận, dòng tiền tương lai hoặc rủi ro thay đổi → giá trị DN tăng hay giảm.</p>`,
        eg: 'Lạm phát cao, lãi suất tăng: tỷ suất chiết khấu (chi phí vốn) tăng, và người dân chi tiêu ít đi nên lợi nhuận tương lai giảm. Hai tác động cùng chiều làm giá trị DN giảm.',
        book: 'Giá trị DN chịu tác động của: (1) các yếu tố thuộc môi trường kinh doanh, gồm môi trường tổng quát (kinh tế, chính trị, văn hóa – xã hội, khoa học – công nghệ) và môi trường đặc thù (khách hàng, nhà cung cấp, đối thủ cạnh tranh, quan hệ với cơ quan nhà nước); (2) các yếu tố thuộc môi trường bên trong (hiện trạng tài sản, vị trí kinh doanh, uy tín kinh doanh, trình độ quản lý, tay nghề người lao động).',
        check: ['DN mất một khách hàng lớn chiếm 40% doanh thu. Yếu tố này thuộc nhóm nào?', 'Môi trường kinh doanh đặc thù (khách hàng).'] },
      { k: 'Kết quả định giá', h: 'Các yếu tố ảnh hưởng tới kết quả định giá',
        say: 'Cùng một DN mà hai người định giá ra hai con số? Nguyên nhân có thể nằm ở con người (chủ quan) hoặc ở bản thân DN và hoàn cảnh bên ngoài (khách quan).',
        more: `<div class="dl">
          <div><b>Chủ quan</b><span><b>Mục đích định giá:</b> chuyển giao (mua bán, sáp nhập, chia nhỏ); ra quyết định kinh doanh và tài chính; đánh giá uy tín, khả năng tài chính và tín dụng; nhu cầu pháp lý, quản lý kinh tế vĩ mô. Mục đích khác thì cơ sở giá trị, phương pháp khác, kết quả khác.</span><span><b>Người định giá:</b> năng lực, kinh nghiệm chuyên môn; đạo đức nghề nghiệp.</span></div>
          <div><b>Khách quan</b><span><b>Nội tại DN:</b> các yếu tố vật chất; tình trạng pháp lý; các yếu tố kinh tế – tài chính của DN.</span><span><b>Bên ngoài DN:</b> tình hình kinh tế, chính trị, văn hóa – xã hội.</span></div></div>`,
        eg: 'Hai thẩm định viên ra 120 tỷ và 150 tỷ cho cùng một DN: có thể một người định giá cho bên mua có cộng hưởng (giá trị đầu tư), dùng phương pháp khác, giả định khác, hoặc năng lực, đạo đức khác nhau.',
        book: 'Kết quả định giá chịu ảnh hưởng của: (1) yếu tố chủ quan: mục đích định giá (chuyển giao DN; ra quyết định kinh doanh và tài chính; đánh giá uy tín kinh doanh, khả năng tài chính và tín dụng; nhu cầu pháp lý, quản lý kinh tế vĩ mô) và người định giá (năng lực, kinh nghiệm chuyên môn, đạo đức nghề nghiệp); (2) yếu tố khách quan: các yếu tố nội tại DN (vật chất, tình trạng pháp lý, kinh tế – tài chính) và các yếu tố bên ngoài DN (kinh tế, chính trị, văn hóa – xã hội).',
        check: ['Thẩm định viên đẩy giá trị lên cao vì có quan hệ với bên bán. Đây là yếu tố nào?', 'Yếu tố chủ quan: đạo đức nghề nghiệp của người định giá.'] }
    ]
  },

  c1pp: {
    t: '3 cách tiếp cận và cách chọn phương pháp', time: '20′', mcq: 'pp',
    mq: 'Tính bằng cách nào? Khi nào dùng cách nào?', ma: '3 cách tiếp cận · chọn phương pháp',
    why: 'Lõi của Câu 1: “nên dùng phương pháp nào, vì sao không dùng phương pháp kia”. Bí quyết: mỗi phương pháp cần một thứ “nguyên liệu”; tình huống thiếu nguyên liệu nào thì loại phương pháp đó.',
    learn: [
      { k: 'Từ cần biết', h: 'Mấy từ cần biết trước',
        more: `<p class="mut small">Đọc lướt một lượt; gặp lại từ nào chưa rõ ở các ý sau thì quay lên đây.</p><div class="dl">
          <div><b>Cổ phiếu, cổ đông</b><span>Vốn của công ty cổ phần chia thành nhiều phần nhỏ gọi là cổ phiếu; người giữ cổ phiếu là cổ đông, đồng sở hữu DN.</span></div>
          <div><b>Niêm yết</b><span>Cổ phiếu được mua bán công khai trên sàn chứng khoán, nên ngày nào cũng có giá thị trường.</span></div>
          <div><b>Cổ tức</b><span>Phần lợi nhuận DN chia cho cổ đông.</span></div>
          <div><b>EPS</b><span>Lợi nhuận sau thuế chia cho số cổ phiếu: mỗi cổ phiếu “làm ra” bao nhiêu đồng lãi. DN lỗ thì EPS âm.</span></div>
          <div><b>P/E, P/B</b><span>P/E = giá cổ phiếu ÷ EPS: thị trường trả bao nhiêu đồng cho 1 đồng lợi nhuận. P/B = giá cổ phiếu ÷ giá trị sổ sách của 1 cổ phiếu (BV).</span></div>
          <div><b>Dòng tiền FCFF, FCFE</b><span>Tiền thật DN làm ra sau khi trừ chi phí, thuế và tiền đầu tư cần thiết. FCFF là phần dành cho cả chủ nợ và chủ sở hữu; FCFE là phần còn lại cho chủ sở hữu sau khi đã tính vay mới và trả nợ.</span></div>
          <div><b>Chiết khấu</b><span>Quy tiền nhận ở tương lai về giá trị hôm nay: 1 triệu nhận sau 1 năm đáng ít hơn 1 triệu cầm hôm nay.</span></div>
          <div><b>Tài sản thuần</b><span>Tổng tài sản đánh giá lại theo giá thị trường, trừ đi nợ phải trả.</span></div>
          <div><b>Tài sản hữu hình, vô hình</b><span>Hữu hình: nhà xưởng, máy móc, hàng hóa. Vô hình: thương hiệu, uy tín, khách hàng, công nghệ, đội ngũ.</span></div>
          <div><b>Lợi thế thương mại (goodwill)</b><span>Phần giá trị DN cao hơn tổng tài sản nhờ các yếu tố vô hình.</span></div>
          <div><b>Thiểu số, đa số</b><span>Nhà đầu tư thiểu số mua ít cổ phần, không quyết định được chính sách của DN, chỉ hưởng cổ tức và chênh lệch giá. Nhà đầu tư đa số mua để nắm quyền kiểm soát, quyết định cả dòng tiền lẫn cổ tức.</span></div></div>` },
      { k: '3 cách tiếp cận', h: '3 cách tiếp cận, 3 nhóm phương pháp',
        say: 'Muốn biết DN đáng bao nhiêu, chỉ có 3 cách nghĩ. Mỗi cách nghĩ (cách tiếp cận) sinh ra một nhóm phương pháp.',
        more: `<div class="apr">
          <div><span class="apr-k">Tiếp cận chi phí</span><b>→ Phương pháp tài sản</b><p class="apr-q">“Muốn có một DN y hệt thì tốn bao nhiêu?”</p><p>Ước tính giá trị thị trường của từng tài sản, cộng lại rồi trừ nợ. Ví dụ: tài sản đánh giá lại 100 tỷ, nợ 60 tỷ → tài sản thuần 40 tỷ. Cách tính học ở Câu 2 (bài ANC).</p></div>
          <div><span class="apr-k">Tiếp cận thu nhập</span><b>→ Phương pháp chiết khấu</b><p class="apr-q">“DN sẽ đem về bao nhiêu tiền, quy về hôm nay?”</p><p>Tùy ai nhận thu nhập mà chiết khấu lợi nhuận, cổ tức (DDM) hay dòng tiền (FCFE, FCFF). Cách tính học ở Câu 4 và Câu 3.</p></div>
          <div><span class="apr-k">Tiếp cận thị trường</span><b>→ Phương pháp so sánh</b><p class="apr-q">“DN tương tự đang được trả giá bao nhiêu?”</p><p>Lấy chỉ số của DN cùng ngành, cùng quy mô (P/E, P/B) áp vào DN cần định giá. Cách tính học ở Câu 3 (bài P/E, P/B).</p></div></div>`,
        book: 'Có 3 cách tiếp cận để xây dựng phương pháp định giá DN: (1) <b>cách tiếp cận chi phí</b>: dựa trên cơ sở chi phí tạo ra một DN có những tài sản tương đương với DN cần định giá, bằng cách ước tính giá trị thị trường của tất cả tài sản của DN → <b>phương pháp tài sản</b>; (2) <b>cách tiếp cận thu nhập</b>: dựa trên cơ sở các khoản thu nhập DN mang lại trong tương lai (lợi nhuận, cổ tức, dòng tiền, tùy chủ thể nhận thu nhập) → <b>phương pháp chiết khấu</b>, lượng hóa các khoản thu nhập tương lai về thời điểm hiện tại; (3) <b>cách tiếp cận thị trường</b>: dựa trên cơ sở giá trị của các DN tương tự (tương đồng về ngành nghề, quy mô, tài sản…) → <b>phương pháp so sánh</b>, tiêu chuẩn hóa sự khác nhau giữa DN định giá và DN so sánh để tìm ra giá trị DN cần định giá.',
        check: ['Phương pháp chiết khấu cổ tức thuộc cách tiếp cận nào? P/E thuộc cách tiếp cận nào?', 'Chiết khấu cổ tức thuộc cách tiếp cận thu nhập. P/E thuộc cách tiếp cận thị trường (phương pháp so sánh).'] },
      { k: 'Nguyên liệu', h: 'Mỗi phương pháp cần “nguyên liệu” gì',
        say: 'Đây là chìa khóa để trả lời “vì sao không dùng …”: tình huống thiếu nguyên liệu nào thì phương pháp cần nguyên liệu đó bị loại, hoặc cho kết quả kém tin cậy.',
        more: `<div class="need">
          <div><b>Tài sản thuần</b><p><i class="y">Cần</i>Danh sách tài sản và nợ, đánh giá lại được theo giá thị trường.</p><p><i class="w">Kém khi</i>DN nhiều tài sản vô hình (thương hiệu, công nghệ, đội ngũ): bị định giá thấp. Không cho thấy triển vọng sinh lời.</p></div>
          <div><b>Chiết khấu cổ tức (DDM)</b><p><i class="y">Cần</i>DN trả cổ tức đều đặn, dự báo được cổ tức.</p><p><i class="n">Loại khi</i>DN không trả cổ tức, hoặc không phát hành cổ phiếu.</p><p><i class="w">Kém khi</i>Người mua nắm quyền kiểm soát, tự quyết chính sách cổ tức.</p></div>
          <div><b>Chiết khấu dòng tiền (FCFE, FCFF)</b><p><i class="y">Cần</i>Dự báo được dòng tiền tương lai; DN còn hoạt động lâu dài; nhiều thông tin tin cậy.</p><p><i class="n">Loại khi</i>DN sắp giải thể.</p><p><i class="w">Kém khi</i>DN nhỏ, chiến lược không rõ, thiếu số liệu dự báo.</p></div>
          <div><b>P/E</b><p><i class="y">Cần</i>Lợi nhuận dương (EPS &gt; 0); có DN cùng ngành, cùng quy mô để so sánh; thị trường tương đối chính xác.</p><p><i class="n">Loại khi</i>DN lỗ: EPS âm nên P/E vô nghĩa.</p><p><i class="w">Kém khi</i>Lợi nhuận biến động mạnh; không có DN tương tự.</p></div>
          <div><b>P/B</b><p><i class="y">Cần</i>Giá trị sổ sách (BV) đáng tin. Hợp ngân hàng, công ty tài chính, bảo hiểm; dùng được cả khi EPS âm.</p><p><i class="w">Kém khi</i>DN dịch vụ, công nghệ, nhiều tài sản vô hình; chính sách kế toán giữa các DN khác nhau.</p></div></div>`,
        check: ['Câu mẫu: DN lỗ 3 năm, sắp giải thể. Vì sao không dùng P/E? Nêu 2 lý do.', '(1) Lỗ nên EPS âm, P/E âm, vô nghĩa. (2) P/E dựa trên lợi nhuận và giả định DN tiếp tục kinh doanh, mà DN sắp giải thể thì không còn lợi nhuận tương lai (nguyên tắc dự kiến lợi ích tương lai).'] },
      { k: 'Cơ sở chọn', h: 'Thẩm định viên chọn phương pháp dựa vào đâu',
        say: 'Không có phương pháp nào đúng tuyệt đối. Chọn phương pháp hợp nhất với tình huống dựa vào 3 căn cứ, rồi dùng phương pháp khác để kiểm tra lại.',
        more: '<ol class="steps"><li><b>Đặc điểm của DN:</b> lãi hay lỗ, có trả cổ tức không, nhiều tài sản hữu hình hay vô hình, có niêm yết không, quy mô lớn hay nhỏ.</li><li><b>Độ tin cậy và khả năng sử dụng tài liệu:</b> có số liệu dự báo không, sổ sách có đáng tin không, có DN tương tự để so sánh không.</li><li><b>Mục đích định giá:</b> mua bán, sáp nhập, cổ phần hóa, giải thể, đầu tư ít cổ phần hay mua quyền kiểm soát.</li></ol>',
        book: 'Tùy vào đặc điểm DN, sự tin cậy và khả năng sử dụng các tài liệu, mục đích định giá mà sử dụng các phương pháp định giá khác nhau. Mỗi phương pháp đều có ưu điểm và nhược điểm riêng; không có phương pháp nào chính xác tuyệt đối, chỉ có phương pháp thích hợp nhất, các phương pháp khác có thể được dùng để kiểm tra kết quả của phương pháp thích hợp nhất. Thực tế thường kết hợp các phương pháp, và giá trị DN thường là bình quân theo trọng số của từng phương pháp.',
        check: ['Đề 04 năm 2025 hỏi: thẩm định viên dựa trên cơ sở nào để chọn phương pháp? Nêu 3 căn cứ và câu kết luận.', 'Đặc điểm của DN; độ tin cậy và khả năng sử dụng tài liệu; mục đích định giá. Kết luận: không phương pháp nào chính xác tuyệt đối, chỉ có phương pháp thích hợp nhất; phương pháp khác dùng để kiểm tra; thực tế kết hợp nhiều phương pháp, lấy bình quân theo trọng số.'] }
    ],
    blocks: [
      { h: 'Chọn nhanh theo tình huống', html: '<div class="dt"><div class="dt-s">DN lỗ, sắp giải thể</div><div class="dt-r">Giá trị thanh lý, phương pháp <b>tài sản thuần</b> theo giá bán được</div><div class="dt-x">Không dùng: P/E (EPS âm); chiết khấu cổ tức hay dòng tiền (không còn thu nhập tương lai)</div></div>' +
          '<div class="dt"><div class="dt-s">DN nhỏ, ít tài sản, chiến lược không rõ, thiếu số liệu dự báo</div><div class="dt-r"><b>Tài sản thuần</b></div><div class="dt-x">Chiết khấu dòng tiền khó dùng: không có căn cứ dự báo</div></div>' +
          '<div class="dt"><div class="dt-s">Nhà đầu tư mua ít cổ phiếu niêm yết, DN trả cổ tức ổn định</div><div class="dt-r"><b>Chiết khấu cổ tức (DDM)</b>, tham khảo P/E</div><div class="dt-x">Nhà đầu tư thiểu số không quyết định được dòng tiền, chỉ nhận cổ tức</div></div>' +
          '<div class="dt"><div class="dt-s">Mua để nắm quyền kiểm soát, sáp nhập</div><div class="dt-r"><b>Chiết khấu dòng tiền FCFF, FCFE</b>; bên mua có cộng hưởng riêng thì là giá trị đầu tư</div><div class="dt-x">Chiết khấu cổ tức không hợp: bên mua tự quyết chính sách cổ tức</div></div>' +
          '<div class="dt"><div class="dt-s">DN tăng trưởng nhanh nhưng đang lỗ, chưa trả cổ tức (công nghệ)</div><div class="dt-r"><b>FCFE, FCFF nhiều giai đoạn</b></div><div class="dt-x">Không P/E (EPS âm), không chiết khấu cổ tức (không có cổ tức); tài sản thuần, P/B bỏ sót tài sản vô hình</div></div>' +
          '<div class="dt"><div class="dt-s">Ngân hàng, công ty tài chính, bảo hiểm</div><div class="dt-r"><b>P/B</b>, chiết khấu cổ tức</div><div class="dt-x">Tài sản chủ yếu là tài sản tài chính thanh khoản cao nên giá trị sổ sách có ý nghĩa; khó tách dòng tiền của nợ nên ít dùng FCFF</div></div>' +
          '<div class="dt"><div class="dt-s">DN có thương hiệu mạnh, nhiều yếu tố vô hình</div><div class="dt-r">Tài sản thuần <b>+ lợi thế thương mại</b>, hoặc chiết khấu dòng tiền</div><div class="dt-x">Chỉ dùng tài sản thuần thì bỏ sót yếu tố vô hình, định giá thấp</div></div>' +
          '<div class="dt"><div class="dt-s">Cổ phần hóa DN 100% vốn nhà nước</div><div class="dt-r"><b>Tài sản thuần + lợi thế kinh doanh (NĐ59)</b></div><div class="dt-x">Theo quy định; lợi thế = ANC × (ROE bình quân 3 năm − ROE bình thường của ngành)</div></div>' +
          '<div class="dt"><div class="dt-s">EPS âm hoặc biến động mạnh</div><div class="dt-r"><b>P/B</b></div><div class="dt-x">P/E không dùng được</div></div>' +
          '<div class="dt"><div class="dt-s">Chiết khấu dòng tiền ra thấp hơn giá trị tài sản hữu hình</div><div class="dt-r">Dùng <b>tài sản thuần</b></div><div class="dt-x">Bán tài sản thu được nhiều hơn tiếp tục kinh doanh (nguyên tắc sử dụng tốt nhất)</div></div>' },
      { h: 'Đọc thêm: ưu, nhược điểm từng phương pháp (theo slide)', html: '<p class="mut small">Đọc sau khi đã hiểu 4 ý trên. Dùng khi đề hỏi “ưu, nhược điểm, điều kiện áp dụng”.</p>' +
          '<details class="acc"><summary>Tài sản thuần (Chương 3)</summary><p><b>Ưu:</b> chỉ ra giá trị các tài sản cụ thể cấu thành giá trị DN; chỉ ra thu nhập tối thiểu người sở hữu nhận được.</p><p><b>Nhược:</b> đánh giá DN ở trạng thái tĩnh; không cho biết triển vọng sinh lời; bỏ qua phần lớn yếu tố phi vật chất; có khi quá phức tạp.</p><p><b>Áp dụng:</b> DN nhỏ, ít tài sản, chiến lược không rõ, thiếu căn cứ xác định thu nhập tương lai; DN nhiều tài sản hữu hình; DN đang thua lỗ; khi chiết khấu dòng tiền ra thấp hơn giá trị tài sản hữu hình.</p></details>' +
          '<details class="acc"><summary>Định lượng lợi thế thương mại, goodwill (Chương 3)</summary><p><b>Ưu:</b> bù trừ các sai sót có thể xảy ra khi đánh giá lại tài sản thuần.</p><p><b>Nhược:</b> mang cả nhược điểm của phương pháp tài sản lẫn hạn chế của phương pháp chiết khấu; goodwill dao động rất mạnh khi tỷ suất r thay đổi nhỏ.</p><p><b>Áp dụng:</b> phương pháp duy nhất xác định giá trị tài sản vô hình; DN có yếu tố vô hình cao.</p></details>' +
          '<details class="acc"><summary>Chiết khấu cổ tức, DDM (Chương 4)</summary><p><b>Ưu:</b> tiếp cận trực tiếp thu nhập dưới dạng cổ tức; phù hợp quan điểm nhà đầu tư thiểu số; hợp DN có chứng khoán giao dịch trên thị trường.</p><p><b>Nhược:</b> dự báo cổ tức khó; giả định DN tồn tại mãi mãi; không dùng được khi DN không phát hành cổ phiếu; kết quả biến động mạnh theo tham số.</p></details>' +
          '<details class="acc"><summary>Chiết khấu dòng tiền thuần, FCFE và FCFF (Chương 4)</summary><p><b>Ưu:</b> góc nhìn nhà đầu tư đa số; đánh giá DN ở trạng thái động; tốt hơn DDM khi không xác định được mức cổ tức hợp lý.</p><p><b>Nhược:</b> khó dự báo lãi suất, thời gian, khấu hao, lợi nhuận, vốn đầu tư; DN nhỏ, không có chiến lược rõ thì khó áp dụng; đòi hỏi năng lực thẩm định dự án; cần nhiều thông tin tin cậy.</p></details>' +
          '<details class="acc"><summary>P/E (Chương 5)</summary><p><b>Ưu:</b> nhanh hơn chiết khấu dòng tiền; theo tín hiệu thị trường.</p><p><b>Nhược:</b> bỏ qua rủi ro, tăng trưởng, dòng tiền; kết quả có thể không chính xác.</p><p><b>Áp dụng:</b> các DN trong ngành so sánh được và thị trường tương đối chính xác; thường lấy P/E bình quân 3–5 DN cùng ngành, quy mô tương tự. EPS phải dương.</p></details>' +
          '<details class="acc"><summary>P/B (Chương 5)</summary><p><b>Ưu:</b> đơn giản; dùng được khi EPS âm; giá trị sổ sách ổn định hơn EPS; hợp ngân hàng, tài chính, bảo hiểm, công ty đầu tư; dùng được cho DN không còn tiếp tục hoạt động.</p><p><b>Nhược:</b> không hợp DN dịch vụ; so sánh dễ nhầm do khác biệt chính sách kế toán.</p><p><b>Áp dụng:</b> DN tập trung vốn cao, công ty tài chính; ít ý nghĩa với DN dịch vụ, công nghệ, nhiều yếu tố vô hình.</p></details>' }
    ]
  },

  c1khung: {
    t: 'Ghép lại: trả lời câu tình huống', time: '12′', mcq: 'khung',
    mq: 'Ghép lại thành bài làm thế nào?', ma: 'Khung 4 bước · bài làm mẫu',
    why: 'Đã có đủ mảnh ghép từ 5 bài trước. Bài này ghép chúng thành câu trả lời 4 bước, rồi áp vào đúng câu mẫu thầy/cô đưa.',
    blocks: [
      { h: '4 câu tự hỏi khi đọc đề', html: '<ol class="steps"><li><b>Ai định giá, để làm gì? DN còn hoạt động tiếp không?</b> Gạch chân các chi tiết trong đề: lỗ hay lãi, giải thể hay tiếp tục, mua ít cổ phần hay mua quyền kiểm soát, có trả cổ tức không, nhiều tài sản hữu hình hay vô hình. <span class="mut">(bài 1)</span></li><li><b>Cơ sở giá trị nào?</b> Thị trường, đầu tư, hoạt động liên tục hay thanh lý; nói rõ thị trường hay phi thị trường, và vì sao. <span class="mut">(bài 2)</span></li><li><b>Phương pháp nào?</b> Chọn phương pháp có đủ “nguyên liệu”; loại từng phương pháp thiếu nguyên liệu, nói rõ thiếu gì. <span class="mut">(bài 5)</span></li><li><b>Vì sao?</b> Dựa vào 1–2 nguyên tắc hoặc yếu tố ảnh hưởng, rồi kết luận một câu: “dùng phương pháp X là chính, phương pháp Y để kiểm tra”. <span class="mut">(bài 3, 4)</span></li></ol>' },
      { h: 'Giám khảo chấm gì', html: '<ul><li>Gọi đúng tên khái niệm: cơ sở giá trị, phương pháp, nguyên tắc.</li><li>Gắn với chi tiết cụ thể của tình huống, không viết chung chung.</li><li>Có “vì sao”, và loại trừ được phương án không phù hợp.</li></ul>' }
    ],
    ex: [
      { h: 'Câu mẫu thầy/cô đưa · tự làm từng bước rồi mới bấm hiện', q: 'DN lỗ 3 năm liên tiếp và dự kiến giải thể. Nên định giá theo cơ sở giá trị nào? Vì sao không nên dùng P/E?',
        s: ['<b>Mục đích:</b> DN dự kiến giải thể → định giá để bán tài sản, thanh toán nợ. DN không còn hoạt động liên tục.',
          '<b>Cơ sở giá trị:</b> phi thị trường, cụ thể là <b>giá trị thanh lý</b>: tài sản bán trong thời gian ngắn, người bán chịu sức ép, giá thường thấp hơn giá trị thị trường. Không dùng giá trị thị trường vì không còn giao dịch bình thường, không còn giả thiết hoạt động liên tục.',
          '<b>Phương pháp:</b> tài sản thuần, đánh giá tài sản theo giá có thể bán được rồi trừ nợ phải trả. Slide Chương 3: phương pháp này áp dụng được cho DN đang thua lỗ, thiếu căn cứ xác định thu nhập tương lai.',
          '<b>Không dùng P/E vì:</b> (1) lỗ → EPS âm → P/E âm, vô nghĩa; (2) P/E định giá dựa trên lợi nhuận và giả định DN tiếp tục hoạt động, trong khi DN giải thể không còn lợi nhuận tương lai (nguyên tắc dự kiến lợi ích tương lai: lợi ích chỉ còn là tiền bán tài sản); (3) khó tìm DN tương đồng để so sánh, vì mỗi DN là một tài sản duy nhất.',
          '<b>Mở rộng (thêm điểm):</b> cũng không dùng chiết khấu cổ tức, FCFE, FCFF vì không còn cổ tức, dòng tiền từ kinh doanh trong tương lai.'] }
    ],
    after: [
      { h: 'Bài làm mẫu (khoảng nửa trang giấy thi)', html: '<div class="book"><span class="lab">Bài làm mẫu</span><p>DN đã lỗ 3 năm liên tiếp và dự kiến giải thể, nên mục đích định giá là xác định số tiền có thể thu được khi bán tài sản để thanh toán nợ. DN không còn hoạt động liên tục.</p><p>Vì vậy nên định giá theo cơ sở giá trị phi thị trường, cụ thể là <b>giá trị thanh lý</b>: giá trị ước tính khi bán DN không còn tiếp tục hoạt động. Không dùng giá trị thị trường vì tài sản phải bán trong thời gian ngắn, người bán chịu sức ép, không thỏa điều kiện “không chịu bất kỳ sức ép nào”; cũng không dùng giá trị hoạt động kinh doanh vì giả thiết hoạt động liên tục không còn đúng. Khi thanh lý, tài sản vô hình như lợi thế thương mại gần như bằng 0, và phải trừ các chi phí thanh lý (phí bán, hoa hồng, thuế, chi phí kết thúc hoạt động).</p><p>Phương pháp phù hợp là <b>tài sản thuần</b>: đánh giá tài sản theo giá có thể bán được rồi trừ nợ phải trả. Phương pháp này áp dụng được cho DN thua lỗ, thiếu căn cứ xác định thu nhập tương lai.</p><p>Không nên dùng P/E vì: (1) DN lỗ nên EPS âm, P/E âm, không có ý nghĩa; (2) P/E định giá dựa trên lợi nhuận và giả định DN tiếp tục tạo ra lợi nhuận, trong khi DN sắp giải thể không còn lợi nhuận tương lai; theo nguyên tắc dự kiến lợi ích tương lai, lợi ích của chủ sở hữu lúc này chỉ còn là tiền bán tài sản sau khi trả nợ; (3) P/E là phương pháp so sánh, mà mỗi DN là một tài sản duy nhất, rất khó tìm DN tương tự cũng đang giải thể để so sánh. Tương tự, cũng không dùng chiết khấu cổ tức hay dòng tiền vì DN không còn cổ tức, dòng tiền từ kinh doanh.</p><p>Kết luận: định giá theo giá trị thanh lý, bằng phương pháp tài sản thuần; không dùng P/E.</p></div>' },
      { h: 'Mẫu câu dùng lại được', html: '<ul><li>“Mục đích định giá là … nên cơ sở giá trị phù hợp là …, vì …”</li><li>“Nên dùng phương pháp … vì DN có đặc điểm … (đúng điều kiện áp dụng: …).”</li><li>“Không nên dùng … vì …”</li><li>“Theo nguyên tắc …, …”</li><li>“Kết luận: dùng phương pháp … là chính, phương pháp … để kiểm tra.”</li></ul>' },
      { h: 'Câu lý thuyết đã ra năm 2025 (3đ)', html: '<p>Năm 2025 hỏi thẳng câu ôn tập; năm nay chuyển sang tình huống nhưng vẫn dùng đúng các ý này để lập luận.</p><ul><li><b>Đề 04:</b> (a) Khái niệm, đặc trưng DN (bài 1, ý 1–2). (b) Các cách tiếp cận xây dựng phương pháp; thẩm định viên dựa trên cơ sở nào để chọn phương pháp? (bài 5, ý 2 và 4)</li><li><b>Đề 02:</b> (a) Cơ sở lý luận, nội dung, ưu nhược, điều kiện áp dụng của phương pháp FCFE (xem bài “Chiết khấu FCFE”). (b) Cách xác định P/E, P/B (xem bài “P/E, P/B”).</li></ul>' }
    ]
  },

  c1luyen: {
    t: 'Luyện tình huống tự luận', time: '20′', open: true,
    mq: 'Tự làm được chưa?', ma: 'Luyện tình huống, tự chấm',
    why: 'Làm sau cùng, khi đã đọc 6 bài trước. Mỗi tình huống: viết dàn ý ra giấy trong 5–6 phút theo 4 câu tự hỏi, rồi mở thang điểm tự chấm. Làm ít nhất 3 tình huống.'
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
  { id: 'g1', tag: 'goc', q: 'Căn nhà xây hết 6 tỷ, bảo hiểm 5,5 tỷ, tòa định 5 tỷ khi chia tài sản, một nhà đầu tư sẵn sàng trả 6,5 tỷ. Nhận định nào đúng?',
    o: ['Chỉ 6 tỷ đúng vì đó là chi phí thật', 'Chỉ 6,5 tỷ đúng vì đó là giá cao nhất', 'Mỗi con số là giá trị theo một mục đích, một chủ thể khác nhau', 'Phải lấy trung bình 4 con số'], a: 2,
    e: 'Giá trị gắn với chủ thể, mục đích và thời điểm. Vì vậy định giá phải xác định mục đích trước.' },
  { id: 'g2', tag: 'goc', q: 'Hai quán cà phê có máy móc, bàn ghế như nhau, nhưng quán ở góc phố đông khách quen được trả giá cao gấp đôi. Đặc trưng nào của DN giải thích điều này?',
    o: ['Mỗi DN là một tài sản duy nhất nên không định giá được', 'DN là một thực thể hoạt động: giá trị gồm giá trị tài sản và giá trị các mối quan hệ', 'Giá trị DN bằng tổng giá trị tài sản hữu hình', 'Giá trị DN bằng giá giao dịch gần nhất'], a: 1,
    e: 'Khách quen, vị trí, uy tín là các mối quan hệ và lợi thế; định giá phải tính cả phần này.' },
  { id: 'g3', tag: 'goc', q: 'Theo slide, giá trị DN được đo bằng gì?',
    o: ['Tổng chi phí đã bỏ ra để xây dựng DN', 'Giá trị sổ sách trên bảng cân đối kế toán', 'Các khoản thu nhập DN mang lại cho nhà đầu tư', 'Giá giao dịch gần nhất của cổ phiếu'], a: 2,
    e: 'Giá trị DN là biểu hiện bằng tiền về các khoản thu nhập DN mang lại cho nhà đầu tư trong quá trình kinh doanh, tại một thời điểm nhất định.' },
  { id: 's1', tag: 'coso', q: 'DN phá sản phải bán gấp dây chuyền trong 30 ngày để trả nợ. Cơ sở giá trị phù hợp?',
    o: ['Giá trị thị trường', 'Giá trị thanh lý', 'Giá trị đầu tư', 'Giá trị bảo hiểm'], a: 1,
    e: 'Thời gian bán ngắn hơn bình thường, người bán bị áp lực → không thỏa điều kiện giao dịch tự nguyện của giá trị thị trường.' },
  { id: 's2', tag: 'coso', q: 'Tập đoàn T sẵn sàng trả 130 tỷ cho DN A vì sáp nhập giúp T giảm chi phí phân phối; các nhà đầu tư khác chỉ trả khoảng 100 tỷ. 130 tỷ phản ánh:',
    o: ['Giá trị thị trường', 'Giá trị đầu tư (phi thị trường)', 'Giá trị thanh lý', 'Giá trị sổ sách'], a: 1,
    e: 'Gắn với lợi ích riêng (cộng hưởng) của một chủ thể cụ thể → giá trị đầu tư. Khoảng 100 tỷ gần với giá trị thị trường.' },
  { id: 's3', tag: 'goc', q: 'Cổ phiếu X đang giao dịch 45.000 đ, nhà phân tích định giá 38.000 đ. Nhận định đúng?',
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
  { id: 'n3', tag: 'yt', q: 'Lãi suất trái phiếu Chính phủ tăng từ 4% lên 6%. Theo PP chiết khấu, giá trị DN thay đổi thế nào?',
    o: ['Tăng, vì R<sub>f</sub> tăng', 'Giảm, vì k<sub>e</sub> và WACC tăng', 'Không đổi', 'Chỉ đổi theo P/B'], a: 1, e: 'Yếu tố môi trường kinh tế (tổng quát): tỷ suất chiết khấu tăng → giá trị hiện tại giảm.' },
  { id: 'n4', tag: 'yt', q: 'Thẩm định viên đẩy giá trị lên cao bất thường vì có quan hệ với bên bán. Đây là yếu tố nào?',
    o: ['Khách quan: tình hình kinh tế', 'Chủ quan: đạo đức nghề nghiệp của người định giá', 'Khách quan: pháp lý của DN', 'Môi trường đặc thù'], a: 1, e: 'Yếu tố chủ quan ảnh hưởng kết quả định giá.' },
  { id: 'n5', tag: 'yt', q: 'DN mất khách hàng lớn chiếm 40% doanh thu. Đây là yếu tố thuộc nhóm nào?',
    o: ['Môi trường tổng quát', 'Môi trường đặc thù (khách hàng)', 'Môi trường bên trong', 'Yếu tố chủ quan'], a: 1, e: 'Khách hàng, nhà cung cấp, đối thủ, cơ quan nhà nước là môi trường đặc thù.' },
  { id: 'n6', tag: 'nt', q: 'Định giá phải tính cả đội ngũ, quan hệ khách hàng vì tổng thể DN lớn hơn tổng các tài sản riêng lẻ. Nguyên tắc?',
    o: ['Đóng góp', 'Thay thế', 'Cung cầu', 'Sử dụng tốt nhất'], a: 0, e: 'Nguyên tắc đóng góp → phải ước tính cả TS hữu hình và vô hình.' },
  { id: 'n7', tag: 'nt', q: 'Hai DN năm nay lãi bằng nhau, nhưng DN A sẽ mất hợp đồng lớn nhất từ năm sau. Người định giá cho A giá trị thấp hơn B. Họ dựa vào nguyên tắc nào?',
    o: ['Thay thế', 'Dự kiến lợi ích tương lai', 'Đóng góp', 'Cung cầu'], a: 1, e: 'Giá trị quyết định bởi lợi ích DN sẽ mang lại, không phải lợi nhuận đã qua.' },
  { id: 'n8', tag: 'nt', q: 'Nhiều quỹ ngoại cùng muốn mua DN dược trong nước, trong khi rất ít DN dược chịu bán. Giá trị các DN dược tăng. Nguyên tắc nào?',
    o: ['Sử dụng tốt nhất và hiệu quả nhất', 'Thay thế', 'Cung cầu', 'Đóng góp'], a: 2, e: 'Giá trị tỷ lệ thuận với cầu, tỷ lệ nghịch với cung.' },
  { id: 'y1', tag: 'yt', q: 'Yếu tố nào thuộc nhóm <b>chủ quan</b> ảnh hưởng tới kết quả định giá?',
    o: ['Tình hình kinh tế vĩ mô', 'Tình trạng pháp lý của DN', 'Năng lực và kinh nghiệm của người định giá', 'Tài sản vật chất của DN'], a: 2, e: 'Chủ quan: mục đích định giá và người định giá (năng lực, kinh nghiệm, đạo đức). Ba ý còn lại là yếu tố khách quan.' }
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
    ['Khái niệm DN (slide)', 'Tổ chức kinh tế thực hiện hoạt động sản xuất, cung ứng hàng hóa cho người tiêu dùng thông qua thị trường nhằm mục đích sinh lời. (Luật DN 2014: có tên riêng, tài sản, trụ sở giao dịch ổn định, đăng ký kinh doanh.)'],
    ['4 đặc trưng của DN', 'Giống hàng hóa thông thường (cung cầu, giá thực và giá ảo); mỗi DN là một tài sản duy nhất (so sánh chỉ để tham chiếu); thực thể hoạt động (giá trị gồm tài sản và các mối quan hệ); hoạt động vì lợi nhuận (giá trị theo lợi nhuận tương lai).'],
    ['Giá trị DN là gì?', 'Biểu hiện bằng tiền về các khoản thu nhập DN mang lại cho nhà đầu tư, tại một thời điểm nhất định.'],
    ['4 đặc điểm của giá trị', 'Đo bằng tiền; tại một thời điểm; gắn với chủ thể; phụ thuộc công dụng tài sản và khả năng khai thác của chủ thể.'],
    ['Giá trị khác giá cả thế nào?', 'Giá trị là ước tính, tồn tại cả khi không mua bán. Giá cả là số tiền thực tế yêu cầu/trả trong một thương vụ.'],
    ['Khái niệm định giá DN', 'Ước tính giá trị DN (hiện hữu và tiềm năng) tại một thời điểm, trên cơ sở giá cả thị trường, theo một mục đích nhất định, bằng phương pháp phù hợp.'],
    ['5 cơ sở giá trị (bài giảng PTIT)', 'Giá trị thị trường; giá trị đầu tư; giá trị hoạt động kinh doanh; giá trị thanh lý; giá trị công bằng.'],
    ['5 điều kiện của giá trị thị trường', 'Người mua sẵn sàng mua, người bán sẵn sàng bán; giao dịch công khai; đủ thông tin; hành động khôn ngoan; không chịu sức ép.'],
    ['DN sắp giải thể: cơ sở giá trị, phương pháp?', 'Giá trị thanh lý (phi thị trường): tài sản vô hình về 0, trừ chi phí thanh lý. Phương pháp tài sản thuần. Không P/E (EPS âm, không còn lợi nhuận tương lai).'],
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
