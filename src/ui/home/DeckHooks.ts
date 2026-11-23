import { useEffect, useState, type RefObject } from 'react'

const REDUCE = '(prefers-reduced-motion: reduce)'

export function useReducedMotion() {
  const [reduce, setReduce] = useState(() => matchMedia(REDUCE).matches)
  useEffect(() => {
    const mq = matchMedia(REDUCE)
    const on = () => setReduce(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return reduce
}

export function useInView(ref: RefObject<Element | null>, rootMargin = '0px') {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin })
    io.observe(el)
    return () => io.disconnect()
  }, [ref, rootMargin])
  return inView
}

const DWELL = 2500

export function whenIdle(fn: () => void, timeout = 2000): () => void {
  let cancelIdle = () => {}
  const wait = window.setTimeout(() => {
    if (typeof requestIdleCallback === 'function') {
      const id = requestIdleCallback(fn, { timeout })
      cancelIdle = () => cancelIdleCallback(id)
    } else fn()
  }, DWELL)
  return () => {
    window.clearTimeout(wait)
    cancelIdle()
  }
}

export function useArmed(ref: RefObject<Element | null>, rootMargin = '200px') {
  const near = useInView(ref, rootMargin)
  const [armed, setArmed] = useState(false)
  useEffect(() => {
    if (!near || armed) return
    return whenIdle(() => setArmed(true))
  }, [near, armed])
  return armed
}
