export default ({ A, C, H, clip, flat, k, spark, star }) => {
  

  return {
    cute: {
    
    },
    simple: {
      'dark-mode': [1.7, { veil: '0|10 x2|40 x-24 ~o|60 x-24|90 x1.500|100', star: '0 s.2|32 s.2|44 s1.2 o1|58 s.95 o1|66 s1.1 o1|74 s.2|100 s.2', body: '0|40 s.95|60 s.95|90 s1.03|100', at: '32 32' }, [
        C(32, 32, 28, '#5B5596'), C(32, 32, 21.5, k.sun), clip(C(32, 32, 21.5, '#fff'), A('veil', 32, 32, flat(32, 8, 50, 48, 0, '#3A3676')), H('star', 32, 32, spark(27, 27, 0.9, '#FFE9A8'), spark(39, 38, 0.6, '#FFE9A8')))]],
    },
  };
};
