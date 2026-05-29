<script setup>
import { ref, computed } from 'vue'

const activeFilter = ref('all')

const filters = ['all', 'backend', 'fullstack', 'api']

const projects = [
  {
    category: 'fullstack',
    gradient: 'linear-gradient(135deg,#6c3de8,#00d4ff)',
    icon: 'fa-shopping-cart',
    tags: ['Laravel', 'Vue.js', 'MySQL'],
    title: 'E-Commerce Platform',
    desc: 'Full-featured online store with multi-vendor support, real-time inventory management, VNPay/Momo payment integration, and comprehensive admin dashboard.',
    meta: [{ icon: 'fa-star', text: '4.8/5' }, { icon: 'fa-users', text: '5k+ Users' }],
  },
  {
    category: 'api',
    gradient: 'linear-gradient(135deg,#10b981,#06b6d4)',
    icon: 'fa-mobile-alt',
    tags: ['Laravel', 'JWT', 'Redis'],
    title: 'Mobile REST API Backend',
    desc: 'High-performance REST API for a food delivery app. Handles 100k+ daily requests with Redis caching and queue jobs for push notifications.',
    meta: [{ icon: 'fa-bolt', text: '95ms avg' }, { icon: 'fa-server', text: '99.9% uptime' }],
  },
  {
    category: 'backend',
    gradient: 'linear-gradient(135deg,#f59e0b,#ef4444)',
    icon: 'fa-chart-line',
    tags: ['PHP', 'Laravel', 'PostgreSQL'],
    title: 'CRM & Analytics System',
    desc: 'Enterprise CRM with advanced reporting, pipeline management, automated email campaigns, and real-time analytics dashboard.',
    meta: [{ icon: 'fa-building', text: 'Enterprise' }, { icon: 'fa-users', text: '200+ Staff' }],
  },
  {
    category: 'fullstack',
    gradient: 'linear-gradient(135deg,#6366f1,#ec4899)',
    icon: 'fa-tasks',
    tags: ['Laravel', 'Vue.js', 'WebSocket'],
    title: 'Project Management Tool',
    desc: 'Collaborative project management app with real-time updates via WebSockets, Kanban board, time tracking, and team features.',
    meta: [{ icon: 'fa-sync', text: 'Real-time' }, { icon: 'fa-users', text: 'Teams' }],
  },
  {
    category: 'backend',
    gradient: 'linear-gradient(135deg,#0ea5e9,#8b5cf6)',
    icon: 'fa-shield-alt',
    tags: ['Laravel', 'OAuth2', 'Docker'],
    title: 'Auth Microservice',
    desc: 'Standalone OAuth2 authentication microservice with SSO support, role-based access control, 2FA, and full audit logging.',
    meta: [{ icon: 'fa-lock', text: 'Secure' }, { icon: 'fa-cubes', text: 'Microservice' }],
  },
  {
    category: 'api',
    gradient: 'linear-gradient(135deg,#84cc16,#10b981)',
    icon: 'fa-graduation-cap',
    tags: ['Laravel', 'MySQL', 'API'],
    title: 'E-Learning Platform API',
    desc: 'Backend API for an online learning platform with course management, video streaming, progress tracking, and certificate generation.',
    meta: [{ icon: 'fa-play', text: 'Streaming' }, { icon: 'fa-certificate', text: 'Certs' }],
  },
]

const filtered = computed(() =>
  activeFilter.value === 'all'
    ? projects
    : projects.filter(p => p.category === activeFilter.value)
)
</script>

