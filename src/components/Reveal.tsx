import { useEffect, useRef, type ReactNode } from 'react'

/**
 * Scroll-triggered entrance. Content is visible by default (no JS, headless
 * renderers, reduced motion all see the finished state); the hidden initial
 * state is only applied once the observer is live.
 */
export default function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    el.classList.add('reveal-init')
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('reveal-in')
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      el.classList.remove('reveal-init', 'reveal-in')
    }
  }, [])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
