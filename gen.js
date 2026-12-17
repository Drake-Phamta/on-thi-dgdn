/* Bộ sinh bài tập ngẫu nhiên. Mọi đáp số được tính lại bằng code, kèm lời giải từng bước. */
'use strict';

const rnd = {
  i: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),
  s: (a, b, st) => { if (b < a) b = a; const n = Math.round((b - a) / st); return +(a + st * Math.floor(Math.random() * (n + 1))).toFixed(6); },
  p: arr => arr[Math.floor(Math.random() * arr.length)],
  c: pr => Math.random() < pr,
  shuffle: arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
};
const PVIFA = (r, n) => (1 - Math.pow(1 + r, -n)) / r;
const sum = a => a.reduce((x, y) => x + y, 0);
const r5 = x => Math.round(x / 5) * 5;
const r10 = x => Math.round(x / 10) * 10;
function tbl(head, rows) {
  return '<div class="tw"><table><thead><tr>' + head.map(h => `<th>${h}</th>`).join('') + '</tr></thead><tbody>' +
    rows.map(r => '<tr>' + r.map(c => `<td>${c}</td>`).join('') + '</tr>').join('') + '</tbody></table></div>';
}
const sg = x => (x >= 0 ? '+' : '−') + fmt(Math.abs(x)); // số có dấu
const sw = s => `<span class="sw">${s}</span>`; // dòng giải thích “vì sao” dưới một bước

/* CAPM ngẫu nhiên, k_e nằm trong [lo, hi] */
function capm(lo, hi) {
  for (let k = 0; k < 80; k++) {
    const rf = rnd.s(.04, .09, .005), mrp = rnd.s(.04, .08, .005), b = rnd.s(.8, 1.5, .05);
    const ke = rf + b * mrp;
    if (ke >= lo && ke <= hi) return mk(rf, mrp, b);
  }
  const rf = .06, mrp = .06, target = (lo + hi) / 2;
  const b = Math.max(.5, Math.round(((target - rf) / mrp) * 20) / 20);
  return mk(rf, mrp, b);
  function mk(rf, mrp, b) {
    const ke = rf + b * mrp, useRm = rnd.c(.5), rm = rf + mrp;
    return { rf, mrp, rm, b, ke, useRm,
      text: `R<sub>f</sub> = ${pc(rf, 1)}, ${useRm ? `lợi suất danh mục thị trường ${pc(rm, 1)}` : `phần bù rủi ro thị trường ${pc(mrp, 1)}`}, β = ${fmt(b)}`,
      line: `k<sub>e</sub> = ${pc(rf, 1)} + ${fmt(b)} × ${useRm ? `(${pc(rm, 1)} − ${pc(rf, 1)})` : pc(mrp, 1)} = <b>${pc(ke, 3)}</b>` };
  }
}

/* Chiết khấu nhiều giai đoạn: cf0 là năm hiện tại, gs là mảng tăng trưởng từng năm */
function stages(cf0, gs, r) {
  const cfs = [], pvs = []; let c = cf0;
  gs.forEach((g, i) => { c *= 1 + g; cfs.push(c); pvs.push(c / Math.pow(1 + r, i + 1)); });
  return { cfs, pvs };
}
function multi(cf0, g1, n, g2, r1, r2) {
  const s = stages(cf0, Array(n).fill(g1), r1);
  const cfN1 = s.cfs[n - 1] * (1 + g2), TV = cfN1 / (r2 - g2), pvTV = TV / Math.pow(1 + r1, n);
  return { cfs: s.cfs, pvs: s.pvs, cfN1, TV, pvTV, V: sum(s.pvs) + pvTV };
}
function multiSol(m, n, g2, r1, r2, lbl, unit) {
  return [
    tbl(['Năm', lbl, 'PV'], m.cfs.map((c, i) => [i + 1, fmt(c, 4), fmt(m.pvs[i], 4)])),
    `${lbl}<sub>${n + 1}</sub> = ${fmt(m.cfs[n - 1], 4)} × ${fmt(1 + g2, 3)} = ${fmt(m.cfN1, 4)}`,
    `Giá trị cuối kỳ năm ${n} = ${F(fmt(m.cfN1, 4), `${pc(r2, 3)} − ${pc(g2, 1)}`)} = <b>${fmt(m.TV, 4)}</b>`,
    `PV = ${F(fmt(m.TV, 4), `(1 + ${pc(r1, 3)})<sup>${n}</sup>`)} = ${fmt(m.pvTV, 4)}`,
    `Giá trị = ${fmt(sum(m.pvs), 4)} + ${fmt(m.pvTV, 4)} = <b>${fmt(m.V)} ${unit}</b>`
  ];
}

