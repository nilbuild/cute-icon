export default ({ A, B, C, H, L, P, T, face, flat, k, own, pinks, poly, ring, wheel }) => {
  const pinShape = 'M28 59C27 59 26 58.600 25.300 57.800C15 47 8 37.500 8 25a20 20 0 0 1 40 0C48 37.500 41 47 30.700 57.800C30 58.600 29 59 28 59Z';
  const pin = (mouth) => P(pinShape, k.coral) + face(28, 25, { gap: 8, s: 1.05, bx: 4.8, mouth });
  const pale = '#EEF2FC';
  const drop = (x, y, s, f = own(k.coral)) => T(`translate(${x} ${y}) scale(${s})`, P('M0 0C-1 0-2-.6-2.700-1.500C-10-11-14-16.500-14-23a14 14 0 0 1 28 0C14-16.500 10-11 2.700-1.500C2-.6 1 0 0 0Z', f), C(0, -23, 5.4, pale));
  const flap = '0|14 w.7 r6|28 w1.12 r-6|42 w.8 r5|58 w1.08 r-4|76 w.94 r2|100';
  const tower = (x, w, top, base, teeth, f) => { const s = w / (teeth * 2 - 1); const p = []; for (let i = 0; i < teeth; i += 1) { const a = x + i * 2 * s; if (i) { p.push(`${a.toFixed(2)},${top + 5},0.8`); } p.push(`${a.toFixed(2)},${top},1.6`, `${(a + s).toFixed(2)},${top},1.6`); if (i < teeth - 1) { p.push(`${(a + s).toFixed(2)},${top + 5},0.8`); } } return P(poly(`${p.join(' ')} ${x + w},${base},3 ${x},${base},3`), f); };
  const banner = (x, y, f) => L(`M${x} ${y}V${y + 13}`, k.greyD, 3.6) + A('flag', x, y + 4, P(`M${x} ${y - 1}H${x + 12.500}Q${x + 14.500} ${y - 1} ${x + 13} ${y + 1}L${x + 10.500} ${y + 3.500}L${x + 13} ${y + 6}Q${x + 14.500} ${y + 8} ${x + 12.500} ${y + 8}H${x}Z`, k.berry));
  const gate = (x, y, w, h, f) => P(`M${x - w / 2} ${y}V${y - h + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${y}Z`, f);
  const rose = [k.coral, k.sun, k.mint, k.sky];

  return {
    cute: {
      map: [2, { at: '32 58', sheet: '0|14 h.97|26 y1 h.96|34|44 y1 h.96|52|64 y1.500 h.94|78|100', pin: '0 x0|8 h.9 w1.06|10 x-31 y14 o0 ~s|14 x-31 y4 o1 ~i|26 x-31 y14 h.9 ~o|45 x-16 y-13 ~i|64 h.86 w1.08|74 y-4 ~i|82|100', a: '0|24|30 o1 s1.2|82 o1|94|100', b: '0|36|44 o1 s1.2|82 o1|94|100', blink: '0|12 x-2|28 x-2|46 h1.1|64 x2 y-1.500 h1.15|72 h.5|90 h.5|97|100' }, [
        A('sheet', 32, 58, B(P(poly('3,16,6 23,9,2 41,16,2 61,9,6 61,52,6 41,59,2 23,52,2 3,59,6'), k.mint), P('M23 0H41V64H23Z', '#86E4C9'), P('M41 0H64V64H41Z', '#2FC296')), face(32, 41, { ...pinks, gap: 8, s: 1.05, bx: 4.6 })), H('a', 13, 50, C(16, 45, 2.6, k.sun)), H('b', 25, 24, C(26, 24, 2.6, k.sun)), A('pin', 50, 32, drop(50, 32, 0.95))]],
      castle: [2, { flag: flap, left: '0|16 h.93|32 h1.04|48|100', right: '0|24 h.93|40 h1.04|56|100', boom: '0 s.2|24 s.2|28 s.4 o1|46 s1.1 o1 ~o|60 s1.2 y3|100', boom2: '0 s.2|44 s.2|48 s.4 o1|66 s1.1 o1 ~o|82 s1.2 y3|100', lit: '0 s.1|20 s.1 ~s|21 s.15 o1 ~o|36 o1|78 o1 ~i|92 s.1 o1 ~s|93 s.1|100', blink: '0|16 y-1|24 x-2 y-2 h1.15|42 x-2 y-2 h1.15|48 x2 y-2 h1.15|62 x2 y-2|70 h.5|90 h.5|97|100' }, [
        H('boom', 12, 10, ring(8, 12, 11, 9, (x, y, r, i) => T(`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r})`, L('M-3 0H1.500', [k.sun, k.berry][i % 2], 3)))), H('boom2', 53, 9, ring(8, 53, 10, 8, (x, y, r, i) => T(`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r})`, L('M-3 0H1.500', [k.sky, k.sun][i % 2], 3)), 22.5)),
        A('left', 11, 60, tower(3, 15, 24, 60, 3, k.grapeD)), A('right', 53, 60, tower(46, 15, 24, 60, 3, k.grapeD)), banner(32, 2, k.berry), tower(13, 38, 14, 60, 4, k.grape), face(32, 32, { ...pinks, gap: 9.5, s: 1.15, bx: 5 }), B(gate(32, 60, 14, 15, '#4B339C'), H('lit', 32, 54, flat(24, 44, 16, 17, 0, '#FFD36B'))), L('M9 40V44M55 40V44', '#D9CDFF', 4)]],
      'ferris-wheel': [2, { wheel: '0|9 r-12 ~i|74 r192|86 r176|99 r180 ~s|100', hub: '0|9 s.9|40 s1.1|78 s.98|100', glow: '0|16|24 o1|32 o.1|40 o1|48 o.1|58 o1|76 o1|92|100', blink: '0|9 x-1.500|24 x1.500 y-1 h1.15|40 x1.500 y1 h1.15|54 x-1.500 y1 h1.15|68 h.5|90 h.5|97|100' }, [
        L('M32 30L19 58M32 30L45 58', k.plum, 6.4), L('M13 59H51', k.plum, 6), A('wheel', 32, 28, C(32, 28, 21, 'none', `stroke="${k.grape}" stroke-width="4.600"`), H('glow', 32, 28, C(32, 28, 21, 'none', 'stroke="#FFE27A" stroke-width="4.600"')), ring(8, 32, 28, 21, (x, y, r, i) => C(x, y, 5, own(rose[i % 4])), 22.5)), A('hub', 32, 28, C(32, 28, 14.5, '#DCD2FF'), face(32, 27, { ...pinks, gap: 5.8, s: 0.96, bx: 2.8 }))]],
    },
    simple: {
    
    },
  };
};
