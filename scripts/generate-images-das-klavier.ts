// © 2026 Benjamin Pasero. All rights reserved.
// https://github.com/bpasero/firlefanz

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import 'dotenv/config'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')

const apiKey = process.env.OPENAI_API_KEY
if (!apiKey) { console.error('Missing OPENAI_API_KEY'); process.exit(1) }

const storyDir = path.join(rootDir, 'public/stories/das-klavier')
fs.mkdirSync(storyDir, { recursive: true })

const S = "Bright, playful, hand-painted children's picture-book illustration in a gentle watercolor style — warm and friendly classic storybook art. NOT photorealistic, NOT 3D-rendered, NOT cinematic. Naturally colourful with a soft, gently warm palette of honey gold, warm wood brown, cream, soft sky blue, leaf green and a little rosy red — not neon, not over-saturated, and not dull or muddy either. Soft rounded shapes, friendly faces, light hand-drawn outlines, and gentle flat painterly shading. Soft even lighting, no harsh shadows."
const E = 'Warm, cosy and kid-friendly atmosphere — soft and welcoming, never gloomy, murky, dark, or scary, but also calm rather than loud or garish. Gentle colours with soft even lighting and no heavy dark shadows. No text, words, letters, labels, signs, or writing of any kind anywhere in the image — no brand names or lettering on any piano, no shop signs with writing, no sheet music with writing.'
const ANAT = 'with a row of soft rounded spikes down the back and tail, big friendly eyes, short rounded snout, small arms, chunky tail, and absolutely NO wings and NO horns (never draw little bat-wings or horns)'
const F = `Firlefanz is exactly ONE small, round, friendly green dragon/dinosaur creature (not human, no specific gender) ${ANAT} — there is exactly one Firlefanz in the entire image, never two`
const P = `Papalapapp is the same species as Firlefanz ${ANAT}, but clearly LARGER, taller and fatherly, wearing an orange scarf — there is exactly one Papalapapp in the entire image, never two`
const W = 'Meister Brummbass, the piano maker, is a big, round, jolly grey-brown walrus standing upright, with a huge bushy cream-coloured moustache, two short rounded tusks, small round spectacles and a moss-green craftsman apron. He is clearly a walrus, NOT a dragon or dinosaur — there is exactly one Meister Brummbass.'
const M = 'Frau Pling, the piano teacher, is a tiny snow-white mouse with pink ears, a long thin tail and a little red bow on her head — only about as big as one of Firlefanz\'s hands. She is clearly a mouse, NOT a dragon or dinosaur — there is exactly one Frau Pling.'
const OUTFIT = 'Firlefanz wears a small blue travel jacket, brown boots, a small green hat, a small brown backpack, and carries a little wooden walking stick.'
const CART = 'a big old-fashioned wooden handcart (a four-wheeled pull-wagon with wooden slatted ladder sides and a long pulling handle)'
const PIANO = 'a small, friendly, honey-brown wooden upright piano with gently rounded corners and a plain keyboard of white and black keys (completely plain wood, no lettering or logo anywhere on it)'
const SHOP = 'The piano shop is a bright, airy, high-ceilinged old workshop with tall arched windows letting in warm daylight, wooden floorboards, and many pianos standing all around: big ones and small ones, black ones, white ones and one sky-blue one, plus one enormous shiny black grand piano with its lid propped open.'
const TOWN = 'Klimperklang is a whimsical, sunny fairy-tale town where every house is shaped like a musical instrument — round drum houses with striped roofs, tall violin-shaped and cello-shaped houses with curly scroll chimneys, and houses with golden trumpet-bell balconies — along a gently curving lane paved with rounded cobblestones in soft pastel colours.'
const NO_TOYS = 'IMPORTANT: the only dragon-dinosaur creature anywhere in the image is Firlefanz himself — any toys must NOT be dragons or dinosaurs (a soft teddy bear or cloth bunny is fine), so there is never a second little dragon figure.'
const STYLE_REF = 'style-ref.png'

interface ImageSpec {
  filename: string
  prompt: string
  isStyleRef?: boolean
}

