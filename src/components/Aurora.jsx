const R1 = 'clamp(260px, 30vw, 440px)'
const R2 = 'clamp(220px, 24vw, 360px)'

const GRADIENT = [
  `radial-gradient(${R1} ${R1} at 10% 10%, rgba(242,181,68,0.12), transparent 70%)`,
  `radial-gradient(${R2} ${R2} at 88% 25%, rgba(255,122,74,0.1), transparent 70%)`,
  `radial-gradient(${R1} ${R1} at 86% 88%, rgba(242,181,68,0.11), transparent 70%)`,
].join(', ')

export default function Aurora() {
  return <div className="aurora" style={{ backgroundImage: GRADIENT }} />
}
