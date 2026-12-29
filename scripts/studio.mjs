#!/usr/bin/env node
import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { doubts, make, read, twins, wrap } from '../src/make.mjs';
import { film } from '../src/film.mjs';
import { component } from '../src/react.mjs';
import { STYLES } from '../src/styles.mjs';

const words = process.argv.slice(2);
const flag = (name, usual) => {
  const at = words.indexOf(`--${name}`);
  if (at < 0) {
    return usual;
  }
  const [, value] = words.splice(at, 2);
  return value;
};
const yes = (name) => {
  const at = words.indexOf(`--${name}`);
  if (at < 0) {
    return false;
  }
  words.splice(at, 1);
  return true;
};
const help = `studio.mjs check <file>                     find mistakes and weak motion
studio.mjs look <file> [names] --out a.png   see icons frame by frame (--dark, --frames 8, --zoom 1.3)
studio.mjs wall <file> [names] --out a.png   see icons at rest (--dark, --cols 12, --zoom 3, --size 24 for real pixels)
                                             --with penguin,boba puts finished examples beside yours
studio.mjs save <file> <folder> [names]      write each icon as an SVG file (--react for components, --force to replace)

--style ${Object.keys(STYLES).join('|')}   change the finish, on look, wall and save
--style mono=#5280FF                                  one colour, yours
--style line=#17151D                                  pale outline for a dark page of that colour

names is a comma list such as mail,mail-simple
The finished examples are in the examples folder`;

const out = resolve(flag('out', 'icons.png'));
const frames = +flag('frames', 8);
const size = +flag('size', 0);
const zoom = size ? size / 68 : +flag('zoom', 1.3);
const beside = flag('with', '');
const cols = +flag('cols', 12);
const bg = yes('dark') ? '#17161c' : '#ffffff';
const force = yes('force');
const style = flag('style', 'colour');
const react = yes('react');
const [job, file, ...more] = words;
const [folder, only] = job === 'save' ? more : [null, more[0]];

const gather = async () => {
  const wanted = only?.split(',');
  const made = [];
  for (const [name, icon] of await read(file)) {
    if (wanted && !wanted.includes(name)) {
      continue;
    }
    try {
      made.push(make(name, icon, style));
    } catch (e) {
      console.log(`✗ ${e.message}`);
      process.exitCode = 1;
    }
  }
  return made;
};

const examples = async () => {
  if (!beside) {
    return [];
  }
  const root = new URL('../examples/', import.meta.url).pathname;
  const files = readdirSync(root).filter((f) => f.endsWith('.mjs'));
  const all = new Map((await Promise.all(files.map((f) => read(root + f)))).flat());
  return beside.split(',').map((name) => {
    if (!all.has(name)) {
      throw new Error(`no example called ${name}: use ${[...all.keys()].join(', ')}`);
    }
    return make(`example-${name}`, all.get(name), style);
  });
};

const jobs = {
  check: async () => {
    const list = await gather();
    const same = new Set(twins(list));
    const twin = (i) => (same.has(i.name) ? ['mostly the cute drawing without its face: draw the simple one afresh'] : []);
    const weak = list.map((i) => [i.name, [...doubts(i), ...twin(i)]]).filter(([, d]) => d.length);
    weak.forEach(([n, d]) => console.log(`? ${n}: ${d.join('; ')}`));
    console.log(`${list.length} icons, ${weak.length} to look at again`);
  },
  look: async () => {
    const list = await gather();
    console.log(await film(list, out, { bg, frames, zoom }));
  },
  wall: async () => {
    const list = [...await gather(), ...await examples()];
    console.log(await film(list, out, { bg, zoom, cols, rest: true }));
  },
  save: async () => {
    mkdirSync(folder, { recursive: true });
    (await gather()).forEach((i) => {
      const [title, text] = react ? component(i.name, wrap(i)) : [`${i.name}.svg`, wrap(i)];
      const to = `${folder}/${title}`;
      if (existsSync(to) && !force) {
        console.log(`kept ${to}, add --force to replace it`);
        return;
      }
      writeFileSync(to, text);
      console.log(to);
    });
  },
};

if (!jobs[job] || !file || (job === 'save' && !folder)) {
  console.log(help);
  process.exit(jobs[job] ? 1 : 0);
}
try {
  await jobs[job]();
} catch (e) {
  console.log(`✗ ${e.message}`);
  process.exitCode = 1;
}
