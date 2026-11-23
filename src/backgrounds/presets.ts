import type { TextureStyle } from '../model/types'

export interface TexturePreset {
  id: string
  label: string
  style: TextureStyle
  colors: string[]
  seed: number
}

const p = (id: string, label: string, style: TextureStyle, colors: string[], seed: number): TexturePreset => ({ id, label, style, colors, seed })

export const TEXTURE_PRESETS: TexturePreset[] = [
  p('paper-cotton', 'Cotton paper', 'paper', ['#f6f1e7', '#e6dac4'], 3),
  p('paper-warm', 'Warm paper', 'paper', ['#f3e4cb', '#ddc6a0'], 8),
  p('paper-grey', 'Grey paper', 'paper', ['#ecebe7', '#d3d1cb'], 5),
  p('linen-white', 'White linen', 'linen', ['#f4f1ea', '#e2dacb'], 2),
  p('linen-flax', 'Flax linen', 'linen', ['#e2d6c1', '#c9b99c'], 6),
  p('linen-indigo', 'Indigo linen', 'linen', ['#3d4a63', '#2a3449'], 9),
  p('kraft', 'Kraft', 'kraft', ['#c9a57a', '#a98256', '#6e5034'], 4),
  p('kraft-light', 'Light kraft', 'kraft', ['#dcc3a0', '#c6a77c', '#8a6f4f'], 12),
  p('kraft-dark', 'Dark kraft', 'kraft', ['#8e6a45', '#6f512f', '#3f2c18'], 7),
  p('marble-carrara', 'Carrara', 'marble', ['#f4f3f1', '#e2e0dc', '#8d8f94'], 21),
  p('marble-nero', 'Nero marble', 'marble', ['#1c1c1e', '#2b2b2f', '#d9d6cf'], 14),
  p('marble-rosa', 'Rosa marble', 'marble', ['#f3e3e0', '#e6cbc4', '#a2766e'], 33),
  p('marble-verde', 'Verde marble', 'marble', ['#20352f', '#2e4c43', '#d7e3dc'], 8),
  p('terrazzo-classic', 'Terrazzo', 'terrazzo', ['#efebe4', '#d77f5f', '#5f7f8a', '#e6c36a'], 5),
  p('terrazzo-pastel', 'Pastel terrazzo', 'terrazzo', ['#faf4ef', '#f2b0a9', '#9ccbc2', '#f1d27f'], 11),
  p('terrazzo-dark', 'Dark terrazzo', 'terrazzo', ['#2b2a2c', '#e9e4dc', '#c9845f', '#7c9aa3'], 17),
  p('concrete', 'Concrete', 'concrete', ['#b8b6b1', '#9c9a95', '#76746f'], 3),
  p('concrete-light', 'Light concrete', 'concrete', ['#dcdad5', '#c4c2bc', '#a09e98'], 10),
  p('concrete-dark', 'Dark concrete', 'concrete', ['#5d5c5a', '#474644', '#2f2e2c'], 6),
  p('clouds-blue', 'Blue sky', 'clouds', ['#4f86d4', '#bcd6f2', '#ffffff', '#c3cedc'], 4),
  p('clouds-sunset', 'Sunset clouds', 'clouds', ['#e9806a', '#f9d3aa', '#fff3e6', '#d38c83'], 9),
  p('clouds-dusk', 'Dusk clouds', 'clouds', ['#33386f', '#c58fb3', '#f2dcea', '#8a7aa8'], 15),
  p('mesh-peach', 'Peach mesh', 'mesh', ['#ffd5c2', '#f7a6a1', '#fbe6b6', '#e5b3d3'], 2),
  p('mesh-ocean', 'Ocean mesh', 'mesh', ['#b6e3f4', '#6fa8dc', '#c5f0e3', '#8fb4e8'], 5),
  p('mesh-aurora', 'Aurora mesh', 'mesh', ['#1b1f3b', '#2f7f7a', '#6b45d8', '#1d3a5f'], 8),
  p('mesh-lilac', 'Lilac mesh', 'mesh', ['#e9e1ff', '#c9b8f5', '#ffd9ec', '#bfe3ff'], 13),
  p('bokeh-gold', 'Golden bokeh', 'bokeh', ['#1a1410', '#3a2a1c', '#ffcf7a', '#ff9f5a'], 3),
  p('bokeh-city', 'City bokeh', 'bokeh', ['#0d1020', '#1c2340', '#7fb2ff', '#ff7fb0'], 6),
  p('bokeh-fairy', 'Fairy lights', 'bokeh', ['#101512', '#1f2a22', '#fff2b3', '#b8ffd9'], 10),
  p('watercolor-blush', 'Blush wash', 'watercolor', ['#fbf8f3', '#f2b5b5', '#f6d5a8'], 4),
  p('watercolor-sea', 'Sea wash', 'watercolor', ['#f8faf9', '#9cc9d9', '#b9dcc8'], 7),
  p('watercolor-lavender', 'Lavender wash', 'watercolor', ['#faf8fc', '#c7b3e6', '#f0c1d6'], 12),
  p('plaster-lime', 'Lime plaster', 'plaster', ['#ece7de', '#d6cdbd'], 3),
  p('plaster-terracotta', 'Terracotta plaster', 'plaster', ['#d7a184', '#bd8162'], 8),
  p('plaster-sage', 'Sage plaster', 'plaster', ['#c9d1c0', '#adb8a1'], 5),
]
