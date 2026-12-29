# Drawing an icon

An icon is a small character or object with one short scene. It is drawn in a 64 by 64 box and written as a few lines of JavaScript.

## Before you draw

Answer these in your head for every icon. If an answer is weak, the icon will be weak.

1. **What does the real thing look like?** Name the three features that make people recognise it. Draw those, drop the rest.
2. **What does the real thing do?** That is the scene. A kettle boils and its lid rattles. A stapler bites and leaves a staple. A judge bangs the gavel.
3. **Which view is clearest?** Side, front or three-quarter. A chair is clear from the side. A dumbbell needs both ends.
4. **Where does the face go?** On the largest calm surface. If there is none, or the thing is a plain symbol such as three dots or an arrow, make it simple only.

## The shape

- Start with one strong outline that reads as a solid black shape. Then add two to four details inside it.
- Draw the outline as **one path with curves**. Do not build it from boxes and circles laid side by side. Assembled parts show corners and gaps where they meet.
- **Every join is a curve.** Fingers flow into the palm, a neck flows into the shoulders, a spout grows out of the pot. No step, no notch, no square corner where two parts of the same colour meet.
- **Every outside corner is round.** Around 3 to 5 for small parts and 6 to 14 for bodies. Bases, trouser legs, box bottoms and sleeve ends too. Nothing ends in a sharp cut.
- **Marks on a surface stay on that surface.** Bands, stripes, liquid, labels and shadows are clipped to the outline with `clip()` or `B()`, so nothing pokes past the edge. Bands on a round thing curve with it.
- **Things made of segments** are the exception to one outline: a croissant, an armadillo, a bun. Draw each segment as a full smooth shape that runs well under the next one, from the back to the front. Their outer edges still line up in one flowing curve, and the end pieces taper and tuck in. If the ends hang down they read as legs.
- A part that sits in front must overlap the part behind by at least 3 units, so no gap opens when it moves.
- **Openings show depth.** A cup, bowl, bucket or box seen from slightly above has a curved rim, an inside and a rounded base. Never a dead straight cut line across the top with an oval laid on it.
- **A cut-out travels with its badge.** If a badge or lens moves, the gap cut around it moves too, or the body is whole while it is away. Never leave a bite behind.
- **Stay near the box.** A part that flies off lands on the icon next door. Keep every full-size part within about 16 units outside the 64 box. If it has to leave, fade it out there and back in on the other side, and leave something behind so the frame is never bare.
- **Trails, rays and sparks do not touch what they come from.** Leave a clear gap, taper them, and vary their length. A line stuck to a star looks like a stick.
- **Bumps belong to the outline.** The tips of a lemon, the thumb of a glove or the ear of a mug swell out of the body in one curve. They are not blobs pressed onto it.
- Curves must be smooth. Where two curve pieces meet, keep their handles in line. A flat spot or a kink is a fault.
- Fill the box: the drawing should reach about 4 to 6 units from the edge on its longer side. Center it by eye. Keep everything inside at rest.
- Lines are at least 3 thick, main strokes 5 to 8. Thinner lines vanish at small sizes.
- Give things weight: chunky, soft, a little squat. Not thin and technical.
- Keep real proportions between parts. A handle is long enough to hold, a lid is as wide as its pot.
- Side-on heads have one eye and one cheek. Necks are smooth.

## Colour

- One main colour, its darker partner for the parts behind or below, and one accent. Two or three hues in all.
- Use the palette in `k`. Every colour already gets a soft light from top to bottom, so draw flat and do not add your own gradients. A small pale highlight line is welcome.
- **Keep it calm.** One flat colour per part. No shaded edges, no shadow on the ground, at most one short `shine()` line. Before you finish, take out every mark the icon still reads without. Busy icons look worse than plain ones, above all in a grid.
- **Show the parts that name it.** A flower needs its stem and separate petals, a dinosaur its long jaw and its tail. If a part people look for is hidden, move or shrink what covers it.
- **Parts that touch must not share a hue.** Squint: if the front melts into the back, change one. A taco needs a dark back shell, a line of filling, deep green and true red behind a pale front. Darker orange behind orange is not enough.
- No pure white objects. Use `#EEF2FC` or `k.fog`. They must show on white and on dark pages.
- Cheeks are pink on warm colours. On blue and purple pass `pinks` to `face`, and on green and mint pass `mints`, or they turn grey.
- **Dark pages:** no near-black parts at the edge. Tyres and feet stay at `#4B5080` or lighter.
- The light runs over the whole 64 box, pale at the top and deeper at the bottom. A part that travels far, or is drawn around 0,0 and placed with `T()`, gets the wrong end of it and looks washed out. Wrap its colour: `own(k.blue)` lights the part by itself. Write hex colours in capitals, since small letters mean `own`.

