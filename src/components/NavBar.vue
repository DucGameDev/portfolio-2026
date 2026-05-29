<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const scrolled = ref(false)
const menuOpen = ref(false)
const active = ref('home')

const links = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'certs', label: 'Certs' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

function onScroll() {
  scrolled.value = window.scrollY > 50
  document.querySelectorAll('section[id]').forEach(sec => {
    if (sec.getBoundingClientRect().top <= 100) active.value = sec.id
  })
}

function goTo(id) {
  const el = document.getElementById(id)
  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' })
  menuOpen.value = false
}

onMounted(() => window.addEventListener('scroll', onScroll))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <nav :class="['nav', { 'nav--scrolled': scrolled }]">
    <div class="max-w-6xl mx-auto h-full flex items-center justify-between px-4 sm:px-6">
      <!-- Logo -->
      <button @click="goTo('home')" class="nav-logo font-code text-2xl font-bold">
        <span class="text-cyan-400">&lt;</span>
        <span class="gradient-text">ducdev</span>
        <span class="text-cyan-400">/&gt;</span>
      </button>

      <!-- Desktop Links -->
      <ul class="hidden md:flex items-center gap-1">
        <li v-for="link in links" :key="link.id">
          <button
            @click="goTo(link.id)"
            :class="['nav-link', { 'active': active === link.id }]"
          >
            {{ link.label }}
          </button>
        </li>
      </ul>

      <!-- Hamburger -->
      <button :class="['hamburger', { 'hamburger--open': menuOpen }]" @click="menuOpen = !menuOpen" class="md:hidden">
        <span></span><span></span><span></span>
      </button>
    </div>

    <!-- Mobile menu -->
    <Transition name="slide-down">
      <ul v-if="menuOpen" class="mobile-menu">
        <li v-for="link in links" :key="link.id">
          <button @click="goTo(link.id)" :class="['nav-link w-full text-center py-4', { 'active': active === link.id }]">
            {{ link.label }}
          </button>
        </li>
      </ul>
    </Transition>
  </nav>
</template>

<style scoped>
.nav {
  position: fixed; top: 0; left: 0; right: 0;
  height: 70px; z-index: 1000;
  transition: all 0.3s ease;
}
.nav--scrolled {
  background: rgba(5,5,16,0.92);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(255,255,255,0.08);
  box-shadow: 0 4px 30px rgba(0,0,0,0.3);
}
.nav-logo { background: none; border: none; cursor: none; }
.nav-link {
  padding: 8px 16px; border-radius: 50px;
  font-size: 0.9rem; font-weight: 500;
  color: #94a3b8; background: none; border: none;
  cursor: none; transition: all 0.3s;
}
.nav-link:hover, .nav-link.active { color: #f1f5f9; background: rgba(139,92,246,0.12); }
.nav-link.active { color: #8b5cf6; }

.hamburger {
  display: flex; flex-direction: column; gap: 5px;
  background: none; border: none; cursor: none; padding: 4px;
}
.hamburger span {
  display: block; width: 24px; height: 2px;
  background: #f1f5f9; border-radius: 2px; transition: all 0.3s;
}
.hamburger--open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
.hamburger--open span:nth-child(2) { opacity: 0; }
.hamburger--open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

.mobile-menu {
  background: rgba(5,5,16,0.97);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(255,255,255,0.08);
  padding: 12px 0;
}

.slide-down-enter-active, .slide-down-leave-active { transition: all 0.3s ease; }
.slide-down-enter-from, .slide-down-leave-to { opacity: 0; transform: translateY(-10px); }
</style>
