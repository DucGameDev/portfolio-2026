<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useTyping } from '@/composables/useTyping'
import { useParticles } from '@/composables/useParticles'

const canvasRef = ref(null)
useParticles(canvasRef)

const { text: typedText } = useTyping([
  'Scalable APIs', 'Laravel Apps', 'Clean Code',
  'REST Services', 'Database Systems', 'Microservices',
])

// Counters
const stats = [
  { target: 4, suffix: '+', label: 'Years Exp' },
  { target: 30, suffix: '+', label: 'Projects Done' },
  { target: 15, suffix: '+', label: 'Happy Clients' },
]
const counts = ref(stats.map(() => 0))
const statsEl = ref(null)

function animateCounter(idx, target) {
  const duration = 1500
  const step = target / (duration / 16)
  let current = 0
  const timer = setInterval(() => {
    current += step
    if (current >= target) { counts.value[idx] = target; clearInterval(timer) }
    else counts.value[idx] = Math.floor(current)
  }, 16)
}

// Parallax on hero visual
const heroVisual = ref(null)
function onMouseMove(e) {
  if (!heroVisual.value) return
  const x = (window.innerWidth / 2 - e.pageX) / 80
  const y = (window.innerHeight / 2 - e.pageY) / 80
  heroVisual.value.style.transform = `rotateY(${x * 0.5}deg) rotateX(${y * 0.5}deg)`
}

// Glitch
const nameRef = ref(null)
let glitchTimer
function startGlitch() {
  glitchTimer = setInterval(() => {
    nameRef.value?.classList.add('animate-glitch')
    setTimeout(() => nameRef.value?.classList.remove('animate-glitch'), 300)
  }, 6000)
}

onMounted(() => {
  // threshold: 0 = fires as soon as element enters viewport
  // 400ms delay = counter starts while AOS fade-in is mid-way (visible to user)
  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      setTimeout(() => stats.forEach((s, i) => animateCounter(i, s.target)), 400)
      observer.disconnect()
    }
  }, { threshold: 0 })
  if (statsEl.value) observer.observe(statsEl.value)
  window.addEventListener('mousemove', onMouseMove)
  startGlitch()
})

function scroll(id) {
  const el = document.getElementById(id)
  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' })
}

onUnmounted(() => {
  window.removeEventListener('mousemove', onMouseMove)
  clearInterval(glitchTimer)
})
</script>

