// Each function returns a Float32Array of xyz target positions for n particles.
// The same particles move from shape to shape as the visitor scrolls.

const TAU = Math.PI * 2

// A seeded generator keeps the shapes identical on every visit.
function seeded(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

function build(n, seed, point) {
  const random = seeded(seed)
  const out = new Float32Array(n * 3)
  for (let i = 0; i < n; i += 1) out.set(point(i, random, i / n), i * 3)
  return out
}

/** Raw data: a loose cloud. */
const cloud = (n) =>
  build(n, 11, (i, r) => {
    const y = r() * 2 - 1
    const a = r() * TAU
    const radius = 2.2 * Math.cbrt(r())
    const flat = Math.sqrt(1 - y * y)
    return [Math.cos(a) * flat * radius, y * radius, Math.sin(a) * flat * radius]
  })

/** A coffee cup with saucer, handle and steam. */
const cup = (n) =>
  build(n, 23, (i, r) => {
    const part = r()
    const a = r() * TAU
    if (part < 0.52) {
      const h = r()
      const radius = 0.95 + 0.3 * h
      return [Math.cos(a) * radius, h * 1.8 - 1.1, Math.sin(a) * radius]
    }
    if (part < 0.62) {
      const radius = 1.2 * Math.sqrt(r())
      return [Math.cos(a) * radius, 0.58, Math.sin(a) * radius]
    }
    if (part < 0.72) {
      const t = r() * Math.PI - Math.PI / 2
      return [1.15 + Math.cos(t) * 0.6, -0.1 + Math.sin(t) * 0.55, (r() - 0.5) * 0.14]
    }
    if (part < 0.88) {
      const radius = 1.3 + 0.7 * r()
      return [Math.cos(a) * radius, -1.2 + (radius - 1.3) * 0.18, Math.sin(a) * radius]
    }
    const strand = Math.floor(r() * 3) - 1
    const h = r()
    return [strand * 0.45 + Math.sin(h * 7 + strand) * 0.18, 0.8 + h * 1.5, (r() - 0.5) * 0.15]
  })

/** Clusters: one per skill group. */
const clusters = (n) =>
  build(n, 37, (i, r) => {
    const group = i % 7
    const angle = (group / 6) * TAU
    const centre = group === 6 ? [0, 0] : [Math.cos(angle) * 1.8, Math.sin(angle) * 1.8]
    const radius = 0.5 * Math.cbrt(r())
    const a = r() * TAU
    const y = r() * 2 - 1
    const flat = Math.sqrt(1 - y * y)
    return [centre[0] + Math.cos(a) * flat * radius, centre[1] + y * radius, Math.sin(a) * flat * radius]
  })

/** A layered neural network: nodes plus the links between them. */
const network = (n) => {
  const layers = [4, 6, 6, 3]
  const nodes = layers.map((count, l) =>
    Array.from({ length: count }, (_, k) => [(l - 1.5) * 1.35, (k - (count - 1) / 2) * 0.72, ((k + l) % 2) * 0.4 - 0.2]),
  )
  return build(n, 41, (i, r) => {
    const layer = Math.floor(r() * 3)
    const from = nodes[layer][Math.floor(r() * layers[layer])]
    const to = nodes[layer + 1][Math.floor(r() * layers[layer + 1])]
    if (r() < 0.45) {
      const node = r() < 0.5 ? from : to
      return node.map((v) => v + (r() - 0.5) * 0.2)
    }
    const t = r()
    return from.map((v, axis) => v + (to[axis] - v) * t)
  })
}

/** A double helix for the experience timeline. */
const helix = (n) =>
  build(n, 53, (i, r, f) => {
    const a = f * TAU * 4 + (i % 2) * Math.PI
    const y = f * 4.4 - 2.2
    if (r() < 0.15) {
      const t = r() * 2 - 1
      return [Math.cos(a) * t, y, Math.sin(a) * t]
    }
    return [Math.cos(a) + (r() - 0.5) * 0.08, y, Math.sin(a) + (r() - 0.5) * 0.08]
  })

/** Rising columns for education. */
const bars = (n) =>
  build(n, 67, (i, r) => {
    const column = Math.floor(r() * 5)
    const height = 1 + column * 0.65
    return [(column - 2) * 0.85 + (r() - 0.5) * 0.45, r() * height - 1.8, (r() - 0.5) * 0.45]
  })

/** A ring for certifications. */
const ring = (n) =>
  build(n, 71, (i, r) => {
    const a = r() * TAU
    const b = r() * TAU
    const tube = 0.42 * Math.sqrt(r())
    const radius = 1.7 + Math.cos(b) * tube
    return [Math.cos(a) * radius, Math.sin(a) * radius, Math.sin(b) * tube]
  })

/** Section id to shape, in page order. */
export const shapeBuilders = {
  home: cloud,
  about: cup,
  skills: clusters,
  projects: network,
  experience: helix,
  education: bars,
  certifications: ring,
  contact: cup,
}
