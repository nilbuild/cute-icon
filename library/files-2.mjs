export default ({ A, DL, L, P, flat, k, note }) => {
  const pink = 'M16 14H48C53 14 56 17 56 22V44L42 58H16C11 58 8 55 8 50V22C8 17 11 14 16 14Z';
  const curl = 'M56 44H48.500C44 44 42 46 42 50.500V58C47 56 54 49 56 44Z';

  return {
    cute: {
    
    },
    simple: {
      'sticky-note': [1.7, { note: '0|14 r0|30 r7 ~o|44 r-5|56 r3|68 r-1.500|80|100', pin: '0|16 y-9 ~o|28 y1.500 ~i|36|100', tick: '0|40 ~s|41 o0 d100 ~s|42 d100|62 ~o|100', line: '0|54 ~s|55 o0 d100 ~s|56 d100|78 ~o|100' }, [
        A('note', 32, 16, P(pink, k.pink), P(curl, k.berry), A('tick', 24, 40, DL('M17 39L22 44L31 33', '#FFF1F7', 5)), A('line', 40, 36, DL('M38 36H47', '#FFF1F7', 5))),
        A('pin', 32, 14, L('M32 14V20', k.greyD, 3), flat(25.500, 11, 13, 5, 2.500, k.blueD), flat(28, 5, 8, 9, 2.500, k.blue), flat(25.500, 2, 13, 5.500, 2.700, k.blue))]],
    },
  };
};