const GEN = {
  capm: { name: 'CAPM + WACC', lesson: 'nen', make() {
    const c = capm(.09, .18), kd = rnd.s(.07, .13, .005), t = rnd.p([.2, .2, .25]);
    const E = rnd.i(20, 80), D = rnd.i(5, 40), V = E + D, wE = E / V, wD = D / V, kdt = kd * (1 - t), w = wE * c.ke + wD * kdt;
    return {
      text: `${c.text}. Lãi suất vay ${pc(kd, 1)}, thuế suất ${pc(t, 0)}. Giá trị thị trường vốn cổ phần ${E} tỷ đồng, nợ ${D} tỷ đồng. Tính k<sub>e</sub> và WACC.`,
      parts: [{ q: 'k<sub>e</sub>', a: c.ke, pct: 1 }, { q: 'WACC', a: w, pct: 1 }],
      sol: [c.line + sw('Chi phí vốn cổ phần: cổ đông đòi lãi phi rủi ro R<sub>f</sub> cộng phần bù rủi ro nhân β.' + (c.useRm ? ' Đề cho lợi suất thị trường R<sub>m</sub> nên phần bù = R<sub>m</sub> − R<sub>f</sub>.' : ' Đề cho sẵn phần bù nên nhân thẳng với β.')),
        `k<sub>d</sub>(1 − t) = ${pc(kd, 1)} × ${fmt(1 - t)} = ${pc(kdt, 3)}` + sw(`Chi phí nợ sau thuế: lãi vay được trừ khi tính thuế, nên DN chỉ thực tốn ${pc(kd, 1)} × (1 − ${pc(t, 0)}).`),
        `E/V = ${E}/${V} = ${pc(wE)}; D/V = ${D}/${V} = ${pc(wD)}` + sw(`Tỷ trọng: tổng vốn V = ${E} + ${D} = ${V}; mỗi nguồn chiếm bao nhiêu phần.`),
        `WACC = ${pc(wE)} × ${pc(c.ke, 3)} + ${pc(wD)} × ${pc(kdt, 3)} = <b>${pc(w, 3)}</b>` + sw('Trung bình có trọng số chi phí 2 nguồn vốn (giống điểm trung bình theo tín chỉ). WACC dùng để chiết khấu FCFF; FCFE và cổ tức dùng k<sub>e</sub>.')],
      tip: c.useRm ? 'Đề cho lợi suất danh mục thị trường → phải trừ R<sub>f</sub>.' : 'Đề cho phần bù → nhân thẳng với β, không trừ R<sub>f</sub>.'
    };
  } },

  gordon: { name: 'Gordon (cổ tức tăng đều)', lesson: 'gordon', make() {
    const v = rnd.p(['d0', 'd0', 'd1', 'roe', 'inv']);
    if (v === 'inv') {
      const D0 = rnd.s(300, 1200, 50), g = rnd.s(.03, .06, .01);
      const kA = +(g + rnd.s(.04, .06, .01)).toFixed(4), k = +(kA + rnd.s(.02, .04, .01)).toFixed(4), kB = +(k + rnd.s(.02, .04, .01)).toFixed(4);
      const D1 = D0 * (1 + g), V = D1 / (k - g), VA = D1 / (kA - g), VB = D1 / (kB - g);
      const P = Math.round(V * rnd.s(1.1, 1.35, .05) / 50) * 50;
      let P2 = Math.round((VB + (VA - VB) * rnd.s(.3, .7, .1)) / 50) * 50;
      if (P2 >= VA) P2 = Math.floor(VA / 50) * 50 - 50; if (P2 <= VB) P2 = Math.ceil(VB / 50) * 50 + 50;
      return {
        text: `CTCP X đang được chào bán ${fmt(P, 0)} trđ. Lợi nhuận dành trả cổ tức hiện tại ${fmt(D0, 0)} trđ, dự kiến tăng ${pc(g, 0)}/năm. Tỷ suất lợi nhuận bình quân của vốn trên thị trường ${pc(k, 0)}/năm. (1) Giá trị thực của X? (2) Giá giảm còn ${fmt(P2, 0)} trđ; nhà đầu tư A đòi hỏi ${pc(kA, 0)}, B đòi hỏi ${pc(kB, 0)}. Tính giá trị X theo từng người; ai nên mua?`,
        parts: [{ q: 'Giá trị thực của X', a: V, u: 'trđ' }, { q: 'Giá trị với A', a: VA, u: 'trđ' }, { q: 'Giá trị với B', a: VB, u: 'trđ' }],
        sol: [`Cổ tức hiện tại là D<sub>0</sub> → D<sub>1</sub> = ${fmt(D0, 0)} × ${fmt(1 + g)} = ${fmt(D1)}`,
          `V = ${F(fmt(D1), `${pc(k, 0)} − ${pc(g, 0)}`)} = <b>${fmt(V)}</b> < ${fmt(P, 0)} → giá chào bán cao hơn giá trị thực, không nên mua ở giá này.`,
          `A: ${F(fmt(D1), `${pc(kA, 0)} − ${pc(g, 0)}`)} = <b>${fmt(VA)}</b> > ${fmt(P2, 0)} → A <b>mua</b>.`,
          `B: ${F(fmt(D1), `${pc(kB, 0)} − ${pc(g, 0)}`)} = <b>${fmt(VB)}</b> < ${fmt(P2, 0)} → B <b>không mua</b>.`],
        tip: 'Cùng một DN, tỷ suất đòi hỏi khác nhau → giá trị khác nhau (giá trị gắn với chủ thể).'
      };
    }
    const useCapm = rnd.c(.5);
    let g, eps, por, roe;
    if (v === 'roe') { eps = rnd.s(3000, 8000, 100); por = rnd.s(.4, .8, .05); roe = rnd.s(.10, .20, .01); g = (1 - por) * roe; }
    else g = rnd.s(.02, .08, .005);
    let ke, keText, keLine = null;
    if (useCapm) { const c = capm(g + .035, g + .10); ke = c.ke; keText = c.text; keLine = c.line; }
    else { ke = +(g + rnd.s(.04, .09, .005)).toFixed(5); keText = `Tỷ suất sinh lời đòi hỏi ${pc(ke, 2)}`; }
    if (v === 'roe') {
      const D0 = eps * por, D1 = D0 * (1 + g), P = D1 / (ke - g);
      return {
        text: `EPS năm nay ${fmt(eps, 0)} đ, tỷ lệ chi trả cổ tức ${pc(por, 0)} (giữ ổn định), ROE ${pc(roe, 0)}. ${keText}. Tính g và giá trị 1 cổ phiếu.`,
        parts: [{ q: 'g', a: g, pct: 1 }, { q: 'Giá trị 1 CP', a: P, u: 'đ' }],
        sol: [`g = b × ROE = (1 − ${pc(por, 0)}) × ${pc(roe, 0)} = <b>${pc(g, 2)}</b>`].concat(keLine ? [keLine] : [],
          [`D<sub>0</sub> = ${fmt(eps, 0)} × ${pc(por, 0)} = ${fmt(D0)} → D<sub>1</sub> = ${fmt(D0)} × ${fmt(1 + g, 4)} = ${fmt(D1)}`,
            `P<sub>0</sub> = ${F(fmt(D1), `${pc(ke, 3)} − ${pc(g, 2)}`)} = <b>${fmt(P)} đ</b>`]),
        tip: 'b là tỷ lệ giữ lại = 1 − tỷ lệ chi trả.'
      };
    }
    const D = rnd.s(1000, 5000, 100), D1 = v === 'd0' ? D * (1 + g) : D, P = D1 / (ke - g);
    const w0 = rnd.p(['vừa trả cổ tức', 'năm nay trả cổ tức', 'có cổ tức năm hiện tại là']);
    const w1 = rnd.p(['dự kiến năm tới trả cổ tức', 'dự kiến từ năm kế tiếp chia cổ tức']);
    return {
      text: `Công ty ${v === 'd0' ? w0 : w1} ${fmt(D, 0)} đ/CP; cổ tức tăng đều ${pc(g, 1)}/năm mãi mãi. ${keText}. Giá trị 1 cổ phiếu?`,
      parts: [{ q: 'Giá trị 1 CP', a: P, u: 'đ' }],
      sol: (keLine ? [keLine] : []).concat([
        v === 'd0' ? `“${w0}” là D<sub>0</sub> → D<sub>1</sub> = ${fmt(D, 0)} × ${fmt(1 + g, 3)} = ${fmt(D1)}` : `“${w1}” chính là D<sub>1</sub> = ${fmt(D, 0)}`,
        `P<sub>0</sub> = ${F(fmt(D1), `${pc(ke, 3)} − ${pc(g, 1)}`)} = <b>${fmt(P)} đ</b>`]),
      tip: v === 'd0' ? 'Dùng D<sub>0</sub> thay D<sub>1</sub> sẽ sai đúng bằng (1 + g).' : 'Đề đã cho D<sub>1</sub> → không nhân thêm (1 + g).'
    };
  } },

  ddm: { name: 'Cổ tức nhiều giai đoạn', lesson: 'ddm', make() {
    const n = rnd.p([2, 3, 3, 4, 5]), D0 = rnd.s(1000, 4000, 100), g1 = rnd.s(.06, .15, .01), chg = rnd.c(.3);
    let ke1, ke2, keText; const lines = [];
    if (chg) {
      const rf = rnd.s(.04, .07, .005), mrp = rnd.s(.04, .07, .005), b1 = rnd.s(1.2, 1.6, .05), b2 = rnd.s(.8, 1.1, .05);
      ke1 = rf + b1 * mrp; ke2 = rf + b2 * mrp;
      keText = `R<sub>f</sub> = ${pc(rf, 1)}, phần bù rủi ro thị trường ${pc(mrp, 1)}; β giai đoạn tăng trưởng cao ${fmt(b1)}, giai đoạn ổn định ${fmt(b2)}.`;
      lines.push(`k<sub>e1</sub> = ${pc(rf, 1)} + ${fmt(b1)} × ${pc(mrp, 1)} = ${pc(ke1, 3)}; k<sub>e2</sub> = ${pc(rf, 1)} + ${fmt(b2)} × ${pc(mrp, 1)} = ${pc(ke2, 3)}`);
    } else { ke1 = ke2 = rnd.s(.10, .16, .005); keText = `Tỷ suất sinh lời đòi hỏi ${pc(ke1, 1)}.`; }
    const gmax = Math.floor((ke2 - .035) * 200) / 200;
    const g2 = rnd.s(.02, Math.max(.02, Math.min(.06, gmax)), .005);
    const m = multi(D0, g1, n, g2, ke1, ke2);
    return {
      text: `Công ty vừa trả cổ tức ${fmt(D0, 0)} đ/CP. Cổ tức dự kiến tăng ${pc(g1, 0)}/năm trong ${n} năm tới, sau đó tăng ổn định ${pc(g2, 1)}/năm. ${keText} Tính giá cổ phiếu cuối năm ${n} (P<sub>${n}</sub>) và giá trị hiện tại 1 cổ phiếu.`,
      parts: [{ q: `P<sub>${n}</sub>`, a: m.TV, u: 'đ' }, { q: 'V<sub>0</sub>', a: m.V, u: 'đ' }],
      sol: lines.concat(multiSol(m, n, g2, ke1, ke2, 'D', 'đ')),
      tip: chg ? 'β đổi: P<sub>n</sub> dùng k<sub>e2</sub>, chiết khấu về 0 vẫn dùng k<sub>e1</sub>.' : 'P<sub>n</sub> tính bằng D<sub>n+1</sub> và chia (1 + k<sub>e</sub>)<sup>n</sup>.'
    };
  } },

  pepb: { name: 'P/E · P/B · EPS · BV', lesson: 'pepb', make() {
    const Nc = rnd.p([500000, 1000000, 2000000, 3000000, 5000000]), hasP = rnd.c(.75);
    const Np = hasP ? Nc * rnd.p([.05, .1, .2]) : 0, rp = rnd.p([.08, .1, .12]);
    const Pv = Np * 10000 / 1e6, Dp = Pv * rp;
    const Eq = r10(rnd.s(12000, 40000, 500) * Nc / 1e6 + Pv), t = rnd.p([.2, .25]);
    const EBT = r10((rnd.s(2000, 9000, 100) * Nc / 1e6 + Dp) / (1 - t));
    const NI = EBT * (1 - t), EPS = (NI - Dp) * 1e6 / Nc, BV = (Eq - Pv) * 1e6 / Nc;
    const price = Math.round(BV * rnd.s(1, 2.4, .1) / 100) * 100, pe = rnd.s(5, 14, .5), pb = rnd.s(.8, 2.4, .1);
    return {
      text: `CTCP có ${fmt(Nc, 0)} CP thường đang lưu hành (không có CP quỹ)${hasP ? `; ${fmt(Np, 0)} CP ưu đãi mệnh giá 10.000 đ, cổ tức ${pc(rp, 0)}/năm` : ', không có CP ưu đãi'}. Vốn chủ sở hữu ${fmt(Eq, 0)} trđ. LNTT ${fmt(EBT, 0)} trđ, thuế suất ${pc(t, 0)}. Giá đóng cửa ${fmt(price, 0)} đ/CP. P/E công ty so sánh ${fmt(pe, 1)}; P/B trung bình ngành ${fmt(pb, 1)}.`,
      parts: [{ q: 'EPS', a: EPS, u: 'đ' }, { q: 'BV 1 CP thường', a: BV, u: 'đ' }, { q: 'Giá 1 CP theo P/E', a: pe * EPS, u: 'đ' }, { q: 'Giá 1 CP theo P/B', a: pb * BV, u: 'đ' }],
      sol: [`LNST = ${fmt(EBT, 0)} × ${fmt(1 - t)} = ${fmt(NI)} trđ`,
        hasP ? `Vốn ưu đãi = ${fmt(Np, 0)} × 10.000 = ${fmt(Pv)} trđ; cổ tức ưu đãi = ${pc(rp, 0)} × ${fmt(Pv)} = ${fmt(Dp)} trđ` : 'Không có CP ưu đãi → không phải trừ.',
        `EPS = ${F(`${fmt(NI)} − ${fmt(Dp)}`, fmt(Nc, 0))} × 10<sup>6</sup> = <b>${fmt(EPS)} đ</b>`,
        `BV = ${F(`${fmt(Eq, 0)} − ${fmt(Pv)}`, fmt(Nc, 0))} × 10<sup>6</sup> = <b>${fmt(BV)} đ</b>`,
        `P/E công ty = ${fmt(price, 0)}/${fmt(EPS)} = ${fmt(price / EPS)}; P/B công ty = ${fmt(price, 0)}/${fmt(BV)} = ${fmt(price / BV)}`,
        `Theo P/E so sánh: ${fmt(pe, 1)} × ${fmt(EPS)} = <b>${fmt(pe * EPS)} đ</b> → VCSH thường ${fmt(pe * EPS * Nc / 1e6)} trđ`,
        `Theo P/B ngành: ${fmt(pb, 1)} × ${fmt(BV)} = <b>${fmt(pb * BV)} đ</b> → VCSH thường ${fmt(pb * BV * Nc / 1e6)} trđ`],
      tip: 'EPS trừ cổ tức ưu đãi; BV trừ vốn ưu đãi.'
    };
  } },

  pe: { name: 'P/E hợp lý · P/E làm giá trị cuối kỳ', lesson: 'pegordon', make() {
    const v = rnd.p(['just', 'back', 'term', 'term', 'pb']);
    if (v === 'just' || v === 'back') {
      const por = rnd.s(.3, .8, .05), g = rnd.s(.03, .08, .005), ke = +(g + rnd.s(.04, .09, .005)).toFixed(5);
      if (v === 'back') {
        const PE = Math.round(por * (1 + g) / (ke - g) * 10) / 10, P = PE * (ke - g) / (1 + g);
        return {
          text: `Cổ tức tăng ${pc(g, 1)}/năm mãi mãi, tỷ suất chiết khấu ${pc(ke, 2)}, P/E (theo lợi nhuận hiện tại) đang là ${fmt(PE, 1)}. Tỷ lệ chi trả cổ tức là bao nhiêu?`,
          parts: [{ q: 'Tỷ lệ chi trả', a: P, pct: 1 }],
          sol: [`${fmt(PE, 1)} = ${F('tỷ lệ chi trả × ' + fmt(1 + g, 3), `${pc(ke, 2)} − ${pc(g, 1)}`)}`, `Tỷ lệ chi trả = ${F(`${fmt(PE, 1)} × ${fmt(ke - g, 4)}`, fmt(1 + g, 3))} = <b>${pc(P, 2)}</b>`],
          tip: 'Giống Bài 1 Ch5 (GLK).'
        };
      }
      const fwd = rnd.c(.3), eps = rnd.s(2000, 8000, 100);
      const PE = fwd ? por / (ke - g) : por * (1 + g) / (ke - g), price = PE * eps;
      return {
        text: `Tỷ lệ chi trả cổ tức ổn định ${pc(por, 0)}, tăng trưởng ${pc(g, 1)}/năm, k<sub>e</sub> = ${pc(ke, 2)}. ${fwd ? 'EPS dự kiến năm tới' : 'EPS năm nay'} là ${fmt(eps, 0)} đ. Tính P/E hợp lý ${fwd ? 'theo EPS năm tới' : 'theo EPS năm nay'} và giá cổ phiếu.`,
        parts: [{ q: 'P/E', a: PE }, { q: 'Giá 1 CP', a: price, u: 'đ' }],
        sol: [fwd ? `P/E = ${F(pc(por, 0), `${pc(ke, 2)} − ${pc(g, 1)}`)} = <b>${fmt(PE, 3)}</b> (theo EPS<sub>1</sub>: không có (1 + g))` : `P/E = ${F(`${pc(por, 0)} × ${fmt(1 + g, 3)}`, `${pc(ke, 2)} − ${pc(g, 1)}`)} = <b>${fmt(PE, 3)}</b>`,
          `Giá = P/E × EPS = ${fmt(PE, 3)} × ${fmt(eps, 0)} = <b>${fmt(price)} đ</b>`],
        tip: 'P/E theo EPS<sub>0</sub> có (1 + g) trên tử; theo EPS<sub>1</sub> thì không.'
      };
    }
    if (v === 'pb') {
      const roe = rnd.s(.10, .22, .01), por = rnd.s(.4, .8, .05), g = (1 - por) * roe;
      const ke = +(g + rnd.s(.04, .08, .005)).toFixed(5), bv = rnd.s(10000, 40000, 500);
      const PB = roe * por * (1 + g) / (ke - g);
      return {
        text: `ROE ${pc(roe, 0)}, tỷ lệ chi trả cổ tức ${pc(por, 0)} (giữ ổn định), k<sub>e</sub> = ${pc(ke, 2)}. Giá trị sổ sách 1 CP ${fmt(bv, 0)} đ. Tính g, P/B hợp lý và giá 1 CP.`,
        parts: [{ q: 'g', a: g, pct: 1 }, { q: 'P/B', a: PB }, { q: 'Giá 1 CP', a: PB * bv, u: 'đ' }],
        sol: [`g = (1 − ${pc(por, 0)}) × ${pc(roe, 0)} = ${pc(g, 2)}`, `P/B = ${F(`${pc(roe, 0)} × ${pc(por, 0)} × ${fmt(1 + g, 4)}`, `${pc(ke, 2)} − ${pc(g, 2)}`)} = <b>${fmt(PB, 3)}</b>`, `Giá = ${fmt(PB, 3)} × ${fmt(bv, 0)} = <b>${fmt(PB * bv)} đ</b>`],
        tip: 'P/B hợp lý = ROE × P/E hợp lý.'
      };
    }
    const n1 = rnd.p([1, 2, 2, 3]), n2 = n1 < 3 ? rnd.p([0, 1, 2]) : rnd.p([0, 1]), n = n1 + n2;
    const E0 = rnd.s(40, 200, 5), por = rnd.s(.4, .7, .05), g1 = rnd.s(.05, .12, .01), g2 = n2 ? rnd.s(.03, Math.max(.03, g1 - .01), .01) : 0;
    const c = capm(.11, .18), peN = rnd.s(8, 20, 1);
    const gs = Array(n1).fill(g1).concat(Array(n2).fill(g2));
    const Es = stages(E0, gs, c.ke).cfs, Ds = Es.map(e => e * por), pvD = Ds.map((d, i) => d / Math.pow(1 + c.ke, i + 1));
    const Pn = peN * Es[n - 1], pvP = Pn / Math.pow(1 + c.ke, n), V = sum(pvD) + pvP;
    return {
      text: `LNST năm nay ${fmt(E0, 0)} tỷ, tỷ lệ chi trả cổ tức ${pc(por, 0)} (giữ ổn định). Lợi nhuận và cổ tức tăng ${pc(g1, 0)}/năm trong ${n1} năm tới${n2 ? `, ${pc(g2, 0)}/năm trong ${n2} năm tiếp theo` : ''}. Cuối năm ${n}, P/E bình quân ngành dự kiến ${peN}. ${c.text}. Định giá VCSH.`,
      parts: [{ q: 'k<sub>e</sub>', a: c.ke, pct: 1 }, { q: `P<sub>${n}</sub>`, a: Pn, u: 'tỷ' }, { q: 'V<sub>0</sub>', a: V, u: 'tỷ' }],
      sol: [c.line, tbl(['Năm', 'LNST', 'Cổ tức', 'PV cổ tức'], Es.map((e, i) => [i + 1, fmt(e, 4), fmt(Ds[i], 4), fmt(pvD[i], 4)])),
        `P<sub>${n}</sub> = P/E × LNST<sub>${n}</sub> = ${peN} × ${fmt(Es[n - 1], 4)} = <b>${fmt(Pn, 4)}</b> → PV = ${fmt(pvP, 4)}`,
        `V<sub>0</sub> = ${fmt(sum(pvD), 4)} + ${fmt(pvP, 4)} = <b>${fmt(V)} tỷ</b>`],
      tip: 'P<sub>n</sub> = P/E × lợi nhuận năm n, không nhân với cổ tức.'
    };
  } },

  lctt: { name: 'FCFE từ lưu chuyển tiền tệ + định giá (đề 2025)', lesson: 'lctt', make() {
    for (let tries = 0; tries < 50; tries++) {
      const unit = rnd.p(['trđ', 'tỷ đồng']), fmtA = rnd.c(.55);
      const LNTT = rnd.s(40, 200, 5), t = .2, tax = Math.round(LNTT * t), dep = Math.round(LNTT * rnd.s(.15, .4, .05)), it = Math.max(2, Math.round(LNTT * rnd.s(.05, .2, .05)));
      const capex = Math.round(dep * rnd.s(1, 2.5, .1)), sale = rnd.c(.6) ? Math.max(1, Math.round(capex * rnd.s(.05, .2, .05))) : 0;
      const borrow = Math.round(LNTT * rnd.s(.1, .6, .05)), repay = Math.round(LNTT * rnd.s(.05, .4, .05)), div = Math.round(LNTT * rnd.s(.1, .4, .05));
      let FCFE, rows, solF, ni;
      if (fmtA) {
        const ar = -Math.round(LNTT * rnd.s(0, .25, .05)), inv = -Math.round(LNTT * rnd.s(0, .15, .05)), ap = Math.round(LNTT * rnd.s(-.05, .15, .05));
        const pre = LNTT + dep + it, CFO = pre + ar + inv + ap - it - tax;
        FCFE = CFO - capex + sale + borrow - repay; ni = LNTT - tax;
        const neg = x => (x < 0 ? `(${fmt(-x, 0)})` : fmt(x, 0));
        rows = [['<b>I. Lưu chuyển tiền từ HĐKD</b>', ''], ['1. Lợi nhuận trước thuế', fmt(LNTT, 0)], ['2. Khấu hao TSCĐ', fmt(dep, 0)], ['3. Chi phí lãi vay', fmt(it, 0)], ['4. LN từ HĐKD trước thay đổi VLĐ', fmt(pre, 0)], ['5. Tăng/giảm các khoản phải thu', neg(ar)], ['6. Tăng/giảm hàng tồn kho', neg(inv)], ['7. Tăng/giảm các khoản phải trả', neg(ap)], ['8. Tiền lãi vay đã trả', neg(-it)], ['9. Thuế TNDN đã nộp', neg(-tax)], ['<b>Lưu chuyển tiền thuần từ HĐKD</b>', `<b>${neg(CFO)}</b>`],
          ['<b>II. Lưu chuyển tiền từ HĐ đầu tư</b>', ''], ['1. Tiền chi mua sắm TSCĐ', neg(-capex)]].concat(sale ? [['2. Tiền thu thanh lý TSCĐ', fmt(sale, 0)]] : [],
          [['<b>III. Lưu chuyển tiền từ HĐ tài chính</b>', ''], ['1. Tiền thu từ đi vay', fmt(borrow, 0)], ['2. Tiền trả nợ gốc vay', neg(-repay)], ['3. Cổ tức đã trả cho chủ sở hữu', neg(-div)]]);
        solF = [`FCFE = CFO − chi mua TSCĐ${sale ? ' + thu thanh lý' : ''} + vay mới − trả gốc = ${fmt(CFO, 0)} − ${fmt(capex, 0)}${sale ? ` + ${fmt(sale, 0)}` : ''} + ${fmt(borrow, 0)} − ${fmt(repay, 0)} = <b>${fmt(FCFE, 0)}</b>`,
          `CFO đã trừ lãi vay và thuế; không trừ cổ tức đã trả (${fmt(div, 0)}).`];
      } else {
        const dw = Math.round(LNTT * rnd.s(.05, .3, .05)), net = borrow - repay;
        FCFE = LNTT - tax + dep - dw - capex + net; ni = LNTT - tax;
        const neg = x => (x < 0 ? `(${fmt(-x, 0)})` : fmt(x, 0));
        rows = [['<b>I. Lưu chuyển tiền từ HĐKD</b>', ''], ['1. Lợi nhuận trước thuế', fmt(LNTT, 0)], ['2. Khấu hao TSCĐ', fmt(dep, 0)], ['3. Chi phí lãi vay', fmt(it, 0)], ['4. Thay đổi vốn lưu động (tăng phải thu, tồn kho…)', neg(-dw)], ['5. Thuế TNDN đã nộp', neg(-tax)],
          ['<b>II. Lưu chuyển tiền từ HĐ đầu tư</b>', ''], ['1. Tiền chi mua sắm TSCĐ (capex)', neg(-capex)], ['<b>III. Lưu chuyển tiền từ HĐ tài chính</b>', ''], ['1. Tiền vay thuần (vay mới − trả gốc)', neg(net)]];
        solF = [`LNST = ${fmt(LNTT, 0)} − ${fmt(tax, 0)} = ${fmt(ni, 0)}`,
          `FCFE = ${fmt(ni, 0)} + ${fmt(dep, 0)} − ${fmt(dw, 0)} − ${fmt(capex, 0)} ${net >= 0 ? '+' : '−'} ${fmt(Math.abs(net), 0)} = <b>${fmt(FCFE, 0)}</b>`,
          `Không cộng chi phí lãi vay (${fmt(it, 0)}) vào FCFE.`];
      }
      if (FCFE <= 0 || FCFE > LNTT) continue;
      const n = rnd.p([3, 3, 4, 5]), g1 = rnd.s(.06, .12, .01), useC = rnd.c(.6);
      let ke, keText, keLine = null;
      if (useC) { const c = capm(.11, .17); ke = c.ke; keText = c.text + '.'; keLine = c.line; }
      else { ke = rnd.s(.12, .16, .005); keText = `Tỷ suất sinh lời đòi hỏi của chủ sở hữu ${pc(ke, 1)}.`; }
      const g2 = rnd.s(.03, Math.min(.05, ke - .05), .005), m = multi(FCFE, g1, n, g2, ke, ke);
      const askPay = rnd.c(.5), ni1 = Math.round(ni * rnd.s(1.05, 1.3, .05)), pay = m.cfs[0] / ni1;
      if (askPay && (pay <= .3 || pay >= 1)) continue;
      const parts = [{ q: 'FCFE năm N', a: FCFE, u: unit }];
      if (useC) parts.push({ q: 'k<sub>e</sub>', a: ke, pct: 1 });
      parts.push({ q: 'Giá trị VCSH đầu năm N+1', a: m.V, u: unit });
      if (askPay) parts.push({ q: 'Tỷ lệ chi trả năm N+1', a: pay, pct: 1 });
      const sol = solF.concat(keLine ? [keLine] : [], multiSol(m, n, g2, ke, ke, 'FCFE', unit), askPay ? [`Tỷ lệ chi trả = FCFE<sub>N+1</sub>/LNST<sub>N+1</sub> = ${fmt(m.cfs[0], 4)}/${fmt(ni1, 0)} = <b>${pc(pay, 2)}</b>`] : []);
      return {
        text: `Báo cáo lưu chuyển tiền tệ (gián tiếp) năm N, đơn vị ${unit}:` + tbl(['Chỉ tiêu', 'Năm N'], rows) +
          `FCFE tăng ${pc(g1, 0)}/năm trong ${n} năm tới, sau đó tăng ổn định ${pc(g2, 1)}/năm. ${keText}` + (askPay ? ` Nếu năm N+1 dùng toàn bộ FCFE trả cổ tức, LNST N+1 dự kiến ${fmt(ni1, 0)} ${unit}: tính tỷ lệ chi trả.` : ''),
        parts, sol,
        tip: fmtA ? 'Đừng trừ cổ tức đã trả; nhớ cộng tiền thu thanh lý TSCĐ.' : 'LNTT đã trừ lãi vay → không cộng lại chi phí lãi vay.'
      };
    }
    return GEN.lctt.make();
  } },

  fcf: { name: 'Tính FCFE, FCFF từ số liệu', lesson: 'fcf', make() {
    const t = rnd.p([.2, .25]);
    if (rnd.c(.5)) {
      const NI = rnd.s(200, 2000, 10), dep = r10(NI * rnd.s(.2, .6, .05)), capex = r10(NI * rnd.s(.3, 1, .05)), dw = r10(NI * rnd.s(-.1, .3, .05));
      const nd = r10(NI * rnd.s(0, .5, .05)), rp = r10(NI * rnd.s(0, .4, .05)), it = r10(NI * rnd.s(.05, .3, .05));
      const FCFE = NI + dep - capex - dw - rp + nd, FCFF = FCFE + it * (1 - t) + rp - nd;
      return {
        text: `Năm hiện tại (trđ): LNST ${fmt(NI, 0)}; khấu hao ${fmt(dep, 0)}; chi đầu tư TSCĐ ${fmt(capex, 0)}; vốn lưu động ${dw >= 0 ? 'tăng' : 'giảm'} ${fmt(Math.abs(dw), 0)}; vay mới ${fmt(nd, 0)}; trả nợ gốc ${fmt(rp, 0)}; lãi vay ${fmt(it, 0)}; thuế suất ${pc(t, 0)}. Tính FCFE và FCFF.`,
        parts: [{ q: 'FCFE', a: FCFE, u: 'trđ' }, { q: 'FCFF', a: FCFF, u: 'trđ' }],
        sol: [`FCFE = ${fmt(NI, 0)} + ${fmt(dep, 0)} − ${fmt(capex, 0)} ${dw >= 0 ? '−' : '+'} ${fmt(Math.abs(dw), 0)} − ${fmt(rp, 0)} + ${fmt(nd, 0)} = <b>${fmt(FCFE)}</b>`,
          `FCFF = FCFE + lãi vay × (1 − t) + trả gốc − vay mới = ${fmt(FCFE)} + ${fmt(it, 0)} × ${fmt(1 - t)} + ${fmt(rp, 0)} − ${fmt(nd, 0)} = <b>${fmt(FCFF)}</b>`],
        tip: dw < 0 ? 'VLĐ giảm → cộng vào dòng tiền.' : 'Tăng VLĐ thì trừ; khấu hao thì cộng.'
      };
    }
    for (let k = 0; k < 50; k++) {
      const R = rnd.s(5000, 20000, 500), vc = rnd.s(.5, .7, .05), fc = r10(R * rnd.s(.05, .1, .01)), dep = r10(R * rnd.s(.05, .12, .01)), it = r10(R * rnd.s(.02, .05, .01));
      const EBIT = R * (1 - vc) - fc - dep, EBT = EBIT - it; if (EBT <= 0) continue;
      const NI = EBT * (1 - t), capex = r10(dep * rnd.s(.6, 1.5, .1)), dw = r10(R * rnd.s(.005, .03, .005)), nd = r10(R * rnd.s(0, .08, .01)), rp = r10(R * rnd.s(0, .06, .01));
      const FCFF = EBIT * (1 - t) + dep - capex - dw, FCFE = NI + dep - capex - dw - rp + nd;
      return {
        text: `Năm hiện tại (trđ): doanh thu ${fmt(R, 0)}; chi phí biến đổi ${pc(vc, 0)} doanh thu; chi phí cố định (chưa gồm khấu hao, lãi vay) ${fmt(fc, 0)}; khấu hao ${fmt(dep, 0)}; lãi vay ${fmt(it, 0)}; thuế suất ${pc(t, 0)}. Mua TSCĐ ${fmt(capex, 0)}; bổ sung VLĐ ${fmt(dw, 0)}; vay mới ${fmt(nd, 0)}; trả nợ gốc ${fmt(rp, 0)}. Tính FCFF và FCFE.`,
        parts: [{ q: 'FCFF', a: FCFF, u: 'trđ' }, { q: 'FCFE', a: FCFE, u: 'trđ' }],
        sol: [`EBIT = ${fmt(R, 0)} × ${fmt(1 - vc)} − ${fmt(fc, 0)} − ${fmt(dep, 0)} = ${fmt(EBIT)}; LNTT = ${fmt(EBT)}; LNST = ${fmt(NI)}`,
          `FCFF = ${fmt(EBIT)} × ${fmt(1 - t)} + ${fmt(dep, 0)} − ${fmt(capex, 0)} − ${fmt(dw, 0)} = <b>${fmt(FCFF)}</b>`,
          `FCFE = ${fmt(NI)} + ${fmt(dep, 0)} − ${fmt(capex, 0)} − ${fmt(dw, 0)} − ${fmt(rp, 0)} + ${fmt(nd, 0)} = <b>${fmt(FCFE)}</b>`,
          `Kiểm tra: FCFE + ${fmt(it, 0)} × ${fmt(1 - t)} + ${fmt(rp, 0)} − ${fmt(nd, 0)} = ${fmt(FCFE + it * (1 - t) + rp - nd)} ✓`],
        tip: 'FCFF tính từ EBIT, không trừ lãi vay.'
      };
    }
    return GEN.fcf.make();
  } },

  dcf: { name: 'Chiết khấu FCFE / FCFF', lesson: 'dcf', make() {
    const v = rnd.p(['fem', 'fem', 'fem', 'ffs', 'ffs', 'fes', 'ffm']);
    if (v === 'fem') {
      const F0 = rnd.s(10, 200, 1), n = rnd.p([3, 3, 4, 5]), g1 = rnd.s(.05, .12, .01), c = capm(.11, .17);
      const g2 = rnd.s(.03, Math.min(.05, c.ke - .05), .005), m = multi(F0, g1, n, g2, c.ke, c.ke);
      return {
        text: `FCFE năm hiện tại ${fmt(F0, 0)} tỷ đồng, dự kiến tăng ${pc(g1, 0)}/năm trong ${n} năm tới, sau đó tăng ổn định ${pc(g2, 1)}/năm. ${c.text}. Tính k<sub>e</sub> và giá trị VCSH.`,
        parts: [{ q: 'k<sub>e</sub>', a: c.ke, pct: 1 }, { q: 'Giá trị VCSH', a: m.V, u: 'tỷ' }],
        sol: [c.line].concat(multiSol(m, n, g2, c.ke, c.ke, 'FCFE', 'tỷ')),
        tip: 'Dạng Câu 3 đề 2025: FCFE chiết khấu bằng k<sub>e</sub>.'
      };
    }
    if (v === 'ffs') {
      const c = capm(.12, .19), kd = rnd.s(.08, .13, .005), t = rnd.p([.2, .25]), E = rnd.i(15, 60), D = rnd.i(5, 30), V = E + D;
      const w = E / V * c.ke + D / V * kd * (1 - t), g = rnd.s(.03, Math.min(.07, w - .04), .005), y0 = rnd.c(.5);
      const Fv = Math.max(.1, Math.round(V * (w - g) * rnd.s(.8, 1.3, .05) / (y0 ? 1 + g : 1) * 10) / 10), F1 = y0 ? Fv * (1 + g) : Fv;
      const VF = F1 / (w - g);
      return {
        text: `FCFF ${y0 ? 'năm vừa qua' : 'dự kiến năm tới'} ${fmt(Fv, 1)} tỷ đồng, tăng ổn định ${pc(g, 1)}/năm. ${c.text}. Lãi vay ${pc(kd, 1)}, thuế suất ${pc(t, 0)}. Giá trị thị trường vốn cổ phần ${E} tỷ, nợ ${D} tỷ. Tính WACC, giá trị DN và giá trị VCSH.`,
        parts: [{ q: 'WACC', a: w, pct: 1 }, { q: 'Giá trị DN', a: VF, u: 'tỷ' }, { q: 'Giá trị VCSH', a: VF - D, u: 'tỷ' }],
        sol: [c.line, `WACC = ${E}/${V} × ${pc(c.ke, 3)} + ${D}/${V} × ${pc(kd, 1)} × ${fmt(1 - t)} = <b>${pc(w, 3)}</b>`,
          y0 ? `FCFF<sub>1</sub> = ${fmt(Fv, 1)} × ${fmt(1 + g, 3)} = ${fmt(F1, 4)}` : `FCFF<sub>1</sub> = ${fmt(Fv, 1)}`,
          `V<sub>DN</sub> = ${F(fmt(F1, 4), `${pc(w, 3)} − ${pc(g, 1)}`)} = <b>${fmt(VF)} tỷ</b>`, `VCSH = ${fmt(VF)} − ${D} = <b>${fmt(VF - D)} tỷ</b>`],
        tip: y0 ? '“Năm vừa qua” → nhân (1 + g) trước khi chia.' : 'Đề cho năm tới → dùng luôn.'
      };
    }
    if (v === 'fes') {
      const c = capm(.11, .17), g = rnd.s(.03, Math.min(.07, c.ke - .04), .005), y0 = rnd.c(.5), Fv = rnd.s(1, 8, .1), F1 = y0 ? Fv * (1 + g) : Fv, VE = F1 / (c.ke - g);
      return {
        text: `FCFE ${y0 ? 'năm hiện tại' : 'dự kiến năm tới'} ${fmt(Fv, 1)} tỷ đồng, tăng ổn định ${pc(g, 1)}/năm. ${c.text}. Giá trị VCSH?`,
        parts: [{ q: 'Giá trị VCSH', a: VE, u: 'tỷ' }],
        sol: [c.line, y0 ? `FCFE<sub>1</sub> = ${fmt(Fv, 1)} × ${fmt(1 + g, 3)} = ${fmt(F1, 4)}` : `FCFE<sub>1</sub> = ${fmt(Fv, 1)}`, `V = ${F(fmt(F1, 4), `${pc(c.ke, 3)} − ${pc(g, 1)}`)} = <b>${fmt(VE)} tỷ</b>`],
        tip: 'FCFE ↔ k<sub>e</sub>.'
      };
    }
    const F0 = rnd.s(1, 6, .1), n = rnd.p([3, 4, 5]), g1 = rnd.s(.05, .12, .01), w = rnd.s(.10, .15, .005), g2 = rnd.s(.02, Math.min(.05, w - .05), .005);
    const m = multi(F0, g1, n, g2, w, w), D = Math.max(1, Math.round(m.V * rnd.s(.2, .6, .05)));
    return {
      text: `FCFF năm hiện tại ${fmt(F0, 1)} tỷ đồng, tăng ${pc(g1, 0)}/năm trong ${n} năm tới, sau đó ${pc(g2, 1)}/năm. WACC = ${pc(w, 1)}. Nợ ${D} tỷ. Giá trị DN và giá trị VCSH?`,
      parts: [{ q: 'Giá trị DN', a: m.V, u: 'tỷ' }, { q: 'Giá trị VCSH', a: m.V - D, u: 'tỷ' }],
      sol: multiSol(m, n, g2, w, w, 'FCFF', 'tỷ').concat([`VCSH = ${fmt(m.V)} − ${D} = <b>${fmt(m.V - D)} tỷ</b>`]),
      tip: 'FCFF ↔ WACC, rồi trừ nợ.'
    };
  } },

  composite: { name: 'Bài tổng hợp: BV, EPS, DDM, P/E, P/B', lesson: 'tonghop', make() {
    const Nc = rnd.p([500000, 1000000, 2000000]), Np = Nc * rnd.p([.05, .1]), rp = rnd.p([.09, .1, .12]);
    const Pv = Np * 10000 / 1e6, Dp = Pv * rp, Eq = r10(rnd.s(12000, 40000, 500) * Nc / 1e6 + Pv), t = rnd.p([.2, .25]);
    const EBT = r10((rnd.s(3000, 9000, 100) * Nc / 1e6 + Dp) / (1 - t)), NI = EBT * (1 - t);
    const Dc = r10((NI - Dp) * rnd.s(.35, .6, .05)), Dtot = Dc + Dp, D0 = Dc * 1e6 / Nc;
    const n = rnd.p([2, 3, 3]), g1 = rnd.s(.04, .08, .01), g2 = rnd.s(.02, .04, .01), ke = rnd.s(g2 + .06, .13, .01), kp = rnd.s(.08, .11, .01);
    const m = multi(D0, g1, n, g2, ke, ke), Vc = m.V * Nc / 1e6, Vp = Dp / kp;
    const EPS = (NI - Dp) * 1e6 / Nc, BV = (Eq - Pv) * 1e6 / Nc, price = Math.round(BV * rnd.s(1.1, 2.2, .1) / 100) * 100, pe = rnd.s(5, 10, .5), pb = rnd.s(.9, 2, .1);
    return {
      text: `CTCP Z: ${fmt(Nc, 0)} CP thường (CP quỹ 0); ${fmt(Np, 0)} CP ưu đãi mệnh giá 10.000 đ, cổ tức ${pc(rp, 0)}/năm (đã trả đủ các năm trước). VCSH ngày 31/12/N: ${fmt(Eq, 0)} trđ. LNTT ${fmt(EBT, 0)} trđ, thuế ${pc(t, 0)}. Năm N đã trả ${fmt(Dtot)} trđ cổ tức tiền mặt cho cả hai loại CP. Giá đóng cửa ${fmt(price, 0)} đ. Cổ tức CP thường tăng ${pc(g1, 0)}/năm trong ${n} năm, sau đó ${pc(g2, 0)}/năm; k<sub>e</sub> = ${pc(ke, 0)}, k<sub>p</sub> = ${pc(kp, 0)}. P/E so sánh ${fmt(pe, 1)}; P/B ngành ${fmt(pb, 1)}.`,
      parts: [{ q: 'BV 1 CP thường', a: BV, u: 'đ' }, { q: 'EPS', a: EPS, u: 'đ' }, { q: 'VCSH thường (DDM)', a: Vc, u: 'trđ' }, { q: 'Toàn bộ VCSH (DDM)', a: Vc + Vp, u: 'trđ' }, { q: 'VCSH thường theo P/E', a: pe * EPS * Nc / 1e6, u: 'trđ' }, { q: 'VCSH thường theo P/B', a: pb * BV * Nc / 1e6, u: 'trđ' }],
      sol: [`Vốn ưu đãi = ${fmt(Pv)} trđ; cổ tức ưu đãi = ${fmt(Dp)} trđ.`, `BV = (${fmt(Eq, 0)} − ${fmt(Pv)})/${fmt(Nc, 0)} × 10<sup>6</sup> = <b>${fmt(BV)} đ</b>`,
        `LNST = ${fmt(NI)}; EPS = (${fmt(NI)} − ${fmt(Dp)})/${fmt(Nc, 0)} × 10<sup>6</sup> = <b>${fmt(EPS)} đ</b>; P/E công ty = ${fmt(price / EPS)}`,
        `Cổ tức thường D<sub>0</sub> = ${fmt(Dtot)} − ${fmt(Dp)} = ${fmt(Dc)} trđ = ${fmt(D0)} đ/CP`].concat(multiSol(m, n, g2, ke, ke, 'D', 'đ/CP'), [
        `VCSH thường = ${fmt(m.V)} × ${fmt(Nc, 0)}/10<sup>6</sup> = <b>${fmt(Vc)} trđ</b>`, `CP ưu đãi = ${fmt(Dp)}/${pc(kp, 0)} = ${fmt(Vp)} → toàn bộ VCSH = <b>${fmt(Vc + Vp)} trđ</b>`,
        `Theo P/E: ${fmt(pe, 1)} × ${fmt(EPS)} = ${fmt(pe * EPS)} đ/CP → <b>${fmt(pe * EPS * Nc / 1e6)} trđ</b>`, `P/B công ty = ${fmt(price / BV)}; theo P/B: ${fmt(pb, 1)} × ${fmt(BV)} = ${fmt(pb * BV)} đ/CP → <b>${fmt(pb * BV * Nc / 1e6)} trđ</b>`,
        `Nhận xét: so ${fmt(m.V, 0)} (DDM), ${fmt(pe * EPS, 0)} (P/E), ${fmt(pb * BV, 0)} (P/B) với giá ${fmt(price, 0)} đ/CP rồi kết luận.`]),
      tip: 'Tách CP thường và CP ưu đãi ở mọi ý.'
    };
  } },

  anc: { name: 'Tài sản thuần ANC', lesson: 'anc', make() {
    const TS = rnd.s(2000, 9000, 100), byRatio = rnd.c(.4), ratio = rnd.s(.3, .6, .05), No0 = byRatio ? TS * ratio : r10(TS * rnd.s(.3, .6, .05));
    const pool = rnd.shuffle(['pt0', 'ptd', 'ptx', 'htk', 'htk2', 'tscd', 'thue', 'chothue', 'ck', 'nt', 'ld', 'pm', 'nokp']);
    const want = rnd.i(5, 7), items = [];
    let dTS = 0, dNo = 0; const lines = [];
    const add = (txt, d, isNo, how) => { items.push(txt); if (isNo) dNo += d; else dTS += d; lines.push(`${how} → ${isNo ? 'nợ ' : ''}<b>${sg(d)}</b>`); };
    let usedRecv = false;
    for (const k of pool) {
      if (items.length >= want) break;
      if ((k === 'pt0' || k === 'ptd' || k === 'ptx') && usedRecv && rnd.c(.6)) continue;
      const S = TS / 2500;
      if (k === 'pt0') { const X = r10(rnd.s(40, 250, 10) * S); usedRecv = true; add(`Khoản phải thu ${fmt(X, 0)} đã quá hạn nhiều năm, khả năng thu hồi 0%.`, -X, false, `Phải thu không thu hồi được: −${fmt(X, 0)}`); }
      if (k === 'ptd') { const X = r10(rnd.s(50, 300, 10) * S), p = rnd.p([.2, .3, .4, .5]); usedRecv = true; add(`Nợ khó đòi ${fmt(X, 0)}, công ty mua bán nợ đồng ý mua với giá ${pc(p, 0)}.`, -X * (1 - p), false, `Nợ khó đòi: −${fmt(X, 0)} × ${pc(1 - p, 0)}`); }
      if (k === 'ptx') { const X = r10(rnd.s(50, 250, 10) * S), p = rnd.p([.6, .7, .8]); usedRecv = true; add(`Khoản phải thu ${fmt(X, 0)} chỉ thu được ${pc(p, 0)}.`, -X * (1 - p), false, `Phải thu: −${fmt(X, 0)} × ${pc(1 - p, 0)}`); }
      if (k === 'htk') { const X = r10(rnd.s(20, 150, 10) * S); add(`Hàng tồn kho kém phẩm chất, đánh giá lại giảm ${fmt(X, 0)}.`, -X, false, `Hàng tồn kho: −${fmt(X, 0)}`); }
      if (k === 'htk2') { const X = r10(rnd.s(20, 150, 10) * S); add(`Một loại hàng hóa tồn kho tăng giá ${fmt(X, 0)}.`, X, false, `Hàng tồn kho tăng giá: +${fmt(X, 0)}`); }
      if (k === 'tscd') { const A = r10(TS * rnd.s(.3, .5, .05)), B = r10(A * rnd.s(.85, 1.3, .05)); if (A === B) continue; add(`TSCĐ hữu hình trên sổ sách ${fmt(A, 0)}, giá thị trường ${fmt(B, 0)}.`, B - A, false, `TSCĐ: ${fmt(B, 0)} − ${fmt(A, 0)}`); }
      if (k === 'thue') { const n = rnd.i(4, 10), a = r5(rnd.s(20, 150, 5) * S), b = a + r5(rnd.s(5, 40, 5) * S), i = rnd.p([.08, .1, .12, .15]); const adv = (b - a) * PVIFA(i, n); add(`DN đang thuê một TSCĐ, còn ${n} năm, trả ${fmt(a, 0)}/năm; thuê tài sản tương tự hiện nay ${fmt(b, 0)}/năm; lãi suất chiết khấu ${pc(i, 0)}.`, adv, false, `Lợi thế quyền thuê = (${fmt(b, 0)} − ${fmt(a, 0)}) × PVIFA(${pc(i, 0)}, ${n}) = ${fmt(b - a, 0)} × ${fmt(PVIFA(i, n), 4)}`); }
      if (k === 'chothue') { const n = rnd.i(5, 20), c = r5(rnd.s(10, 60, 5) * S), i = rnd.p([.08, .1, .12]), pv = c * PVIFA(i, n), Sb = r10(pv * rnd.s(.7, 1.6, .1)); add(`DN cho thuê một tài sản: bên thuê còn trả dần ${n} năm, mỗi năm ${fmt(c, 0)}; giá trị còn lại của tài sản cho thuê trên sổ sách ${fmt(Sb, 0)}; lãi suất ${pc(i, 0)}.`, pv - Sb, false, `TS cho thuê = ${fmt(c, 0)} × PVIFA(${pc(i, 0)}, ${n}) = ${fmt(pv)} thay cho ${fmt(Sb, 0)}`); }
      if (k === 'ck') { const N = rnd.p([2000, 3000, 5000, 10000, 20000]), Pb = rnd.s(10000, 60000, 1000), Pm = rnd.s(8000, 90000, 1000); if (Pb === Pm) continue; const Sb = N * Pb / 1e6, Vm = N * Pm / 1e6; add(`${fmt(N, 0)} cổ phiếu công ty B, giá trị sổ sách ${fmt(Sb)}; giá thị trường ${fmt(Pm, 0)} đ/CP.`, Vm - Sb, false, `Chứng khoán: ${fmt(N, 0)} × ${fmt(Pm, 0)} = ${fmt(Vm)} so với ${fmt(Sb)}`); }
      if (k === 'nt') { const X = rnd.p([10000, 20000, 50000]), ex = rnd.s(23500, 26000, 100), Sb = r10(X * rnd.s(23000, 25500, 500) / 1e6); add(`${fmt(X, 0)} USD tiền gửi, sổ sách ${fmt(Sb, 0)}; tỷ giá hiện hành ${fmt(ex, 0)} đ/USD.`, X * ex / 1e6 - Sb, false, `Ngoại tệ: ${fmt(X, 0)} × ${fmt(ex, 0)} = ${fmt(X * ex / 1e6)} so với ${fmt(Sb, 0)}`); }
      if (k === 'ld') { const X = r10(rnd.s(20, 100, 10) * S), up = rnd.c(.7); add(`Vốn góp liên doanh đánh giá lại ${up ? 'tăng' : 'giảm'} ${fmt(X, 0)}.`, up ? X : -X, false, `Vốn góp liên doanh: ${up ? '+' : '−'}${fmt(X, 0)}`); }
      if (k === 'pm') { const X = r10(rnd.s(30, 200, 10) * S); add(`Phần mềm quản lý (TS vô hình) còn lại ${fmt(X, 0)} trên sổ sách, đã lạc hậu, giá trị sử dụng và thanh lý bằng 0.`, -X, false, `TS vô hình lạc hậu: −${fmt(X, 0)}`); }
      if (k === 'nokp') { const X = r10(rnd.s(30, 150, 10) * S); add(`Có đủ hồ sơ chứng minh khoản phải trả ${fmt(X, 0)} không phải thanh toán nữa.`, -X, true, `Khoản không phải trả: giảm nợ ${fmt(X, 0)}`); }
    }
    const TS1 = TS + dTS, No1 = No0 + dNo, ANC = TS1 - No1;
    return {
      text: `Tổng tài sản sổ sách ${fmt(TS, 0)} trđ; ${byRatio ? `tỷ lệ Nợ/Tổng nguồn vốn ${pc(ratio, 0)}` : `nợ phải trả ${fmt(No0, 0)} trđ`}. Đánh giá lại (trđ):<ol class="items">${items.map(x => `<li>${x}</li>`).join('')}</ol>Tính tổng tài sản đánh giá lại và giá trị tài sản thuần.`,
      parts: [{ q: 'Tổng TS đánh giá lại', a: TS1, u: 'trđ' }, { q: 'ANC', a: ANC, u: 'trđ' }],
      sol: (byRatio ? [`Nợ = ${pc(ratio, 0)} × ${fmt(TS, 0)} = ${fmt(No0)}`] : []).concat(lines.map((l, i) => `(${i + 1}) ${l}`), [
        `TS đánh giá lại = ${fmt(TS, 0)} ${sg(dTS)} = <b>${fmt(TS1)}</b>`, `Nợ = ${fmt(No0)}${dNo ? ' ' + sg(dNo) : ''} = ${fmt(No1)}`, `ANC = ${fmt(TS1)} − ${fmt(No1)} = <b>${fmt(ANC)} trđ</b>`]),
      tip: 'Khoản không phải trả giảm NỢ; phải thu bán p% thì giảm (1 − p).'
    };
  } },

  nd59: { name: 'Lợi thế kinh doanh NĐ59', lesson: 'nd59', make() {
    const ANC = rnd.s(5000, 40000, 500), base = ANC * rnd.s(.75, .95, .05);
    const Es = [r10(base), r10(base * rnd.s(1.02, 1.08, .01)), 0]; Es[2] = r10(Es[1] * rnd.s(1.02, 1.08, .01));
    const roes = [0, 1, 2].map(() => rnd.s(.10, .22, .005)), NIs = Es.map((e, i) => r10(e * roes[i]));
    const R = sum(NIs.map((x, i) => x / Es[i])) / 3, zero = rnd.c(.12);
    const norm = zero ? Math.ceil((R + .005) * 200) / 200 : Math.max(.06, Math.floor((R - rnd.s(.01, .05, .005)) * 200) / 200);
    const GW = Math.max(0, ANC * (R - norm));
    return {
      text: `DN cổ phần hóa có giá trị tài sản thuần ${fmt(ANC, 0)} trđ. LNST 3 năm gần nhất: ${NIs.map(x => fmt(x, 0)).join('; ')}; VCSH bình quân: ${Es.map(x => fmt(x, 0)).join('; ')}. ROE bình thường của ngành ${pc(norm, 1)}. Tính ROE bình quân, lợi thế kinh doanh và giá trị DN.`,
      parts: [{ q: 'ROE bình quân', a: R, pct: 1 }, { q: 'Lợi thế kinh doanh', a: GW, u: 'trđ' }, { q: 'Giá trị DN', a: ANC + GW, u: 'trđ' }],
      sol: [`ROE từng năm: ${NIs.map((x, i) => `${fmt(x, 0)}/${fmt(Es[i], 0)} = ${pc(x / Es[i], 3)}`).join('; ')}`, `ROE bình quân = trung bình cộng = <b>${pc(R, 3)}</b>`,
        zero ? `ROE bình quân ≤ ROE ngành ${pc(norm, 1)} → không có lợi thế kinh doanh: <b>GW = 0</b>` : `GW = ${fmt(ANC, 0)} × (${pc(R, 3)} − ${pc(norm, 1)}) = <b>${fmt(GW)}</b>`,
        `Giá trị DN = ${fmt(ANC, 0)} + ${fmt(GW)} = <b>${fmt(ANC + GW)} trđ</b>`],
      tip: 'ROE bình quân là trung bình cộng 3 tỷ lệ.'
    };
  } },

  tvm: { name: 'Giá trị tiền tệ theo thời gian', lesson: 'tvm', make() {
    const v = rnd.p(['choose', 'choose', 'loan', 'ear', 'fvdue', 'maxp']);
    if (v === 'choose') {
      for (let k = 0; k < 50; k++) {
        const r = rnd.s(.08, .12, .01), P1 = rnd.s(100, 900, 10), ship1 = r5(P1 * rnd.s(.03, .08, .01));
        const P2 = r10(P1 * rnd.s(1.05, 1.15, .01)), up2 = rnd.p([.3, .4, .5]), n2 = rnd.p([1, 2, 3]);
        const P3 = r10(P1 * rnd.s(1.02, 1.1, .01)), a3 = rnd.p([.2, .3]), b3 = rnd.p([.3, .4]), ship3 = r5(P1 * rnd.s(.03, .1, .01));
        const pv1 = P1 + ship1, A2 = P2 * (1 - up2) / n2, pv2 = P2 * up2 + A2 * PVIFA(r, n2);
        const c3 = 1 - a3 - b3, pv3 = ship3 + P3 * a3 + P3 * b3 / (1 + r) + P3 * c3 / Math.pow(1 + r, 2);
        const pvs = [pv1, pv2, pv3], best = pvs.indexOf(Math.min(...pvs)); const srt = pvs.slice().sort((a, b) => a - b); if (srt[1] - srt[0] < 1) continue;
        return {
          text: `Lãi suất ${pc(r, 0)}/năm. Ba phương án mua thiết bị (trđ): (1) giá ${fmt(P1, 0)}, chi phí vận chuyển ${fmt(ship1, 0)}, trả ngay; (2) giá ${fmt(P2, 0)} (bên bán chở), trả ngay ${pc(up2, 0)}, phần còn lại trả đều cuối mỗi năm trong ${n2} năm; (3) giá ${fmt(P3, 0)}, tự vận chuyển hết ${fmt(ship3, 0)} (trả ngay), trả ngay ${pc(a3, 0)}, cuối năm 1 trả ${pc(b3, 0)}, cuối năm 2 trả nốt. Tính PV từng phương án và chọn.`,
          parts: [{ q: 'PV phương án 1', a: pv1, u: 'trđ' }, { q: 'PV phương án 2', a: pv2, u: 'trđ' }, { q: 'PV phương án 3', a: pv3, u: 'trđ' }],
          sol: [`PA1 = ${fmt(P1, 0)} + ${fmt(ship1, 0)} = <b>${fmt(pv1)}</b>`, `PA2 = ${fmt(P2 * up2)} + ${fmt(A2)} × PVIFA(${pc(r, 0)}, ${n2}) = ${fmt(P2 * up2)} + ${fmt(A2)} × ${fmt(PVIFA(r, n2), 4)} = <b>${fmt(pv2)}</b>`,
            `PA3 = ${fmt(ship3, 0)} + ${fmt(P3 * a3)} + ${fmt(P3 * b3)}/${fmt(1 + r)} + ${fmt(P3 * c3)}/${fmt(1 + r)}<sup>2</sup> = <b>${fmt(pv3)}</b>`, `Chọn <b>phương án ${best + 1}</b> (PV chi phí nhỏ nhất).`],
          tip: 'Nhớ cộng chi phí vận chuyển trả ngay.'
        };
      }
    }
    if (v === 'loan') {
      const P = rnd.s(100, 1000, 50), r = rnd.s(.08, .14, .01), n = rnd.i(3, 10), A = P / PVIFA(r, n);
      return {
        text: `Vay ${fmt(P, 0)} trđ, lãi suất ${pc(r, 0)}/năm, trả đều cuối mỗi năm trong ${n} năm. Số tiền trả mỗi năm? Năm đầu trả bao nhiêu nợ gốc?`,
        parts: [{ q: 'Số tiền mỗi năm', a: A, u: 'trđ' }, { q: 'Gốc năm 1', a: A - P * r, u: 'trđ' }],
        sol: [`PVIFA(${pc(r, 0)}, ${n}) = ${fmt(PVIFA(r, n), 4)}`, `A = ${fmt(P, 0)}/${fmt(PVIFA(r, n), 4)} = <b>${fmt(A)}</b>`, `Năm 1: lãi = ${fmt(P, 0)} × ${pc(r, 0)} = ${fmt(P * r)} → gốc = <b>${fmt(A - P * r)}</b>`],
        tip: 'Gốc năm 1 = số tiền trả − lãi tính trên dư nợ đầu năm.'
      };
    }
    if (v === 'ear') {
      const m = rnd.p([2, 4, 12]), rB = rnd.s(.06, .12, .005), ear = Math.pow(1 + rB / m, m) - 1, rA = +(ear + rnd.p([-1, 1]) * rnd.s(.001, .004, .001)).toFixed(4);
      return {
        text: `Ngân hàng A: ${pc(rA, 2)}/năm, ghép lãi theo năm. Ngân hàng B: ${pc(rB, 1)}/năm, ghép lãi ${m === 2 ? '6 tháng/lần' : m === 4 ? 'theo quý' : 'theo tháng'}. Lãi suất thực của B? Gửi đâu lợi hơn?`,
        parts: [{ q: 'Lãi suất thực năm của B', a: ear, pct: 1 }],
        sol: [`r<sub>thực</sub> = (1 + ${pc(rB, 1)}/${m})<sup>${m}</sup> − 1 = <b>${pc(ear, 3)}</b>`, `${ear > rA ? `> ${pc(rA, 2)} → gửi <b>B</b>` : `< ${pc(rA, 2)} → gửi <b>A</b>`}.`],
        tip: 'So sánh lãi suất thực, không so lãi danh nghĩa.'
      };
    }
    if (v === 'fvdue') {
      const A = rnd.s(5, 50, 1), r = rnd.s(.05, .09, .005), n = rnd.i(5, 20), fv = A * (Math.pow(1 + r, n) - 1) / r * (1 + r);
      return {
        text: `Gửi đều ${fmt(A, 0)} trđ vào đầu mỗi năm, ${n} lần liên tiếp (lần đầu gửi ngay hôm nay), lãi ${pc(r, 1)}/năm, không rút lãi. Số tiền có được cuối năm thứ ${n}?`,
        parts: [{ q: 'FV', a: fv, u: 'trđ' }],
        sol: [`FV niên kim đầu kỳ = A × ${F('(1 + r)<sup>n</sup> − 1', 'r')} × (1 + r)`, `= ${fmt(A, 0)} × ${fmt((Math.pow(1 + r, n) - 1) / r, 4)} × ${fmt(1 + r, 3)} = <b>${fmt(fv)}</b>`],
        tip: 'Gửi đầu kỳ → nhân thêm (1 + r).'
      };
    }
    const C = rnd.s(50, 300, 10), n = rnd.i(3, 8), S = rnd.s(0, 50, 5), r = rnd.s(.05, .12, .01), pv = C * PVIFA(r, n) + S / Math.pow(1 + r, n);
    return {
      text: `Một tài sản cho thu về ${fmt(C, 0)} trđ cuối mỗi năm trong ${n} năm, cuối năm ${n} thanh lý được ${fmt(S, 0)} trđ. Lãi suất ${pc(r, 0)}. Giá tối đa nên trả?`,
      parts: [{ q: 'Giá tối đa', a: pv, u: 'trđ' }],
      sol: [`PV = ${fmt(C, 0)} × PVIFA(${pc(r, 0)}, ${n}) + ${fmt(S, 0)}/${fmt(1 + r)}<sup>${n}</sup> = ${fmt(C, 0)} × ${fmt(PVIFA(r, n), 4)} + ${fmt(S / Math.pow(1 + r, n))} = <b>${fmt(pv)}</b>`],
      tip: 'Giống Bài 2 Ch2.'
    };
  } },

  wacc: { name: 'Chi phí từng nguồn vốn + WACC', lesson: 'wacc', make() {
    const wd = rnd.s(.2, .4, .05), wp = rnd.s(.1, .2, .05), we = +(1 - wd - wp).toFixed(4), t = rnd.p([.2, .25]);
    const total = rnd.s(5000, 20000, 1000), Dt = total * wd, L1 = r10(Dt * rnd.s(.3, .6, .1)), L2 = Dt - L1, r1 = rnd.s(.08, .11, .005), r2 = rnd.s(.1, .13, .005);
    const kd = (L1 * r1 + L2 * r2) / Dt, kdt = kd * (1 - t);
    const Pp = rnd.s(80000, 120000, 1000), fl = rnd.s(2000, 6000, 500), Dpp = Math.round((Pp - fl) * rnd.s(.09, .13, .005) / 50) * 50, kp = Dpp / (Pp - fl);
    const D0 = rnd.s(2000, 5000, 100), P0 = rnd.s(40000, 90000, 1000), g = rnd.s(.04, .09, .005), ke = D0 * (1 + g) / P0 + g, w = wd * kdt + wp * kp + we * ke;
    return {
      text: `Tổng vốn ${fmt(total, 0)} trđ: vay ${pc(wd, 0)}, CP ưu đãi ${pc(wp, 0)}, CP thường ${pc(we, 0)}. Vay ngân hàng A ${fmt(L1, 0)} trđ lãi ${pc(r1, 1)}, ngân hàng B phần còn lại lãi ${pc(r2, 1)}. CP ưu đãi phát hành ${fmt(Pp, 0)} đ, cổ tức ${fmt(Dpp, 0)} đ, phí phát hành ${fmt(fl, 0)} đ/CP. Năm trước trả cổ tức thường ${fmt(D0, 0)} đ/CP, giá ${fmt(P0, 0)} đ, g = ${pc(g, 1)}. Thuế ${pc(t, 0)}. Tính chi phí từng nguồn và WACC.`,
      parts: [{ q: 'k<sub>d</sub> sau thuế', a: kdt, pct: 1 }, { q: 'k<sub>p</sub>', a: kp, pct: 1 }, { q: 'k<sub>e</sub>', a: ke, pct: 1 }, { q: 'WACC', a: w, pct: 1 }],
      sol: [`Tổng nợ = ${fmt(Dt)}; B = ${fmt(L2)}. k<sub>d</sub> = (${fmt(L1, 0)} × ${pc(r1, 1)} + ${fmt(L2)} × ${pc(r2, 1)})/${fmt(Dt)} = ${pc(kd, 3)} → sau thuế <b>${pc(kdt, 3)}</b>` + sw('Lãi suất bình quân của 2 khoản vay, tính theo số tiền vay; rồi nhân (1 − t) vì lãi vay được trừ khi tính thuế.'),
        `k<sub>p</sub> = ${F(fmt(Dpp, 0), `${fmt(Pp, 0)} − ${fmt(fl, 0)}`)} = <b>${pc(kp, 3)}</b>` + sw('Cổ tức ưu đãi cố định chia cho số tiền DN thực thu khi phát hành (giá trừ phí). Không nhân (1 − t).'),
        `k<sub>e</sub> = ${F(`${fmt(D0, 0)} × ${fmt(1 + g, 3)}`, fmt(P0, 0))} + ${pc(g, 1)} = <b>${pc(ke, 3)}</b>` + sw('Theo Gordon: cổ đông đòi tỷ suất cổ tức năm tới D<sub>1</sub>/P<sub>0</sub> cộng tốc độ tăng g; D<sub>1</sub> = D<sub>0</sub> × (1 + g) vì đề cho cổ tức năm trước.'),
        `WACC = ${pc(wd, 0)} × ${pc(kdt, 3)} + ${pc(wp, 0)} × ${pc(kp, 3)} + ${pc(we, 0)} × ${pc(ke, 3)} = <b>${pc(w, 3)}</b>` + sw('Trung bình có trọng số chi phí của 3 nguồn vốn theo tỷ trọng đề cho.')],
      tip: 'Chỉ chi phí nợ vay nhân (1 − t).'
    };
  } },

  risk: { name: 'Lợi nhuận kỳ vọng, rủi ro', lesson: 'risk', make() {
    const sets = [[.2, .5, .3], [.25, .5, .25], [.3, .4, .3], [.1, .3, .4, .2], [.2, .3, .3, .2]];
    const mk = () => { const p = rnd.p(sets); const R = p.map(() => rnd.s(-.05, .3, .01)).sort((a, b) => a - b); const E = sum(p.map((x, i) => x * R[i])); const sd = Math.sqrt(sum(p.map((x, i) => x * Math.pow(R[i] - E, 2)))); return { p, R, E, sd }; };
    let X = mk(), Y = mk(); let k = 0; while ((X.E <= 0.005 || Y.E <= 0.005) && k++ < 30) { X = mk(); Y = mk(); }
    const row = S => S.p.map((x, i) => `(${fmt(x)}; ${pc(S.R[i], 0)})`).join(', ');
    return {
      text: `Cổ phiếu X: ${row(X)}. Cổ phiếu Y: ${row(Y)}. (xác suất; tỷ suất sinh lời). Tính E(R), σ của mỗi cổ phiếu; nên chọn cổ phiếu nào?`,
      parts: [{ q: 'E(X)', a: X.E, pct: 1 }, { q: 'σ(X)', a: X.sd, pct: 1 }, { q: 'E(Y)', a: Y.E, pct: 1 }, { q: 'σ(Y)', a: Y.sd, pct: 1 }],
      sol: [`E(X) = ${pc(X.E, 2)}; σ(X) = ${pc(X.sd, 2)}; CV = ${fmt(X.sd / X.E, 3)}`, `E(Y) = ${pc(Y.E, 2)}; σ(Y) = ${pc(Y.sd, 2)}; CV = ${fmt(Y.sd / Y.E, 3)}`, `CV nhỏ hơn → ít rủi ro hơn trên 1 đơn vị lợi nhuận → nhà đầu tư ngại rủi ro chọn <b>${X.sd / X.E < Y.sd / Y.E ? 'X' : 'Y'}</b>.`],
      tip: 'σ = căn của tổng p × (R − E)².'
    };
  } }
};

