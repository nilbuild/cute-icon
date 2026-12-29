<img src=".github/logo.svg" width="160" alt="A smiling face nodding along in headphones">

# /cute-icon

Skill to draw animated icons for your app or site. Say what it should do, then fine-tune it in plain words.

**[See all the icons &rarr;](https://kamran.fyi/cute-icon)**

<img src=".github/icons.svg" width="832" alt="Twenty-four icons playing their animations">

## Make your own

Install the skill

```bash
npx skills add nilbuild/cute-icon
```

Then ask your agent

```bash
/cute-icon a mailbox, the flag goes up when a letter lands
/cute-icon six icons for my bakery site, paper style
/cute-icon sidebar icons without faces, in #0F766E
```

It plans the scene, draws it, looks at its own drawing frame by frame, and fixes what looks off. The rules it follows are in [`reference/drawing.md`](reference/drawing.md).

## Keep talking to it

```
/cute-icon a flower growing in a pot
make the petals blue
add a bee
give it sunglasses
now make it dance
```

## With a face or without

```
/cute-icon a bell
/cute-icon a bell, no face
```

Faces suit empty states and feature lists. Without a face suits menus and buttons.

## Styles

`colour`, `puffy`, `line`, `riso`, `paper`, `sticker`, or `mono` with your brand colour. Name one in your prompt.

## Examples

There are 1,402 in [`svg`](svg), 373 with a face and 1,029 without. Paste one into your HTML and it plays on hover. The SVG has to be inline: inside an `<img>` tag it shows but does not react.

To play an icon when its button or card is hovered, put the class `cute` on the parent.

```html
<button class="cute">
  <svg>…</svg>
  Send
</button>
```

Their drawings are in [`examples`](examples) and [`library`](library). Run `npm run build` after a change, then open `dist/index.html` to see them.

## Licence

MIT © [Kamran Ahmed](https://kamran.fyi).
