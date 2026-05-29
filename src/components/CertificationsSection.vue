<script setup>
const certs = [
  {
    icon: 'fab fa-php',
    accentColor: '#777BB4',
    bgColor: 'rgba(119,123,180,0.12)',
    name: 'Zend Certified PHP Engineer',
    issuer: 'Zend / Perforce',
    date: 'Mar 2022',
    credentialId: 'ZCPE-00123456',
    verifyUrl: 'https://www.zend.com/en/yellow-pages',
    badge: 'Expert',
    badgeColor: '#8b5cf6',
    featured: true,
  },
  {
    icon: 'fab fa-aws',
    accentColor: '#FF9900',
    bgColor: 'rgba(255,153,0,0.12)',
    name: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    date: 'Sep 2023',
    credentialId: 'AWS-CLF-C02-xxxxx',
    verifyUrl: 'https://aws.amazon.com/certification',
    badge: 'Cloud',
    badgeColor: '#f59e0b',
    featured: false,
  },
  {
    icon: 'fas fa-users-cog',
    accentColor: '#1c7b3a',
    bgColor: 'rgba(28,123,58,0.12)',
    name: 'Professional Scrum Master™ I',
    issuer: 'Scrum.org',
    date: 'Jun 2022',
    credentialId: 'PSM-I-xxxxx',
    verifyUrl: 'https://www.scrum.org/certificates',
    badge: 'Agile',
    badgeColor: '#10b981',
    featured: false,
  },
  {
    icon: 'fas fa-database',
    accentColor: '#00758F',
    bgColor: 'rgba(0,117,143,0.12)',
    name: 'MySQL 8.0 Database Administrator',
    issuer: 'Oracle',
    date: 'Nov 2021',
    credentialId: '1Z0-908-xxxxx',
    verifyUrl: 'https://education.oracle.com',
    badge: 'Database',
    badgeColor: '#06b6d4',
    featured: false,
  },
  {
    icon: 'fab fa-google',
    accentColor: '#4285F4',
    bgColor: 'rgba(66,133,244,0.12)',
    name: 'Google Analytics Certification',
    issuer: 'Google',
    date: 'Jan 2024',
    credentialId: 'GA4-IQ-xxxxx',
    verifyUrl: 'https://skillshop.exceedlms.com',
    badge: 'Analytics',
    badgeColor: '#60a5fa',
    featured: false,
  },
  {
    icon: 'fab fa-meta',
    accentColor: '#0866FF',
    bgColor: 'rgba(8,102,255,0.12)',
    name: 'Meta Backend Developer Certificate',
    issuer: 'Meta / Coursera',
    date: 'Aug 2023',
    credentialId: 'META-BE-xxxxx',
    verifyUrl: 'https://www.coursera.org/professional-certificates/meta-back-end-developer',
    badge: 'Backend',
    badgeColor: '#3b82f6',
    featured: false,
  },
]

const inProgress = [
  {
    icon: 'fab fa-aws',
    name: 'AWS Certified Developer – Associate',
    issuer: 'Amazon Web Services',
    eta: 'Q3 2025',
    progress: 65,
    color: '#f59e0b',
  },
  {
    icon: 'fas fa-dharmachakra',
    name: 'Certified Kubernetes Application Developer (CKAD)',
    issuer: 'Cloud Native Computing Foundation',
    eta: 'Q4 2025',
    progress: 35,
    color: '#3b82f6',
  },
  {
    icon: 'fas fa-shield-alt',
    name: 'Laravel Certified Developer',
    issuer: 'Laravel / Laracasts',
    eta: 'Q2 2025',
    progress: 80,
    color: '#f87171',
  },
]
</script>

