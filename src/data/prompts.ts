export interface TexturePrompt {
  /** Unique, URL-safe identifier made from the name, e.g. "jersey-knit". */
  id: string
  /** Shown on the card, e.g. "001". */
  number: string
  name: string
  image: string
  /** The exact text placed on the clipboard. */
  prompt: string
}

const textures: Omit<TexturePrompt, 'id' | 'image' | 'prompt'>[] = [
  { number: '001', name: 'Recycled plastic' },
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

/** Every prompt in data/prompts, keyed by path. File names match the texture id. */
const texts = import.meta.glob<string>('./prompts/*.txt', {
  eager: true,
  query: '?raw',
  import: 'default',
})

export const prompts: TexturePrompt[] = textures.map((texture) => {
  const id = texture.name.toLowerCase().replaceAll(' ', '-')
  const image = images[`../assets/textures/${id}.webp`]
  if (!image) throw new Error(`Missing image: src/assets/textures/${id}.webp`)
  const prompt = texts[`./prompts/${id}.txt`]?.trim()
  if (!prompt) throw new Error(`Missing prompt: src/data/prompts/${id}.txt`)
  return { ...texture, id, image, prompt }
})
