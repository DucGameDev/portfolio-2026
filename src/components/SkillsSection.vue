<script setup>
import { ref, computed, onMounted } from 'vue'

const activeTab = ref('all')

const tabs = [
  { id: 'all',      label: 'All',      icon: 'fa-th' },
  { id: 'backend',  label: 'Backend',  icon: 'fa-server' },
  { id: 'database', label: 'Database', icon: 'fa-database' },
  { id: 'frontend', label: 'Frontend', icon: 'fa-code' },
  { id: 'devops',   label: 'DevOps',   icon: 'fa-cloud' },
]

const allTech = [
  // Backend
  { cat: 'backend',  icon: 'fab fa-php',        label: 'PHP 8.x',       cls: 'c-php' },
  { cat: 'backend',  icon: 'fab fa-laravel',    label: 'Laravel 11',    cls: 'c-laravel' },
  { cat: 'backend',  icon: 'fas fa-code',       label: 'Symfony',       cls: 'c-symfony' },
  { cat: 'backend',  icon: 'fas fa-birthday-cake', label: 'CakePHP',    cls: 'c-cake' },
  { cat: 'backend',  icon: 'fas fa-vial',       label: 'PHPUnit/Pest',  cls: 'c-phpunit' },
  { cat: 'backend',  icon: 'fas fa-box-open',   label: 'Composer',      cls: 'c-composer' },
  { cat: 'backend',  icon: 'fas fa-plug',       label: 'Livewire',      cls: 'c-livewire' },
  { cat: 'backend',  icon: 'fas fa-exchange-alt', label: 'Inertia.js',  cls: 'c-inertia' },
  { cat: 'backend',  icon: 'fas fa-bolt',        label: 'WebSocket',     cls: 'c-websocket' },
  { cat: 'backend',  icon: 'fab fa-python',      label: 'Python ✶',      cls: 'c-python' },
  // Database
  { cat: 'database', icon: 'fas fa-database',   label: 'MySQL',         cls: 'c-mysql' },
  { cat: 'database', icon: 'fas fa-database',   label: 'PostgreSQL',    cls: 'c-pgsql' },
  { cat: 'database', icon: 'fas fa-memory',     label: 'Redis',         cls: 'c-redis' },
  { cat: 'database', icon: 'fas fa-leaf',       label: 'MongoDB',       cls: 'c-mongo' },
  { cat: 'database', icon: 'fas fa-search',     label: 'Elasticsearch', cls: 'c-elastic' },
  { cat: 'database', icon: 'fas fa-network-wired', label: 'RabbitMQ',   cls: 'c-rabbitmq' },
  // Frontend
  { cat: 'frontend', icon: 'fab fa-vuejs',      label: 'Vue.js 3',      cls: 'c-vue' },
  { cat: 'frontend', icon: 'fab fa-react',      label: 'React.js',      cls: 'c-react' },
  { cat: 'frontend', icon: 'fas fa-forward',    label: 'Next.js',       cls: 'c-nextjs' },
  { cat: 'frontend', icon: 'fas fa-layer-group',label: 'Nuxt.js',       cls: 'c-nuxt' },
  { cat: 'frontend', icon: 'fab fa-js-square',  label: 'JavaScript',    cls: 'c-js' },
  { cat: 'frontend', icon: 'fas fa-code-branch',label: 'TypeScript',    cls: 'c-ts' },
  { cat: 'frontend', icon: 'fas fa-wind',       label: 'Tailwind CSS',  cls: 'c-tailwind' },
  { cat: 'frontend', icon: 'fab fa-bootstrap',  label: 'Bootstrap 5',   cls: 'c-bootstrap' },
  { cat: 'frontend', icon: 'fab fa-html5',      label: 'Alpine.js',     cls: 'c-alpine' },
  { cat: 'frontend', icon: 'fab fa-js',         label: 'jQuery',        cls: 'c-jquery' },
  // DevOps
  { cat: 'devops',   icon: 'fab fa-docker',     label: 'Docker',        cls: 'c-docker' },
  { cat: 'devops',   icon: 'fab fa-linux',      label: 'Linux/Nginx',   cls: 'c-linux' },
  { cat: 'devops',   icon: 'fab fa-git-alt',    label: 'Git',           cls: 'c-git' },
  { cat: 'devops',   icon: 'fab fa-github',     label: 'GitHub Actions',cls: 'c-ghactions' },
  { cat: 'devops',   icon: 'fab fa-jenkins',    label: 'Jenkins',       cls: 'c-jenkins' },
  { cat: 'devops',   icon: 'fab fa-gitlab',     label: 'GitLab',        cls: 'c-gitlab' },
  { cat: 'devops',   icon: 'fab fa-aws',        label: 'AWS S3/EC2',    cls: 'c-aws' },
  { cat: 'devops',   icon: 'fas fa-key',        label: 'OAuth2 / JWT',  cls: 'c-oauth' },
]

const visibleTech = computed(() =>
  activeTab.value === 'all' ? allTech : allTech.filter(t => t.cat === activeTab.value)
)

