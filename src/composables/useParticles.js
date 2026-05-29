import { onMounted, onUnmounted } from 'vue'

export function useParticles(canvasRef) {
  let animId, particles = []

  function resize(canvas) {
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
  }

  function build(canvas) {
    particles = []
    const count = Math.min(Math.floor((canvas.width * canvas.height) / 14000), 90)
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.6 + 0.4,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        alpha: Math.random() * 0.5 + 0.15,
        color: Math.random() > 0.5 ? '139,92,246' : '6,182,212',
      })
    }
  }

  function draw(canvas, ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy
      if (p.x < 0) p.x = canvas.width
      if (p.x > canvas.width) p.x = 0
      if (p.y < 0) p.y = canvas.height
      if (p.y > canvas.height) p.y = 0
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(${p.color},${p.alpha})`
      ctx.fill()
    })
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x
        const dy = particles[i].y - particles[j].y
        const d = Math.sqrt(dx * dx + dy * dy)
        if (d < 130) {
          ctx.beginPath()
          ctx.moveTo(particles[i].x, particles[i].y)
          ctx.lineTo(particles[j].x, particles[j].y)
          ctx.strokeStyle = `rgba(139,92,246,${0.12 * (1 - d / 130)})`
          ctx.lineWidth = 0.6
          ctx.stroke()
        }
      }
    }
    animId = requestAnimationFrame(() => draw(canvas, ctx))
  }

  function onResize(canvas) { resize(canvas); build(canvas) }

  onMounted(() => {
    const canvas = canvasRef.value
    const ctx = canvas.getContext('2d')
    resize(canvas)
    build(canvas)
    draw(canvas, ctx)
    window.addEventListener('resize', () => onResize(canvas))
  })

  onUnmounted(() => {
    cancelAnimationFrame(animId)
    window.removeEventListener('resize', onResize)
  })
}
