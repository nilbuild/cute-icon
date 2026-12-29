import { copyFileSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { make, read, wrap } from '../src/make.mjs';

const root = new URL('..', import.meta.url).pathname;
const dist = `${root}dist/`;
const base = process.argv.includes('--live') ? '/cute-icon/' : '';
const files = ['cute', 'ice-cream', 'flower', 'animals', 'food', 'things', 'simple', 'app', 'faces', 'music'];
const groups = ['animals', 'food', 'nature', 'people', 'places', 'transport'];
const rank = (f) => (groups.findIndex((g) => f.startsWith(g)) + 1 || 99);
const shelfFiles = readdirSync(`${root}icons/library`).filter((f) => f.endsWith('.mjs')).sort((a, b) => rank(a) - rank(b) || a.localeCompare(b));
const every = (await Promise.all([...files.map((f) => read(`${root}icons/examples/${f}.mjs`)), ...shelfFiles.map((f) => read(`${root}icons/library/${f}`))])).flat();
const drawn = new Map();
every.forEach(([name, icon]) => {
  if (drawn.has(name)) {
    throw new Error(`${name} is drawn twice`);
  }
  drawn.set(name, icon);
});
const get = (name, as = name, style = 'colour') => {
  if (!drawn.has(name)) {
    throw new Error(`no drawing called ${name}`);
  }
  const { svg, raw, css, end } = make(as, drawn.get(name), style);
  return { name, svg, raw, css, end };
};

const weak = new Set(['hand', 'tap', 'toggle', 'sticker', 'strawberry']);
const names = [...drawn.keys()].filter((n) => !/^(ice-cream|flower)-/.test(n) && !weak.has(n));
const order = `headphones fire penguin flower rocket koala
cupcake panda moon boba octopus peach
avocado tiger ghost cherries robot sunflower
bear donut jellyfish burger owl cactus
popcorn whale trophy ice-cream sloth planet
snowman popsicle turtle camera pumpkin coffee
lion cloud-sun fries gift mushroom ufo
taco snail car lollipop astronaut alarm-clock`.split(/\s+/);
const cute = names.filter((n) => !n.endsWith('-simple'));

const both = ['home', 'mail', 'bell', 'lock', 'calendar', 'pencil'];
const plain = `home search bell mail calendar user heart cart
star trash image lock pencil folder chat clock
globe link chart send bookmark settings download pin`.split(/\s+/);

const styles = [
  'colour', 'puffy', 'line', 'riso', 'paper', 'sticker', 'mono',
];
const steps = [
  ['flower', 'a flower growing in a pot'], ['flower-blue', 'make the petals blue'], ['flower-bee', 'add a bee'], ['flower-cool', 'give it sunglasses'], ['flower-dance', 'now make it dance'],
];

const hero = get('headphones', 'hero');
const page = ({ name, raw, css, end }) => ({ name, raw, css, end });
const firsts = [...order, ...plain.map((n) => `${n}-simple`), ...names];
const shelf = [...new Set([...firsts.filter((n) => !n.endsWith('-simple')), ...firsts])];
const words = Object.fromEntries(Object.entries(JSON.parse(readFileSync(`${root}site/words.json`, 'utf8'))).map(([word, to]) => [word, to.filter((n) => drawn.has(n) || drawn.has(`${n}-simple`))]).filter(([, to]) => to.length));
const filed = Object.entries(JSON.parse(readFileSync(`${root}site/topics.json`, 'utf8'))).map(([id, list]) => [id, list.split(' ')]);
const topicOf = new Map(filed.flatMap(([id, list]) => list.map((n) => [n, id])));
const lost = shelf.filter((n) => !topicOf.has(n.replace('-simple', '')));
if (lost.length) {
  throw new Error(`no topic in site/topics.json for ${lost.join(' ')}`);
}
const titles = { animals: 'Animals', app: 'App basics', food: 'Food and drink', nature: 'Nature and space', work: 'Work, money and code', fun: 'Music, sport and parties', travel: 'Places and travel', home: 'Home and style', people: 'People' };
const faces = { animals: 'penguin', app: 'bell-simple', food: 'taco', nature: 'planet', work: 'chart-simple', fun: 'basketball', travel: 'car', home: 'lamp', people: 'wizard' };
const topics = Object.entries(titles).map(([id, title]) => ({ id, title, icon: faces[id] }));
const picks = `penguin taco planet lamp koala boba bell-simple fire
  cupcake octopus sunflower chart-simple moon burger owl camera
  rocket popcorn whale teapot folder-simple avocado ghost car
  turtle cloud-sun donut wizard search-simple jellyfish gift snail
  robot ice-cream mushroom basketball tiger coffee wallet-simple air-balloon
  cactus alarm-clock lion fries ufo pumpkin panda chef`.split(/\s+/);
const front = new Set(['flower', ...both, ...both.map((n) => `${n}-simple`), ...picks]);
const data = {
  count: shelf.length,
  topics,
  picks,
  words,
  hero: page(get('headphones')),
  all: shelf.filter((n) => front.has(n)).map((n) => page(get(n))),
  styles,
  steps: steps.map(([name, say], i) => ({ ...page(get(name, `step-${i}`)), say })),
  faces: both,
  plain: both.map((n) => `${n}-simple`),
};
const code = ['colour', 'glow', 'styles', 'react'].map((f) => readFileSync(`${root}src/${f}.mjs`, 'utf8').replace(/^import .*\n/gm, '').replace(/^export (?=const)/gm, '')).join('\n');
rmSync(dist, { recursive: true, force: true });
mkdirSync(dist);
writeFileSync(`${dist}icons.js`, `window.ICONS=${JSON.stringify(data).replaceAll('</', '<\\/')};\nwindow.STUDIO=(() => {\n${code}\nreturn { restyle, component };\n})();\n`);
writeFileSync(`${dist}all.js`, `window.ALL=${JSON.stringify(shelf.map((n) => ({ ...page(get(n)), topic: topicOf.get(n.replace('-simple', '')) }))).replaceAll('</', '<\\/')};\n`);

rmSync(`${root}svg`, { recursive: true, force: true });
mkdirSync(`${root}svg`);
names.forEach((n) => writeFileSync(`${root}svg/${n}.svg`, wrap(get(n))));

const html = ['icons.js', 'all.js', 'icon.svg'].reduce((text, file) => {
  if (!text.includes(`"${file}"`) && !text.includes(`'${file}'`)) {
    throw new Error(`index.html has no ${file}`);
  }
  return text.replace(file, `${base}${file}`);
}, readFileSync(`${root}site/index.html`, 'utf8'));
writeFileSync(`${dist}index.html`, html);
copyFileSync(`${root}svg/headphones.svg`, `${dist}icon.svg`);
copyFileSync(`${root}site/og.png`, `${dist}og.png`);

const calm = '@media(prefers-reduced-motion:reduce){[class^=gd-]{animation:none!important}}';
const loop = (i) => i.css.replaceAll('& .', '.').replace(/(animation:\S+ [\d.]+s \S+ [\d.]+s) \d+/g, '$1 infinite');
writeFileSync(`${root}.github/logo.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-8 -8 80 76" width="160" height="152"><style>${loop(hero)}${calm}</style>${hero.svg}</svg>\n`);
const across = 8;
const cell = 104;
const shown = order.slice(0, 24).map((n) => get(n));
writeFileSync(`${root}.github/icons.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${across * cell} ${3 * cell}" width="${across * cell}"><style>${shown.map(loop).join('')}${calm}</style>${shown.map((i, at) => `<g transform="translate(${(at % across) * cell + 20} ${Math.floor(at / across) * cell + 24}) scale(1)">${i.svg}</g>`).join('')}</svg>\n`);
console.log(`${cute.length} cute, ${names.length - cute.length} simple`);
