<script setup>
const jobs = [
  {
    title: 'Freelance PHP Developer',
    company: 'Self-employed — ducdev.work',
    companyUrl: 'https://ducdev.work',
    period: '2024 — Present',
    side: 'right',
    badge: 'Current',
    duties: [
      'Deliver end-to-end backend solutions for clients: REST APIs, admin panels, e-commerce systems',
      'Build and integrate WebSocket-based real-time features (chat, notifications, live dashboards)',
      'Set up CI/CD pipelines with Jenkins & GitHub Actions; deploy on Linux/Nginx with Docker Compose',
      'Consult on architecture decisions — choosing the right stack, caching strategy, and DB schema design',
      'Maintain long-term client relationships with clear communication and on-time delivery',
    ],
    tags: ['PHP', 'Laravel', 'Vue.js', 'React', 'Next.js', 'Docker', 'WebSocket', 'RabbitMQ'],
  },
  {
    title: 'PHP Developer — Fresher → Middle',
    company: 'GMO-Z.com RUNSYSTEM',
    companyUrl: 'https://runsystem.net',
    period: '2022 — 2024',
    side: 'left',
    badge: null,
    duties: [
      'Grew from Fresher to Middle level over 4 years — onboarded via intensive internal training program covering PHP OOP, Laravel, Git workflow, and Japanese IT culture (Kaizen, documentation standards)',
      'Developed and maintained web applications using Laravel, CakePHP, and Symfony frameworks',
      'Built RESTful APIs with JWT/OAuth2 authentication for iOS & Android mobile clients',
      'Integrated third-party services: VNPay/Momo payments, SMS/email providers, Google APIs, RabbitMQ message queues',
      'Optimized MySQL queries and Redis caching strategy, reducing API response time by 60%',
      'Wrote PHPUnit/Pest feature & unit tests achieving 75%+ coverage; followed Scrum methodology with Japanese clients',
    ],
    tags: ['PHP', 'Laravel', 'CakePHP', 'Symfony', 'MySQL', 'Redis', 'RabbitMQ', 'PHPUnit', 'JWT'],
  },
]
</script>