const categories = [
  {
    title: 'Backend Development', icon: 'fa-server',
    bars: [
      { label: 'PHP 8.x / Laravel',    pct: 90, color: '#8b5cf6' },
      { label: 'REST API / WebSocket',   pct: 85, color: '#06b6d4' },
      { label: 'Symfony / CodeIgniter', pct: 70, color: '#10b981' },
      { label: 'PHPUnit / Pest',        pct: 78, color: '#a78bfa' },
    ],
  },
  {
    title: 'Database & Cache', icon: 'fa-database',
    bars: [
      { label: 'MySQL / PostgreSQL', pct: 88, color: '#f59e0b' },
      { label: 'Redis (cache/queue)', pct: 80, color: '#ef4444' },
      { label: 'RabbitMQ',           pct: 72, color: '#fb923c' },
      { label: 'Elasticsearch',      pct: 55, color: '#fb923c' },
    ],
  },
  {
    title: 'Frontend & UI', icon: 'fa-code',
    bars: [
      { label: 'Vue.js / React / Next.js', pct: 78, color: '#4ade80' },
      { label: 'JS / jQuery / AJAX', pct: 75, color: '#fbbf24' },
      { label: 'TypeScript',         pct: 58, color: '#60a5fa' },
      { label: 'Tailwind / Bootstrap',pct: 82, color: '#38bdf8' },
    ],
  },
  {
    title: 'DevOps & Infrastructure', icon: 'fa-cloud',
    bars: [
      { label: 'Docker / Compose',  pct: 82, color: '#0ea5e9' },
      { label: 'Linux / Nginx',     pct: 78, color: '#f97316' },
      { label: 'Jenkins / CI-CD',   pct: 85, color: '#c084fc' },
      { label: 'AWS (S3, EC2, RDS)',pct: 60, color: '#fde68a' },
    ],
  },
]

const animated = ref(false)
const barsRef = ref(null)

onMounted(() => {
  const obs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) { animated.value = true; obs.disconnect() }
  }, { threshold: 0.15 })
  if (barsRef.value) obs.observe(barsRef.value)
})
</script>

<template>
  <section id="skills" class="section">
    <div class="max-w-6xl mx-auto px-4 sm:px-6">
      <div class="text-center mb-16" data-aos="fade-up">
        <span class="section-tag">What I Know</span>
        <h2 class="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mt-2 mb-4">
          Technical <span class="gradient-text">Skills</span>
        </h2>
        <p class="text-slate-400 max-w-lg mx-auto mb-3">
          Technologies I work with daily — from backend architecture to deployment pipelines
        </p>
        <span class="text-xs text-yellow-400/70 font-code">✶ = currently learning</span>
      </div>

      <!-- Tech Stack -->
      <div class="mb-16" data-aos="fade-up" data-aos-delay="50">
        <!-- Tab Filter — scrollable on xs -->
        <div class="flex overflow-x-auto pb-1 sm:flex-wrap sm:justify-center gap-2 mb-8 no-scrollbar">
          <button
            v-for="tab in tabs" :key="tab.id"
            @click="activeTab = tab.id"
            :class="['tab-btn', { 'tab-btn--active': activeTab === tab.id }]"
          >
            <i :class="'fas ' + tab.icon + ' text-xs'"></i>
            {{ tab.label }}
          </button>
        </div>

        <!-- Tech Grid with transition -->
        <Transition name="tab-fade" mode="out-in">
          <div :key="activeTab" class="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-2 sm:gap-3">
            <div
              v-for="(tech, i) in visibleTech" :key="tech.label"
              class="tech-card"
              :data-aos="'zoom-in'"
              :data-aos-delay="i * 30"
            >
              <div :class="['tech-icon', tech.cls]">
                <i :class="tech.icon"></i>
              </div>
              <span class="text-[0.68rem] font-semibold text-slate-400 text-center leading-tight">{{ tech.label }}</span>
            </div>
          </div>
        </Transition>
      </div>

      <!-- Skill Bars -->
      <div ref="barsRef" class="grid md:grid-cols-2 gap-10" data-aos="fade-up" data-aos-delay="100">
        <div v-for="cat in categories" :key="cat.title">
          <h4 class="flex items-center gap-2 text-sm font-bold text-slate-200 mb-5 pb-3 border-b border-white/[0.08]">
            <i :class="'fas ' + cat.icon + ' text-purple-500'"></i>
            {{ cat.title }}
          </h4>
          <div v-for="bar in cat.bars" :key="bar.label" class="mb-4">
            <div class="flex justify-between mb-1.5">
              <span class="text-sm text-slate-400 font-medium">{{ bar.label }}</span>
              <span class="text-xs font-code text-slate-600">{{ bar.pct }}%</span>
            </div>
            <div class="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
              <div
                class="skill-bar-fill"
                :style="{ width: animated ? bar.pct + '%' : '0%', background: bar.color }"
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* ---- No scrollbar helper ---- */
.no-scrollbar { scrollbar-width: none; -ms-overflow-style: none; }
.no-scrollbar::-webkit-scrollbar { display: none; }

