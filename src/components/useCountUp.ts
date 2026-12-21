import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

const prefersReducedMotion = () =>
  typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches

/** Counts up to `value` once the element scrolls into view (shows it straight away with reduced motion). */
export function useCountUp(value: number, duration = 1600) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })
  const [reduced] = useState(prefersReducedMotion)
  const [count, setCount] = useState(() => (reduced ? value : 0))

  useEffect(() => {
    if (!inView || reduced) return
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      setCount(Math.round(value * (1 - Math.pow(1 - progress, 3))))
      if (progress < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, reduced, value, duration])

  return { ref, count: reduced ? value : count }
}
