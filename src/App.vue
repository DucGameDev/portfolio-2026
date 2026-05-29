<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import NavBar from '@/components/NavBar.vue'
import HeroSection from '@/components/HeroSection.vue'
import AboutSection from '@/components/AboutSection.vue'
import SkillsSection from '@/components/SkillsSection.vue'
import ExperienceSection from '@/components/ExperienceSection.vue'
import CertificationsSection from '@/components/CertificationsSection.vue'
import ProjectsSection from '@/components/ProjectsSection.vue'
import ContactSection from '@/components/ContactSection.vue'
import FooterSection from '@/components/FooterSection.vue'

// Custom Cursor
const cursorDot = ref(null)
const cursorOutline = ref(null)
const showBackTop = ref(false)

function moveCursor(e) {
  if (cursorDot.value) {
    cursorDot.value.style.left = e.clientX + 'px'
    cursorDot.value.style.top = e.clientY + 'px'
  }
  if (cursorOutline.value) {
    cursorOutline.value.style.left = e.clientX + 'px'
    cursorOutline.value.style.top = e.clientY + 'px'
  }
}

function onScroll() { showBackTop.value = window.scrollY > 400 }

function scrollTop() { window.scrollTo({ top: 0, behavior: 'smooth' }) }

onMounted(() => {
  if (window.matchMedia('(pointer: fine)').matches) {
    document.addEventListener('mousemove', moveCursor)
    document.querySelectorAll('a, button, .tech-card, .project-card').forEach(el => {
      el.addEventListener('mouseenter', () => cursorOutline.value?.classList.add('expanded'))
      el.addEventListener('mouseleave', () => cursorOutline.value?.classList.remove('expanded'))
    })
  }
  window.addEventListener('scroll', onScroll)
})

onUnmounted(() => {
  document.removeEventListener('mousemove', moveCursor)
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <!-- Custom Cursor -->
  <div ref="cursorDot" class="cursor-dot"></div>
  <div ref="cursorOutline" class="cursor-outline"></div>

  <NavBar />
  <main>
    <HeroSection />
    <AboutSection />
    <SkillsSection />
    <ExperienceSection />
    <CertificationsSection />
    <ProjectsSection />
    <ContactSection />
  </main>
  <FooterSection />

  <!-- Back to Top -->
  <button
    @click="scrollTop"
    :class="['back-to-top', { visible: showBackTop }]"
    aria-label="Back to top"
  >
    <i class="fas fa-chevron-up"></i>
  </button>
</template>

<style>
.cursor-dot {
  width: 8px; height: 8px;
  background: #8b5cf6;
  border-radius: 50%;
  position: fixed; top: 0; left: 0;
  pointer-events: none; z-index: 9999;
  transform: translate(-50%, -50%);
  transition: transform 0.1s;
}
.cursor-outline {
  width: 36px; height: 36px;
  border: 1.5px solid rgba(139,92,246,0.6);
  border-radius: 50%;
  position: fixed; top: 0; left: 0;
  pointer-events: none; z-index: 9998;
  transform: translate(-50%, -50%);
  transition: all 0.15s ease;
}
.cursor-outline.expanded {
  width: 55px; height: 55px;
  border-color: rgba(6,182,212,0.5);
  background: rgba(139,92,246,0.08);
}
.back-to-top {
  position: fixed; bottom: 30px; right: 30px;
  width: 46px; height: 46px;
  background: linear-gradient(135deg, #8b5cf6, #06b6d4);
  border: none; border-radius: 50%;
  color: #fff; font-size: 1rem;
  cursor: none; z-index: 999;
  display: flex; align-items: center; justify-content: center;
  box-shadow: 0 4px 20px rgba(139,92,246,0.4);
  opacity: 0; transform: translateY(20px);
  transition: all 0.3s ease;
}
.back-to-top.visible { opacity: 1; transform: translateY(0); }
.back-to-top:hover { transform: translateY(-3px); box-shadow: 0 8px 28px rgba(139,92,246,0.55); }

@media (pointer: coarse) {
  .cursor-dot, .cursor-outline { display: none; }
}
</style>
