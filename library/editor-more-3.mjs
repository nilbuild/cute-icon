export default ({ A, B, C, DL, H, L, P, R, T, flat, k, n, ring, wheel }) => {
  const can = 'M12 31C12 23 18 20 22 18.500H36C40 20 46 23 46 31V55Q46 61.500 39.500 61.500H18.500Q12 61.500 12 55Z';
  const pale = '#EEF2FC';
  const sweep = (a, b, c, d) => {
    const e = Math.min(d, 98);
    return `0 d100|${a} d100 ~s|${n(a + 1)} d100 o1 ~o|${b} d0 o1|${c} d0 o1 ~i|${e} d-100 o1|${e + 1} d-100|100 d-100`;
  };
  const at = ([dx, dy], a, b, x = 32, y = 32) => [x + a * dx - b * dy, y + a * dy + b * dx];
  const line = (u, list, x, y) => list.map(([a, b], i) => `${i ? 'L' : 'M'}${at(u, a, b, x, y).map(n).join(' ')}`).join('');
  const nibPen = (f, d) => [P('M-5-17H5L8-10C8-5 4-1 0 5C-4-1-8-5-8-10Z', k.sun), L('M0-9V-2', k.orangeD, 2.200), R(-8.500, -48, 17, 32, 6, f), flat(-8.500, -23, 17, 6, 1.500, d), L('M-3-42V-30', pale, 2.600, 'opacity=".5"')];

  return {
    cute: {
    
    },
    simple: {
      contrast: [1.5, { disc: '0|12 r-18 ~i|50 r374 ~o|64 r355|78 r360|100 r360', dark: '0|12 s1.050|46 s.95|60 s1.030|100', ring: '0 s.8|40 s.8|48 o1 s1|64 s1.120|100 s.8' }, [
        H('ring', 32, 32, C(32, 32, 28, 'none', `stroke="${k.sun}" stroke-width="3.500"`)), A('dark', 32, 32, C(32, 32, 27, '#3D3A72'), A('disc', 32, 32, P('M32 10.500V53.500A21.500 21.500 0 0 0 32 10.500Z', '#EEF2FC'), P('M32 21.500V42.500A10.500 10.500 0 0 1 32 21.500Z', '#EEF2FC'), P('M32 21.500V42.500A10.500 10.500 0 0 0 32 21.500Z', '#3D3A72')))]],
      'spray-can': [1.6, { can: '0|14 x12 r-4|24 x12 r3|64 x14 r-4|78 x12 r1|90 x12|100', top: '0|16 y3 ~s|60 y3|68 y-1|78|100', wash: '0 s.1|20 s.1 ~s|21 s.1 o1 ~l|56 s1 o1|78 s1 o1|90 s1|100 s.1', mist: '0 s.4|18 s.4|24 o1 s1|34 o.6 s1.1|44 o1 s1|54 o.6 s1.1|64 s1.2|100 s.4', leak: '0 h.1|50 h.1 ~s|51 h.1 o1|74 h1.050 o1|82 h1 o1|92 h1|100 h.1' }, [
        H('leak', 13, 26, L('M6 28V38M13 28V46M20 28V34', k.orange, 4)), H('wash', 13, 20, P('M2 14C1 6 9 3 14 5C21 3 26 9 24 15C28 21 24 29 17 28C11 32 3 29 3 23C0 20 0 17 2 14Z', k.orange)), H('mist', 28, 14, C(29, 14, 1.900, k.sun), C(25, 9, 1.900, k.sun), C(24, 18, 2.200, k.sun)),
        T('translate(-12 0)', A('can', 45, 60, A('top', 45, 16, R(39.500, 8, 11, 12, 3.500, k.blueD), C(41.500, 12.500, 1.600, pale)), B(P('M31 31C31 24 36 21 39 19.500H51C54 21 59 24 59 31V55Q59 61 53 61H37Q31 61 31 55Z', k.blue), flat(28, 15, 36, 14, 0, '#BFD0FF'), flat(28, 37, 36, 15, 0, k.sun))))]],
      'glue-stick': [1.6, { stick: '0|12 x-4 y-3|22 x-26 y2 r-4|40 x-6 y-1 r3|54 x5 y2 r-3|68 x3 y-7 r5 ~o|86|100', smear: sweep(20, 54, 80, 94), bit: '0 y-12 r-25|58 y-12 r-25|64 o1 y-8 r-14 ~i|74 o1 y0 r0|80 o1 y-1|90 o1|97 y-4|100 y-12 r-25' }, [
        L('M4 59H60', '#D9E2F6', 5), H('smear', 24, 56, DL('M7 56.500H46', '#FFB3D1', 5)), H('bit', 16, 50, R(6, 41, 20, 15, 3.500, k.mint)), A('stick', 34, 54, T('translate(34 56) rotate(34)', P('M-7-13H7V-4Q7 0 0 0T-7-4Z', '#FFC2DA'), R(-11, -40, 22, 29, 5, k.berry), flat(-11, -31, 22, 11, 0, '#FFE3EC'), R(-11.500, -50, 23, 12, 4, k.berryD)))]],
      tape: [1.6, { ring: '0|12 r-20|46 r200 ~o|60 r180|99 r180 ~s|100', wheel: '0|12 x-1.500|46 x-6 ~o|66 x-5|88|100', strip: '0|12 w.8|46 w1.500 ~o|64 w1.400|88|100', cut: '0 y-14|50 y-14|58 o1 y-5 ~i|66 o1 y2|74 o1 y-6|82 y-14|100 y-14' }, [
        A('strip', 26, 56, P('M26 49.500H55L52 53L55 56L52 59.500H26Z', '#FFD98A')), H('cut', 56, 46, L('M57 36V48', k.greyD, 5), L('M52 36H62', k.slate, 5)), A('wheel', 27, 34, A('ring', 27, 34, C(27, 34, 22.500, 'none', `stroke="${k.sun}" stroke-width="6"`), C(27, 34, 17, 'none', `stroke="${k.sunD}" stroke-width="7"`), C(27, 34, 12, 'none', `stroke="${k.brown}" stroke-width="4.600"`), L('M27 14V18M9.500 44L13 42M44.500 44L41 42', '#FFF0BF', 3)))]],
      'fountain-pen': [1.6, { pen: '0|12 x-3 y-2|22 x-24 y2 r3|34 x-15 y-3 r-5|46 x-6 y2 r4|60 x4 y-1 r-4|74 x4 y-8 r8 ~o|88 y1|100', line: sweep(20, 60, 78, 94), rest: '0|20 w.4|60 w1.1|78|100' }, [
        A('rest', 6, 59, L('M6 59.500H58', '#D5DEF6', 4)), H('line', 26, 51, DL('M6 51Q11 41 16 50T27 50T38 50', k.blue, 4.600)), A('pen', 30, 52, T('translate(29 53) rotate(42)', nibPen('#38407A', k.sun), R(-9, -58, 18, 18, 6, '#5461A8')))]],
    },
  };
};
