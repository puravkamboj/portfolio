import { useEffect, useRef, useState } from 'react'

export default function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(true)
  const [armed, setArmed] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const rect = el.getBoundingClientRect()
    if (rect.top <= window.innerHeight * 0.94) {
      return
    }

    setArmed(true)
    setVisible(false)

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.01, rootMargin: '0px 0px 60px 0px' }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const motionClass = armed
    ? 'transition-[opacity,transform] duration-[620ms] ease-[cubic-bezier(0.16,1,0.3,1)]'
    : ''

  return (
    <div
      ref={ref}
      style={armed && delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`${motionClass} ${
        visible ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-4 scale-[0.99] opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  )
}