/* ---------------- Chấm đáp án ---------------- */
function parseNums(str) {
  let s = String(str || '').trim().toLowerCase().replace(/\s+/g, '').replace(/[−–]/g, '-').replace(/%|đ|trđ|tỷ|usd/g, '');
  if (!s || !/^-?[\d.,]+$/.test(s)) return [];
  const hasDot = s.includes('.'), hasCom = s.includes(','), out = [];
  if (hasDot && hasCom) {
    if (s.lastIndexOf(',') > s.lastIndexOf('.')) out.push(s.replace(/\./g, '').replace(',', '.'));
    else out.push(s.replace(/,/g, ''));
  } else if (hasCom) {
    if ((s.match(/,/g) || []).length === 1) out.push(s.replace(',', '.'));
    if (/^-?\d{1,3}(,\d{3})+$/.test(s)) out.push(s.replace(/,/g, ''));
  } else if (hasDot) {
    if ((s.match(/\./g) || []).length === 1) out.push(s);
    if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) out.push(s.replace(/\./g, ''));
  } else out.push(s);
  return out.map(Number).filter(x => isFinite(x));
}
function checkPart(str, pt) {
  const c = parseNums(str); if (!c.length) return null;
  const cand = pt.pct ? c.concat(c.map(x => x / 100)) : c, a = pt.a;
  // lệch tối đa 0,5% (chấp nhận làm tròn, vẫn bắt được lỗi sai bước); số rất nhỏ thì cho phép sai số làm tròn 2 chữ số
  const tol = Math.max(Math.abs(a) * 0.005, pt.pct ? 0.00006 : 0.006);
  return cand.some(x => Math.abs(x - a) <= tol || (Math.abs(a) < 1e-9 && Math.abs(x) < 0.5));
}
/* Sinh đề có mọi đáp số không âm (bàn phím số trên điện thoại thường không có dấu trừ) */
function makeProb(id) {
  let p;
  for (let k = 0; k < 60; k++) { p = GEN[id].make(); if (p.parts.every(x => isFinite(x.a) && x.a >= 0)) return p; }
  return p;
}
function showAns(pt) { return pt.pct ? pc(pt.a, 3) : fmt(pt.a, Math.abs(pt.a) >= 1000 ? 2 : 4) + (pt.u ? ' ' + pt.u : ''); }
