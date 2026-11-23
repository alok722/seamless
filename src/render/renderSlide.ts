import { canvasSize, SLIDE_WIDTH } from '../model/formats'
import { isParked } from '../model/geometry'
import type { ProjectDoc } from '../model/types'
import type { Assets } from './assets'
import { drawBackground, drawItem } from './draw'

export type { ImageSource } from './assets'

function drawAll(ctx: CanvasRenderingContext2D, doc: ProjectDoc, assets: Assets, width: number, height: number) {
  drawBackground(ctx, doc, assets, width, height)
  for (const it of doc.items) if (!it.hidden && !isParked(it, width)) drawItem(ctx, it, assets)
}

function makeCanvas(width: number, height: number) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d', { colorSpace: 'srgb' })!
  ctx.imageSmoothingQuality = 'high'
  return { canvas, ctx }
}

export function renderSlide(doc: ProjectDoc, assets: Assets, index: number, scale = 1): HTMLCanvasElement {
  const { width, height } = canvasSize(doc)
  const { canvas, ctx } = makeCanvas(Math.round(SLIDE_WIDTH * scale), Math.round(height * scale))
  ctx.scale(scale, scale)
  ctx.translate(-index * SLIDE_WIDTH, 0)
  drawAll(ctx, doc, assets, width, height)
  return canvas
}

export function renderStrip(doc: ProjectDoc, assets: Assets, targetHeight: number): HTMLCanvasElement {
  const { width, height } = canvasSize(doc)
  const scale = targetHeight / height
  const { canvas, ctx } = makeCanvas(Math.max(1, Math.round(width * scale)), Math.max(1, Math.round(targetHeight)))
  ctx.scale(canvas.width / width, canvas.height / height)
  drawAll(ctx, doc, assets, width, height)
  return canvas
}