const images: ImageSpec[] = [
  {
    filename: STYLE_REF,
    prompt: `${S} Character reference sheet for a children's storybook, on a clean white background, consistent art style. Top row: ${F} Shown from the front, from the side, and waving cheerfully — wearing a small blue travel jacket, brown boots and a small green hat. Next to him ${P} Shown from front and side, clearly much bigger than Firlefanz. Middle row: ${W} Shown from front and side. Next to him ${M} Shown from front and side, very tiny compared with everyone else. Bottom row: ${PIANO}, shown once from the front with a little round wooden stool, and next to it ${CART}. Make every character clearly distinct in species, size and colour. Clean white background, multiple reference poses. ${E}`,
    isStyleRef: true
  },
  {
    filename: 'cover.png',
    prompt: `${S} A warm, inviting children's book cover. ${SHOP} In the centre foreground ${F} sits on a little round wooden stool at ${PIANO}, happily pressing the keys with both small hands and beaming with joy. ${M} She stands on top of the piano keys right beside his hands, cheerfully pointing at a key. Behind Firlefanz stands ${P}, smiling proudly, and a little further back ${W} watches kindly with his flippers folded over his apron. A few soft, simple musical notes float gently in the air above the piano. Golden daylight through the tall windows. Deeply warm, joyful, full of gentle wonder. ${E}`
  },
  {
    filename: 'page-1.png',
    prompt: `${S} Inside Firlefanz's cosy little bedroom on a bright fresh morning. ${F} has just woken and sits up in his small wooden bed, smiling and listening, drumming the fingers of both hands on his patchwork blanket. On the sill of the open window sits a small plump songbird singing with its beak open, a few soft simple musical notes drifting from it into the room. Warm morning sunshine, honey and cream tones. Soft, snug, tender mood. ${NO_TOYS} ${E}`
  },
  {
    filename: 'page-2.png',
    prompt: `${S} ${F} sits at his small wooden kitchen table at breakfast. On the table are a slice of bread with honey on a plate, a glass of warm milk and a little cup. Firlefanz gently taps the side of the glass with a small spoon, his head tilted, listening with delight; a tiny soft sparkle and one simple musical note rise from the glass. Warm cosy kitchen interior in soft honey and green tones, bright morning light through the window. ${NO_TOYS} ${E}`
  },
  {
    filename: 'page-3.png',
    prompt: `${S} In front of a little village cottage on a sunny morning. ${P} sits on a wooden bench holding a steaming cup of coffee, relaxed and smiling warmly. ${F} — not dressed for travelling yet: no jacket, no hat, no boots, no backpack, no clothes at all — stands in front of him on the garden path, looking up and asking an eager question, moving his small fingers in the air as if playing an invisible piano. Flowers along the path, soft green hills in the background. Calm, sunny, peaceful morning light. ${E}`
  },
  {
    filename: 'page-4.png',
    prompt: `${S} In the sunny garden in front of the little village cottage, beside an open wooden garden shed. ${F} is now dressed for travelling — ${OUTFIT} — and proudly holds up a small glass jar containing exactly seven round shiny golden coins that glitter softly. Next to him ${P} pulls ${CART} out of the shed and is laying a soft red-and-cream checked blanket into it. The cart is otherwise empty. Bright cheerful morning light, flowers and grass. Happy mood of setting off. ${E}`
  },
  {
    filename: 'page-5.png',
    prompt: `${S} A sweeping, gentle wide fantasy landscape seen from slightly above, showing a long winding path through many lands: sparkling blue seas with little islands, golden sand dunes, soft rounded mountains, ribbons of rivers with small bridges and patches of green forest, all under a warm bright sky with soft clouds. On the path in the foreground walk two small figures: ${P}, pulling ${CART} with a folded checked blanket in it behind him by its handle, and beside him ${F} — ${OUTFIT}. The trees bend softly in the breeze and gentle waves curl on the water. Grand sense of a journey, gentle wonder and warmth. ${E}`
  },
  {
    filename: 'page-6.png',
    prompt: `${S} ${TOWN} Seen from behind and slightly to the side: ${F} — ${OUTFIT} — has stopped in the lane and holds the hand of ${P}, who pulls ${CART} with a folded checked blanket in it. Where their feet touch the pastel cobblestones, tiny soft sparkles rise. At the far end of the lane stands the piano shop: a large friendly house shaped like an upright piano, with a wide arched doorway standing open and a softly shaded, gently mysterious interior behind it, from which soft wavy rings of deep sound ripple outwards. No other characters are visible. Bright sunny daylight, blue sky — curious and a little mysterious, but friendly and not scary. ${E}`
  },
  {
    filename: 'page-7.png',
    prompt: `${S} At the wide open arched doorway of the piano shop in the sunny cobbled lane. ${W} He has just stepped out of the doorway, laughing kindly with one flipper raised in a big welcoming wave, holding a small tuning wrench in the other. In front of him stand ${F} — ${OUTFIT} — looking up with a relieved, curious smile, and ${P} beside him with ${CART}. Through the open doorway behind the walrus one can see into the bright shop full of pianos: black ones, white ones, one sky-blue one and an enormous black grand piano with its lid open. Warm, funny, welcoming mood. ${E}`
  },
  {
    filename: 'page-8.png',
    prompt: `${S} ${SHOP} In a sunny back corner of the shop stands ${PIANO}, clearly the smallest and cosiest piano in the shop. ${F} — ${OUTFIT} — stands on tiptoe in front of it and presses one white key with a single finger, eyes shining with wonder; a tiny warm sparkle and one simple musical note rise from the key. On a small wooden table beside him lie exactly seven round shiny golden coins next to an empty glass jar. ${W} stands nearby nodding with a warm smile, and ${P} watches happily from behind. Further back a very large shiny golden piano and the huge black grand piano are visible. Tender, glowing, happy mood. ${E}`
  },
  {
    filename: 'page-9.png',
    prompt: `${S} ${SHOP} Close view of ${PIANO}. ${F} — wearing his small blue jacket, with his hat and backpack taken off — sits on a little round wooden stool in front of it, hands resting in his lap, watching with big attentive eyes. ${M} She hops merrily along the white piano keys in the middle of the keyboard, one little paw raised like a teacher explaining; tiny soft sparkles rise from the keys where she has stepped. ${P} sits on a wooden bench at the side, watching with a gentle smile. Warm daylight from the tall windows. Sweet, attentive, charming mood. ${E}`
  },
  {
    filename: 'page-10.png',
    prompt: `${S} ${SHOP} ${F} — wearing his small blue jacket, no hat — sits on the little round wooden stool at ${PIANO} and carefully plays three white keys with his small fingers, concentrating with a proud, happy smile. Three simple soft musical notes float up from the piano in a gentle arc. ${M} She stands on top of the piano, clapping her tiny paws with delight. Beside the piano ${P} claps his hands softly, beaming with pride, and ${W} smiles in the background. Warm golden daylight. Joyful but gentle mood of a first little success. ${E}`
  },
  {
    filename: 'page-11.png',
    prompt: `${S} ${TOWN} Late afternoon golden light. ${P} pulls ${CART} along the pastel cobbled lane, leaving town; standing upright in the cart is the small honey-brown upright piano, snugly covered with the soft red-and-cream checked blanket and tied with a rope, a corner of honey-brown wood and a few keys peeking out. ${F} — ${OUTFIT} — walks beside the cart with one hand resting on the piano, turning back to wave goodbye. In the background, in the arched doorway of the piano-shaped shop, ${W} waves a flipper, and ${M} She sits on the walrus's shoulder waving too. Warm, content, gently sleepy mood. ${E}`
  },
  {
    filename: 'page-12.png',
    prompt: `${S} Evening inside Firlefanz's cosy little living room, lit by one warm glowing lamp — soft golden lamplight, snug and bright enough, never dark or gloomy. By the window stands ${PIANO}; through the window a calm deep-blue evening sky with the first twinkling stars and a crescent moon. ${F} — no hat, no jacket, no backpack — sits on the little round wooden stool and plays softly with half-closed sleepy eyes and a peaceful smile; three small simple musical notes drift slowly upward. In a big soft armchair nearby ${P} has dozed off with a contented smile, his hands folded over his tummy. The checked blanket lies folded on the arm of the chair. Deeply calm, sleepy, tender bedtime mood. ${NO_TOYS} ${E}`
  },
]

