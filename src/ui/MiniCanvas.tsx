import { useEffect, useRef } from 'react'

export function MiniCanvas({ width, height, draw, className }: { width: number; height: number; draw(ctx: CanvasRenderingContext2D, w: number, h: number): void; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = ref.current
    if (!c) return
    const dpr = window.devicePixelRatio || 1
    c.width = Math.round(width * dpr)
    c.height = Math.round(height * dpr)
    const ctx = c.getContext('2d')!
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, width, height)
    draw(ctx, width, height)
  }, [width, height, draw])
  return <canvas ref={ref} className={className} style={{ width, height }} aria-hidden="true" />
}