/* ---- Tab buttons ---- */
.tab-btn {
  white-space: nowrap;
  display: inline-flex; align-items: center; gap: 6px;
  padding: 7px 16px; border-radius: 50px; font-size: 0.82rem; font-weight: 600;
  background: transparent; border: 1.5px solid rgba(255,255,255,0.08);
  color: #64748b; cursor: none; transition: all 0.25s;
}
.tab-btn:hover { border-color: rgba(139,92,246,0.3); color: #94a3b8; }
.tab-btn--active {
  background: linear-gradient(135deg, #8b5cf6, #06b6d4);
  border-color: transparent; color: #fff;
  box-shadow: 0 4px 15px rgba(139,92,246,0.3);
}

/* ---- Tech cards ---- */
.tech-card {
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 14px; padding: 16px 8px;
  display: flex; flex-direction: column; align-items: center; gap: 8px;
  transition: all 0.3s; cursor: default;
}
.tech-card:hover {
  border-color: rgba(139,92,246,0.4);
  background: rgba(255,255,255,0.06);
  transform: translateY(-5px);
  box-shadow: 0 0 25px rgba(139,92,246,0.12);
}
.tech-icon {
  width: 44px; height: 44px; border-radius: 10px;
  display: flex; align-items: center; justify-content: center; font-size: 1.4rem;
}

/* ---- Tech icon colors ---- */
.c-php       { background: rgba(119,82,232,0.15); color: #a78bfa; }
.c-laravel   { background: rgba(255,45,32,0.12);  color: #f87171; }
.c-symfony   { background: rgba(100,116,139,0.15);color: #94a3b8; }
.c-phpunit   { background: rgba(139,92,246,0.12); color: #c4b5fd; }
.c-composer  { background: rgba(99,102,241,0.12); color: #818cf8; }
.c-livewire  { background: rgba(236,72,153,0.12); color: #f9a8d4; }
.c-mysql     { background: rgba(6,182,212,0.12);  color: #22d3ee; }
.c-pgsql     { background: rgba(59,130,246,0.12); color: #93c5fd; }
.c-redis     { background: rgba(239,68,68,0.12);  color: #fca5a5; }
.c-mongo     { background: rgba(52,211,153,0.12); color: #6ee7b7; }
.c-elastic   { background: rgba(245,158,11,0.12); color: #fcd34d; }
.c-vue       { background: rgba(52,211,153,0.12); color: #6ee7b7; }
.c-js        { background: rgba(245,158,11,0.12); color: #fbbf24; }
.c-ts        { background: rgba(59,130,246,0.12); color: #60a5fa; }
.c-tailwind  { background: rgba(6,182,212,0.12);  color: #38bdf8; }
.c-alpine    { background: rgba(99,102,241,0.12); color: #a5b4fc; }
.c-docker    { background: rgba(14,165,233,0.12); color: #38bdf8; }
.c-linux     { background: rgba(234,179,8,0.12);  color: #fde047; }
.c-git       { background: rgba(249,115,22,0.12); color: #fb923c; }
.c-ghactions { background: rgba(100,116,139,0.12);color: #cbd5e1; }
.c-aws       { background: rgba(251,146,60,0.12); color: #fdba74; }
.c-oauth     { background: rgba(167,139,250,0.12);color: #c4b5fd; }
.c-cake      { background: rgba(239,68,68,0.12);  color: #fca5a5; }
.c-inertia   { background: rgba(139,92,246,0.12); color: #c4b5fd; }
.c-react     { background: rgba(6,182,212,0.12);  color: #67e8f9; }
.c-nuxt      { background: rgba(52,211,153,0.12); color: #6ee7b7; }
.c-bootstrap { background: rgba(111,66,193,0.12); color: #c4b5fd; }
.c-jquery    { background: rgba(22,101,162,0.12); color: #93c5fd; }
.c-python    { background: rgba(55,118,171,0.15); color: #fde68a; }
.c-websocket { background: rgba(250,204,21,0.12);  color: #fde047; }
.c-rabbitmq  { background: rgba(255,102,0,0.12);   color: #fb923c; }
.c-nextjs    { background: rgba(255,255,255,0.07);  color: #e2e8f0; }
.c-jenkins   { background: rgba(220,38,38,0.12);    color: #fca5a5; }
.c-gitlab    { background: rgba(252,109,38,0.12);   color: #fdba74; }

/* ---- Skill bars ---- */
.skill-bar-fill {
  height: 100%; border-radius: 9999px;
  transition: width 1.2s cubic-bezier(0.4,0,0.2,1);
  position: relative;
}
.skill-bar-fill::after {
  content: ''; position: absolute; right: 0; top: 0; bottom: 0;
  width: 10px; background: rgba(255,255,255,0.5); filter: blur(4px); border-radius: 50%;
}

/* ---- Tab transition ---- */
.tab-fade-enter-active, .tab-fade-leave-active { transition: opacity 0.2s, transform 0.2s; }
.tab-fade-enter-from, .tab-fade-leave-to { opacity: 0; transform: translateY(6px); }
</style>
