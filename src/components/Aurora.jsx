// Radii are capped with clamp() so they don't balloon into a big
// undefined "stain" on wide/high-res monitors — vw alone has no ceiling.
const R1 = 'clamp(280px, 32vw, 460px)'
const R2 = 'clamp(240px, 26vw, 380px)'

const GRADIENT = [
  `radial-gradient(${R1} ${R1} at 10% 4%, rgba(242,181,68,0.13), transparent 70%)`,
  `radial-gradient(${R2} ${R2} at 88% 15%, rgba(255,122,74,0.11), transparent 70%)`,
  `radial-gradient(${R1} ${R1} at 6% 34%, rgba(201,143,36,0.11), transparent 70%)`,
  `radial-gradient(${R2} ${R2} at 92% 52%, rgba(242,181,68,0.1), transparent 70%)`,
  `radial-gradient(${R2} ${R2} at 10% 70%, rgba(255,122,74,0.1), transparent 70%)`,
  `radial-gradient(${R1} ${R1} at 86% 88%, rgba(242,181,68,0.12), transparent 70%)`,
].join(', ')

export default function Aurora() {
  return <div className="aurora" style={{ backgroundImage: GRADIENT }} />
}