**The palette `k`**, name and value. A name that ends in `D` is the darker partner.

- Warm: `coral` #FF6B5E, `coralD` #E2473F, `pink` #FF9CC6, `pinkD` #F26BA5, `berry` #F5477F, `berryD` #CC2C64, `sun` #FFCB3D, `sunD` #F5A623, `orange` #FF9A3C, `orangeD` #EC7424
- Cool: `mint` #3AD0A2, `mintD` #1DAE84, `leaf` #66C957, `leafD` #40A33E, `sky` #5ABEFF, `skyD` #2F97EA, `blue` #5280FF, `blueD` #355EDD, `grape` #9D7DFF, `grapeD` #7A55E8, `plum` #64549B
- Natural: `brown` #B97C50, `brownD` #925B37, `cocoa` #74452E, `cream` #FFE6C4, `creamD` #F6CB98
- Neutral: `white` #FFFFFF, `fog` #DCE2F4, `fogD` #BCC6E2, `grey` #A9B5D0, `greyD` #8391B3, `slate` #56638C, `ink` #2A2140


## The motion

Motion is what makes the set worth having. It must be a scene, not a wobble.

- **Something happens.** At least one part does its real job: opens, pours, spins, bites, rings, fills, launches, stamps. Moving or tilting the whole icon does not count on its own. Neither does a blink.
- **Tell it in beats, with a payoff.** One part moving once is thin. A rich icon has three beats: a wind-up, the main act, and a result that changes something. A stopwatch hand sweeps round, a ring draws behind it, the hand becomes a tick, two sparks fly off. Sound bars do not just bob: they swell one after another from the middle and flash through bright colours. A download arrow drops, the tray dips and catches it, a tick appears, then the arrow is back.
- **Give several parts a role.** At least three separate motions in most icons, each starting at its own time. Count them. Fine symbols such as a chevron may have two.
- **Let something appear or change:** a tick, a spark, a trail, a ring that draws, a burst of colour, a filled state, a number that changes, a new item. It is hidden at rest and gone by the end.
- **The payoff belongs to the subject.** A burst of little ticks or sparkles is the lazy ending. Use it on one icon in four at most, where something really pops, lands or clicks. Otherwise let the thing itself answer: the door glows, the lid shuts, the bird flies off, the number rolls over, the light turns on.
- **Colours change by covering, not by fading.** Fading from green to yellow or blue to orange goes through mud. Let the new colour grow from a point, wipe across, or pop in. Fading is fine between close colours. Numbers and letters never fade into each other.
- **Never leave the box empty.** Something recognisable stays in view in every frame.
- **Accents bring the colour.** Simple icons rest in one hue, and may flash two or three bright ones at the payoff.
- **Be able to see it from a metre away.** The main part moves at least 6 units, turns at least 15 degrees, or grows by a fifth.
- **Be quick.** Simple icons last 1.2 to 1.7, cute ones 1.6 to 2.1. The first clear move starts within the first tenth. No long pauses in the middle and no long quiet tail. Those are the numbers you write. It plays about a fifth faster, and `check` and `save` go by the time it really takes. Slower is fine when the user asks for it.
- **Give it weight.** A small wind-up, a fast main move, a slight overshoot, then settle. Heavy things squash when they land. Loose things lag behind.
- **Cause and effect.** The gavel lands, then the block jumps and the lines pop. Not everything at once.
- The body reacts to its own scene. The face reacts too: wide eyes before, happy eyes after.
- **Before and after scenes**, such as raw dough that comes out baked: rest on the finished state. Clear it away, bring in the raw one, and swap the two where nobody sees, behind a door, a lid or a puff.
- Start and end in the same rest pose, with no jump. Nothing at rest is mid-action, and no leftover lines or bits.
- Travelling things go all the way out and come back from the other side, or fade at the far end.
- Move things the way they move in life. Flat-based things hop or squash, they do not tip over. Hinged things turn at the hinge. Water falls.
- No fake 3D turns, no flattening to show the other side. No skew on something with a face.
- Nothing crosses the face. The face moves as one piece with its body.
- Moving parts must stay joined through the whole scene. Check the middle frames, not just the ends.
- Do not reuse one scene for many icons. If two icons in a row do the same thing, change one.

