export default ({ A, B, C, DL, H, L, P, R, T, box, face, flat, hrt, k, note, pinks, poly, ring }) => {
  const flap = 'M4.500 19C2.500 15.500 7 13 12 13H48C53 13 57.500 15.500 55.500 19Q55 20 54 21L35.500 34.500Q30 38.500 24.500 34.500L6 21Q5 20 4.500 19Z';
  const hinge = (spec) => {
    const seen = spec.split('|').map((f) => {
      const [at, ...props] = f.trim().split(/\s+/);
      const h = props.find((p) => p[0] === 'h');
      return { at: +at, h: h ? +h.slice(1) : 1, ease: props.find((p) => p[0] === '~') ?? '' };
    });
    const make = (side) => seen.flatMap((f, i) => {
      const next = seen[i + 1];
      const on = f.h * side > 0;
      const here = [`${f.at} h${on ? f.h : side * 0.02}${on ? (side < 0 ? ' o1' : '') : side > 0 ? ' o0' : ''} ${f.ease}`];
      if (!next || f.h * next.h > 0) {
        return here;
      }
      const mid = Math.round(f.at + ((next.at - f.at) * Math.abs(f.h)) / (Math.abs(f.h) + Math.abs(next.h)));
      const lit = side < 0 ? ' o1' : '';
      const dark = side > 0 ? ' o0' : '';
      return on ? [...here, `${mid - 1} h${side * 0.02}${lit}`, `${mid} h${side * 0.02}${dark}`] : [...here, `${mid - 1} h${side * 0.02}${dark}`, `${mid} h${side * 0.02}${lit}`];
    }).join('|');
    return { flap: make(1), flop: make(-1) };
  };
  const mark = (f, x, y, s = 1, down = 1) => T(`translate(${x} ${y}) scale(${s} ${s * down})`, flat(-15.500, -3, 7, 16.500, 3, f), R(-6, -3.500, 21, 17, 6.500, f), P('M-6 6V0C-1-2 1-7 1.500-12C2-16.500 9.500-16 9.500-9.500C9.500-6.500 8.500-4 7.500-2V6Z', f));
  const pale = '#EEF2FC';
  const pocket = 'M3 21.500Q3 18.500 6 20.500L25 34Q30 37.500 35 34L54 20.500Q57 18.500 57 21.500V46C57 52 53.500 55 48 55H12C6.500 55 3 52 3 46Z';
  const envelope = (card, mark, look = '', opens = true) => (opens ? H('flop', 30, 14.5, P(flap, '#A4DBFF')) : '') + P('M3 24C3 17 6 13 12 13H48C54 13 57 17 57 24V42H3Z', k.skyD) + A('card', 30, 40, R(10, 17, 40, 34, 5, pale), card) + P(pocket, k.sky) + mark + A('flap', 30, 14.5, P(flap, '#A4DBFF')) + look;
  const bellBody = 'M30 7C18.500 7 12.500 15 12.500 25V31.500C12.500 36 8 39 6.500 42.500C5 46 7 49 11 49H49C53 49 55 46 53.500 42.500C52 39 47.500 36 47.500 31.500V25C47.500 15 41.500 7 30 7Z';
  const bell = (look = '', main = k.sun, dark = k.sunD, tongue = k.orangeD) => A('clap', 30, 30, C(30, 50.500, 6.4, tongue)) + C(30, 7.5, 4.6, dark) + P(bellBody, main) + look;
  const bow = (d) => L(d, k.greyD, 8);
  const paper = 'M4 23H60V48Q60 61 47 61H17Q4 61 4 48Z';
  const head = P('M17 8H47Q60 8 60 21V24.500H4V21Q4 8 17 8Z', k.berry);
  const loops = L('M20 4.500V13M44 4.500V13', k.grapeD, 5.600);

  return {
    cute: {
      home: [1.9, { roof: '0|10 y2 ~o|28 y-8 r-5 ~i|44 y2 h.92|56 y-2|68|100', wall: '0|10 h.95 w1.02|28 h1.03|44 h.9 w1.05|58 h1.02|70|100', lamp: '0|44 ~s|47 o1|88 o1|100', hearta: '0 y6 s.3|42 y6 s.3|52 o1 s.9 y-1|78 o1 x3 y-12 s1.15|90 x1 y-16 s1.1|100 y-16 s1.1', heartb: '0 y6 s.3|54 y6 s.3|64 o1 s.8 y-1|86 o1 x-3 y-10 s1|96 x-1 y-14|100 y-14', blink: '0|20 h1.2|40 h1.2|48 h.5|84 h.5|92|100' }, [
        H('hearta', 47, 6, hrt(47, 6, 0.9, k.berry)), H('heartb', 47, 6, hrt(46, 6, 0.7, '#FFB52E')),
        A('wall', 32, 59, B(P(poly('32,14,4 54,30,4 54,59.500,9 10,59.500,9 10,30,4', 5), k.cream), P('M25 62V54.500a7 7 0 0 1 14 0V62Z', k.brown), H('lamp', 32, 56, P('M25 62V54.500a7 7 0 0 1 14 0V62Z', k.sun))), face(32, 38, { gap: 9, bx: 4.4 })),
        A('roof', 32, 30, R(42, 7, 9.5, 19, 3.2, k.coralD), P('M27.500 6.700Q32 3.300 36.500 6.700L59.500 24.500C63.300 27.500 61.600 32.500 57 32.500H7C2.400 32.500 0.700 27.500 4.500 24.500Z', k.coral), L('M14 24.500L28 13.700', '#FFB3A6', 3.2)),
      ]],
      mail: [2, { note: '0|14 y3|34 y-19 ~o|44 y-17|66 y-17.500|82 y2 ~i|90|100', love: '0|34 s.85|44 s1.2 ~o|54 s.95|62 s1.1|72|100', box: '0|14 h.93 w1.03|30 h1.05 w.98 ~o|44|80 h.93 w1.03|90 h1.02|100', ha: '0 y8 s.4|40 y8 s.4|50 o1 y0 s1|68 o1 y-7|80 y-11 s.7|100 y8 s.4', blink: '0|14 h.5|24 h.5|34 y-1.500 h1.2|56 h.5|72 h.5|84|100' }, [
        H('ha', 32, 8, hrt(8, 9, 0.700, k.pink), hrt(56, 7, 0.850, k.berry)),
        A('note', 32, 30, P('M17 16H47Q50.500 16 50.500 19.500V46H13.500V19.500Q13.500 16 17 16Z', '#F3F6FF'), A('love', 32, 25, hrt(32, 25.500, 1.300, k.berry))),
        A('box', 32, 58, P('M14 13H50C57 13 60 16 60 23V47C60 54.500 56.500 58 49 58H15C7.500 58 4 54.500 4 47V23C4 16 7 13 14 13Z', k.sky), P('M14 13H50C55 13 58 14.500 59.300 17.800L38 33.500Q32 37.500 26 33.500L4.700 17.800C6 14.500 9 13 14 13Z', '#A9DEFF'), face(32, 44, { ...pinks, gap: 9, s: 1.100, bx: 4 }))]],
      bell: [1.8, { ring: '0|8 r-6|20 r22|33 r-20|46 r16|59 r-11|72 r6|86 r-2|100', clap: '0|14 r10|26 r-18|39 r20|52 r-16|65 r11|80 r-4|100', wave: '0 s.8|14 s.8|24 s1 o1|38 s1.1|40 s.8|46 s1 o1|62 s1.12|100 s.8', note: '0 s.3 y4|34 s.3 y4|50 s1 o1|66 s1 y-6 o1|80 s.7 y-11|100 s.3 y4', blink: '0|10 h1.2|24 h.5|76 h.5|88|100' }, [
        H('wave', 32, 24, L('M6 12Q1.500 19 3 27M58 12Q62.500 19 61 27', k.sunD, 3.4)), H('note', 8, 40, note(6, 40, 0.8, k.berry)), H('note@.12', 58, 40, note(58, 41, 0.75, k.sky)),
        A('ring', 32, 6, T('translate(1.200 -1) scale(1.03)', bell(L('M19.500 23Q20.500 15.500 27 13', '#FFE9A8', 3) + face(30, 31, { gap: 8 })))) ]],
      lock: [1.8, { at: '32 60', bow: '0|14 y-9 ~o|24 y-9 r5|34 y-9 r-3 ~i|46 y2|58 y-1|70|100', box: '0|14 h1.05 w.98|40|49 y1 h.84 w1.07|64 h1.06 w.98|80|100', click: '0 s.8|45 s.8|48 o1|64 s1.12 o1 ~o|78 s1.18|100', heart: '0 s.3|52 s.3|62 s1.25 o1|74 s1 o1|90 s.5|100', blink: '0|12 h1.2 y-1.500|38 h1.2 y-1.500|46 h.15|56|66 h.5|88 h.5|96|100' }, [
        H('click', 32, 26, L('M8 22L2 18.500M11 13L6.500 8M56 22L62 18.500M53 13L57.500 8', k.orange, 4)), A('bow', 32, 28, bow('M19 34V20a13 13 0 0 1 26 0V34')), A('box', 32, 60, R(6, 26, 52, 34, 12.5, k.sun), face(32, 40, { gap: 10, s: 1.15, bx: 5.6 })), H('heart', 32, 17, hrt(32, 18, 0.8, k.berry))]],
      pencil: [2, { pen: '0|6 y-4|12 x0 y0 ~l|18 x3 y-2.5 ~l|24 x6 y0 ~l|30 x9 y2.5 ~l|36 x12 y0 ~l|42 x15 y-2.5 ~l|48 x18 y0 ~l|54 x21 y2.5 ~l|60 x24 y0 ~o|70 x20 y-9 r7 ~o|84 x2 y-2|100', ink: '0 d100|11 d100 ~s|12 o1 d100 ~l|60 o1|84 o1|94|100', blink: '0|12 y1.500|60 y1.500|68 h.5|88 h.5|96|100' }, [
        H('ink', 24, 57, DL('M7 58q3-5 6 0t6 0 6 0 6 0', k.grape, 4.6)), A('pen', 7, 57, P('M37.500 9.500C41 6 47.500 6 51 9.500L54.500 13C58 16.500 58 23 54.500 26.500L27.500 53.500L11.500 57.500C8 58.300 5.700 56 6.500 52.500L10.500 36.500Z', k.sun), P('M10.700 36L28 53.300L11.500 57.500C8 58.300 5.700 56 6.500 52.500Z', '#FFE0B8'), P('M8.300 45.300L18.700 55.700L11.500 57.500C8 58.300 5.700 56 6.500 52.500Z', '#5A4A86'), P('M36 11L37.500 9.500C41 6 47.500 6 51 9.500L54.500 13C58 16.500 58 23 54.500 26.500L53 28Z', k.pink), P('M32 15L37 10L54 27L49 32Z', k.fog), face(28.5, 34.5, { gap: 6.6, s: 0.95, bx: 4 }))]],
      calendar: [1.8, { loop: '0|10 y2|24 y-5 ~o|36 y1.500 ~i|46|100', body: '0|10 h.95 w1.02|24 h1.03|36 h.96 w1.02|46|58 h.94 w1.03 ~o|70 h1.02|82|100', love: '0 s.2 r-20|46 s1.500 r-20 ~s|47 s1.500 r-20 o1 ~i|58 s.9 o1 ~o|68 s1.120 o1|78 s1 o1|90 s1 o1|97 s.6|100 s.2', blink: '0|10 h.8|24 h1.2 y-1.500|44 x-1 y1|56 h.5|80 h.5|92|100' }, [
        P(paper, '#F1F4FE'), head, H('love', 14, 53, hrt(14, 52.500, 0.85, k.berry)), A('loop', 32, 8, loops), face(32, 38, { ...pinks, gap: 9, s: 1.1 })]],
    },
    simple: {},
  };
};
