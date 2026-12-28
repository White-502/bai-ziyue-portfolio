import { useEffect, useRef } from 'react'

const RIBBONS = [
  { y: 0.13, amp: 0.06, freq: 1.18, speed: 0.17, phase: 0.2, thick: 56, tilt: -0.05, count: 190, opacity: 0.44 },
  { y: 0.2, amp: 0.085, freq: 1.42, speed: 0.21, phase: 1.4, thick: 78, tilt: -0.11, count: 230, opacity: 0.5 },
  { y: 0.29, amp: 0.068, freq: 1.24, speed: -0.16, phase: 2.7, thick: 60, tilt: -0.08, count: 210, opacity: 0.42 },
  { y: 0.4, amp: 0.095, freq: 1.08, speed: 0.145, phase: 4.1, thick: 94, tilt: -0.14, count: 250, opacity: 0.48 },
  { y: 0.5, amp: 0.072, freq: 1.56, speed: -0.19, phase: 5.2, thick: 70, tilt: -0.065, count: 230, opacity: 0.46 },
  { y: 0.6, amp: 0.105, freq: 1.2, speed: 0.17, phase: 0.8, thick: 102, tilt: -0.12, count: 260, opacity: 0.5 },
  { y: 0.7, amp: 0.082, freq: 1.38, speed: -0.175, phase: 2.1, thick: 76, tilt: -0.07, count: 230, opacity: 0.48 },
  { y: 0.81, amp: 0.095, freq: 1.1, speed: 0.16, phase: 3.6, thick: 88, tilt: -0.1, count: 240, opacity: 0.5 },
  { y: 0.9, amp: 0.058, freq: 1.62, speed: 0.22, phase: 5.7, thick: 48, tilt: -0.035, count: 190, opacity: 0.4 },
]

const PALETTES = [
  ['rgba(238, 202, 148, ', 'rgba(213, 163, 101, ', 'rgba(255, 227, 185, ', 'rgba(186, 134, 89, '],
  ['rgba(229, 195, 151, ', 'rgba(190, 142, 95, ', 'rgba(247, 218, 180, ', 'rgba(157, 116, 86, '],
  ['rgba(211, 190, 163, ', 'rgba(173, 146, 119, ', 'rgba(241, 219, 188, ', 'rgba(146, 119, 102, '],
]

function mulberry32(seed) {
  let value = seed
  return () => {
    value |= 0
    value = (value + 0x6d2b79f5) | 0
    let result = Math.imul(value ^ (value >>> 15), 1 | value)
    result = (result + Math.imul(result ^ (result >>> 7), 61 | result)) ^ result
    return ((result ^ (result >>> 14)) >>> 0) / 4294967296
  }
}

function buildParticles(ribbons) {
  return ribbons.map((ribbon, ribbonIndex) => {
    const random = mulberry32(9173 + ribbonIndex * 127)
    const palette = PALETTES[ribbonIndex % PALETTES.length]
    const groups = palette.map(() => [])

    const particleCount = Math.round(ribbon.count * 2.9)
    for (let index = 0; index < particleCount; index += 1) {
      const band = random()
      const colorIndex = Math.min(palette.length - 1, Math.floor(random() * palette.length))
      groups[colorIndex].push({
        u: random(),
        v: (random() + random() + random() - 1.5) / 1.5,
        size: 0.46 + random() ** 2.1 * 2.05,
        phase: random() * Math.PI * 2,
        shimmer: 0.25 + random() * 0.9,
        band,
        drift: 0.6 + random() * 1.1,
      })
    }

    return { ...ribbon, palette, groups }
  })
}

