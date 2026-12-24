'use client'

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const arrow =
  'pop-sm absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-card text-foreground'

// A horizontal row with arrow buttons, so a mouse can scroll it too.
export function ScrollStrip({ className, children }: { className: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [can, setCan] = useState({ back: false, forward: false })

  const update = useCallback(() => {
    const el = ref.current
    if (!el) return
    setCan({ back: el.scrollLeft > 1, forward: el.scrollLeft + el.clientWidth < el.scrollWidth - 1 })
  }, [])

  useEffect(() => {
    update()
    const observer = new ResizeObserver(update)
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [update])

  const move = (direction: 1 | -1) => {
    const el = ref.current
    if (!el) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <div className="relative">
      {/* Images change the row's width as they load, hence onLoadCapture. */}
      <div ref={ref} onScroll={update} onLoadCapture={update} className={`no-scrollbar flex overflow-x-auto ${className}`}>
        {children}
      </div>
      {can.back ? (
        <button type="button" onClick={() => move(-1)} aria-label="Scroll screenshots back" className={`${arrow} left-2`}>
          <ChevronLeft size={20} />
        </button>
      ) : null}
      {can.forward ? (
        <button type="button" onClick={() => move(1)} aria-label="Scroll screenshots forward" className={`${arrow} right-2`}>
          <ChevronRight size={20} />
        </button>
      ) : null}
    </div>
  )
}
