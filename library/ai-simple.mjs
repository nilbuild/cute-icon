export default ({ A, C, DL, H, L, k, n }) => {
  const links = [[0, 2], [0, 3], [0, 4], [1, 2], [1, 3], [1, 4], [2, 5], [3, 5], [4, 5]];
  const nodes = [[9, 20], [9, 44], [32, 9], [32, 32], [32, 55], [55, 32]];
  const wire = '#B7C5EE';

  return {
    cute: {
    
    },
    simple: {
      'neural-network': [1.7, { ...{ i: '0|8|18 s1.300 ~o|32|100', h: '0|26|38 s1.300 ~o|52|100', o: '0|48|60 s1.400 ~o|76|100', wa: '0|10 ~s|11 o1 d100|32 o1 ~o|50 o1|66|100', wb: '0|34 ~s|35 o1 d100|56 o1 ~o|70 o1|84|100', li: '0|8|15|16 o1|40 o1|47 o1|48|56|100', lh: '0|28|35|36 o1|56 o1|63 o1|64|72|100', lo: '0|50|57|58 o1|80 o1|87 o1|88|95|100', ringy: '0 s.5|56 s.5|64 s.8 o1|84 s1.250|100' } }, [
        ...links.map(([a, b]) => L(`M${nodes[a].join(' ')}L${nodes[b].join(' ')}`, wire, 3)), ...links.map(([a, b]) => H(a < 2 ? 'wa' : 'wb', 32, 32, DL(`M${nodes[a].join(' ')}L${nodes[b].join(' ')}`, a < 2 ? k.sun : k.pinkD, 3.200))), H('ringy', 55, 32, C(55, 32, 14, 'none', `stroke="${k.pink}" stroke-width="3.600"`)),
        ...nodes.map(([x, y], i) => { const [n, l, f] = i < 2 ? ['i', 'li', k.sun] : i < 5 ? ['h', 'lh', k.orange] : ['o', 'lo', k.berry]; const w = i < 2 ? i * 0.07 : i < 5 ? (i - 2) * 0.06 : 0; return A(`${n}@${w}`, x, y, C(x, y, 7, k.blue), H(`${l}@${w}`, x, y, C(x, y, 7, f))); })]],
    },
  };
};