export default function GrainMass({ className = '' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const context = canvas.getContext('2d', { alpha: true })
    if (!context) return undefined

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ribbons = buildParticles(RIBBONS)
    let width = 0
    let height = 0
    let frame = 0
    let running = true
    const startedAt = performance.now()

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
    }

    const draw = (now) => {
      if (!running) return
      const time = reducedMotion ? 0 : (now - startedAt) / 1000
      context.clearRect(0, 0, width, height)
      context.globalCompositeOperation = 'lighter'

      for (const ribbon of ribbons) {
        const baseY = height * ribbon.y
        const tilt = height * ribbon.tilt
        const amplitude = height * ribbon.amp
        const thicknessBase = ribbon.thick * 1.16 * Math.max(0.72, Math.min(1.28, width / 1500))

        // Fine filaments bind the particle cloud into a sheer, fabric-like sheet.
        for (let strand = 0; strand < 7; strand += 1) {
          const offset = -0.92 + (strand / 6) * 1.84
          context.beginPath()
          for (let step = 0; step <= 76; step += 1) {
            const u = step / 76
            const angle = u * Math.PI * 2
            const primaryWave = Math.sin(angle * ribbon.freq + time * ribbon.speed + ribbon.phase) * amplitude
            const secondaryWave =
              Math.sin(angle * ribbon.freq * 1.73 - time * ribbon.speed * 0.62 + ribbon.phase * 0.71) *
              amplitude *
              0.34
            const billow = 0.5 + 0.5 * Math.sin(angle * ribbon.freq * 0.82 - time * ribbon.speed * 0.47 + ribbon.phase)
            const taper = 0.48 + 0.52 * Math.sin(Math.PI * u) ** 0.65
            const thickness = thicknessBase * (0.28 + billow * 1.02) * taper
            const x =
              -width * 0.09 +
              u * width * 1.18 +
              Math.sin(angle * 1.9 + time * ribbon.speed * 0.8 + ribbon.phase) * thickness * 0.16
            const y = baseY + (u - 0.5) * tilt + primaryWave + secondaryWave + offset * thickness

            if (step === 0) context.moveTo(x, y)
            else context.lineTo(x, y)
          }
          context.strokeStyle = `${ribbon.palette[strand % ribbon.palette.length]}${(
            0.105 * ribbon.opacity
          ).toFixed(3)})`
          context.lineWidth = 0.55 + (strand % 3) * 0.2
          context.stroke()
        }

        for (let groupIndex = 0; groupIndex < ribbon.groups.length; groupIndex += 1) {
          const particles = ribbon.groups[groupIndex]
          const colorPrefix = ribbon.palette[groupIndex]
          context.fillStyle = `${colorPrefix}${(0.7 * ribbon.opacity).toFixed(3)})`
          context.beginPath()

          for (const particle of particles) {
            const u = particle.u
            const angle = u * Math.PI * 2
            const primaryWave = Math.sin(angle * ribbon.freq + time * ribbon.speed + ribbon.phase) * amplitude
            const secondaryWave =
              Math.sin(angle * ribbon.freq * 1.73 - time * ribbon.speed * 0.62 + ribbon.phase * 0.71) *
              amplitude *
              0.34
            const billow = 0.5 + 0.5 * Math.sin(angle * ribbon.freq * 0.82 - time * ribbon.speed * 0.47 + ribbon.phase)
            const taper = 0.48 + 0.52 * Math.sin(Math.PI * u) ** 0.65
            const thickness = thicknessBase * (0.28 + billow * 1.02) * taper
            const x =
              -width * 0.09 +
              u * width * 1.18 +
              Math.sin(angle * 1.9 + time * ribbon.speed * 0.8 + ribbon.phase) * thickness * 0.16
            const y = baseY + (u - 0.5) * tilt + primaryWave + secondaryWave + particle.v * thickness
            const shimmer = 0.55 + 0.45 * Math.sin(time * particle.shimmer + particle.phase)
            const radius = particle.size * (0.76 + shimmer * 0.42) * (0.82 + (particle.band - 0.5) * 0.42)

            context.moveTo(x + radius, y)
            context.arc(x, y, radius, 0, Math.PI * 2)

            if (shimmer > 0.94 && particle.size > 1.25) {
              context.moveTo(x + radius * 2.8, y)
              context.arc(x, y, radius * 2.8, 0, Math.PI * 2)
            }
          }

          context.fill()
        }
      }

      // A second, very light pass adds depth without turning the field opaque.
      context.globalCompositeOperation = 'screen'
      const veil = context.createLinearGradient(0, 0, width, height)
      veil.addColorStop(0, 'rgba(218, 174, 118, 0.025)')
      veil.addColorStop(0.48, 'rgba(218, 182, 133, 0.048)')
      veil.addColorStop(1, 'rgba(122, 105, 91, 0.018)')
      context.fillStyle = veil
      context.fillRect(0, 0, width, height)

      if (!reducedMotion) frame = window.requestAnimationFrame(draw)
    }

    const handleVisibility = () => {
      if (document.hidden) {
        running = false
        window.cancelAnimationFrame(frame)
      } else if (!reducedMotion && !running) {
        running = true
        frame = window.requestAnimationFrame(draw)
      }
    }

    resize()
    frame = window.requestAnimationFrame(draw)
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', handleVisibility)

    return () => {
      running = false
      window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [])

  return (
    <div className={`grain-mass ${className}`.trim()} aria-hidden="true">
      <canvas ref={canvasRef} />
      <div className="grain-mass__veil" />
    </div>
  )
}