<template>
  <section id="certs" class="section" style="display: none;">
    <div class="max-w-6xl mx-auto px-4 sm:px-6">

      <!-- Header -->
      <div class="text-center mb-16" data-aos="fade-up">
        <span class="section-tag">Credentials</span>
        <h2 class="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mt-2 mb-4">
          Certifications &amp; <span class="gradient-text">Achievements</span>
        </h2>
        <p class="text-slate-400 max-w-lg mx-auto">
          Professional certifications that validate my technical expertise
        </p>
      </div>

      <!-- Stats -->
      <div class="flex flex-wrap justify-center gap-8 mb-14" data-aos="fade-up" data-aos-delay="50">
        <div class="cert-stat">
          <span class="gradient-text text-4xl font-black">{{ certs.length }}</span>
          <span class="text-slate-500 text-xs uppercase tracking-widest mt-1">Certificates</span>
        </div>
        <div class="w-px h-14 bg-white/10 hidden sm:block self-center"></div>
        <div class="cert-stat">
          <span class="gradient-text text-4xl font-black">{{ inProgress.length }}</span>
          <span class="text-slate-500 text-xs uppercase tracking-widest mt-1">In Progress</span>
        </div>
        <div class="w-px h-14 bg-white/10 hidden sm:block self-center"></div>
        <div class="cert-stat">
          <span class="gradient-text text-4xl font-black">4+</span>
          <span class="text-slate-500 text-xs uppercase tracking-widest mt-1">Years Learning</span>
        </div>
      </div>

      <!-- Cert Grid -->
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
        <div
          v-for="(cert, i) in certs"
          :key="cert.name"
          class="cert-card"
          :class="{ 'cert-card--featured': cert.featured }"
          :style="{ '--accent': cert.accentColor }"
          data-aos="fade-up"
          :data-aos-delay="i * 80"
        >
          <!-- Featured ribbon -->
          <div v-if="cert.featured" class="featured-ribbon">
            <i class="fas fa-star text-[0.6rem] mr-1"></i> Top Cert
          </div>

          <!-- Card top row -->
          <div class="flex items-start justify-between mb-4">
            <div class="cert-icon-wrap" :style="{ background: cert.bgColor, color: cert.accentColor }">
              <i :class="cert.icon + ' text-xl'"></i>
            </div>
            <span class="cert-badge" :style="{ background: cert.badgeColor + '22', color: cert.badgeColor, borderColor: cert.badgeColor + '44' }">
              {{ cert.badge }}
            </span>
          </div>

          <!-- Content -->
          <h3 class="text-sm font-bold text-slate-100 mb-1 leading-snug">{{ cert.name }}</h3>
          <p class="text-xs text-slate-500 mb-4 flex items-center gap-1.5">
            <i class="fas fa-building text-[0.6rem]"></i> {{ cert.issuer }}
          </p>

          <!-- Footer -->
          <div class="flex items-center justify-between mt-auto pt-4 border-t" style="border-color: rgba(255,255,255,0.06)">
            <div>
              <span class="block text-[0.65rem] text-slate-600 uppercase tracking-wider">Issued</span>
              <span class="text-xs font-code text-slate-400">{{ cert.date }}</span>
            </div>
            <a
              :href="cert.verifyUrl"
              target="_blank"
              rel="noopener"
              class="verify-btn"
            >
              <i class="fas fa-external-link-alt text-[0.6rem]"></i>
              Verify
            </a>
          </div>
        </div>
      </div>

      <!-- In Progress -->
      <div data-aos="fade-up">
        <h3 class="flex items-center gap-3 text-lg font-bold text-slate-200 mb-6">
          <span class="flex items-center gap-2">
            <span class="w-2 h-2 rounded-full bg-yellow-400 animate-pulse"></span>
            Currently Studying
          </span>
        </h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div
            v-for="item in inProgress"
            :key="item.name"
            class="progress-card"
            data-aos="fade-up"
          >
            <div class="flex items-center gap-3 mb-3">
              <div class="progress-icon" :style="{ background: item.color + '22', color: item.color }">
                <i :class="item.icon"></i>
              </div>
              <div class="min-w-0">
                <p class="text-xs font-semibold text-slate-200 leading-tight truncate">{{ item.name }}</p>
                <p class="text-[0.65rem] text-slate-600">{{ item.issuer }}</p>
              </div>
            </div>
            <div class="flex items-center justify-between text-[0.65rem] mb-1.5">
              <span class="text-slate-500">Progress</span>
              <span class="font-code" :style="{ color: item.color }">{{ item.progress }}%</span>
            </div>
            <div class="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
              <div
                class="h-full rounded-full transition-all duration-1000"
                :style="{ width: item.progress + '%', background: item.color }"
              ></div>
            </div>
            <p class="text-[0.65rem] text-slate-600 mt-2">
              <i class="fas fa-calendar-alt mr-1"></i>ETA: {{ item.eta }}
            </p>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<style scoped>
.cert-stat {
  display: flex; flex-direction: column; align-items: center; gap: 4px;
}

/* ---- Cert Card ---- */
.cert-card {
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.08);
  border-top: 3px solid var(--accent);
  border-radius: 16px; padding: 22px;
  display: flex; flex-direction: column;
  transition: all 0.3s; position: relative; overflow: hidden;
}
.cert-card:hover {
  background: rgba(255,255,255,0.05);
  border-color: var(--accent);
  border-top-color: var(--accent);
  transform: translateY(-5px);
  box-shadow: 0 16px 40px rgba(0,0,0,0.35), 0 0 0 1px var(--accent, transparent);
}
.cert-card--featured {
  background: rgba(139,92,246,0.06);
  border-color: rgba(139,92,246,0.25);
}

.featured-ribbon {
  position: absolute; top: 12px; right: 0;
  background: linear-gradient(135deg, #8b5cf6, #06b6d4);
  color: #fff; font-size: 0.65rem; font-weight: 700;
  padding: 3px 10px;
  border-radius: 4px 0 0 4px;
  letter-spacing: 0.04em;
  max-width: calc(100% - 60px);
  white-space: nowrap;
}

.cert-icon-wrap {
  width: 48px; height: 48px; border-radius: 12px;
  display: flex; align-items: center; justify-content: center;
}

.cert-badge {
  font-size: 0.65rem; font-weight: 700; padding: 3px 10px;
  border-radius: 50px; border: 1px solid; letter-spacing: 0.04em;
  text-transform: uppercase;
}

.verify-btn {
  display: inline-flex; align-items: center; gap: 5px;
  font-size: 0.72rem; font-weight: 600; color: #8b5cf6;
  padding: 5px 12px; border-radius: 50px;
  border: 1px solid rgba(139,92,246,0.25);
  background: rgba(139,92,246,0.08);
  transition: all 0.25s;
}
.verify-btn:hover {
  background: rgba(139,92,246,0.18);
  border-color: rgba(139,92,246,0.5);
  transform: translateY(-1px);
}

/* ---- In-progress cards ---- */
.progress-card {
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 14px; padding: 18px;
  transition: all 0.3s;
}
.progress-card:hover {
  border-color: rgba(139,92,246,0.3);
  background: rgba(255,255,255,0.05);
  transform: translateY(-3px);
}
.progress-icon {
  width: 36px; height: 36px; min-width: 36px;
  border-radius: 10px; display: flex; align-items: center;
  justify-content: center; font-size: 1rem;
}
</style>
