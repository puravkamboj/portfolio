let lenisInstance = null

export function setLenisInstance(instance) {
  lenisInstance = instance || null
}

export function getLenisInstance() {
  return lenisInstance
}
