export default ({ A, B, C, DL, H, L, P, R, T, clip, k, own, poly, ring, round, star }) => {
  const redraw = (from, to) => `0|${from} ~s|${from + 1} o0 d100|${from + 3} d100 o0 ~s|${from + 4} d100|${to} ~o|100`;
  const disc = (x = 32, y = 32, r = 27) => C(x, y + 0.8, r, k.sunD) + C(x, y - 0.4, r - 1.6, '#FFE07A') + C(x, y, r - 5, k.sun);
  const gold = '#C67A0B';
  const sheet = (x, y, w, h, f, d, c = 15, r = 9) => {
    const [X2, Y2] = [x + w, y + h];
    const outline = P(poly(`${x},${y},${r} ${X2 - c},${y},4 ${X2},${y + c},4 ${X2},${Y2},${r} ${x},${Y2},${r}`), f);
    return B(outline, P(`M${X2 - c} ${y - 4}V${y + c - 6}Q${X2 - c} ${y + c} ${X2 - c + 6} ${y + c}H${X2 + 4}V${y - 4}Z`, d));
  };
  const leaning = (inner, over = '', f = k.grape, d = '#5B39C4') => T('rotate(7 30 32)', T('matrix(-1 0 0 1 60 0)', sheet(9, 5, 42, 53, f, d, 15, 9)), clip(R(9, 5, 42, 53, 9, '#fff'), inner), over);
  const dollarSign = (x, y, s, f, w) => T(`translate(${x} ${y}) scale(${s})`, L('M7.500-8Q5.500-12.500 0-12.500C-9.500-12.500-9.500-1.500 0 0S9.500 12.500 0 12.500Q-6 12.500-8 7.500M0-17.500V17.500', f, w));
  const burst = (at, long = 30) => `0 s.6|${at} s.6|${at + 8} o1 s1 ~o|${at + long - 8} o1 s1.2|${at + long} s1.250|100 s1.250`;
  const rays = (name, x, y, r, list) => H(name, x, y, list.map(([turn, f, len = 4]) => {
    const a = (turn * Math.PI) / 180;
    return L(`M${(x + Math.cos(a) * r).toFixed(1)} ${(y + Math.sin(a) * r).toFixed(1)}l${(Math.cos(a) * len).toFixed(1)} ${(Math.sin(a) * len).toFixed(1)}`, f, 3.2);
  }).join(''));
  const percent = (x, y, s, f, w = 4) => T(`translate(${x} ${y}) scale(${s})`, L('M5-7L-5 7', f, w), C(-5.5, -5, 3, f), C(5.5, 5, 3, f));
  const mini = (x, y, r = 5) => C(x, y, r, own(k.sunD)) + C(x, y, r * 0.58, own(k.sun));

  return {
    cute: {
    
    },
    simple: {
      dollar: [1.6, { sign: '0|12 s.93|44|58 s1.080 ~o|72|100', curve: redraw(8, 48), pole: '0|10 h.8|44 h.8|58 h1.100 ~o|72|100', one: '0 x8 y6 s.3|48 x8 y6 s.3|60 o1 x0 y0 s1.200 ~o|74 o1 s1|90 y-5 s.6|100', }, [
        H('one', 10, 14, C(10, 14, 4.600, own(k.sun))), H('one@.06', 55, 48, C(55, 48, 4, own(k.sun))), A('sign', 32, 32, A('pole', 32, 32, L('M32 5V59', k.mintD, 7)), A('curve', 32, 32, DL('M46.500 20.500Q43.500 12.500 32 12.500C15.500 12.500 14.500 29.500 32 32S49 51.500 32 51.500Q20 51.500 17 43', k.mint, 9.500)))]],
      euro: [1.6, { coin: '0|14 r-14|40 r8 ~o|58 r-3|72|100', sign: redraw(8, 46), bar: '0|10 x-10 o0|40 x-10 o0|56 x2 ~o|70|100', ring: '0 r-50 s.8|34 r-50 s.8|50 o1 s1 r0 ~o|78 o1 r40|94 r60 s1.040|100' }, [H('ring', 32, 32, ring(12, 32, 32, 30, (x, y) => P(star(x, y, 3.400, 1.700, 5, -90, 0.700), k.blue))), A('coin', 32, 32, disc(32, 32, 25.500), A('sign', 32, 32, DL('M41.500 23C33 16.500 22.500 21.500 22.500 32S33 47.500 41.500 41', gold, 5)), A('bar', 26, 32, L('M17.500 29.300h16M17.500 35.300h14', gold, 3.800)))]],
      pound: [1.6, { coin: '0|14 y2 h.94|34 y-4 ~o|52 y1 h.96|66|100', sign: redraw(10, 56), bar: '0|10 w0 o0|50 w0 o0|64 w1.150 ~o|78|100', crown: '0 y-26|36 y-26|46 o1 y-20 ~i|60 o1 y1 h.85|70 o1 y-2|80 o1 y0|92 y-8|100' }, [A('coin', 32, 60, disc(32, 34, 26), A('sign', 32, 34, DL('M40 26C38 17.500 27 19 27 27V41Q27 46.500 22.500 47H42', gold, 5)), A('bar', 27, 35, L('M21.500 35.500h14', gold, 4.600))), H('crown', 32, 13, P(poly('18,2 25.5,7.5 32,-1 38.5,7.5 46,2 43,15 21,15', 1.800), k.grape), C(32, 10.500, 2, k.sun), C(25.500, 11, 1.500, k.pink), C(38.500, 11, 1.500, k.pink))]],
      bitcoin: [1.6, { coin: '0|12 r12|32 r-12 ~o|50 r5|64|100', sign: redraw(8, 48), pin: '0|10 h.3 o0|44 h.3 o0|56 h1.200|68|100', link: '0 d100|44 d100 ~s|45 o1 d100|62 o1 ~o|82 o1|95|100 d100', node: '0 s.2|50 s.2|62 o1 s1.300|72 o1 s1|84 o1|95 s.4|100' }, [H('link', 32, 32, DL('M50 14L59 8', k.blue, 3.200), DL('M14 50L5 56', k.blue, 3.200), DL('M50 50L59 56', k.blue, 3.200), DL('M14 14L5 8', k.blue, 3.200)), H('node', 59, 8, C(60, 7, 3.800, own(k.pinkD))), H('node@.05', 5, 8, C(4, 7, 3.800, own(k.sky))), H('node@.1', 5, 56, C(4, 57, 3.800, own(k.pinkD))), H('node@.15', 59, 56, C(60, 57, 3.800, own(k.sky))), A('coin', 32, 32, disc(32, 32, 25), T('rotate(10 32 32)', A('sign', 32, 32, DL('M26 22.500H34C41.500 22.500 41.500 31.700 34 31.700H26M34 31.700C43 31.700 43 41.500 34.500 41.500H26V22.500', gold, 4.800)), A('pin', 32, 32, L('M29.500 18V22M35 18V22M29.500 42V46M35 42V46', gold, 3.600))))]],
      invoice: [1.6, { page: '0|14 h.94|34 y-4 h1.030 ~o|54 h.96|70|100', sign: '0|14 s.7|34 s1.250 ~o|50 s.96|64|100', row: redraw(20, 42), paid: '0 d100|54 d100 ~s|55 o1 d100|74 o1 ~o|88 o1|97|100 d100' }, [
        T('translate(1.500 -.500) scale(1.040)', A('page', 30, 58, leaning(A('row', 30, 15, DL('M32 15h10', '#F3A8CB', 4.400)) + A('sign', 24, 32, dollarSign(23.500, 32.500, 0.560, '#FFE4F0', 7.500)) + A('row@.1', 36, 31, DL('M36 28h7', '#F9BFD9', 4)) + A('row@.18', 36, 38, DL('M36 37h7', '#F9BFD9', 4)) + L('M16 49.500h26', '#FFE4F0', 4.600) + H('paid', 29, 49, DL('M16 49.500h26', k.sun, 4.600)), '', '#D9468A', '#9C245F')))]],
      cash: [1.6, { far: '0|14 r8|34 r-9 ~o|60 r-7|76 r3|90|100', mid: '0|14 r5|34 r-4 ~o|60 r-3|76 r2|90|100', near: '0|14 y2|34 r4 y1 ~o|60 r3|76 r-1|90|100', sign: '0|36 s.8|52 s1.250 ~o|66|100' }, [
        T('translate(6.500 -.500) scale(.930)', ...[['far', -30, '#128763', '#4FC9A5'], ['mid', -15, k.mintD, '#8FE0C6'], ['near', 0, k.mint, '#D6FFF1']].map(([m, r, f, d]) => A(m, 10, 56, T(`rotate(${r} 9 57)`, R(4, 33, 54, 26, 6, f), L('M11.500 40v3M50.500 49v3', d, 3.600), m === 'near' ? A('sign', 31, 46, C(31, 46, 8.500, '#D6FFF1'), dollarSign(31, 46, 0.310, '#128763', 8.500)) : ''))))]],
      coins: [1.6, { a: '0|8 x-3|24 x-7 r-90 ~o|46 x-7 r-90|66 x1 r8|80|100', b: '0|8 x3|24 x7 r90 ~o|46 x7 r90|66 x-1 r-8|80|100', c: '0|8 y-2|22 y-14 ~o|34 y8 ~i|46 y6 h.94|66 y-2 ~o|80|100', burst: burst(34, 32) }, [
        rays('burst', 32, 34, 25, [[-150, k.pinkD, 4], [-115, k.sun, 4], [-65, k.sun, 4], [-30, k.pinkD, 4]]), A('a', 18, 44, disc(18, 44, 14.500)), A('b', 46, 44, disc(46, 44, 14.500)), A('c', 32, 20, disc(32, 19, 14.500), dollarSign(32, 19, 0.330, gold, 8))]],
      discount: [1.6, { seal: '0|12 r-10 s.94|40 r80 s1.050 ~o|54 r70|66 r72|100 r72', slash: '0|12 o0 h.2|36 o0 h.2|50 h1.200 ~o|64|100', da: '0|12 s.3|34 s1.350 ~o|48|100', db: '0|22 s.3|46 s1.350 ~o|60|100', glow: '0 s.1|48 s.1 ~s|49 o1 s.1|66 o1 s1 ~o|84 o1 s1|95 o1 s.1|96|100' }, [
        A('seal', 32, 32, `<path d="${star(32, 32, 28, 22.500, 10, -90, 4.500)}" fill="#FFE8C9" stroke="${k.orange}" stroke-width="5" stroke-linejoin="round"/>`), H('glow', 32, 32, C(32, 32, 20.500, own('#FFD766'))), A('slash', 32, 32, L('M39 22L25 42', k.orangeD, 5.600)), A('da', 24, 25, C(24, 25, 4.600, k.orangeD)), A('db', 40, 39, C(40, 39, 4.600, k.orangeD))]],
      coupon: [1.7, { snip: '0|10 x-3|56 x33 ~l|66 x34|86 x-1 ~o|100', top: '0+.3*3: 0|50 r-13|100', low: '0+.3*3: 0|50 r13|100', off: '0|60 s.8|72 s1.250 ~o|86|100', paper: '0|58|68 y4 r2 ~o|80 y3 r1|92|100' }, [
        A('paper', 34, 40, `<path d="M12 22H54Q59 22 59 27V53Q59 58 54 58H12Q7 58 7 53V27Q7 22 12 22Z" fill="#FFF1C9" stroke="${k.orange}" stroke-width="3.800" stroke-dasharray="6.500 5.200" stroke-linecap="round"/>`, A('off', 33, 41, percent(33, 41, 1.150, k.orangeD, 4.200))), A('snip', 16, 20, A('top', 16, 18, L('M16 18L29 22', k.greyD, 4), `<circle cx="7.500" cy="11.500" r="4.400" fill="none" stroke="${k.berry}" stroke-width="3.600"/>`, L('M11 14.500L16 18', k.berry, 3.600)), A('low', 16, 18, L('M16 18L29 14', k.grey, 4), `<circle cx="7.500" cy="24.500" r="4.400" fill="none" stroke="${k.berry}" stroke-width="3.600"/>`, L('M11 21.500L16 18', k.berry, 3.600)))]],
      refund: [1.6, { slip: '0|12 r-3|28 r2|44 h.97|60|100', arrow: '0|10 ~s|11 o0 d100|22 o0 d100 ~s|23 d100|50 ~o|100', head: '0|10 s.3 o0|44 s.3 o0|58 s1.250 ~o|72|100', coin: '0 x34 y-8|22 x34 y-8|30 o1 x28 y-14|50 o1 x6 y-6|62 o1 x0 y0 ~i|70 o1 s1.150|84 o1 s1|95 s.4|100', row: redraw(4, 20) }, [
        A('slip', 26, 6, P('M9 10Q9 4.500 14.500 4.500H40Q45.500 4.500 45.500 10V50.500Q45.500 54.500 42 52.300L39.500 50.500 33.300 55 27.300 50.500 21.300 55 15.200 50.500 12.500 52.300Q9 54.500 9 50.500Z', k.sky), A('row', 17, 15, DL('M17 15h20', '#E1F3FF', 4.200)), A('row@.1', 17, 24, DL('M17 24h10', '#E1F3FF', 4.200))), H('coin', 20, 34, mini(20, 34, 6)), A('arrow', 40, 42, DL('M55 31C61 45 50 55 29.500 51', k.coral, 6)), A('head', 28, 51, P(poly('35,41 34,60.500 18,49', 2.600), k.coral))]],
      'price-tag': [1.6, { at: '32 6', body: '0|12 r14|32 r-12|50 r7|68 r-3|82|100', sign: '0|16 y-10 o0|30 y3 ~o|44|100', num: '0|22 y-10 o0|38 y3 ~o|52|100', strike: '0 d100|50 d100 ~s|51 o1 d100|66 o1 ~o|84 o1|96|100 d100' }, [
        L('M32 5C24 5 24 13 32 17 40 13 40 5 32 5', k.berryD, 3.200), P(poly('24,11,5 40,11,5 52,23,6 52,60,8 12,60,8 12,23,6', 6), k.sun), C(32, 19, 3.600, '#8A4B00'), A('sign', 23, 40, dollarSign(23.500, 39.500, 0.540, '#A8690B', 7.500)), A('num', 39, 40, C(39, 34.500, 5, 'none', 'stroke="#A8690B" stroke-width="4"'), L('M44 34.500Q44 43 37.500 46.500', '#A8690B', 4)), H('strike', 32, 53, DL('M20 53.500H44', k.berry, 4))]],
    },
  };
};
