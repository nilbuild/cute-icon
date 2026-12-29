export default ({ A, C, E, H, L, P, face, k, round }) => {
  const pale = '#EEF2FC';

  return {
    cute: {
      'full-moon': [2.1, { moon: '0|14 h.97|42 h.95 w1.02 ~i|50 h1.02|76 h.98|100', rocket: '0 x14 y-12 r20 s.6|8 x14 y-12 r20 s.6|20 o1 x9 y-9 r14 s1|40 o1 x0 y0 r0 ~o|58 o1 x0 y0|66 o1 y1.500|80 o1 y-9 ~i|87 y-15 s.7|100 y-15 s.7', flame: '0|18 h1.2|36 h.5|42 o0|60 o0|66 h1.2|100', flag: '0 h.05|46 h.05|47 o1 h.05|56 o1 h1.2 ~o|64 o1 h1|88 o1 h1|94 h.05|100 h.05', dust: '0 s.4|36 s.4|42 o1 s1|54 s1.4|100 s1.4', pit: '0|42 s1.15|56|100', blink: '0|14 y-1.500 h1.1|34 y-3 h1.15|46 y-2.500 h.6|56 y-2.500 h1.1|70 h.5|88 h.5|96|100' }, [
        H('rocket', 32, 14, A('flame', 32, 13, P('M29 12H35L32 20Z', k.orange, `stroke="${k.orange}" stroke-width="1.400" stroke-linejoin="round"`)), P('M27 13L23.500 15V9.500L27.500 6ZM37 13L40.500 15V9.500L36.500 6Z', k.coral, `stroke="${k.coral}" stroke-width="1.400" stroke-linejoin="round"`), P('M32-7C37-3 38 3 37 13H27C26 3 27-3 32-7Z', pale, 'stroke="#C6D0F0" stroke-width="1"'), C(32, 3, 2.200, k.sky)), H('flag', 46, 18, L('M46 20V7', '#8A93B8', 2.400), P('M46 7H55L52.500 10.500L55 14H46Z', k.coral, `stroke="${k.coral}" stroke-width="1.400" stroke-linejoin="round"`)), H('dust', 32, 16, C(20, 15, 2, '#E9D7A8'), C(44, 15, 2, '#E9D7A8')),
        A('moon', 32, 62, C(32, 39, 23.500, '#FFE7A6'), P('M9.500 32C6 48 18 62.500 32 62.500S57 52 55.400 38C52 49 42 56 31 55C19 54 11 45 9.500 32Z', '#F8CF6E'), A('pit', 21, 26, E(21, 26, 4, 3.200, '#F3C661')), A('pit@.04', 45, 27, E(44.500, 26.500, 2.800, 2.200, '#F3C661')), A('pit@.08', 48, 50, C(48, 50, 3, '#EDB94E')), C(18, 52.500, 2.200, '#EDB94E'), face(32, 40, { gap: 10, s: 1.22, bx: 4 }))]],
    },
    simple: {
    
    },
  };
};