<template>
  <section id="experience" class="section">
    <div class="max-w-6xl mx-auto px-4 sm:px-6">
      <div class="text-center mb-10 md:mb-16" data-aos="fade-up">
        <span class="section-tag">My Journey</span>
        <h2 class="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mt-2 mb-4">
          Work <span class="gradient-text">Experience</span>
        </h2>
        <p class="text-slate-400 max-w-md mx-auto">
          4 years at
          <a href="https://runsystem.net" target="_blank" rel="noopener"
             class="text-purple-400 hover:text-purple-300 font-semibold transition-colors">
            GMO-Z.com RUNSYSTEM
          </a>
          — now freelancing independently
        </p>
      </div>

      <!-- Company badge -->
      <div class="flex justify-center mb-10" data-aos="fade-up" data-aos-delay="50">
        <a href="https://runsystem.net" target="_blank" rel="noopener" class="company-badge">
          <div class="company-badge-icon">
            <i class="fas fa-building text-purple-400"></i>
          </div>
          <div>
            <p class="text-sm font-bold text-slate-200">GMO-Z.com RUNSYSTEM</p>
            <p class="text-xs text-slate-500">Member of GMO Internet Group — Hanoi, Vietnam</p>
          </div>
          <span class="company-badge-years">4 yrs</span>
        </a>
      </div>

      <div class="timeline">
        <div
          v-for="(job, i) in jobs" :key="i"
          :class="['timeline-item', job.side === 'left' ? 'timeline-left' : 'timeline-right']"
          :data-aos="job.side === 'left' ? 'fade-right' : 'fade-left'"
          :data-aos-delay="i * 100"
        >
          <div class="timeline-dot"></div>
          <div class="timeline-card glass-card rounded-2xl p-5 sm:p-7 transition-all duration-300 hover:-translate-y-1">
            <div class="flex flex-wrap justify-between items-start gap-3 mb-4">
              <div>
                <div class="flex flex-wrap items-center gap-2 mb-1">
                  <h3 class="text-base sm:text-lg font-bold text-slate-100">{{ job.title }}</h3>
                  <span v-if="job.badge" class="current-badge">{{ job.badge }}</span>
                </div>
                <a :href="job.companyUrl" target="_blank" rel="noopener"
                   class="flex items-center gap-2 text-sm text-purple-400 font-medium hover:text-purple-300 transition-colors">
                  <i class="fas fa-building text-xs"></i> {{ job.company }}
                </a>
              </div>
              <span class="date-badge">
                <i class="far fa-calendar-alt"></i> {{ job.period }}
              </span>
            </div>
            <ul class="space-y-2 mb-4 pl-5">
              <li v-for="duty in job.duties" :key="duty"
                  class="text-xs sm:text-sm text-slate-400 list-disc marker:text-purple-500">
                {{ duty }}
              </li>
            </ul>
            <div class="flex flex-wrap gap-2">
              <span v-for="tag in job.tags" :key="tag" class="job-tag">{{ tag }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* ---- Company badge ---- */
.company-badge {
  display: inline-flex; align-items: center; gap: 14px;
  padding: 14px 24px; border-radius: 16px;
  background: rgba(139,92,246,0.06);
  border: 1px solid rgba(139,92,246,0.2);
  transition: all 0.3s;
}
.company-badge:hover {
  background: rgba(139,92,246,0.1);
  border-color: rgba(139,92,246,0.4);
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(139,92,246,0.15);
}
.company-badge-icon {
  width: 44px; height: 44px; border-radius: 12px;
  background: rgba(139,92,246,0.15);
  display: flex; align-items: center; justify-content: center;
  font-size: 1.2rem;
}
.company-badge-years {
  margin-left: auto;
  font-size: 0.75rem; font-weight: 700; font-family: 'Fira Code', monospace;
  padding: 4px 12px; border-radius: 50px;
  background: rgba(139,92,246,0.12); color: #a78bfa;
  border: 1px solid rgba(139,92,246,0.25);
}

/* ---- Timeline ---- */
.timeline { position: relative; max-width: 900px; margin: 0 auto; }
.timeline::before {
  content: ''; position: absolute; left: 50%; top: 0; bottom: 0; width: 1px;
  background: linear-gradient(180deg, transparent, #8b5cf6, #06b6d4, transparent);
  transform: translateX(-50%);
}
.timeline-item { display: flex; margin-bottom: 50px; position: relative; }
.timeline-right { padding-left: calc(50% + 40px); }
.timeline-left  { padding-right: calc(50% + 40px); }
.timeline-dot {
  position: absolute; left: 50%; top: 24px;
  width: 16px; height: 16px;
  background: linear-gradient(135deg, #8b5cf6, #06b6d4);
  border-radius: 50%; transform: translateX(-50%);
  box-shadow: 0 0 20px rgba(139,92,246,0.6); z-index: 1;
}
.current-badge {
  font-size: 0.65rem; font-weight: 700; padding: 2px 10px;
  border-radius: 50px; letter-spacing: 0.06em; text-transform: uppercase;
  background: rgba(249,115,22,0.15); color: #f97316;
  border: 1px solid rgba(249,115,22,0.35);
  animation: badgePulse 2s ease-in-out infinite;
}
@keyframes badgePulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.date-badge {
  display: flex; align-items: center; gap: 6px;
  font-size: 0.78rem; font-family: 'Fira Code', monospace;
  color: #475569; padding: 4px 12px; border-radius: 50px;
  background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08);
  white-space: nowrap;
}
.job-tag {
  font-size: 0.72rem; padding: 3px 10px; border-radius: 50px; font-weight: 500;
  color: #8b5cf6; background: rgba(139,92,246,0.1); border: 1px solid rgba(139,92,246,0.2);
}

@media (max-width: 768px) {
  .timeline::before { left: 20px; }
  .timeline-item { padding-left: 56px !important; padding-right: 0 !important; }
  .timeline-dot { left: 20px; }
  .company-badge { flex-wrap: wrap; }
}
</style>