## Shapes people get wrong

Use the drawn ones from the kit. They took many rounds to get right.

- **Hand:** `hand(colour, x, y, size, turn, flip)`, with `x y` at the wrist. The thumb grows from the side of the palm. Two hands that clap have their thumbs on the same side.
- **Pointing hand:** `pointer(colour, x, y, size, turn)`, with `x y` at the fingertip. Put the tip on the middle of what it presses, and turn it about 190 to point down. Show it only while it presses.
- **Gears:** `const [one, two] = cogs(x1, y1, teeth1, x2, y2, teeth2)` gives two paths whose teeth fit together. Turn them opposite ways, in the ratio of their teeth: 72 one way for 10 teeth is 120 the other way for 6.
- **Switch:** the knob leaves the same gap at both ends and never slides past it.
- **A tool that draws:** the line ends exactly at the tip in every frame. Give the tool and the line the same start and end moments, use `~l` on both, and move the tool as far as the line is long. Turn the tool around its tip, and write left to right. See `pencil` in `icons/examples/faces.mjs`.
- **Peeling corner:** the fold line moves and the flap moves twice as far. Never scale the flap. See `sticker` in `icons/examples/cute.mjs`.

## Faults that came up again and again

Each of these was pointed out by a person looking at the set. Check for them by name.

| Icon | What was wrong | What to do |
|---|---|---|
| Hand | Fingers met the palm at square corners | One outline, fingers flow into the palm |
| Glove | The thumb was a blob pressed on the side | The thumb grows out of the fist and folds across it, with a crease |
| Lemon | Two knobs stuck on an oval | One outline that narrows into soft tips |
| Coffee cup | Straight rim with a flat oval under it | An oval rim with thickness, the drink inside it, curved sides |
| Computer mouse, drum | A band stuck out past the body | Clip it to the body and curve it with the surface |
| Ping pong bat | Bits showed behind, the handle did not join | One wooden outline, the rubber laid on top |
| Shooting star | A line was attached to the star | Tapered trails with a gap |
| Flashlight | Looked like a random tube | Wide head, narrow ribbed handle, a switch, a glass front and a beam that widens |
| Cash register | A box with a face | Keys, a screen, a slot and a drawer that slides out with money |
| Fireworks | Shapes only grew and faded | A rocket climbs with a tail, a pause, then it bursts into many streaks that fly out, droop and fade |
| Sticky note | The fold grew past the paper and showed a cut edge | Move the whole note, never scale a fold |
| Chair, dumbbell | Boxes pushed together, tilting | Proper view, real joints, a scene with weight |
| Superhero | Sharp cut corners at the base | Round the ends of clothes and shoulders |
| Badges | The badge slid off and left a round bite in the shoulder | Give the cut-out the same motion as the badge |
| Truck, plane | It drove a full width away, over the next icon | Move about 16 units, fade, then come back in from the other side |
| Angry face | Brows poked out of the head | Everything on a face stays inside it |
| Eye | It closed by squashing flat, like a flip | A lid slides down inside the outline and leaves a curved lash line |
| Numbers, letters | The old digit faded into the new one, both half visible | The old one rolls right out and the new one rolls in, inside a window clipped with `clip()` |
| Hole punch, watermelon | A simple icon whose two holes or seeds and a line read as a face | Change the view, or the number and place of the marks |
| Fries, noodles, baker | The simple one was the cute one with the face taken off, so it looked blank | A new picture: open, sliced, from above, from the side or from behind |
| Send | The plane left and its trail hung there alone | The trail is part of the plane and goes before it does |
| Highlighter, brush | The line ran ahead of the tip | Same moments and `~l` for both |
| Umbrella | Closing it squeezed the face thin | No face on a part that folds |
| Coin, key | It went thin as a sliver to look like a turn | Roll it, bounce it or turn it flat on the page |
| Settings gears | Teeth overlapped | `cogs()`, and matching speeds |
| Toggle | The knob slid past the left edge | Same gap at both ends |
| Button being pressed | The finger landed on the rim | Fingertip on the centre, shown only while it presses |
| Clapping hands | Thumbs pointed opposite ways | Same side, the far hand turned a little more |
| Lighthouse, robot | A boat crossed the face, an arm waved behind the head | Keep passing things below the face, and raised arms outside the head |
| Queue, exchange, mailbox | It ended on a different picture, then jumped back | Finish the story where it began: the last frame looks the same as the first |
| Panda, monkey, mouse, squirrel, bunny | The food shrank by itself and the mouth did nothing | Food comes to the mouth, the mouth opens, it closes on the food and a bite is missing, then it chews with crumbs. `eat([24, 50], 82)` gives the moments and `jaw(x, y)` the mouth, with `mouth: 'none'` on the face |
| Taco, radio, cassette | Every part was the same yellow or orange | A different hue for each part that touches |
| Boombox | Two speakers and a row of bars read as a skull with teeth | Bars in a display strip on top, the face between the speakers |
| Three dots, arrows | A face forced on a plain symbol | Simple only |

