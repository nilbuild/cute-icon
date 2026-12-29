export default ({ A, E, H, L, P, T, k, note }) => {
  const bud = (f, d) => P('M17 6C25 6 30 11.500 30 19C30 25 27 29 23.500 31.500V52C23.500 59 13 59 13 52V31C8 29 5 24.500 5 18.500C5 11 10 6 17 6Z', f) + E(12, 18, 4.200, 6, d, 18);

  return {
    cute: {
    
    },
    simple: {
      earbuds: [1.6, { left: '0|14 y3|32 y-5 r-10 ~o|50 y0 r6|66 y-3 r-5|82|100', right: '0|20 y3|38 y-5 r10 ~o|56 y0 r-6|72 y-3 r5|86|100', a: '0+.55*2: 0 s.7|20 s.8 o1|65 s1.050 o1|100 s1.200', tune: '0 y6 s.4|28 y6 s.4|46 y-2 s1.150 r-10 o1|66 y-7 r10 o1|80 y-12|100', tip: '0 s.15|24 s.15|25 s.15 o1|36 o1 ~o|60 o1|72 s.15 o1|73 s.15|100 s.15' }, [
        H('a', 32, 36, L('M28.500 34q-3 5 0 10M35.500 34q3 5 0 10', k.sky, 3.800)), H('tune', 32, 15, note(32, 14, 1.050, k.sunD)), A('left', 16, 58, T('translate(-3 1)', bud(k.berry, k.berryD), H('tip', 18, 50, L('M18.250 48V52', '#FFE08A', 5)))), A('right', 48, 58, T('translate(67 1) scale(-1 1)', bud(k.berry, k.berryD), H('tip', 18, 50, L('M18.250 48V52', '#FFE08A', 5))))]],
    },
  };
};