<template>
  <section id="projects" class="section">
    <div class="max-w-6xl mx-auto px-4 sm:px-6">
      <div class="text-center mb-16" data-aos="fade-up">
        <span class="section-tag">My Portfolio</span>
        <h2 class="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mt-2 mb-4">
          Featured <span class="gradient-text">Projects</span>
        </h2>
        <p class="text-slate-400 max-w-md mx-auto">Some of the projects I'm most proud of</p>
      </div>

      <!-- Filters -->
      <div class="flex justify-center flex-wrap gap-3 mb-12" data-aos="fade-up" data-aos-delay="100">
        <button
          v-for="f in filters" :key="f"
          @click="activeFilter = f"
          :class="['filter-btn', { 'filter-btn--active': activeFilter === f }]"
        >
          {{ f.charAt(0).toUpperCase() + f.slice(1) }}
        </button>
      </div>

      <!-- Grid -->
      <Transition name="fade" mode="out-in">
        <div :key="activeFilter" class="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          <div
            v-for="p in filtered" :key="p.title"
            class="project-card" data-aos="fade-up"
          >
            <!-- Image -->
            <div class="relative h-44 overflow-hidden">
              <div class="project-img" :style="{ background: p.gradient }">
                <i :class="'fas ' + p.icon + ' text-[3.5rem] text-white/30'"></i>
              </div>
              <div class="project-overlay">
                <a href="#" class="overlay-btn"><i class="fab fa-github"></i> Code</a>
                <a href="#" class="overlay-btn"><i class="fas fa-external-link-alt"></i> Demo</a>
              </div>
            </div>
            <!-- Body -->
            <div class="p-5">
              <div class="flex flex-wrap gap-1.5 mb-3">
                <span v-for="t in p.tags" :key="t" class="proj-tag">{{ t }}</span>
              </div>
              <h3 class="text-base font-bold mb-2">{{ p.title }}</h3>
              <p class="text-sm text-slate-400 leading-relaxed mb-4">{{ p.desc }}</p>
              <div class="flex gap-4 text-xs text-slate-600">
                <span v-for="m in p.meta" :key="m.text">
                  <i :class="'fas ' + m.icon + ' text-purple-500 mr-1'"></i>{{ m.text }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </div>
  </section>
</template>

<style scoped>
.filter-btn {
  padding: 9px 22px; border-radius: 50px; font-size: 0.88rem; font-weight: 600;
  background: transparent; border: 1.5px solid rgba(255,255,255,0.08);
  color: #94a3b8; cursor: none; transition: all 0.3s;
}
.filter-btn:hover, .filter-btn--active {
  background: linear-gradient(135deg, #8b5cf6, #06b6d4);
  border-color: transparent; color: #fff;
  box-shadow: 0 4px 15px rgba(139,92,246,0.3);
}
.project-card {
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 16px; overflow: hidden; transition: all 0.3s;
}
.project-card:hover {
  border-color: rgba(139,92,246,0.4); transform: translateY(-8px);
  box-shadow: 0 20px 50px rgba(0,0,0,0.4), 0 0 30px rgba(139,92,246,0.15);
}
.project-img {
  width: 100%; height: 100%;
  display: flex; align-items: center; justify-content: center;
  transition: transform 0.3s;
}
.project-card:hover .project-img { transform: scale(1.05); }
.project-overlay {
  position: absolute; inset: 0;
  background: rgba(5,5,16,0.85);
  display: flex; align-items: center; justify-content: center; gap: 12px;
  opacity: 0; transition: opacity 0.3s;
}
.project-card:hover .project-overlay { opacity: 1; }
.overlay-btn {
  display: flex; align-items: center; gap: 8px;
  padding: 10px 20px; border-radius: 50px;
  background: rgba(139,92,246,0.2); border: 1px solid rgba(139,92,246,0.4);
  font-size: 0.83rem; font-weight: 600; color: #fff; transition: all 0.3s;
}
.overlay-btn:hover { background: #8b5cf6; border-color: #8b5cf6; transform: scale(1.05); }
.proj-tag {
  font-size: 0.72rem; padding: 3px 10px; border-radius: 50px; font-weight: 500;
  color: #06b6d4; background: rgba(6,182,212,0.1); border: 1px solid rgba(6,182,212,0.2);
}

.fade-enter-active, .fade-leave-active { transition: opacity 0.25s, transform 0.25s; }
.fade-enter-from, .fade-leave-to { opacity: 0; transform: translateY(8px); }
</style>
