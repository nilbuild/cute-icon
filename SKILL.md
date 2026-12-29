---
name: cute-icon
description: Draws new animated SVG icons from a description, with a tiny face or without one, in seven styles, and checks them frame by frame. Then fine-tunes them from plain requests. Use when the user asks for a custom icon, an animated icon, a matching group of icons for a menu, feature list or empty state, wants emoji or plain icons replaced with something friendlier, wants an icon changed or restyled, or mentions cute-icon.
---

# cute-icon

Draws icons that act out a short scene when someone hovers over them. Each one is a single SVG file with its motion inside. No library is needed.

- **Cute** icons have a tiny face and a fuller scene. For empty states, feature lists, onboarding and anything 32px or larger.
- **Simple** icons have no face and fewer parts. For menus, toolbars, tables and anything under about 28px.

`<skill>` below is the folder that holds this file. Use its full path.

## Draw an icon

1. **Read [drawing.md](drawing.md) in full.** It holds the rules for shape, colour and motion, and every helper. An icon drawn without it will look rough.

2. **Read two or three drawings** that are close in shape or motion: [animals](icons/examples/animals.mjs), [food](icons/examples/food.mjs), [things](icons/examples/things.mjs), [a mix](icons/examples/cute.mjs), [everyday things with a face](icons/examples/faces.mjs), or without one: [simple](icons/examples/simple.mjs), [app](icons/examples/app.mjs). They set the bar. Hundreds more are in `<skill>/icons/library`, one file per subject: `ls <skill>/svg` lists every name, and `grep -rnE "^ +'?teapot'?:" <skill>/icons/library <skill>/icons/examples` finds a drawing. When the user names one, as in "the teapot example, but slower", copy that drawing with the constants it uses into the project file and change it there. Open `<skill>/svg` files or run `wall` on them to see how they look.

3. **Decide the scene.** One sentence: what the real thing looks like and what it does. "A toaster shakes, then the toast pops up and lands." If the user gave only a name, choose the scene yourself. Do not ask.

4. **Write it** in a file in the user's project, such as `cute-icons.mjs`. Keep that file, so the icons can be changed later.

   ```js
   export default ({ A, P, face, k, pinks, shine }) => ({
     cute: {
       'my-icon': [1.8, { lid: '0|14 y1|34 y-8 r-6 ~o|56 y1|74|100', blink: '0|20 h1.15|44 h.5|78 h.5|90|100' }, [
         P('M8 26H56V50Q56 60 46 60H18Q8 60 8 50Z', k.sky),
         A('lid', 32, 26, P('M10 17H54Q59 17 59 22T54 28H10Q5 28 5 22T10 17Z', k.skyD)),
         shine('M13 42V36', 2.6), face(32, 42, pinks),
       ]],
     },
     simple: {},
   });
   ```

   Asked for just "a bell", draw it with a face. "No face", or a place such as a menu, toolbar or table, means simple. A simple icon is a new drawing, not the cute one without its face. Plain symbols such as arrows and dots are simple only.

5. **Check it, then look at it.**

   ```bash
   node <skill>/src/studio.mjs check cute-icons.mjs
   node <skill>/src/studio.mjs wall cute-icons.mjs --out rest.png --zoom 3 --cols 4 --with penguin,boba
   node <skill>/src/studio.mjs look cute-icons.mjs --out frames.png
   ```

   `wall` shows each icon large and still, and `--with` puts finished examples beside yours to compare. `look` shows it frame by frame. Both need Chrome, or set `CHROME_PATH`. Open the pictures and go through the questions at the end of drawing.md. The first try is rarely good enough: expect two or three rounds. If a drawing is weak, draw it again from the start.

   If you cannot open pictures, say so, and ask the user to look at the file.

6. **Save it**, then put it on the page.

   ```bash
   node <skill>/src/studio.mjs save cute-icons.mjs src/icons
   node <skill>/src/studio.mjs save cute-icons.mjs src/icons --react
   ```

When drawing a group, view them side by side with `wall`. They should share the same weight and size, and each needs its own scene.

## Fine-tune it

Change the drawing in `cute-icons.mjs`, look again, and save with `--force`. Edit the icon in place and keep its name, so the page picks it up. Add a second one, such as `fox-awake`, only if the user wants both. Change what was asked and keep the rest as it was.

- **The scene:** "two scoops", "let it melt", "asleep". Redraw the parts and let the face and the motion follow. Melting ice cream drips, and it is not happy about it. [ice-cream.mjs](icons/examples/ice-cream.mjs) and [flower.mjs](icons/examples/flower.mjs) each show one icon taken through such changes.
- **The motion:** "higher", "slower", "calmer". Change the moments or the seconds. `check` may call a slow one long. Ignore that if slow was asked for.
- **Colour:** "make it green" means the main colour in the drawing. Its darker partners follow. "All in our brand colour" means `--style mono=#…`. "Use our brand colour" with other colours kept means the main colour again.
- **The finish:** add `--style` to `look`, `wall` and `save`.

| Style | |
|---|---|
| `colour` | the default |
| `puffy` | soft vinyl |
| `line` | ink outline, for light pages |
| `line=#17151D` | pale outline, for a dark page of that colour |
| `riso` | two-ink print |
| `paper` | cut paper |
| `sticker` | white die-cut edge |
| `mono=#5280FF` | one brand colour, exactly that one, and shades of it |

Use one style across a page. `line` often needs a simpler drawing: see Styles in drawing.md.

## Put it on the page

Look at the project first: the framework, where icons live, how big they are, and whether it has a dark theme.

- The SVG must be inline. In an `<img>` tag it shows but does not play.
- Set the size with `width` and `height`. Do not hide overflow on the parent, since some parts pop out a little.
- To play it when a whole button or card is hovered, put the class `cute` on that parent.
- To play it from code, add the class `cute-play` to a parent and remove it after 3 seconds.

```html
<a class="cute" href="/inbox"><svg>…</svg> Inbox</a>
```

With `--react` each icon is a component that takes `size`, `label`, `className` and `style`: `<ToasterIcon size={40} />`. For Vue, Svelte or Astro, import the SVG as raw text and render it as HTML.

- Beside a text label use `aria-hidden="true"`. An icon alone in a button needs a label on the button.
- If the same SVG is pasted twice by hand, rename the `id`s in the second copy. React components do this already.
- Do not recolour with `currentColor` or a filter. Change the colours in the drawing.
- Motion is already off for people who ask for less of it. Keep that rule in the file.
- In SVGO turn off `inlineStyles`, `minifyStyles` and `cleanupIds`.

Then open the page and hover over each icon, on every theme the project has.
