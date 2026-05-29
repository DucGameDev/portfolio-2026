<script setup>
import { ref } from 'vue'

const imgError = ref(false)
const avatarSrc = `${import.meta.env.BASE_URL}avatar.jpg`

const details = [
  { icon: 'fa-map-marker-alt', label: 'Location',   value: 'Hanoi, Vietnam' },
  { icon: 'fa-briefcase',      label: 'Status',      value: 'Freelancer — Open to projects' },
  { icon: 'fa-graduation-cap', label: 'Education',   value: 'BKACAD Academy of Technology' },
  { icon: 'fa-language',       label: 'Languages',   value: 'Vietnamese, English (B2), Japanese (N5)' },
]

const socials = [
  { icon: 'fab fa-github',   label: 'GitHub',   href: 'https://github.com/ducdev' },
  { icon: 'fas fa-globe',    label: 'Website',  href: 'https://ducdev.work' },
  { icon: 'fas fa-envelope', label: 'Email',    href: 'mailto:ducdev.work@gmail.com' },
]
</script>

<template>
  <section id="about" class="section">
    <div class="max-w-6xl mx-auto px-4 sm:px-6">
      <div class="text-center mb-10 md:mb-16" data-aos="fade-up">
        <span class="section-tag">Who I Am</span>
        <h2 class="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mt-2 mb-4">
          About <span class="gradient-text">Me</span>
        </h2>
        <p class="text-slate-400 max-w-md mx-auto">Passionate developer who loves turning complex problems into elegant solutions</p>
      </div>

      <div class="grid md:grid-cols-[1fr_1.6fr] gap-10 md:gap-16 items-center">

        <!-- Image col -->
        <div class="flex flex-col items-center gap-6" data-aos="fade-right" data-aos-delay="100">
          <div class="avatar-wrap">
            <div class="avatar-inner">
              <!-- Real photo -->
              <img
                v-if="!imgError"
                :src="avatarSrc"
                alt="Duc — PHP Developer"
                class="avatar-photo"
                @error="imgError = true"
              />
              <!-- Fallback: initials placeholder -->
              <div v-else class="initials-placeholder">
                <span>NMD</span>
              </div>
            </div>
            <div class="avatar-glow"></div>

            <!-- Status badge -->
            <div class="avatar-badge">
              <span class="badge-pulse"></span>
              Freelancing
            </div>
          </div>

          <!-- Socials -->
          <div class="flex gap-3">
            <a v-for="s in socials" :key="s.label" :href="s.href"
               target="_blank" rel="noopener" :title="s.label" class="social-link">
              <i :class="s.icon"></i>
            </a>
          </div>
        </div>

        <!-- Content col -->
        <div data-aos="fade-left" data-aos-delay="200">
          <h3 class="text-xl sm:text-2xl font-bold mb-5">
            A <span class="gradient-text">Middle PHP Developer</span> based in Hanoi
          </h3>
          <p class="text-slate-400 mb-4 leading-relaxed text-sm sm:text-base">
            With over <strong class="text-slate-200">4 years of experience</strong> at
            <strong class="text-slate-200">GMO-Z.com RUNSYSTEM</strong>, I specialize in building
            scalable web applications and RESTful APIs using PHP and the Laravel framework.
          </p>
          <p class="text-slate-400 mb-4 leading-relaxed text-sm sm:text-base">
            After 4 years at GMO-Z.com RUNSYSTEM, I'm now working as a
            <strong class="text-orange-400">freelancer</strong>, taking on challenging backend projects,
            API integrations, and full-stack web development for clients worldwide.
          </p>
          <p class="text-slate-400 mb-8 leading-relaxed text-sm sm:text-base">
            Currently expanding my skill set by learning
            <strong class="text-yellow-400">Python</strong> for data processing, automation scripts,
            and exploring its integration with PHP-based microservices.
          </p>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 mb-8">
            <div v-for="d in details" :key="d.label" class="flex items-start gap-3">
              <div class="detail-icon">
                <i :class="'fas ' + d.icon"></i>
              </div>
              <div class="min-w-0">
                <span class="block text-[0.7rem] text-slate-600 uppercase tracking-wider mb-0.5">{{ d.label }}</span>
                <span class="text-sm text-slate-200 font-medium leading-tight">{{ d.value }}</span>
              </div>
            </div>
          </div>

          <a href="#" class="btn-primary inline-flex">
            <i class="fas fa-download"></i> Download CV
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.avatar-wrap {
  position: relative;
  width: clamp(180px, 40vw, 260px);
  height: clamp(180px, 40vw, 260px);
}
.avatar-inner {
  width: 100%; height: 100%; border-radius: 30px;
  background: linear-gradient(135deg, rgba(139,92,246,0.15), rgba(6,182,212,0.1));
  border: 1px solid rgba(255,255,255,0.08);
  display: flex; align-items: center; justify-content: center;
  position: relative; z-index: 1;
  overflow: hidden;
}
.avatar-photo {
  width: 100%; height: 100%;
  object-fit: cover;
  object-position: center top;
  border-radius: 28px;
  transition: transform 0.4s ease;
}
.avatar-photo:hover { transform: scale(1.04); }

.initials-placeholder {
  width: 100%; height: 100%;
  display: flex; align-items: center; justify-content: center;
  background: linear-gradient(135deg, rgba(139,92,246,0.2), rgba(6,182,212,0.15));
}
.initials-placeholder span {
  font-size: clamp(2.5rem, 8vw, 4rem);
  font-weight: 900;
  font-family: 'Inter', sans-serif;
  background: linear-gradient(135deg, #a78bfa, #22d3ee);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  letter-spacing: -0.02em;
  user-select: none;
}

.avatar-glow {
  position: absolute; inset: -2px;
  background: linear-gradient(135deg, #8b5cf6, #06b6d4);
  border-radius: 32px; z-index: 0; opacity: 0.25; filter: blur(20px);
}

.avatar-badge {
  position: absolute; bottom: -14px; left: 50%; transform: translateX(-50%);
  display: inline-flex; align-items: center; gap: 7px;
  background: rgba(249,115,22,0.15); border: 1px solid rgba(249,115,22,0.35);
  color: #f97316; font-size: 0.72rem; font-weight: 700;
  padding: 5px 14px; border-radius: 50px;
  white-space: nowrap; z-index: 2;
  backdrop-filter: blur(8px);
}
.badge-pulse {
  width: 6px; height: 6px; background: #f97316; border-radius: 50%;
  animation: pulse 2s ease-in-out infinite;
}
@keyframes pulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(249,115,22,0.4); }
  50% { box-shadow: 0 0 0 5px rgba(249,115,22,0); }
}

.social-link {
  width: 42px; height: 42px; border-radius: 50%;
  border: 1px solid rgba(255,255,255,0.08);
  display: flex; align-items: center; justify-content: center;
  color: #94a3b8; transition: all 0.3s; font-size: 1rem;
}
.social-link:hover {
  border-color: #8b5cf6; color: #8b5cf6;
  background: rgba(139,92,246,0.1); transform: translateY(-3px);
}
.detail-icon {
  width: 38px; height: 38px; min-width: 38px;
  background: rgba(139,92,246,0.1); border: 1px solid rgba(139,92,246,0.2);
  border-radius: 8px; display: flex; align-items: center; justify-content: center;
  color: #8b5cf6; font-size: 0.9rem;
}
</style>