async function generate(spec: ImageSpec, referenceImages: string[]): Promise<void> {
  console.log(`Generating ${spec.filename}...`)

  const existingRefs = referenceImages.filter(p => fs.existsSync(p))

  let res: Response
  if (existingRefs.length > 0) {
    const formData = new FormData()
    formData.append('model', 'gpt-image-2')
    formData.append('prompt', spec.prompt)
    formData.append('size', '1536x1024')
    formData.append('quality', 'high')
    for (const refPath of existingRefs) {
      const imageData = fs.readFileSync(refPath)
      const refName = path.basename(refPath)
      formData.append('image[]', new Blob([imageData], { type: 'image/png' }), refName)
    }
    res = await fetch('https://api.openai.com/v1/images/edits', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${apiKey}` },
      body: formData,
    })
  } else {
    res = await fetch('https://api.openai.com/v1/images/generations', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: 'gpt-image-2', prompt: spec.prompt, size: '1536x1024', quality: 'high' }),
    })
  }

  if (!res.ok) throw new Error(`API error: ${res.status} ${await res.text()}`)
  const data = await res.json() as { data?: { b64_json?: string }[] }
  const b64 = data.data?.[0]?.b64_json
  if (!b64) throw new Error('No image in response')
  const buf = Buffer.from(b64, 'base64')
  fs.writeFileSync(path.join(storyDir, spec.filename), buf)
  console.log(`  Saved ${spec.filename} (${(buf.length / 1024).toFixed(0)} KB)`)
}

const styleRefPath = path.join(storyDir, STYLE_REF)
let previousPagePath: string | null = null

const anyPageMissing = images.some(s => !s.isStyleRef && !fs.existsSync(path.join(storyDir, s.filename)))

for (const spec of images) {
  const outPath = path.join(storyDir, spec.filename)

  if (!spec.isStyleRef && fs.existsSync(outPath)) {
    console.log(`Skipping ${spec.filename} (already exists)`)
    previousPagePath = outPath
    continue
  }

  if (spec.isStyleRef && !anyPageMissing) {
    continue
  }

  try {
    const refs: string[] = []

    if (!spec.isStyleRef) {
      refs.push(styleRefPath)
    }

    if (previousPagePath) {
      refs.push(previousPagePath)
    }

    await generate(spec, refs)

    if (!spec.isStyleRef) {
      previousPagePath = path.join(storyDir, spec.filename)
    }
  } catch (e) { console.error(`  FAILED: ${(e as Error).message}`) }
  await new Promise((r) => setTimeout(r, 2000))
}

if (fs.existsSync(styleRefPath)) {
  fs.unlinkSync(styleRefPath)
  console.log(`\nCleaned up ${STYLE_REF}`)
}

console.log('\nDone!')
