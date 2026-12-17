import { useEffect, useRef } from 'react'

export default function SmoothCollapse({
  open,
  desktopAlwaysOpen = true,
  className = '',
  innerClassName = '',
  children,
}) {
  const ref = useRef(null)
  const hasMounted = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const mq = window.matchMedia('(min-width: 768px)')
    const syncDesktop = () => {
      if (desktopAlwaysOpen && mq.matches) {
        el.style.height = ''
        el.style.opacity = ''
        el.style.overflow = ''
        return true
      }
      return false
    }

    const onMqChange = () => {
      if (!syncDesktop() && !open) {
        el.style.height = '0px'
        el.style.opacity = '0'
        el.style.overflow = 'hidden'
      }
    }
    mq.addEventListener('change', onMqChange)

    if (syncDesktop()) {
      return () => mq.removeEventListener('change', onMqChange)
    }

    if (!hasMounted.current) {
      hasMounted.current = true
      if (!open) {
        el.style.height = '0px'
        el.style.opacity = '0'
        el.style.overflow = 'hidden'
      }
      return () => mq.removeEventListener('change', onMqChange)
    }

    let cancelled = false
    let rafId = 0
    const onEnd = (e) => {
      if (cancelled || e.target !== el || e.propertyName !== 'height') return
      if (open) {
        el.style.height = 'auto'
        el.style.overflow = 'hidden'
      }
    }

    el.addEventListener('transitionend', onEnd)

    if (open) {
      el.style.overflow = 'hidden'
      el.style.height = '0px'
      el.style.opacity = '0'
      const targetHeight = el.scrollHeight
      rafId = requestAnimationFrame(() => {
        if (cancelled) return
        el.style.height = `${targetHeight}px`
        el.style.opacity = '1'
      })
    } else {
      el.style.overflow = 'hidden'
      el.style.height = `${el.scrollHeight}px`
      el.style.opacity = '1'
      void el.offsetHeight
      rafId = requestAnimationFrame(() => {
        if (cancelled) return
        el.style.height = '0px'
        el.style.opacity = '0'
      })
    }

    return () => {
      cancelled = true
      cancelAnimationFrame(rafId)
      el.removeEventListener('transitionend', onEnd)
      mq.removeEventListener('change', onMqChange)
    }
  }, [open, desktopAlwaysOpen])

  const desktopOverrides = desktopAlwaysOpen
    ? 'md:!h-auto md:!opacity-100 md:!overflow-visible'
    : ''

  return (
    <div
      ref={ref}
      aria-hidden={!open && !desktopAlwaysOpen ? true : undefined}
      className={`w-full max-w-full min-w-0 transition-[height,opacity] duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        open
          ? `opacity-100 overflow-hidden ${desktopOverrides}`
          : `h-0 overflow-hidden opacity-0 pointer-events-none md:pointer-events-auto ${desktopOverrides}`
      } ${className}`}
    >
      <div className={`min-w-0 max-w-full ${innerClassName}`}>{children}</div>
    </div>
  )
}