<template>
  <section id="home" class="hero-section">
    <!-- Particle Canvas -->
    <canvas ref="canvasRef" class="fixed inset-0 w-full h-full pointer-events-none z-0"></canvas>

    <div class="max-w-[1300px] mx-auto px-5 sm:px-8 pt-[100px] pb-16 flex flex-col lg:flex-row items-center gap-10 lg:gap-16 min-h-screen relative z-10 text-center lg:text-left">
      <!-- Content -->
      <div class="w-full lg:flex-1 lg:max-w-2xl" data-aos="fade-right">
        <!-- Badge -->
        <div class="freelancer-badge" data-aos="fade-down" data-aos-delay="100">
          <i class="fas fa-laptop-code"></i>
          Freelancer — Open to projects
        </div>

        <!-- Title -->
        <h1 class="text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-black leading-tight tracking-tight mt-6 mb-5" data-aos="fade-up" data-aos-delay="150">
          Hi, I'm
          <span ref="nameRef" class="gradient-text">Nguyen Minh Duc</span>
        </h1>

        <!-- Subtitle -->
        <div class="font-code text-base sm:text-lg md:text-xl text-slate-400 mb-6" data-aos="fade-up" data-aos-delay="200">
          <span class="text-slate-600">I build </span>
          <span class="gradient-text font-semibold">{{ typedText }}</span>
          <span class="animate-blink text-purple-400">|</span>
        </div>

        <!-- Desc -->
        <p class="text-slate-400 text-base leading-relaxed mb-9" data-aos="fade-up" data-aos-delay="250">
          Middle PHP Developer with <strong class="text-slate-200">4+ years</strong> of experience crafting
          scalable web applications, RESTful APIs, and robust backend systems.
          Passionate about clean code and modern architecture.
        </p>

        <!-- CTAs -->
        <div class="flex flex-wrap gap-4 mb-10 justify-center lg:justify-start" data-aos="fade-up" data-aos-delay="300">
          <a href="#projects" class="btn-primary" @click.prevent="scroll('projects')">
            View My Work <i class="fas fa-arrow-right"></i>
          </a>
          <a href="#contact" class="btn-outline" @click.prevent="scroll('contact')">
            Get In Touch
          </a>
        </div>

        <!-- Stats -->
        <div ref="statsEl" class="flex flex-col sm:flex-row items-center justify-center lg:justify-start" data-aos="fade-up" data-aos-delay="350">
          <div v-for="(stat, i) in stats" :key="i" class="flex flex-col sm:flex-row items-center">
            <!-- horizontal divider: mobile only, between items -->
            <div v-if="i > 0" class="w-24 h-px bg-white/10 my-4 sm:hidden"></div>
            <!-- vertical divider: desktop only, between items -->
            <div v-if="i > 0" class="hidden sm:block w-px h-11 bg-white/10 mx-8"></div>

            <div class="text-center">
              <div class="stat-num">
                <span class="gradient-text text-3xl sm:text-4xl font-black">{{ counts[i] }}</span>
                <span class="text-purple-400 text-xl sm:text-2xl font-bold">{{ stat.suffix }}</span>
              </div>
              <span class="block text-slate-500 text-xs uppercase tracking-widest mt-1">{{ stat.label }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Visual: Code Window -->
      <div ref="heroVisual" class="flex-1 max-w-[500px] relative hidden lg:block" data-aos="fade-left" data-aos-delay="200" style="transform-style: preserve-3d;">
        <div class="code-window">
          <div class="window-header">
            <div class="w-3 h-3 rounded-full bg-[#ff5f57]"></div>
            <div class="w-3 h-3 rounded-full bg-[#febc2e]"></div>
            <div class="w-3 h-3 rounded-full bg-[#28c840]"></div>
            <span class="ml-auto font-code text-xs text-slate-600">developer.php</span>
          </div>
          <div class="p-6">
            <pre class="font-code text-[0.82rem] leading-[1.8] overflow-x-auto"><code><span class="c-keyword">class</span> <span class="c-class">Developer</span> {
  <span class="c-keyword">private</span> <span class="c-var">$name</span> = <span class="c-str">"Nguyen Minh Duc"</span>;
  <span class="c-keyword">private</span> <span class="c-var">$role</span> = <span class="c-str">"PHP Developer"</span>;
  <span class="c-keyword">private</span> <span class="c-var">$level</span> = <span class="c-str">"Middle"</span>;
  <span class="c-keyword">private</span> <span class="c-var">$experience</span> = <span class="c-num">4</span>;

  <span class="c-keyword">public function</span> <span class="c-fn">getSkills</span>()<span class="c-punct">: array</span> {
    <span class="c-keyword">return</span> [
      <span class="c-str">"Laravel"</span>, <span class="c-str">"Symfony"</span>,
      <span class="c-str">"MySQL"</span>, <span class="c-str">"Redis"</span>,
      <span class="c-str">"Docker"</span>, <span class="c-str">"REST API"</span>,
    ];
  }

  <span class="c-keyword">public function</span> <span class="c-fn">getStatus</span>()<span class="c-punct">: string</span> {
    <span class="c-keyword">return</span> <span class="c-str">"Open to opportunities"</span>;
  }
}</code></pre>
          </div>
        </div>

        <!-- Floating badges -->
        <div class="floating-badge badge-php animate-float">
          <i class="fab fa-php"></i> PHP 8.x
        </div>
        <div class="floating-badge badge-laravel animate-float-slow">
          <i class="fab fa-laravel"></i> Laravel
        </div>
        <div class="floating-badge badge-mysql animate-float-slower">
          <i class="fas fa-database"></i> MySQL
        </div>
      </div>
    </div>

    <!-- Scroll indicator -->
    <div class="scroll-indicator hidden md:flex">
      <div class="scroll-mouse">
        <div class="animate-scroll-wheel scroll-wheel"></div>
      </div>
      <span class="text-xs text-slate-600 uppercase tracking-widest">Scroll Down</span>
    </div>
  </section>
</template>

<style scoped>
.hero-section { min-height: 100vh; position: relative; }

.freelancer-badge {
  display: inline-flex; align-items: center; gap: 10px;
  padding: 9px 20px; border-radius: 50px; font-size: 0.85rem;
  font-weight: 600; color: #f97316;
  background: rgba(249,115,22,0.1);
  border: 1px solid rgba(249,115,22,0.3);
}
.freelancer-badge i {
  font-size: 0.95rem;
  animation: iconPulse 2s ease-in-out infinite;
}
@keyframes iconPulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.2); }
}

.code-window {
  background: rgba(13,13,31,0.95);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 16px; overflow: hidden;
  box-shadow: 0 20px 60px rgba(0,0,0,0.4), 0 0 30px rgba(139,92,246,0.15);
  transition: transform 0.3s ease;
}
.code-window:hover { transform: translateY(-4px); }
.window-header {
  display: flex; align-items: center; gap: 8px;
  padding: 14px 20px;
  background: rgba(255,255,255,0.03);
  border-bottom: 1px solid rgba(255,255,255,0.08);
}

.floating-badge {
  position: absolute;
  display: flex; align-items: center; gap: 8px;
  padding: 10px 18px; border-radius: 50px;
  font-size: 0.83rem; font-weight: 600;
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255,255,255,0.08);
  box-shadow: 0 8px 24px rgba(0,0,0,0.3);
}
.badge-php {
  background: rgba(119,82,232,0.15); border-color: rgba(119,82,232,0.3);
  color: #a78bfa; top: -24px; right: 20px;
}
.badge-laravel {
  background: rgba(255,45,32,0.12); border-color: rgba(255,45,32,0.25);
  color: #f87171; bottom: 80px; left: -32px;
}
.badge-mysql {
  background: rgba(6,182,212,0.12); border-color: rgba(6,182,212,0.25);
  color: #22d3ee; bottom: -16px; right: 40px;
}

.scroll-indicator {
  position: absolute; bottom: 30px; left: 50%;
  transform: translateX(-50%);
  flex-direction: column; align-items: center; gap: 10px;
}
.scroll-mouse {
  width: 24px; height: 38px;
  border: 2px solid rgba(139,92,246,0.4);
  border-radius: 12px;
  display: flex; justify-content: center; padding-top: 6px;
}
.scroll-wheel { width: 4px; height: 8px; background: #8b5cf6; border-radius: 2px; }

@media (max-width: 768px) {
  .available-badge { font-size: 0.78rem; padding: 6px 14px; }
  .floating-badge { display: none; }
}
</style>
