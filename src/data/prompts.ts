export interface TexturePrompt {
  /** Unique, URL-safe identifier made from the name, e.g. "jersey-knit". */
  id: string
  /** Shown on the card, e.g. "001". */
  number: string
  name: string
  image: string
  /** The exact text placed on the clipboard. Copying is disabled until it is set. */
  prompt?: string
}

// TODO: add the missing prompts.
const textures: Omit<TexturePrompt, 'id' | 'image'>[] = [
  {
    number: '001',
    name: 'Recycled plastic',
    prompt: `Use the uploaded logo as the exact shape. Turn it into one 3D object. Do not distort, stretch, warp, redraw, simplify or reinterpret the logo. Only add depth and material.

Material: Injection-moulded recycled plastic with a marbled, hand-mixed look. Neon, soft orange and pink swirl together in smoky, fluid streaks, as if two melted plastics were folded into each other and set mid-flow. Blends are mostly soft and cloudy, with a few sharper wisps and feathered veins. The colour runs through the full thickness of the plastic, not just the surface. Smooth finish with a slightly waxy feel, broad soft highlights and no mirror-like gloss. Mostly opaque, with a hint of translucency. Solid, chunky and lightweight, with rounded edges, shallow recessed panels and softly raised details. Small, honest moulding marks are visible: a fine seam line along the side, slight ripples, and tiny dents and uneven edges. Clean and new, with no scratches, dirt or speckles.

Composition: The logo floats centred, with generous empty space around it. View it from just top, so the front face stays dominant and instantly readable. Long telephoto lens, minimal perspective, the whole object in sharp focus.`,
  },
  { number: '002', name: 'Jersey knit' },
  { number: '003', name: 'Jelly-like glass' },
  { number: '004', name: 'Translucent plastic' },
  { number: '005', name: 'Inflatable plastic' },
  { number: '006', name: 'Tufted leather' },
  { number: '007', name: 'Terracotta clay' },
  { number: '008', name: 'Silicone rubber' },
  { number: '009', name: 'Aluminium foil' },
  { number: '010', name: 'Raw wool' },
  { number: '011', name: 'Alien skin' },
  { number: '012', name: 'Shell flakes' },
  { number: '013', name: 'Bubble wrap' },
  { number: '014', name: 'Cling film' },
  { number: '015', name: 'Gold foil' },
  { number: '016', name: 'Cotton rope' },
  { number: '017', name: 'Powdery mineral' },
  { number: '018', name: 'Mineral glass' },
  { number: '019', name: 'Recycled rubber' },
  { number: '020', name: 'Quilted cushion' },
  { number: '021', name: 'Plush faux fur' },
  { number: '022', name: 'Ocean planet' },
  { number: '023', name: 'Brain-like folds' },
  { number: '024', name: 'Pebbled leather' },
  { number: '025', name: 'Faceted metal' },
  { number: '026', name: 'Ribbed knit' },
  { number: '027', name: 'Draped cotton' },
  { number: '028', name: 'Whipped cream' },
  { number: '029', name: 'Moulded shapes' },
  { number: '030', name: 'Woven denim' },
  { number: '031', name: 'Steel tread plate' },
  { number: '032', name: 'Studded rubber' },
  { number: '033', name: 'Quilted canvas' },
  { number: '034', name: 'Short-pile faux fur' },
  { number: '035', name: 'Bubbling custard' },
  { number: '036', name: 'Flocked plush' },
  { number: '037', name: 'Electronics in glass' },
  { number: '038', name: 'Polymer shell' },
  { number: '039', name: 'Quilted foil' },
  { number: '040', name: 'Circuit board' },
  { number: '041', name: 'Bin-liner plastic' },
  { number: '042', name: 'Crystalline sugar' },
  { number: '043', name: 'Mossy rock' },
  { number: '044', name: 'Silver glitter' },
  { number: '045', name: 'Paper pulp' },
  { number: '046', name: 'Padded patchwork' },
  { number: '047', name: 'Woven canvas' },
  { number: '048', name: 'Graffiti plastic' },
  { number: '049', name: 'Speckled rubber' },
  { number: '050', name: 'Beaded gold' },
  { number: '051', name: 'Smoky crystal' },
]

/** Every image in assets/textures, keyed by path. File names match the texture id. */
const images = import.meta.glob<string>('../assets/textures/*.webp', {
  eager: true,
  import: 'default',
})

export const prompts: TexturePrompt[] = textures.map((texture) => {
  const id = texture.name.toLowerCase().replaceAll(' ', '-')
  const image = images[`../assets/textures/${id}.webp`]
  if (!image) throw new Error(`Missing image: src/assets/textures/${id}.webp`)
  return { ...texture, id, image }
})
