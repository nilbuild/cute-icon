export default ({ A, B, C, DL, H, L, P, R, T, clip, flat, k, note, own, poly, round }) => {
  const redraw = (from, to) => `0|${from} ~s|${from + 1} o0 d100|${from + 3} d100 o0 ~s|${from + 4} d100|${to} ~o|100`;
  const sheet = (x, y, w, h, f, d, c = 15, r = 9) => {
    const [X2, Y2] = [x + w, y + h];
    const outline = P(poly(`${x},${y},${r} ${X2 - c},${y},4 ${X2},${y + c},4 ${X2},${Y2},${r} ${x},${Y2},${r}`), f);
    return B(outline, P(`M${X2 - c} ${y - 4}V${y + c - 6}Q${X2 - c} ${y + c} ${X2 - c + 6} ${y + c}H${X2 + 4}V${y - 4}Z`, d));
  };
  const leaning = (inner, over = '', f = k.grape, d = '#5B39C4') => T('rotate(7 30 32)', T('matrix(-1 0 0 1 60 0)', sheet(9, 5, 42, 53, f, d, 15, 9)), clip(R(9, 5, 42, 53, 9, '#fff'), inner), over);
  const lead = 'M-5.200-9V-24.500a5.200 5.200 0 0 1 10.400 0V-9L1.500-1a1.800 1.800 0 0 1-3 0z';
  const pencil = (x, y, turn = 45, s = 1) => T(`translate(${x} ${y}) rotate(${turn}) scale(${s})`, B(P(lead, k.sun), flat(-7, -9, 14, 12, 0, k.creamD), flat(-7, -3.8, 14, 6, 0, '#4B3A5E'), flat(-7, -34, 14, 11, 0, k.pinkD), flat(-7, -23.4, 14, 2.8, 0, k.fogD)));
  const pale = '#EEF2FC';
  const padBoard = (inner, over = '', f = k.grape, d = '#5B39C4') => T('rotate(-7 29 34)', R(5.500, 9, 46, 50, 9, k.blue), P(poly('10.500,14,3 46.500,14,3 46.500,54,5 19,54,3 10.500,46,3', 4), pale), P(poly('10.500,46,1 17,46,3 19,54,1', 2), k.fogD), inner, over);
  const clamp = (f = '#24398F') => P('M22.500 10V7.500C22.500 4 24.800 2 28.500 2S34.500 4 34.500 7.500V10H40C43 10 44.500 11.500 44.500 14.500V15C44.500 18 43 19.500 40 19.500H17C14 19.500 12.500 18 12.500 15V14.500C12.500 11.500 14 10 17 10Z', f) + C(28.500, 7.800, 2, '#BFD0FF');

  return {
    cute: {
    
    },
    simple: {
      file: [1.6, { page: '0|14 h.93 r-3|34 y-4 r3 ~o|54 h.97|70|100', head: '0|46 s.8|60 s1.200 ~o|74|100', one: redraw(8, 28), two: redraw(24, 46), fill: '0 w.02|44 w.02|45 o1 w.02|66 o1 w1.030 ~o|84 o1|96|100 w.02' }, [
        T('translate(1.500 -.500) scale(1.040)', A('page', 30, 58, leaning(A('head', 37, 16, L('M33 16h9', '#C3AFFF', 5)) + A('one', 17, 31, DL('M17.500 29.500h25', '#E4DBFF', 5.600)) + flat(14.700, 38, 30.600, 13, 4, '#E4DBFF') + H('fill', 15, 44, flat(14.700, 38, 30.600, 13, 4, k.sun)) + A('two', 20, 44.500, DL('M21 44.500h11', '#A48BFF', 4)))))]],
      note: [1.6, { sheet: '0|60 h.96|72 y-3 r1|86|100', one: redraw(4, 16), two: redraw(16, 32), ink: '0|32 ~s|33 o0 d100|35 d100 ~l|56|100', pen: '0|8 x-24 y-23|18 x0 y-24 ~l|20 x-24 y-12|34 x-2 y-13 ~l|36 x-25 y-1|56 x0 y0 ~l|66 x5 y-6|82|100' }, [
        A('sheet', 28, 60, T('rotate(-6 28 32)', B(R(6, 5, 44, 53, 8, k.mint), flat(0, 0, 60, 14, 0, k.mintD)), A('one', 14, 24, DL('M14 24.500h27', '#DDFBF1', 4.400)), A('two', 14, 35, DL('M14 35.500h27', '#DDFBF1', 4.400)), A('ink', 14, 47, DL('M14 47Q17 42 20 46.500T27 46.500 34 46', '#0E6E52', 4.200)))), A('pen', 37, 47, pencil(36, 48, 40, 1.050))]],
      clipboard: [1.6, { whole: '0|10 r-3|24 r2|56 h.96|70 y-3 r-1 ~o|84|100', clasp: '0|10 y-5 ~i|22 y1|32|100', tick: '0|12 ~s|13 o0 d100|34 o0 d100 ~s|35 d100|58 ~o|100', wash: '0 s.1|40 s.1 ~s|41 o1 s.1|62 o1 s1 ~o|84 o1|97|100 s.1' }, [
        T('translate(3 .500)', A('whole', 28.500, 60, padBoard(clip(P(poly('10.500,14,3 46.500,14,3 46.500,54,5 19,54,3 10.500,46,3', 4), '#fff'), H('wash', 28, 38, C(28, 36, 32, own('#B9F5E0')))) + A('tick', 28, 37, DL('M18.500 36.500l7 7 13-14.500', k.mintD, 7)), A('clasp', 28.500, 14, clamp()))))]],
      printer: [1.7, { body: '0|10 y1|18 y-.5|26 y1|34 y-.5|42 y1|52|100', feed: '0|10 y-2|46 y8|78 y8|94 y-1|100', page: '0|10 h.1|44 h.75 ~l|56 h1.040|68|100', row: '0|10 o0 d100|50 o0 d100 ~s|51 d100|70 ~o|100', lamp: '0|12 s1.500|24 s.8|36 s1.500|48 s.8|60 s1.300|74|100' }, [
        A('feed', 32, 14, `<path d="M17 24V9.500Q17 6 20.500 6H43.500Q47 6 47 9.500V24Z" fill="#E9FBF5" stroke="${k.mintD}" stroke-width="4.400" stroke-linejoin="round"/>`), A('body', 32, 52, `<path d="M13 21H51Q59 21 59 29V41Q59 49 51 49H13Q5 49 5 41V29Q5 21 13 21Z" fill="#B9F5E0" stroke="${k.mintD}" stroke-width="4.800" stroke-linejoin="round"/>`, A('lamp', 49, 30, C(49, 30, 3, k.coral)), L('M14 30h9', k.mintD, 4)), L('M15 39H49', '#0F7F5F', 5), A('page', 32, 39, P('M18 39H46V55.500Q46 60 41.500 60H22.500Q18 60 18 55.500Z', k.mint), A('row', 24, 47, DL('M24.500 47h15', '#E9FBF5', 3.600)), A('row@.08', 24, 53.500, DL('M24.500 53.500h8', '#E9FBF5', 3.600)))]],
    },
  };
};