## With and without a face

- **Cute** has a tiny face and a fuller scene.
- **Simple** has no face. It is drawn again from the start with fewer parts, one main hue and a pale detail. It is not the cute one with the face removed. Pick another view, pose or moment: open instead of closed, side instead of front, a close-up, two instead of one. Being recognised still comes first: a heart is one heart, a warning is a triangle. For everyday names, make the difference with styling, hue and scene.

## Writing it

```js
export default ({ A, H, L, P, R, face, k }) => ({
  cute: {
    lamp: [1.9, { shade: '0|14 r-8|34 r7 ~o|56 r-3|78|100', beam: '0 s.8|20 s.8|40 o1 s1.05|80 o1|100', blink: '0|20 x-1.5|44 h.5|78 h.5|90|100' }, [
      H('beam', 32, 34, P('M18 34H46L56 60H8Z', '#FFE9A8')),
      L('M32 34V56', k.grey, 6), R(18, 54, 28, 7, 3.5, k.greyD),
      A('shade', 32, 8, P('M22 8H42L52 36H12Z', k.sun), face(32, 25, {})),
    ]],
  },
  simple: {},
});
```

An icon is `[seconds, motion, parts]`. Later parts are drawn on top.

**Drawing**

| | |
|---|---|
| `C(x, y, r, colour)` | circle |
| `E(x, y, rx, ry, colour, turn)` | ellipse |
| `R(x, y, w, h, corner, colour)` | box with soft, smooth corners |
| `flat(x, y, w, h, corner, colour, turn)` | plain rounded box, for small or turned ones. Extra attributes come after the turn, so write the `0`: `flat(…, 'none', 0, 'stroke="#D8EEFF"')`. The same holds for `R` and `E` |
| `P(d, colour)` | filled path |
| `shine(d, width, strength)` | pale highlight line |
| `deep(colour, by)` | a darker partner for a colour |
| `round(x, y, rx, ry)`, `box(x, y, w, h, corner)` | the path of a circle, oval or soft box, for `P` and `clip` |
| `P(poly('6,16 32,8 58,16 53,55', 4), colour)` | polygon with rounded corners, `x,y,corner` sets one alone |
| `P(blob('32,6 56,30 32,58 8,30'), colour)` | smooth closed curve through points |
| `P(star(x, y, outer, inner, points, turn, corner), colour)` | star |
| `L(d, colour, width)` | line with round ends |
| `DL(d, colour, width)` | line that can draw itself |
| `ring(count, x, y, distance, (x, y, turn) => …)` | things around a circle |
| `mir(parts)` | the parts and their mirror image |
| `T('translate(4 2) rotate(20)', …)` | move a group |
| `clip(shape, …)` | show parts only inside the shape |
| `B(shape, …)` | draw the shape, then parts clipped to it |
| `face(x, y, { gap, s, mouth, eyes, bx, cheek, glow })` | the face. `gap` 8 spreads the eyes, `s` 1 sizes it, `my` 4.5 is how far down the mouth sits, `bx` 5.2 how far out the cheeks sit. `eyes` is `dot happy sleep`, `mouth` is `smile cat open oh yawn sad none`, `blush: false` drops the cheeks, `ink` is the line colour. Only `dot` eyes can blink |
| `spark hrt note zed` | `(x, y, size, colour)` sparkle, heart, music note, z |

