import { useEffect } from 'react'
import { ReactLenis, useLenis } from 'lenis/react'
import { setLenisInstance } from '../utils/lenisBridge'
import ScrollProgress from './ScrollProgress'

function LenisRegistrar() {
  const lenis = useLenis()
  useEffect(() => {
    setLenisInstance(lenis)
    return () => setLenisInstance(null)
  }, [lenis])
  return null
}

export default function DesktopScrollEffects() {
  return (
    <ReactLenis
      root
      options={{
        duration: 0.9,
        easing: (t) => 1 - Math.pow(1 - t, 3),
        smoothWheel: true,
      }}
    >
      <LenisRegistrar />
      <ScrollProgress />
    </ReactLenis>
  )
}