Also, with their usual values: `wheel(x, y, r, tyre, hub)`, `leaf(x, y, size, turn)` with `x y` at the stem, `puff(x, y, size, colour)` a little cloud, `shoulders(colour, x 32, y 62, width 48, height 19)` with `x y` at the middle of the base, `cuff(colour, x, y, size, turn)` a sleeve end under a hand, `skins` with `fair tan brown deep`, each `[main, dark]`, `own(colour)`, `pinks`, `mints`, and `hand`, `pointer`, `cogs` from above.

**Moving parts**

`A('name', x, y, …)` marks a part that moves. `x y` is the point it turns and grows from: put it on the hinge, the base or the wrist. `H(…)` is the same but hidden at rest. `A('name@0.1', …)` starts 0.1 seconds later, so one motion can ripple across several parts. Several parts may share a name. Every name needs a motion and every motion needs a part.

**Motion**

`'0|20 r10 y-3|50 ~o|100'` is a list of moments from 0 to 100, split by `|`. Give 0 and 100 always. A moment without values is the rest pose.

- `x y` move, `r` turn, `s` size, `w h` width and height, `o` see-through, `d` line drawing (100 hidden, 0 drawn)
- `~o` slow down, `~i` speed up, `~l` steady, `~b` bounce past, `~s` jump. It shapes the move to the next moment.
- `'0.4+0.6*2: 0|50 y-6|100'` waits 0.4 seconds, lasts 0.6, plays twice.
- `body` moves the whole icon and turns about `at: '32 58'`.
- `blink` drives the eyes and only works with a `face`. `h.1` is a quick blink, `h.5` held over two moments gives happy arcs, `h1.15` is wide, `x1.5` looks sideways. Leave it out for a plain blink.
- `r` turns clockwise when positive. Before you turn a flag, lid or lever, picture the free end and choose the sign that swings it up or outward, never across the front.
- **A face that changes**, such as asleep, awake, then a yawn: draw one `face()` for each look, `A('asleep', …)` for the one at rest and `H('awake', …)`, `H('yawning', …)` for the others, and switch with `~s`: `asleep: '0|18 ~s|19 o0|90 o0 ~s|91|100'`, `awake: '0|18 ~s|19 o1|44 o1 ~s|45|100'`. For eyes shut at rest use `eyes: 'sleep'`.
- To hide and redraw a line: `'0|12 ~s|13 o0 d100 ~s|15 d100|60 ~o|100'`
- A hidden part needs `o1` at the moments it shows. It is hidden at any moment without `o`.

## Styles

Every drawing can be saved in another finish with `--style`. The motion stays the same.

| | |
|---|---|
| `colour` | the default: flat, with a soft light from top to bottom |
| `puffy` | soft vinyl, rounded light on each part |
| `line` | ink outline on white |
| `line=#17151D` | pale outline for a dark page, filled with that page colour |
| `riso` | red and blue ink with dots |
| `paper` | cut paper, a small shadow under each piece |
| `sticker` | white die-cut edge |
| `mono=#5280FF` | the main colour becomes exactly this one, the rest are shades of it |

`puffy`, `paper` and `sticker` use SVG filters. Fine for a few icons at 40px and up, too heavy for a long list. Always look at the drawing in the finish you will save: `look my-icons.mjs --style line --out a.png`. `line` draws an outline round every patch of colour, so markings that look good in colour become clutter. Leave out patches near the face, tiny parts and face masks, and draw a simpler version for it. Its ink outline vanishes on dark pages, so give it the page colour there.

## Checking

```bash
node src/studio.mjs check my-icons.mjs
node src/studio.mjs look my-icons.mjs --out a.png
node src/studio.mjs look my-icons.mjs --out b.png --dark
```

`look` prints the moment under each frame, so a fault can be traced to its place in the motion. Add `--frames 16` for a closer look. `check` only finds slips in the code and weak motion. It cannot see a bad drawing.

Open the pictures and look at every frame. Be hard on it:

- Would a stranger name it in one second, with no label?
- Is any join square, stepped or open? Any corner sharp? Any mark past the edge?
- Is any curve lumpy or flat?
- In the middle frames, did a part come off, cross the face or show a cut edge?
- Can you tell from the frames alone what is happening?
- Are there three beats, and does something change at the payoff?
- Does it look as finished as the ones in `icons/examples`? See them together: `wall my-icons.mjs --with penguin,boba --zoom 3 --cols 4`.
- Does a simple one still read at its real size? `wall my-icons.mjs --size 24`.

If any answer is no, redraw it. Do not nudge a weak drawing.
